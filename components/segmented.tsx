import { cn } from "@/lib/utils"

/** A row of buttons where one is always chosen. */
export function Segmented({
  label,
  options,
  active,
  onChange,
  className,
  buttonClassName,
}: {
  label: string
  options: string[]
  active: number
  onChange: (index: number) => void
  className?: string
  buttonClassName?: string
}) {
  return (
    <div role="group" aria-label={label} className={cn("flex max-w-full gap-1 overflow-x-auto rounded-full bg-foreground/10 p-1", className)}>
      {options.map((option, i) => (
        <button
          key={option}
          type="button"
          aria-pressed={i === active}
          onClick={() => onChange(i)}
          className={cn(
            "min-h-[2.5rem] whitespace-nowrap rounded-full px-4 text-[0.9375rem] font-medium transition-colors focus-visible:-outline-offset-2",
            i === active ? "bg-background shadow-sm" : "hover:text-foreground/70",
            buttonClassName
          )}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
