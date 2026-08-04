import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 5

const rateLimitStore = new Map<string, number[]>()

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  service: z.string().optional(),
  clientProfile: z.string().optional(),
  consultationPreference: z.string().optional(),
  message: z.string().min(1, 'Message is required'),
  locale: z.enum(['en', 'es']).default('en'),
  website: z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get('x-forwarded-for')
    const requestIp = forwardedFor?.split(',')[0]?.trim() || 'unknown'
    const now = Date.now()
    const requestHistory = (rateLimitStore.get(requestIp) || []).filter(
      (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
    )

    if (requestHistory.length >= RATE_LIMIT_MAX_REQUESTS) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again shortly.' },
        { status: 429 }
      )
    }

    requestHistory.push(now)
    rateLimitStore.set(requestIp, requestHistory)

    const body = await request.json()
    const validatedData = contactSchema.parse(body)

    if (validatedData.website) {
      return NextResponse.json({ success: true }, { status: 200 })
    }

    // Check for required environment variables
    const resendApiKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_TO_EMAIL
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev'

    if (!resendApiKey) {
      console.error('RESEND_API_KEY is not configured')
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      )
    }

    if (!toEmail) {
      console.error('CONTACT_TO_EMAIL is not configured')
      return NextResponse.json(
        { error: 'Recipient email not configured' },
        { status: 500 }
      )
    }

    const resend = new Resend(resendApiKey)

    const consultationPreference =
      validatedData.consultationPreference || 'Not specified'
    const clientProfile = validatedData.clientProfile || 'Not specified'
    const serviceNeeded = validatedData.service || 'Not specified'

    const { data, error } = await resend.emails.send({
      from: `Caribbean Premier <${fromEmail}>`,
      to: [toEmail],
      replyTo: validatedData.email,
      subject: `New Contact Form Submission from ${validatedData.name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #7b2cbf;">New Contact Form Submission</h2>
          <p>You have received a new message from the Caribbean Premier website contact form.</p>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${validatedData.name}</p>
            <p><strong>Email:</strong> ${validatedData.email}</p>
            ${validatedData.phone ? `<p><strong>Phone:</strong> ${validatedData.phone}</p>` : ''}
            <p><strong>Service Needed:</strong> ${serviceNeeded}</p>
            <p><strong>Client Profile:</strong> ${clientProfile}</p>
            <p><strong>Consultation Preference:</strong> ${consultationPreference}</p>
            <p><strong>Locale:</strong> ${validatedData.locale}</p>
          </div>
          
          <div style="margin-top: 20px;">
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${validatedData.message}</p>
          </div>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
          <p style="color: #888; font-size: 12px;">
            This email was sent from the Caribbean Premier website contact form.
          </p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, id: data?.id })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}
