import Image from 'next/image'
import { businessConfig, type SiteContent } from '@/src/lib/site-content'

interface FounderPortraitProps {
  content: SiteContent
}

export function FounderPortrait({ content }: FounderPortraitProps) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-4xl border border-white/60 bg-linear-to-br from-slate-100 via-white to-brand-teal/10 shadow-xl shadow-slate-900/5 lg:aspect-4/5 dark:border-white/10 dark:from-slate-900 dark:via-slate-800 dark:to-brand-teal/10 dark:shadow-black/20">
      <Image
        src={businessConfig.assets.founderPortrait}
        alt={businessConfig.founder.name}
        fill
        className="object-cover object-top opacity-90"
      />
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-950/10 to-white/10 dark:from-slate-950/80 dark:via-transparent dark:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/85 backdrop-blur-sm">
          {content.brand.portraitLabel}
        </div>
        <p className="mt-4 font-serif text-2xl font-semibold text-white">
          {businessConfig.founder.name}
        </p>
        <p className="text-sm text-brand-teal">{content.brand.founderTitle}</p>
      </div>
    </div>
  )
}
