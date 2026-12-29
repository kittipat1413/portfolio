import { cn } from "@/lib/utils"
import { ROWS, SEATS_PER_ROW, isHeld, type DemoState, type Seat, type SessionId } from "@/lib/seat-demo"

export const userColor: Record<SessionId, string> = {
  A: "bg-primary text-primary-foreground",
  B: "bg-user-b text-user-b-foreground",
}

/** One person's phone, open on the seat map. Without `onPick` it is only a picture. */
export function SeatPhone({
  user,
  state,
  status,
  small,
  asking,
  onPick,
  className,
}: {
  user: SessionId
  state: DemoState
  status: { title: string; detail: string; tone: "idle" | "busy" | "won" | "lost" }
  small?: boolean
  asking?: string
  onPick?: (id: string) => void
  className?: string
}) {
  return (
    <div className={cn("phone", small && "phone-small", className)} aria-hidden={onPick ? undefined : true}>
      <div className={cn("phone-screen", small ? "px-2 pb-2.5 pt-6" : "px-4 pb-4 pt-11")}>
        <p className={cn("flex items-center justify-between font-semibold", small ? "text-xs" : "text-base")}>
          Pick a seat
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-full font-semibold",
              small ? "h-5 w-5 text-[0.6875rem]" : "h-7 w-7 text-sm",
              userColor[user]
            )}
          >
            {user}
          </span>
        </p>
        <div
          className={cn(
            "mx-auto rounded-t-[50%] bg-gradient-to-b from-[#c9ced8] to-transparent",
            small ? "mb-1 mt-2 h-3 w-4/5" : "mb-2 mt-3 h-5 w-4/5"
          )}
        />
        <div className={cn("grid", small ? "gap-1" : "gap-1.5")}>
          {Array.from({ length: SEATS_PER_ROW }, (_, i) => (
            <div key={i} className={cn("grid grid-cols-[1fr_1fr_.35fr_1fr_1fr]", small ? "gap-1" : "gap-1.5")}>
              {ROWS.map((letter, col) => (
                <SeatCell
                  key={letter}
                  seat={state.seats[`${letter}${i + 1}`]}
                  now={state.now}
                  user={user}
                  small={small}
                  asking={asking === `${letter}${i + 1}`}
                  onPick={onPick}
                  className={col === 2 ? "col-start-4" : undefined}
                />
              ))}
            </div>
          ))}
        </div>
        <div
          className={cn(
            "flex flex-col justify-center rounded-2xl text-center leading-tight transition-colors",
            small ? "mt-2 h-[4.25rem] rounded-xl px-1.5" : "mt-4 h-[4.5rem] px-3",
            status.tone === "won" ? userColor[user] : "bg-[#f0f0f3]",
            status.tone === "lost" && "text-[#b01f2e]"
          )}
        >
          <p className={cn("font-semibold", small ? "text-xs" : "text-[0.9375rem]")}>{status.title}</p>
          <p className={cn("mt-0.5", small ? "text-[0.6875rem]" : "text-[0.8125rem]")}>{status.detail}</p>
        </div>
      </div>
    </div>
  )
}

function SeatCell({
  seat,
  now,
  user,
  small,
  asking,
  onPick,
  className,
}: {
  seat: Seat
  now: number
  user: SessionId
  small?: boolean
  asking: boolean
  onPick?: (id: string) => void
  className?: string
}) {
  const holder = isHeld(seat, now) ? seat.lockedBy : null
  const style = cn(
    "flex items-center justify-center font-medium transition-colors",
    small ? "h-7 rounded-lg text-[0.6875rem]" : "h-9 rounded-xl text-xs",
    holder
      ? userColor[holder]
      : seat.status === "booked"
        ? "bg-[#d9d9de] text-[#5f5f66]"
        : "border border-[#b9bac2] bg-white",
    asking && !holder && "animate-pulse ring-2 ring-[#1d1d1f] ring-offset-1",
    className
  )
  if (!onPick) return <span className={style} />

  const state = holder ? `held by person ${holder}` : seat.status === "booked" ? "booked" : "free"
  return (
    <button
      type="button"
      aria-label={`Phone ${user}, seat ${seat.id}, ${state}`}
      onClick={() => onPick(seat.id)}
      className={cn(style, !holder && seat.status !== "booked" && "hover:border-[#1d1d1f] hover:bg-[#f0f0f3]")}
    >
      {seat.id}
    </button>
  )
}
