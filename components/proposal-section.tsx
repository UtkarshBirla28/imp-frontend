"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import confetti from "canvas-confetti"

interface ProposalSectionProps {
  onAccept: () => void
}

export function ProposalSection({ onAccept }: ProposalSectionProps) {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
  const [hasMoved, setHasMoved] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [noAttempts, setNoAttempts] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const noMessages = [
    "No",
    "Mai dost nhi hu tera",
    "Direct shadi krna hai ?",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you being serious?",
    "This is not the right answer!",
  ]

  const moveNoButton = useCallback(() => {
    if (!containerRef.current) return

    const container = containerRef.current.getBoundingClientRect()
    const buttonWidth = 140
    const buttonHeight = 50
    const padding = 20

    const maxX = container.width - buttonWidth - padding * 2
    const maxY = container.height - buttonHeight - padding * 2

    const newX = Math.random() * maxX - maxX / 2
    const newY = Math.random() * maxY - maxY / 2

    setNoPosition({ x: newX, y: newY })
    setHasMoved(true)
    setNoAttempts((prev) => Math.min(prev + 1, noMessages.length - 1))
  }, [noMessages.length])

  const handleYes = useCallback(() => {
    const duration = 3000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 }

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min

    const interval = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        clearInterval(interval)
        return
      }

      const particleCount = 50 * (timeLeft / duration)

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ["#d4878f", "#e8c4c8", "#f5ebe6", "#c9a87c", "#f2d4d7"],
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ["#d4878f", "#e8c4c8", "#f5ebe6", "#c9a87c", "#f2d4d7"],
      })
    }, 250)

    setTimeout(() => {
      setIsExiting(true)
      setTimeout(onAccept, 800)
    }, 1500)
  }, [onAccept])

  // Preload the confetti library
  useEffect(() => {
    confetti.reset()
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 transition-all duration-700 ${isExiting ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
    >
      {/* Decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-rose-light/30 blur-3xl" />
        <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute top-1/4 right-1/4 h-40 w-40 rounded-full bg-warm/10 blur-2xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-8 text-center px-3 sm:px-6">
        {/* Heart icon */}
        <div className="animate-pulse-soft">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            className="text-primary sm:w-12 sm:h-12"
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill="currentColor"
            />
          </svg>
        </div>

        <h1 className="max-w-lg font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight font-medium tracking-tight text-foreground text-balance animate-fadeInUp">
          Will you go on a date with me my Valentine{" "}?
        </h1>

        <p className="text-sm sm:text-lg text-muted-foreground font-sans animate-slideInUp">
          I have a very important question for you...
        </p>

        <div className="relative mt-6 sm:mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-6 w-full sm:w-auto">
          {/* Yes button */}
          <button
            onClick={handleYes}
            className="group relative cursor-pointer rounded-full bg-primary px-6 sm:px-10 py-3 sm:py-4 font-serif text-sm sm:text-lg font-medium text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/25 active:scale-95 w-full sm:w-auto animate-slideInLeft"
          >
            <span className="relative z-10">{"Yes 💕"}</span>
            <div className="absolute inset-0 rounded-full bg-primary opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-50" />
          </button>

          {/* No button - runs away */}
          <button
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
            onClick={moveNoButton}
            className="rounded-full border-2 border-border bg-card px-6 sm:px-10 py-3 sm:py-4 font-serif text-xs sm:text-lg font-medium text-muted-foreground shadow-md transition-all duration-300 hover:shadow-lg w-full sm:w-auto animate-slideInRight"
            style={{
              transform: hasMoved
                ? `translate(${noPosition.x}px, ${noPosition.y}px)`
                : "translate(0, 0)",
              transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              position: hasMoved ? "absolute" : "relative",
              zIndex: 20,
            }}
          >
            {noMessages[noAttempts]}
          </button>
        </div>

        {noAttempts > 2 && (
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-muted-foreground/70 italic animate-fadeInUp">
            {"Hmm, that button seems to have a mind of its own..."}
          </p>
        )}
      </div>
    </div>
  )
}
