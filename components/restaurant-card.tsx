"use client"

import { useDraggable } from "@dnd-kit/core"
import type { Restaurant } from "@/lib/types"

interface RestaurantCardProps {
  restaurant: Restaurant
  isAssigned: boolean
}

export function RestaurantCard({ restaurant, isAssigned }: RestaurantCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: restaurant.id,
      data: { restaurant },
      disabled: false,
    })

  const style = transform
    ? {
      transform: `translate(${transform.x}px, ${transform.y}px)`,
      zIndex: isDragging ? 50 : undefined,
    }
    : undefined

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className={`group relative w-32 shrink-0 cursor-grab touch-none select-none overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 sm:w-40 md:w-44 ${isDragging
          ? "opacity-30 cursor-grabbing"
          : isAssigned
            ? "opacity-60 ring-2 ring-primary"
            : "hover:-translate-y-1 hover:shadow-lg hover:scale-105 active:cursor-grabbing"
        }`}
    >
      {/* Image */}
      <div className="relative h-20 w-full overflow-hidden sm:h-28 md:h-32">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          crossOrigin="anonymous"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />

        <span className="absolute bottom-1 left-1 rounded-full bg-card/90 px-2 py-0.5 text-[10px] font-medium text-foreground backdrop-blur-sm sm:bottom-2 sm:left-2 sm:px-2.5 sm:text-xs">
          {restaurant.cuisine}
        </span>
      </div>

      <div className="p-2 sm:p-3">
        <p className="line-clamp-2 font-serif text-xs font-semibold leading-tight text-foreground sm:text-sm">
          {restaurant.name}
        </p>
      </div>
    </div>
  )
}