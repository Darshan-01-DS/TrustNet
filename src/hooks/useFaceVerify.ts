'use client'

import { useEffect, useCallback } from 'react'
import { useVerifyStore } from '@/store/verifyStore'

export function useFaceVerify() {
  const { status, progress, currentPromptIndex, setStatus, setProgress, nextPrompt, reset } = useVerifyStore()

  const startVerification = useCallback(() => {
    reset()
    setStatus('scanning')
    
    let prog = 0
    const interval = setInterval(() => {
      prog += 2
      setProgress(Math.min(prog, 100))
      if (prog >= 100) {
        clearInterval(interval)
        setStatus('success')
      }
    }, 80)

    return () => clearInterval(interval)
  }, [reset, setStatus, setProgress])

  useEffect(() => {
    if (status === 'scanning') {
      const promptInterval = setInterval(() => {
        nextPrompt()
      }, 3000)
      return () => clearInterval(promptInterval)
    }
  }, [status, nextPrompt])

  return { status, progress, currentPromptIndex, startVerification, reset }
}
