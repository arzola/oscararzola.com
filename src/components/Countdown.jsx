import { useEffect, useState } from 'react'

const twoDigits = (n) => String(n).padStart(2, '0')

export default function Countdown() {
  const [seconds, setSeconds] = useState(90)
  const expired = seconds === 0

  useEffect(() => {
    if (expired) return
    const interval = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(interval)
  }, [expired])

  return (
    <div className="countdown-timer">
      {expired ? (
        <span>Offer expired. Just kidding, it&apos;s a website.</span>
      ) : (
        <>
          <span className="text-xs uppercase tracking-wider">Offer expires in:</span>
          <span className="countdown-time">
            {twoDigits(Math.floor(seconds / 60))}:{twoDigits(seconds % 60)}
          </span>
        </>
      )}
    </div>
  )
}
