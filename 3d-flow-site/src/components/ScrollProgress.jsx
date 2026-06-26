import { useEffect, useState } from 'react'

export default function ScrollProgress({ scrollRef }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf
    const tick = () => {
      setProgress(scrollRef.current)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [scrollRef])

  return (
    <div
      style={{
        position: 'fixed',
        right: '4vw',
        top: '50%',
        transform: 'translateY(-50%)',
        width: 2,
        height: 160,
        background: 'var(--color-line)',
        zIndex: 10,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: `${Math.min(100, Math.max(0, progress * 100))}%`,
          background: 'var(--color-accent)',
          transition: 'height 0.05s linear',
        }}
      />
    </div>
  )
}
