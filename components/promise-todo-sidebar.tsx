"use client"

import { useState } from "react"
import { Plus, Trash2, Check, ChevronDown, ChevronUp } from "lucide-react"
import type { Promise as PromiseType } from "@/lib/types"

interface PromiseTodoSidebarProps {
  promises: PromiseType[]
  isLoading: boolean
  error: string | null
  onAdd: (text: string) => Promise<void>
  onToggle: (id: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export function PromiseTodoSidebar({ promises, isLoading, error, onAdd, onToggle, onDelete }: PromiseTodoSidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const [newPromise, setNewPromise] = useState("")
  const [isAdding, setIsAdding] = useState(false)

  const handleAddPromise = async () => {
    if (!newPromise.trim() || isAdding) return
    setIsAdding(true)
    try { await onAdd(newPromise.trim()); setNewPromise("") }
    catch { /* error shown via error prop */ }
    finally { setIsAdding(false) }
  }

  const completedCount = promises.filter((p) => p.completed).length
  const progressPercent = promises.length > 0 ? Math.round((completedCount / promises.length) * 100) : 0

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-card to-secondary rounded-2xl border border-border shadow-lg">
      <div className="p-4 sm:p-6 border-b border-border/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
            <h3 className="font-serif text-lg sm:text-xl font-medium text-foreground">My Promises</h3>
          </div>
          <button onClick={() => setIsExpanded(!isExpanded)} className="p-1 hover:bg-secondary rounded-lg transition-colors">
            {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
          </button>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium text-primary">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-rose rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="text-[10px] text-muted-foreground">{completedCount} of {promises.length} completed</p>
        </div>
      </div>

      {isExpanded && (
        <>
          {error && (
            <div className="mx-4 mt-3 rounded-lg bg-destructive/10 border border-destructive/20 px-3 py-2 text-xs text-destructive">⚠️ {error}</div>
          )}
          <div className="p-4 border-b border-border/50">
            <div className="flex gap-2">
              <input type="text" value={newPromise} onChange={(e) => setNewPromise(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddPromise()}
                placeholder="New promise..." disabled={isAdding}
                className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground/50 focus:outline-none focus:border-primary text-xs sm:text-sm disabled:opacity-60" />
              <button onClick={handleAddPromise} disabled={!newPromise.trim() || isAdding}
                className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {isLoading ? (
              <div className="flex items-center justify-center py-6 gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-primary animate-pulse">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                <span className="text-xs text-muted-foreground">Loading...</span>
              </div>
            ) : promises.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-4">No promises yet</p>
            ) : (
              promises.map((promise) => (
                <div key={promise.id} className="flex items-start gap-2 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group">
                  <button onClick={() => onToggle(promise.id)}
                    className="flex-shrink-0 mt-1 w-5 h-5 rounded border border-primary flex items-center justify-center hover:bg-primary/10 transition-all">
                    {promise.completed && <Check className="w-3 h-3 text-primary" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs leading-snug transition-all ${promise.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
                      {promise.text}
                    </p>
                  </div>
                  {promise.isCustom && (
                    <button onClick={() => onDelete(promise.id)}
                      className="flex-shrink-0 p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-all opacity-0 group-hover:opacity-100">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  )
}