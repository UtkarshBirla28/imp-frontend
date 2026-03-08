"use client"

import { useState } from "react"
import { ProposalSection } from "@/components/proposal-section"
import { HeartfeltMessage } from "@/components/heartfelt-message"
import { PromiseTodoSetup } from "@/components/promise-todo-setup"
import { DragDropPlanner } from "@/components/drag-drop-planner"
import { PromiseTodoSidebar } from "@/components/promise-todo-sidebar"
import { FloatingHearts } from "@/components/floating-hearts"
import { useAppState } from "@/hooks/useAppState"
import { usePromises } from "@/hooks/usePromises"

export default function Home() {
  const { accepted, isCheckingState, handleAccept } = useAppState()
  const { promises, isLoading: promisesLoading, error: promisesError, handleAdd, handleToggle, handleDelete } = usePromises()

  const [currentPage, setCurrentPage] = useState<"heartfelt" | "promises" | "planner">("heartfelt")
  const [heartfeltMessage, setHeartfeltMessage] = useState("")

  if (isCheckingState) {
    return (
      <main className="relative min-h-dvh overflow-x-hidden bg-background flex items-center justify-center">
        <FloatingHearts />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-primary animate-pulse">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <p className="text-sm text-muted-foreground">Loading our plans...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-background">
      <FloatingHearts />

      {!accepted ? (
        <ProposalSection onAccept={handleAccept} />
      ) : (
        <>
          {currentPage === "heartfelt" && (
            <HeartfeltMessage onNext={(msg) => { setHeartfeltMessage(msg); setCurrentPage("promises"); }} />
          )}

          {currentPage === "promises" && (
            <PromiseTodoSetup
              promises={promises}
              isLoading={promisesLoading}
              error={promisesError}
              onAdd={handleAdd}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onNext={() => setCurrentPage("planner")}
            />
          )}

          {currentPage === "planner" && (
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-6 px-4 sm:px-6 py-8 sm:py-12 max-w-7xl mx-auto"
              style={{ animation: "fadeScaleIn 0.8s ease-out forwards" }}>
              <div className="hidden lg:block">
                <PromiseTodoSidebar promises={promises} isLoading={promisesLoading} error={promisesError}
                  onAdd={handleAdd} onToggle={handleToggle} onDelete={handleDelete} />
              </div>
              <div className="lg:hidden mb-6">
                <PromiseTodoSidebar promises={promises} isLoading={promisesLoading} error={promisesError}
                  onAdd={handleAdd} onToggle={handleToggle} onDelete={handleDelete} />
              </div>
              <div className="lg:col-span-3">
                <DragDropPlanner />
              </div>
            </div>
          )}
        </>
      )}

      <style>{`
        @keyframes fadeScaleIn { from { opacity:0; transform:scale(0.95) translateY(20px); } to { opacity:1; transform:scale(1) translateY(0); } }
        .scrollbar-hide { -ms-overflow-style:none; scrollbar-width:none; }
        .scrollbar-hide::-webkit-scrollbar { display:none; }
      `}</style>
    </main>
  )
}