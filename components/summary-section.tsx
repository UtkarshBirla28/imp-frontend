"use client"

import type { DateAssignment } from "@/lib/types"
import { CalendarHeart, MapPin } from "lucide-react"

interface DateInfo {
  key: string
  day: number
  weekday: string
  month: string
  full: string
}

interface SummarySectionProps {
  assignments: DateAssignment
  dateRange: DateInfo[]
}

export function SummarySection({ assignments, dateRange }: SummarySectionProps) {
  const plannedDates = dateRange.filter((d) => assignments[d.key])

  if (plannedDates.length === 0) return null

  return (
    <section className="mx-auto w-full max-w-2xl animate-fadeInUp">
      <div className="mb-6 sm:mb-8 text-center px-3 sm:px-0">
        <div className="mb-2 sm:mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 sm:px-4 py-1 sm:py-1.5">
          <CalendarHeart className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
          <span className="text-xs sm:text-sm font-medium text-primary">
            {"Our Planned Dates"}
          </span>
        </div>
        <h3 className="font-serif text-lg sm:text-2xl md:text-3xl font-medium text-foreground text-balance">
          {"Here's What We Have So Far"}
        </h3>
      </div>

      <div className="flex flex-col gap-2 sm:gap-3 px-3 sm:px-0">
        {plannedDates.map((d, index) => {
          const restaurant = assignments[d.key]!
          return (
            <div
              key={d.key}
              className="group flex items-center gap-3 sm:gap-4 rounded-lg sm:rounded-2xl border border-border bg-card p-3 sm:p-4 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-102 animate-fadeInUp"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Date */}
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 flex-col items-center justify-center rounded-lg sm:rounded-xl bg-secondary">
                <span className="text-[10px] sm:text-xs font-medium text-muted-foreground uppercase leading-none">
                  {d.weekday}
                </span>
                <span className="font-serif text-lg sm:text-xl font-semibold text-foreground leading-none mt-0.5">
                  {d.day}
                </span>
              </div>

              {/* Divider */}
              <div className="h-6 w-px bg-border sm:h-8" />

              {/* Restaurant info */}
              <div className="flex flex-1 items-center gap-2 sm:gap-3 min-w-0">
                <div className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    crossOrigin="anonymous"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-sm sm:text-base font-semibold text-foreground line-clamp-1">
                    {restaurant.name}
                  </p>
                  <p className="flex items-center gap-1 text-[10px] sm:text-xs text-muted-foreground">
                    <MapPin className="h-2.5 w-2.5 sm:h-3 sm:w-3 flex-shrink-0" />
                    <span className="truncate">{restaurant.cuisine}</span>
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
