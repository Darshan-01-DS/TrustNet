import { useState } from 'react'

export function useAISuggest() {
  const [suggestion, setSuggestion] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const getSuggestion = (context: string) => {
    setLoading(true)
    setTimeout(() => {
      setSuggestion('Based on your profile and current trust score, completing face verification and getting 2 more endorsements would boost your score to 92+.')
      setLoading(false)
    }, 1000)
  }

  return { suggestion, loading, getSuggestion }
}
