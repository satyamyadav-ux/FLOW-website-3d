export default function Header() {
  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '28px 8vw',
        zIndex: 10,
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: '0.02em',
        }}
      >
        FLOW.
      </span>
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--color-text-dim)',
          letterSpacing: '0.08em',
        }}
      >
        SCROLL TO EXPLORE
      </span>
    </header>
  )
}
