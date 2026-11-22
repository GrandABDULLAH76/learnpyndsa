import { cn } from '@/lib/utils'

export function ProgressBar({ value, total, className, tone = 'bg-foreground' }: { value: number; total: number; className?: string; tone?: string }) {
  const pct = total === 0 ? 0 : Math.round((value / total) * 100)
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      aria-label="Progress"
      className={cn('h-1.5 w-full overflow-hidden rounded-full bg-muted', className)}
    >
      <div className={cn('h-full rounded-full transition-all', tone)} style={{ width: `${pct}%` }} />
    </div>
  )
}
