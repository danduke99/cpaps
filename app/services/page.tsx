import { redirect } from 'next/navigation'
import { defaultLocale } from '@/src/lib/site-content'

export default function ServicesRedirectPage() {
  redirect(`/${defaultLocale}/services`)
}
