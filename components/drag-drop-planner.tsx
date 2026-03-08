"use client"

import { dateRange, restaurants } from "@/lib/data"
import type { DateAssignment, Restaurant } from "@/lib/types"
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core"
import { useCallback, useState } from "react"
import { DateCarousel } from "./date-carousel"
import { LovePopup } from "./love-popup"
import { RestaurantCard } from "./restaurant-card"
import { RestaurantFormModal } from "./restaurant-form-modal"
import { SummarySection } from "./summary-section"
import { usePlanner } from "@/hooks/usePlanner"

export function DragDropPlanner() {
  const {
    allRestaurants,
    assignments,
    assignedRestaurantIds,
    assignedCount,
    isLoading,
    error,
    handleDragAssign,
    handleRemove,
    handleAddRestaurant,
  } = usePlanner()

  const [activeRestaurant, setActiveRestaurant] = useState<Restaurant | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isLovePopupOpen, setIsLovePopupOpen] = useState(false)
  const [carouselIndex, setCarouselIndex] = useState(0)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
  )

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const restaurant = event.active.data.current?.restaurant as Restaurant
    if (restaurant) setActiveRestaurant(restaurant)
  }, [])

  const handleDragOver = useCallback(
    (_event: { over: { data: { current: { dateKey?: string } } } | null }) => { },
    [],
  )

  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      const { over } = event
      setActiveRestaurant(null)
      if (!over || !activeRestaurant) return
      const dateKey = over.data.current?.dateKey as string | undefined
      if (!dateKey) return
      await handleDragAssign(dateKey, activeRestaurant)
    },
    [activeRestaurant, handleDragAssign],
  )

  const minDatesFilled = assignedCount >= 7

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" className="text-primary animate-pulse">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <p className="text-muted-foreground text-sm">Loading our date plans...</p>
      </div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex flex-col gap-12 px-3 pb-24 sm:gap-16 sm:px-4 md:px-8">
        {/* Header */}
        <div className="text-center animate-fadeInUp">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 sm:mb-4 sm:px-4 sm:py-1.5">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-primary"
            >
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10z" />
            </svg>
            <span className="text-xs font-medium text-primary sm:text-sm">
              {"Plan Our Dates"}
            </span>
          </div>
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl md:text-4xl text-balance">
            {"I'll be home from March 14 to March 27"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:mt-3 sm:text-base">
            {"Let's plan our dates. Drag a restaurant onto a date to assign it."}
          </p>
        </div>

        {/* Date carousel */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-xl font-medium text-foreground">
              {"Pick the Dates"}
            </h3>
            <span className="text-sm text-muted-foreground">
              {assignedCount} of {dateRange.length} planned
            </span>
          </div>
          <DateCarousel
            dates={dateRange}
            assignments={assignments}
            onRemoveRestaurant={handleRemove}
            currentIndex={carouselIndex}
            onIndexChange={setCarouselIndex}
          />
        </section>

        {/* Restaurant cards */}
        <section className="animate-slideInUp">
          <div className="mb-4">
            <h3 className="font-serif text-lg sm:text-xl font-medium text-foreground">
              {"Choose Restaurants"}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              {"Drag and drop onto a date above"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
            {/* Add Restaurant Button */}
            <button
              onClick={() => setIsFormOpen(true)}
              className="flex flex-col items-center justify-center p-3 rounded-lg sm:rounded-xl sm:p-4 border-2 border-dashed border-primary/30 hover:border-primary hover:bg-primary/5 transition-all w-32 h-40 sm:w-40 sm:h-52 cursor-pointer group animate-scaleIn"
            >
              <div className="text-2xl sm:text-3xl mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                +
              </div>
              <p className="font-medium text-center text-xs sm:text-sm text-foreground">
                Add Something
              </p>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                Create custom
              </p>
            </button>

            {/* All Restaurants */}
            {allRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                isAssigned={assignedRestaurantIds.includes(restaurant.id)}
              />
            ))}
          </div>
        </section>

        {/* Summary */}
        {assignedCount > 0 && (
          <SummarySection assignments={assignments} dateRange={dateRange} />
        )}

        {/* Next Button - Shows when at least 7 dates are filled */}
        {minDatesFilled && (
          <div className="flex justify-center animate-slideInUp">
            <button
              onClick={() => setIsLovePopupOpen(true)}
              className="px-6 py-3 sm:px-8 sm:py-4 bg-primary text-primary-foreground rounded-lg sm:rounded-xl hover:bg-primary/90 hover:scale-105 transition-all font-medium text-sm sm:text-lg animate-pulse-soft shadow-lg hover:shadow-xl"
            >
              Next: Confirm Our Plan 💕
            </button>
          </div>
        )}
      </div>

      {/* Restaurant Form Modal */}
      <RestaurantFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={(restaurant) => handleAddRestaurant(restaurant.name)}
      />

      {/* Love Popup */}
      <LovePopup
        isOpen={isLovePopupOpen}
        onClose={() => setIsLovePopupOpen(false)}
      />

      {/* Drag overlay */}
      <DragOverlay dropAnimation={null}>
        {activeRestaurant && (
          <div className="w-[180px] rotate-3 scale-105 rounded-2xl border border-primary/30 bg-card shadow-2xl ring-2 ring-primary/20">
            <div className="h-32 w-full overflow-hidden rounded-t-2xl">
              <img
                src={activeRestaurant.image}
                alt={activeRestaurant.name}
                className="h-full w-full object-cover"
                crossOrigin="anonymous"
              />
            </div>
            <div className="p-3">
              <p className="font-serif text-sm font-semibold text-foreground">
                {activeRestaurant.name}
              </p>
            </div>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}
