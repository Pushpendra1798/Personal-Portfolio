import { cn } from '@/lib/utils'

type SectionLabelProps = {
  index: string
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ index, children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground',
        className,
      )}
    >
      <span className="text-primary">{index}</span>
      <span aria-hidden="true" className="h-px w-10 bg-border" />
      <span>{children}</span>
    </p>
  )
}
