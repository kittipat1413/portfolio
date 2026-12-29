/** A slider with its label and current value. */
export function Range({
  label,
  value,
  text,
  onChange,
  ...input
}: { label: string; value: number; text?: string; min: number; max: number; step?: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4 font-medium">
        {label}
        <span className="text-xl font-semibold tabular-nums">{text ?? value}</span>
      </span>
      <input
        type="range"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-8 w-full cursor-pointer accent-primary"
        {...input}
      />
    </label>
  )
}
