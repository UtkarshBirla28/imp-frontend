'use client'

import { useState } from 'react'
import { Heart, ChevronRight } from 'lucide-react'
import { heartfeltQuotes } from '@/lib/data'

interface HeartfeltMessageProps {
    onNext: (message: string) => void
}

export function HeartfeltMessage({ onNext }: HeartfeltMessageProps) {
    const [selectedQuote, setSelectedQuote] = useState(heartfeltQuotes[0])

    const handleNext = () => {
        onNext(selectedQuote.text)
    }

    return (
        <main className="relative min-h-dvh flex items-center justify-center bg-gradient-to-b from-background via-background to-secondary/20 px-3 sm:px-6 py-8 sm:py-12">
            {/* Floating hearts background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute text-rose/10 text-6xl sm:text-8xl animate-floatHearts"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: '-50px',
                            animationDelay: `${i * 0.5}s`,
                        }}
                    >
                        ❤️
                    </div>
                ))}
            </div>

            <div className="relative z-10 w-full max-w-2xl">
                {/* Header */}
                <div className="text-center mb-6 sm:mb-8 animate-fadeInUp">
                    <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 sm:px-4 py-1 sm:py-2 mb-3 sm:mb-4">
                        <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                        <span className="text-xs sm:text-sm font-medium text-primary">A Message For You</span>
                    </div>
                    <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl font-medium text-foreground mb-2 sm:mb-3 text-balance">
                        How Much You Mean to Me
                    </h1>
                    <p className="text-xs sm:text-base text-muted-foreground max-w-lg mx-auto">
                        Choose the words that best express what's in my heart for you.
                    </p>
                </div>

                {/* Quotes Selection */}
                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 animate-slideInUp">
                    {heartfeltQuotes.map((quote, index) => (
                        <button
                            key={quote.id}
                            onClick={() => setSelectedQuote(quote)}
                            className={`w-full p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 transition-all text-left animate-fadeInUp cursor-pointer group ${selectedQuote.id === quote.id
                                    ? 'border-primary bg-primary/5 ring-2 ring-primary/30'
                                    : 'border-border bg-card hover:border-primary/50 hover:bg-card/80'
                                }`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="flex items-start gap-3 sm:gap-4">
                                <div
                                    className={`flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedQuote.id === quote.id
                                            ? 'border-primary bg-primary'
                                            : 'border-border group-hover:border-primary'
                                        }`}
                                >
                                    {selectedQuote.id === quote.id && (
                                        <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-primary-foreground rounded-full" />
                                    )}
                                </div>
                                <p className={`text-sm sm:text-base leading-relaxed transition-colors ${selectedQuote.id === quote.id
                                        ? 'text-foreground font-medium'
                                        : 'text-muted-foreground group-hover:text-foreground'
                                    }`}>
                                    {quote.text}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Selected Quote Display */}
                <div className="mb-6 sm:mb-8 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-primary/30 animate-scaleIn">
                    <p className="text-sm font-medium text-primary mb-2 sm:mb-3">Your Message</p>
                    <p className="font-serif text-base sm:text-lg text-foreground leading-relaxed italic">
                        "{selectedQuote.text}"
                    </p>
                </div>

                {/* Action Button */}
                <div className="flex gap-3 sm:gap-4 animate-slideInUp">
                    <button
                        onClick={handleNext}
                        className="flex-1 flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg sm:rounded-xl hover:bg-primary/90 hover:scale-105 transition-all font-medium text-sm sm:text-base"
                    >
                        Continue to My Promises
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </main>
    )
}
