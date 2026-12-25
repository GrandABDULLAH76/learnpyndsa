'use client'

import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function PrintCheatsheetButton() {
  return (
    <Button
      variant="outline"
      size="sm"
      className="print:hidden"
      onClick={() => window.print()}
    >
      <Printer /> Print / Save PDF
    </Button>
  )
}
