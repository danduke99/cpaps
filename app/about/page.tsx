import { redirect } from 'next/navigation'
import { defaultLocale } from '@/src/lib/site-content'

export default function AboutRedirectPage() {
  redirect(`/${defaultLocale}/about`)
}
