'use client'

import { useState, useEffect } from 'react'

interface CountdownTimerProps {
  initialSeconds?: number
}

export default function CountdownTimer({ initialSeconds = 4473 }: CountdownTimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (seconds <= 0) return
    const interval = setInterval(() => {
      setSeconds(s => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  if (!mounted) return <span className="font-headline font-black text-tertiary text-2xl tracking-widest">00 : 00 : 00</span>

  const h = Math.floor(seconds / 3600).toString().padStart(2, '0')
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')

  return (
    <span className="font-headline font-black text-tertiary text-2xl tracking-widest tabular-nums">
      {h} : {m} : {s}
    </span>
  )
}
