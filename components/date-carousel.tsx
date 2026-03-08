'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DateCard } from './date-card'
import { useDroppable } from '@dnd-kit/core'
import { Restaurant } from '@/lib/types'

interface DateCarouselProps {
  dates: { date: Date; key: string }[]
  assignments: { [dateKey: string]: Restaurant | null }
  onRemoveRestaurant: (dateKey: string) => void
  currentIndex: number
  onIndexChange: (index: number) => void
}

export function DateCarousel({
  dates,
  assignments,
  onRemoveRestaurant,
  currentIndex,
  onIndexChange,
}: DateCarouselProps) {
  const [itemsPerView, setItemsPerView] = useState(4)

  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(window.innerWidth < 640 ? 2 : 4)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxIndex = Math.max(0, dates.length - itemsPerView)
  const visibleDates = dates.slice(currentIndex, currentIndex + itemsPerView)

  const handlePrev = () => {
    onIndexChange(Math.max(0, currentIndex - 1))
  }

  const handleNext = () => {
    onIndexChange(Math.min(maxIndex, currentIndex + 1))
  }

  return (
    <div className="flex items-center gap-2 sm:gap-4 animate-slideInLeft">
      {/* Previous Button */}
      <button
        onClick={handlePrev}
        disabled={currentIndex === 0}
        className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 flex-shrink-0"
        aria-label="Previous dates"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Dates Container */}
      <div className="flex gap-1 sm:gap-3 overflow-hidden flex-1">
        {visibleDates.map((dateObj) => (
          <div key={dateObj.key} className="flex-1 min-w-0 animate-scaleIn">
            <DateCard
              date={dateObj.date}
              dateKey={dateObj.key}
              restaurant={assignments[dateObj.key]}
              onRemoveRestaurant={onRemoveRestaurant}
            />
          </div>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={currentIndex >= maxIndex}
        className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 flex-shrink-0"
        aria-label="Next dates"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
  )
}
