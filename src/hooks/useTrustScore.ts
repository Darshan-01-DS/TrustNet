import { useState, useEffect } from 'react'

export function useTrustScore(initialScore: number = 0) {
  const [score, setScore] = useState(initialScore)
  const [loading, setLoading] = useState(false)

  const refresh = () => {
    setLoading(true)
    setTimeout(() => {
      setScore(initialScore)
      setLoading(false)
    }, 500)
  }

  return { score, loading, refresh }
}
