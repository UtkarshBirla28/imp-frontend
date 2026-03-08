# Drag and Drop Issue - FIXED

## The Problem
Some restaurants couldn't be dragged to dates. Once a restaurant was assigned to any date, it became disabled everywhere and couldn't be dragged again.

## Root Cause
In `RestaurantCard`, the draggable was set with `disabled: isAssigned`. This meant:
- If Restaurant A was assigned to Date 1, it was marked as assigned
- The `isAssigned` flag would be true for Restaurant A
- The draggable would be disabled
- You couldn't drag Restaurant A anymore, not even to a different date

## The Solution
1. **Removed the disable condition** - Changed `disabled: isAssigned` to `disabled: false`
2. **Allow reassignment** - Now any restaurant can be dragged to any date, and if it's already on another date, it gets replaced there
3. **Updated visual feedback** - Instead of showing "Assigned" overlay that made it look disabled, assigned restaurants now show with a rose ring border and slight opacity (60%) to indicate they're already in use

## What Changed
- `components/restaurant-card.tsx`:
  - Removed `disabled: isAssigned` - now always draggable
  - Changed assigned restaurant styling from grayscale+opacity-40+overlay to ring-2 ring-primary+opacity-60
  - Removed the "Assigned" overlay badge

## Result
All restaurants (default and custom) can now be dragged to any date. You can:
- Drag a restaurant to multiple dates
- Move a restaurant from one date to another
- Reassign dates freely without restrictions

The visual styling shows which restaurants are already assigned (rose ring), but doesn't prevent you from using them.
