import { redirect } from 'next/navigation'
import { defaultLocale } from '@/src/lib/site-content'

export default function ContactRedirectPage() {
  redirect(`/${defaultLocale}/contact`)
}
