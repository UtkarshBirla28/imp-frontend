'use client'

import { useState } from 'react'
import { Restaurant } from '@/lib/types'
import { X } from 'lucide-react'

interface RestaurantFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (restaurant: Restaurant) => void
}

export function RestaurantFormModal({
  isOpen,
  onClose,
  onSubmit,
}: RestaurantFormModalProps) {
  const [name, setName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || isSubmitting) return
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      const restaurant: Restaurant = {
        id: crypto.randomUUID(),
        name: name.trim(),
        cuisine: 'Ektas Special',
        image: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=400&h=300&fit=crop',
        isCustom: true,
      }
      await onSubmit(restaurant)
      setName("")
      onClose()
    } catch (err) {
      console.error("[RestaurantFormModal] Failed to create restaurant:", err)
      setSubmitError("Failed to create restaurant. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setSubmitError(null)
    setName("")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-lg max-w-md w-full p-8 relative animate-in fade-in zoom-in-95 duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-muted rounded-full transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        <h2 className="text-2xl font-serif text-foreground mb-2">
          Create Your Restaurant
        </h2>
        <p className="text-muted-foreground text-sm mb-6">
          Add a special restaurant for your date
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Restaurant Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Dhaniskal, Spice Route..."
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground placeholder-muted-foreground"
              disabled={isSubmitting}
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Cuisine
            </label>
            <div className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium">
              Indian
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              All custom restaurants are tagged as Indian cuisine
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Image
            </label>
            <div className="w-full h-32 rounded-lg overflow-hidden border border-border">
              <img
                src="/indian-food-default.jpg"
                alt="Indian food default"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Default Indian food image for all custom restaurants
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim() || isSubmitting}
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 font-medium"
            >
              {isSubmitting ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
