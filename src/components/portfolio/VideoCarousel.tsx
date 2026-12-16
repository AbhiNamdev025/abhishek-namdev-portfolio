import * as React from "react"

export function VideoScreen({
  src,
  onEnded,
}: {
  src: string
  onEnded?: () => void
  accent?: string
  name?: string
  tagline?: string
}) {
  const [muted, setMuted] = React.useState(true)
  const [err, setErr] = React.useState<string | null>(null)
  const vRef = React.useRef<HTMLVideoElement>(null)

  React.useEffect(() => {
    setErr(null)
    if (vRef.current) {
      vRef.current.defaultMuted = true
      vRef.current.muted = muted
      vRef.current.load()
      vRef.current.play().catch(() => {})
    }
  }, [src])

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    const next = !muted
    setMuted(next)
    if (vRef.current) {
      vRef.current.muted = next
      vRef.current.play().catch(() => {})
    }
  }

  return (
    <div
      className="mgn-screen"
      style={{
        background: "#08090c",
        borderRadius: "20px",
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
    >
      <video
        key={src}
        ref={vRef}
        src={src}
        autoPlay
        muted={muted}
        playsInline
        preload="auto"
        onEnded={onEnded}
        onError={(e) => {
          const code = e.currentTarget.error?.code
          setErr(`Video cannot be decoded by browser (code ${code || "unknown"}).`)
        }}
        controls
        style={{ objectFit: "contain", width: "100%", height: "100%", display: "block" }}
      />
      {err && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            padding: "18px",
            textAlign: "center",
            color: "#fff",
            fontSize: "12px",
            background: "rgba(0,0,0,.78)",
            zIndex: 4,
          }}
        >
          <div>
            <div style={{ marginBottom: "8px", opacity: 0.85 }}>{err}</div>
            <a href={src} target="_blank" rel="noreferrer" style={{ color: "var(--mgn-pen)", textDecoration: "underline" }}>
              Open video file ↗
            </a>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute video" : "Mute video"}
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          zIndex: 3,
          padding: "6px 12px",
          borderRadius: "999px",
          background: "rgba(18,18,22,.82)",
          border: "1px solid rgba(255,255,255,.3)",
          color: "#fff",
          fontSize: "12px",
          lineHeight: 1.2,
          fontWeight: 600,
          backdropFilter: "blur(6px)",
        }}
      >
        {muted ? "🔇 Sound" : "🔊 On"}
      </button>
    </div>
  )
}

export function VideoCarousel({ videos, driveHref }: { videos: string[]; driveHref?: string; driveLabel?: string }) {
  const [idx, setIdx] = React.useState(0)
  const total = videos.length
  const next = () => setIdx((i) => (i + 1) % total)
  const prev = () => setIdx((i) => (i - 1 + total) % total)
  const arrowStyle: React.CSSProperties = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    border: "1px solid var(--rule)",
    background: "color-mix(in oklab, var(--fg) 8%, transparent)",
    display: "grid",
    placeItems: "center",
    fontSize: "20px",
    lineHeight: 1,
    flexShrink: 0,
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", width: "100%" }}>
        {total > 1 && (
          <button type="button" onClick={prev} aria-label="Previous video" style={arrowStyle}>
            ‹
          </button>
        )}
        <div
          style={{
            width: "min(300px, 100%)",
            aspectRatio: "9 / 16",
            borderRadius: "24px",
            overflow: "hidden",
            border: "3px solid #22242a",
            background: "#08090c",
            boxShadow: "0 20px 44px rgba(0,0,0,.38)",
            position: "relative",
          }}
        >
          <VideoScreen src={videos[idx]} onEnded={total > 1 ? next : undefined} />
        </div>
        {total > 1 && (
          <button type="button" onClick={next} aria-label="Next video" style={arrowStyle}>
            ›
          </button>
        )}
      </div>
      {driveHref && (
        <a
          href={driveHref}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 20px",
            borderRadius: "999px",
            background: "var(--mgn-pen)",
            color: "#fff",
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: ".01em",
            boxShadow: "0 8px 22px rgba(0,0,0,.22)",
          }}
        >
          View More Videos ↗
        </a>
      )}
    </div>
  )
}
