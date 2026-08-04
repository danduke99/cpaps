'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { getSiteContent } from '@/src/lib/site-content'

interface BrandMarkProps {
  href?: string
  className?: string
  showWordmark?: boolean
}

export function BrandMark({
  href,
  className,
  showWordmark = true,
}: BrandMarkProps) {
  const brand = getSiteContent('en').business

  const content = (
    <div className={cn('flex items-center gap-3', className)}>
      <motion.div
        whileHover={{ rotate: [-4, 6, -5, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 0.45 }}
        className="relative flex h-11 w-11 items-center justify-center"
        aria-hidden="true"
      >
        <Image
          src="/images/birdcpaps.png"
          alt=""
          width={44}
          height={44}
          className="h-11 w-11 object-contain"
          priority
        />
      </motion.div>
      {showWordmark ? (
        <div className="min-w-0">
          <p className="font-serif text-lg font-semibold tracking-tight text-foreground">
            {brand.shortName}
          </p>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Accounting &amp; Professional Services
          </p>
        </div>
      ) : null}
    </div>
  )

  if (!href) {
    return content
  }

  return <Link href={href} aria-label={brand.fullName}>{content}</Link>
}
