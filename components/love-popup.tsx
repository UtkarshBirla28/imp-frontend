'use client'

import { X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface LovePopupProps {
  isOpen: boolean
  onClose: () => void
}

export function LovePopup({ isOpen, onClose }: LovePopupProps) {
  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number }[]>([])

  useEffect(() => {
    if (isOpen) {
      // Generate random hearts for decoration
      const newHearts = Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        left: Math.random() * 80 + 10,
        delay: Math.random() * 0.5,
      }))
      setHearts(newHearts)
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4 animate-fadeInUp"
      onClick={onClose}
    >
      <div 
        className="bg-gradient-to-b from-card to-secondary rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative animate-scaleIn overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {hearts.map((heart) => (
            <div
              key={heart.id}
              className="absolute text-rose/20 text-3xl sm:text-4xl animate-floatHearts"
              style={{
                left: `${heart.left}%`,
                top: '-20px',
                animationDelay: `${heart.delay}s`,
              }}
            >
              ❤️
            </div>
          ))}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1 hover:bg-primary/20 hover:scale-110 rounded-full transition-all z-10"
          aria-label="Close"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
        </button>

        {/* Content */}
        <div className="relative z-10 text-center space-y-4 sm:space-y-6">
          <div className="text-3xl sm:text-4xl animate-pulse-soft">❤️</div>

          <div className="space-y-2 sm:space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif text-primary leading-tight animate-slideInDown">
              Will see you soon my love
            </h2>
          </div>

          <div className="bg-white/30 backdrop-blur-sm rounded-lg p-4 sm:p-6 my-3 sm:my-4 space-y-2 sm:space-y-3 animate-slideInUp">
            <p className="text-base sm:text-lg text-foreground font-medium leading-relaxed">
              I Love You So Much
              <span className="ml-2">💕</span>
            </p>
            <p className="text-base sm:text-lg text-foreground font-medium">
              Miss me Okayy
            </p>
          </div>

          <div className="flex gap-2 justify-center text-xl sm:text-2xl">
            <span className="animate-bounce inline-block" style={{ animationDelay: '0s' }}>
              ✨
            </span>
            <span className="animate-bounce inline-block" style={{ animationDelay: '0.2s' }}>
              💑
            </span>
            <span className="animate-bounce inline-block" style={{ animationDelay: '0.4s' }}>
              ✨
            </span>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground italic">
            All your special dates await. Let's make memories together.
          </p>

          <button
            onClick={onClose}
            className="w-full mt-4 sm:mt-6 px-4 sm:px-6 py-2 sm:py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 hover:scale-105 transition-all font-medium text-sm sm:text-base"
          >
            I'm ready! 💕
          </button>
        </div>
      </div>
    </div>
  )
}
