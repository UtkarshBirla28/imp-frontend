"use client"

import { useState } from "react"
import { Plus, Trash2, ChevronRight, Check } from "lucide-react"
import type { Promise as PromiseType } from "@/lib/types"

interface PromiseTodoSetupProps {
  promises: PromiseType[]
  isLoading: boolean
  error: string | null
  onAdd: (text: string) => Promise<void>
  onToggle: (id: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
  onNext: () => void
}

export function PromiseTodoSetup({ promises, isLoading, error, onAdd, onToggle, onDelete, onNext }: PromiseTodoSetupProps) {
  const [newPromise, setNewPromise] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [addError, setAddError] = useState<string | null>(null)

  const handleAddPromise = async () => {
    if (!newPromise.trim() || isAdding) return
    setIsAdding(true)
    setAddError(null)
    try {
      await onAdd(newPromise.trim())
      setNewPromise("")
    } catch { setAddError("Failed to add. Please try again.") }
    finally { setIsAdding(false) }
  }

  return (
    <main className="relative min-h-dvh bg-gradient-to-b from-background via-background to-secondary/20 px-3 sm:px-6 py-8 sm:py-12">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute text-rose/10 text-6xl sm:text-8xl animate-floatHearts"
            style={{ left: `${20 * i + 5}%`, top: "-50px", animationDelay: `${i * 0.5}s` }}>❤️</div>
        ))}
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center mb-8 animate-fadeInUp">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-4">
            <Check className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">My Promises to You</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-foreground mb-3 text-balance">Promises I Make</h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto">
            These are the promises I'll keep. Add more if you'd like, and we can both track them together.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive text-center">⚠️ {error}</div>
        )}

        <div className="mb-8 animate-slideInUp">
          {addError && <p className="text-xs text-destructive mb-2">{addError}</p>}
          <div className="flex gap-2 sm:gap-3">
            <input type="text" value={newPromise} onChange={(e) => setNewPromise(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddPromise()}
              placeholder="Add a new promise..." disabled={isAdding}
              className="flex-1 px-4 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 border-border bg-card text-foreground placeholder-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm sm:text-base disabled:opacity-60" />
            <button onClick={handleAddPromise} disabled={!newPromise.trim() || isAdding}
              className="px-4 sm:px-6 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg sm:rounded-xl hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium text-sm sm:text-base disabled:opacity-50">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">{isAdding ? "Adding..." : "Add"}</span>
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12 gap-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-primary animate-pulse">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
            <span className="text-sm text-muted-foreground">Loading promises...</span>
          </div>
        ) : (
          <div className="space-y-3 mb-8">
            {promises.map((promise, index) => (
              <div key={promise.id} className="flex items-center gap-3 p-4 rounded-lg sm:rounded-xl border-2 border-border bg-card hover:bg-card/80 transition-all group animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}>
                <button onClick={() => onToggle(promise.id)}
                  className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-lg border-2 border-primary flex items-center justify-center hover:bg-primary/10 transition-all">
                  {promise.completed && <Check className="w-4 h-4 text-primary" />}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm sm:text-base transition-all ${promise.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
                    {promise.text}
                  </p>
                </div>
                {promise.isCustom && (
                  <span className="px-2 py-1 text-[10px] sm:text-xs font-medium text-primary bg-primary/10 rounded-full flex-shrink-0">Custom</span>
                )}
                {promise.isCustom && (
                  <button onClick={() => onDelete(promise.id)}
                    className="flex-shrink-0 p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all opacity-0 group-hover:opacity-100 sm:opacity-100">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
          {[
            { label: "Total Promises", value: promises.length },
            { label: "Completed",      value: promises.filter((p) => p.completed).length },
            { label: "In Progress",    value: promises.filter((p) => !p.completed).length },
          ].map((stat) => (
            <div key={stat.label} className="p-4 rounded-lg bg-secondary/50 border border-border/50 text-center animate-scaleIn">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-primary">{stat.value}</p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-slideInUp">
          <button onClick={onNext}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 sm:py-4 bg-primary text-primary-foreground rounded-lg sm:rounded-xl hover:bg-primary/90 hover:scale-105 transition-all font-medium text-sm sm:text-base">
            Go to Date Planner <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  )
}