import { useEffect, useRef } from 'react'
import Scene3D from './components/Scene3D'
import ContentSections from './components/ContentSections'
import Header from './components/Header'
import ScrollProgress from './components/ScrollProgress'

const SECTION_COUNT = 4

export default function App() {
  const scrollRef = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight
      const raw = maxScroll > 0 ? window.scrollY / maxScroll : 0
      scrollRef.current = Math.min(1, Math.max(0, raw))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Header />
      <ScrollProgress scrollRef={scrollRef} />

      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          zIndex: 1,
        }}
      >
        <Scene3D scrollRef={scrollRef} />
      </div>

      <main style={{ position: 'relative', height: `${SECTION_COUNT * 100}vh` }}>
        <ContentSections />
      </main>
    </>
  )
}
