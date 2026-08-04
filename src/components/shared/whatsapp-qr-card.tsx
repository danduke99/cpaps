'use client'

import { useId } from 'react'
import QRCode from 'react-qr-code'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getSiteContent } from '@/src/lib/site-content'
import type { Locale } from '@/src/lib/i18n'

export function WhatsAppQrCard({ locale }: { locale: Locale }) {
  const id = useId()
  const content = getSiteContent(locale)

  const downloadQr = () => {
    const svg = document.getElementById(id)

    if (!(svg instanceof SVGSVGElement)) {
      return
    }

    const serializer = new XMLSerializer()
    const source = serializer.serializeToString(svg)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'caribbean-premier-whatsapp-qr.svg'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card className="border-border/70 bg-background/92 shadow-sm dark:bg-slate-900/72">
      <CardContent className="p-6">
        <h3 className="font-serif text-2xl font-semibold text-foreground">
          {content.contactPage.qrTitle}
        </h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {content.contactPage.qrDescription}
        </p>

        <div className="mt-6 flex justify-center rounded-3xl border border-border/70 bg-white p-5">
          <QRCode
            id={id}
            value={content.business.whatsappUrl}
            size={192}
            bgColor="#ffffff"
            fgColor="#0c1734"
          />
        </div>

        <Button
          type="button"
          variant="outline"
          className="mt-5 w-full"
          onClick={downloadQr}
        >
          <Download className="mr-2 h-4 w-4" />
          {content.contactPage.qrDownload}
        </Button>
      </CardContent>
    </Card>
  )
}
