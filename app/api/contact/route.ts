import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import {
  businessConfig,
  defaultLocale,
  getSiteContent,
  isLocale,
  serviceIds,
  type Locale,
} from '@/src/lib/site-content'

const appointmentTypes = ['office', 'remote', 'no-preference'] as const

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  service: z.enum([...serviceIds, 'other'] as const).optional().or(z.literal('')),
  appointmentType: z.enum(appointmentTypes),
  message: z.string().trim().min(20).max(3000),
  locale: z.string().default(defaultLocale),
  companyWebsite: z.string().optional().default(''),
  submittedAt: z.number(),
})

const rateLimitWindowMs = 10 * 60 * 1000
const rateLimitMax = 5
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

function cleanRateLimitStore(now: number) {
  for (const [key, value] of rateLimitStore.entries()) {
    if (value.resetAt <= now) {
      rateLimitStore.delete(key)
    }
  }
}

function getClientIdentifier(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')
  return forwardedFor?.split(',')[0]?.trim() || realIp || 'unknown'
}

function isRateLimited(identifier: string) {
  const now = Date.now()
  cleanRateLimitStore(now)
  const current = rateLimitStore.get(identifier)

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(identifier, {
      count: 1,
      resetAt: now + rateLimitWindowMs,
    })
    return false
  }

  if (current.count >= rateLimitMax) {
    return true
  }

  current.count += 1
  return false
}

function getFieldErrors(error: z.ZodError, locale: Locale) {
  const content = getSiteContent(locale)
  const fieldErrors: Record<string, string> = {}

  for (const issue of error.issues) {
    const field = issue.path[0]
    if (typeof field !== 'string' || fieldErrors[field]) {
      continue
    }

    switch (field) {
      case 'name':
        fieldErrors.name =
          locale === 'es'
            ? 'Ingrese un nombre válido.'
            : 'Please enter a valid name.'
        break
      case 'email':
        fieldErrors.email =
          locale === 'es'
            ? 'Ingrese un correo válido.'
            : 'Please enter a valid email address.'
        break
      case 'phone':
        fieldErrors.phone =
          locale === 'es'
            ? 'Ingrese un número de teléfono válido.'
            : 'Please enter a valid phone number.'
        break
      case 'service':
        fieldErrors.service =
          locale === 'es'
            ? 'Seleccione un servicio válido.'
            : 'Please select a valid service.'
        break
      case 'appointmentType':
        fieldErrors.appointmentType =
          locale === 'es'
            ? 'Seleccione una preferencia de cita.'
            : 'Please choose an appointment preference.'
        break
      case 'message':
        fieldErrors.message =
          locale === 'es'
            ? 'Escriba un mensaje con un poco más de detalle.'
            : 'Please add a little more detail to your message.'
        break
      default:
        fieldErrors[field] = content.form.genericError
    }
  }

  return fieldErrors
}

function appointmentLabel(locale: Locale, appointmentType: (typeof appointmentTypes)[number]) {
  const form = getSiteContent(locale).form
  switch (appointmentType) {
    case 'office':
      return form.appointmentOptions.office
    case 'remote':
      return form.appointmentOptions.remote
    case 'no-preference':
      return form.appointmentOptions.noPreference
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = contactSchema.safeParse(body)
    const locale = isLocale(body?.locale) ? body.locale : defaultLocale
    const content = getSiteContent(locale)

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            locale === 'es'
              ? 'Revise los campos marcados e inténtelo nuevamente.'
              : 'Please review the highlighted fields and try again.',
          fieldErrors: getFieldErrors(parsed.error, locale),
        },
        { status: 400 }
      )
    }

    const validatedData = parsed.data

    if (validatedData.companyWebsite.trim()) {
      return NextResponse.json({ success: true, filtered: true })
    }

    if (Date.now() - validatedData.submittedAt < 2500) {
      return NextResponse.json(
        {
          error:
            locale === 'es'
              ? 'Espere un momento y vuelva a enviar su solicitud.'
              : 'Please wait a moment and submit again.',
        },
        { status: 400 }
      )
    }

    if (isRateLimited(getClientIdentifier(request))) {
      return NextResponse.json(
        {
          error: content.form.rateLimitError,
        },
        { status: 429 }
      )
    }

    const resendApiKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_TO_EMAIL || businessConfig.contact.email
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev'

    if (!resendApiKey) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json(
        {
          error:
            locale === 'es'
              ? 'El servicio de correo no está configurado.'
              : 'Email service is not configured.',
        },
        { status: 500 }
      )
    }

    const resend = new Resend(resendApiKey)
    const serviceLabel =
      content.services.find((service) => service.id === validatedData.service)?.title ||
      (validatedData.service === 'other' ? content.form.serviceFallback : '')
    const appointmentPreference = appointmentLabel(locale, validatedData.appointmentType)

    const { data, error } = await resend.emails.send({
      from: `Caribbean Premier <${fromEmail}>`,
      to: [toEmail],
      replyTo: validatedData.email,
      subject: `Consultation request from ${validatedData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #1f2937;">
          <h2 style="color: #7b2cbf;">New consultation request</h2>
          <p>A new request was submitted from the Caribbean Premier website.</p>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; margin: 20px 0;">
            <p><strong>Name:</strong> ${escapeHtml(validatedData.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(validatedData.email)}</p>
            ${validatedData.phone ? `<p><strong>Phone:</strong> ${escapeHtml(validatedData.phone)}</p>` : ''}
            <p><strong>Appointment preference:</strong> ${escapeHtml(appointmentPreference)}</p>
            ${serviceLabel ? `<p><strong>Service of interest:</strong> ${escapeHtml(serviceLabel)}</p>` : ''}
            <p><strong>Locale:</strong> ${escapeHtml(locale)}</p>
          </div>
          <div style="margin-top: 20px;">
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${escapeHtml(validatedData.message)}</p>
          </div>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
          <p style="color: #6b7280; font-size: 12px;">
            Sent from the Caribbean Premier website contact form.
          </p>
        </div>
      `,
      text: [
        'New consultation request',
        `Name: ${validatedData.name}`,
        `Email: ${validatedData.email}`,
        validatedData.phone ? `Phone: ${validatedData.phone}` : '',
        `Appointment preference: ${appointmentPreference}`,
        serviceLabel ? `Service of interest: ${serviceLabel}` : '',
        `Locale: ${locale}`,
        '',
        validatedData.message,
      ]
        .filter(Boolean)
        .join('\n'),
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        {
          error:
            locale === 'es'
              ? 'No se pudo enviar el mensaje en este momento.'
              : 'The message could not be sent right now.',
        },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, id: data?.id })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      {
        error: 'Something went wrong.',
      },
      { status: 500 }
    )
  }
}
