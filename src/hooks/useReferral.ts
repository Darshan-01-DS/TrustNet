import { useState } from 'react'

export function useReferral() {
  const [referralCode] = useState('TRUSTNET-ARJUN-2026')
  const [referralCount] = useState(29)
  const [copied, setCopied] = useState(false)

  const copyLink = () => {
    navigator.clipboard.writeText(`https://trustnet.app/join?ref=${referralCode}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return { referralCode, referralCount, copied, copyLink }
}
