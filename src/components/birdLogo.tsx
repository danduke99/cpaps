'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { withLocale, type Locale } from '@/src/lib/i18n'

export function BirdLogo({ locale }: { locale: Locale }) {
  return (
    <Link
      href={withLocale(locale)}
      className="flex items-center justify-center"
      aria-label="Caribbean Premier home"
    >
      <motion.div
        className="flex h-11 w-11 items-center justify-center"
        whileHover={{
          y: [-1, -4, -2, 0],
          rotate: [-4, 6, -5, 0],
          scale: [1, 1.06, 1.02, 1],
        }}
        transition={{
          duration: 0.6,
          ease: 'easeInOut',
        }}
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
    </Link>
  )
}
