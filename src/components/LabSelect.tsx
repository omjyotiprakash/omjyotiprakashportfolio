import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'

export interface LabOption {
  value: string
  label: string
  /** Second line, shown only inside the open menu. */
  hint?: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  /** Options sharing a group are listed under one heading. */
  group?: string
}

const methodTone = {
  GET: 'bg-blue-500/12 text-blue-600 ring-blue-500/25 dark:text-blue-400',
  POST: 'bg-emerald-500/12 text-emerald-600 ring-emerald-500/25 dark:text-emerald-400',
  PUT: 'bg-amber-500/12 text-amber-600 ring-amber-500/25 dark:text-amber-400',
  DELETE: 'bg-rose-500/12 text-rose-600 ring-rose-500/25 dark:text-rose-400',
}

function Method({ method }: { method: NonNullable<LabOption['method']> }) {
  return (
    <span
      className={cn(
        'inline-flex h-5 w-12 shrink-0 items-center justify-center rounded-md font-mono text-[0.625rem] font-bold tracking-wider ring-1 ring-inset',
        methodTone[method],
      )}
    >
      {method}
    </span>
  )
}

/* The Lab's dropdown: a themed replacement for the browser's own <select>. */
export function LabSelect({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string
  value: string
  options: LabOption[]
  onChange: (value: string) => void
  className?: string
}) {
  const selected = options.find((o) => o.value === value)
  const groups = [...new Set(options.map((o) => o.group))]

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        aria-label={label}
        className={cn(
          'w-full min-w-0 cursor-pointer gap-3 rounded-xl border-border bg-gradient-to-b from-card to-secondary/60 pr-3 pl-2.5 font-mono text-xs text-foreground shadow-raised transition-all duration-200 hover:border-foreground/25 focus-visible:ring-ring/30 data-[size=default]:h-11 data-[state=open]:border-foreground/30 data-[state=open]:ring-[3px] data-[state=open]:ring-ring/20 sm:w-[23rem] [&>svg]:transition-transform [&>svg]:duration-200 data-[state=open]:[&>svg]:rotate-180',
          className,
        )}
      >
        <SelectValue>
          {selected?.method && <Method method={selected.method} />}
          <span className="truncate">{selected?.label}</span>
        </SelectValue>
      </SelectTrigger>

      <SelectContent
        data-lenis-prevent
        position="popper"
        align="end"
        sideOffset={6}
        className="z-[1000] w-[max(var(--radix-select-trigger-width),18rem)] max-w-[calc(100vw-2rem)] rounded-2xl border-border bg-popover/95 shadow-[0_24px_60px_-18px_rgb(0_0_0/0.45),0_4px_14px_-6px_rgb(0_0_0/0.25)] backdrop-blur-xl"
      >
        {groups.map((group) => (
          <SelectGroup key={group ?? 'all'}>
            {group && (
              <SelectLabel className="px-2.5 pt-2.5 pb-1.5 font-mono text-[0.625rem] tracking-[0.16em] uppercase">
                {group}
              </SelectLabel>
            )}
            {options
              .filter((o) => o.group === group)
              .map((o) => (
                <SelectItem
                  key={o.value}
                  value={o.value}
                  textValue={o.label}
                  className="cursor-pointer rounded-xl py-2.5 pr-9 pl-2.5 transition-colors data-[state=checked]:bg-accent/60 data-[highlighted]:bg-accent"
                >
                  <span className="flex min-w-0 items-start gap-3">
                    {o.method && <Method method={o.method} />}
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="font-mono text-xs leading-5 break-all text-foreground">{o.label}</span>
                      {o.hint && <span className="text-[0.6875rem] leading-snug text-muted-foreground">{o.hint}</span>}
                    </span>
                  </span>
                </SelectItem>
              ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  )
}
