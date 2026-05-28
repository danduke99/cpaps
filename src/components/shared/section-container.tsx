import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface SectionContainerProps {
  children: ReactNode
  className?: string
  id?: string
}

export function SectionContainer({
  children,
  className,
  id,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn('mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24', className)}
    >
      {children}
    </section>
  )
}
