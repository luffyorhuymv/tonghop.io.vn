'use client'

import { useEffect } from 'react'

interface ViewTrackerProps {
  postId: string
}

export default function ViewTracker({ postId }: ViewTrackerProps) {
  useEffect(() => {
    const trackView = async () => {
      try {
        await fetch('/api/views', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ postId }),
        })
      } catch (error) {
        console.error('Failed to track view:', error)
      }
    }

    // Track view after 3 seconds (user actually reading)
    const timer = setTimeout(trackView, 3000)
    return () => clearTimeout(timer)
  }, [postId])

  return null
}
