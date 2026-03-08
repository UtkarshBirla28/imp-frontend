"use client"

import { useDroppable } from "@dnd-kit/core"
import type { Restaurant } from "@/lib/types"
import { X } from "lucide-react"

interface DateCardProps {
  date?: Date
  dateKey: string
  day?: number
  weekday?: string
  month?: string
  restaurant?: Restaurant | null
  assignedRestaurant?: Restaurant | null
  isOver?: boolean
  onRemoveRestaurant?: (dateKey: string) => void
  onRemove?: (dateKey: string) => void
}

export function DateCard({
  date,
  dateKey,
  day,
  weekday,
  month,
  restaurant,
  assignedRestaurant,
  isOver = false,
  onRemoveRestaurant,
  onRemove,
}: DateCardProps) {
  const { setNodeRef } = useDroppable({
    id: `date-${dateKey}`,
    data: { dateKey },
  })

  // Support both old and new prop names
  const assignedRes = restaurant ?? assignedRestaurant ?? null
  const handleRemove = onRemoveRestaurant ?? onRemove ?? (() => { })

  // Extract date info if date is provided
  let dayNum = day
  let weekdayStr = weekday
  let monthStr = month

  if (date && !dayNum) {
    dayNum = date.getDate()
    weekdayStr = date.toLocaleDateString("en-US", { weekday: "short" })
    monthStr = date.toLocaleDateString("en-US", { month: "short" })
  }

  return (
    <div
      ref={setNodeRef}
      className={`group relative flex min-h-[120px] w-24 shrink-0 flex-col items-center rounded-xl border-2 border-dashed p-2 transition-all duration-300 sm:min-h-[140px] sm:w-[130px] sm:rounded-2xl sm:p-3 md:w-[150px] ${assignedRes
          ? "border-primary/40 bg-card shadow-md animate-pulse-soft"
          : isOver
            ? "scale-105 border-primary bg-primary/5 shadow-lg"
            : "border-border/60 bg-card/50 hover:border-primary/30 hover:bg-card/80"
        }`}
    >
      {/* Date header */}
      <div className="mb-1 text-center sm:mb-2">
        <p className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase sm:text-xs">
          {weekdayStr}
        </p>
        <p className="font-serif text-lg font-semibold text-foreground sm:text-2xl">{dayNum}</p>
        <p className="text-[10px] text-muted-foreground sm:text-xs">{monthStr}</p>
      </div>

      {/* Assigned restaurant or placeholder */}
      {assignedRes ? (
        <div className="relative mt-1 flex w-full flex-col items-center gap-1">
          <div className="h-12 w-12 overflow-hidden rounded-lg shadow-sm sm:h-14 sm:w-14 sm:rounded-xl">
            <img
              src={assignedRes.image}
              alt={assignedRes.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              crossOrigin="anonymous"
            />
          </div>
          <p className="line-clamp-2 text-center text-[10px] font-medium leading-tight text-foreground sm:text-xs">
            {assignedRes.name}
          </p>
          <button
            onClick={() => handleRemove(dateKey)}
            className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-primary-foreground opacity-100 transition-all hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100"
            aria-label={`Remove restaurant from ${monthStr} ${dayNum}`}
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-center text-[10px] text-muted-foreground/50 italic sm:text-xs">
            Drop here
          </p>
        </div>
      )}
    </div>
  )
}
