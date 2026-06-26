const sections = [
  {
    eyebrow: 'Intro',
    title: 'A studio that moves\nin three dimensions',
    body: 'Scroll to move through the work. Every panel sits at its own depth — closer pieces are recent, further ones are archive.',
    align: 'left',
  },
  {
    eyebrow: 'Process',
    title: 'Depth is\nthe story',
    body: 'Each project gets its own plane in space. The camera travels through them the way you would walk through a gallery.',
    align: 'right',
  },
  {
    eyebrow: 'Craft',
    title: 'Built frame\nby frame',
    body: 'Replace the placeholder panels with your own work — the scene handles the depth, rotation, and lighting automatically.',
    align: 'left',
  },
  {
    eyebrow: 'Contact',
    title: "Let's build\nsomething",
    body: "Reached the end of the flow. This is where a contact form or call-to-action would live.",
    align: 'right',
  },
]

function Section({ data, index }) {
  const isRight = data.align === 'right'
  return (
    <section
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isRight ? 'flex-end' : 'flex-start',
        padding: '0 8vw',
      }}
    >
      <div style={{ maxWidth: 440, textAlign: isRight ? 'right' : 'left' }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
            marginBottom: 18,
            fontWeight: 600,
          }}
        >
          {String(index + 1).padStart(2, '0')} — {data.eyebrow}
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 5vw, 56px)',
            lineHeight: 1.05,
            fontWeight: 700,
            whiteSpace: 'pre-line',
            marginBottom: 22,
          }}
        >
          {data.title}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 16,
            lineHeight: 1.7,
            color: 'var(--color-text-dim)',
            maxWidth: 380,
            marginLeft: isRight ? 'auto' : 0,
          }}
        >
          {data.body}
        </p>
      </div>
    </section>
  )
}

export default function ContentSections() {
  return (
    <div style={{ position: 'relative', zIndex: 2, pointerEvents: 'none' }}>
      {sections.map((s, i) => (
        <Section key={i} data={s} index={i} />
      ))}
    </div>
  )
}
