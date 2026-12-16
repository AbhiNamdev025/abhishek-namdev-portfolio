import * as React from "react"

export function LinkIcon({ href, label }: { href: string; label: string }) {
  const s = (href + " " + label).toLowerCase()
  const p = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    style: { flexShrink: 0 } as React.CSSProperties,
    "aria-hidden": true as const,
  }
  if (s.includes("mailto:") || s.includes("email"))
    return (
      <svg {...p}>
        <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 4 8 5 8-5V6l-8 5-8-5v2Z" />
      </svg>
    )
  if (s.includes("github"))
    return (
      <svg {...p}>
        <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.96c.85 0 1.7.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
      </svg>
    )
  if (s.includes("linkedin"))
    return (
      <svg {...p}>
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    )
  if (s.includes("wa.me") || s.includes("whatsapp"))
    return (
      <svg {...p}>
        <path d="M12.03 2C6.5 2 2 6.46 2 11.96c0 1.98.58 3.91 1.68 5.56L2.5 22l4.62-1.15a10.04 10.04 0 0 0 4.91 1.28h.01c5.52 0 10.02-4.46 10.02-9.96C22.06 6.46 17.56 2 12.03 2Zm5.84 14.12c-.25.7-1.45 1.34-2 1.41-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.91-4.26-5.06-4.46-.15-.2-1.21-1.6-1.21-3.05 0-1.45.76-2.17 1.03-2.47.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.13.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.08.12.08.7-.17 1.4Z" />
      </svg>
    )
  if (s.includes("drive.google"))
    return (
      <svg {...p}>
        <path d="M7.71 3.5 1.15 15l3.43 6 6.55-11.5L7.71 3.5Zm1.14 0 6.86 12h6.85L15.7 3.5H8.85Zm3.43 13-3.43 5h12l3.43-5h-12Z" />
      </svg>
    )
  if (s.includes("instagram"))
    return (
      <svg {...p}>
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
      </svg>
    )
  if (s.includes("youtube"))
    return (
      <svg {...p}>
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.2 28.9 28.9 0 0 0 2 12a28.9 28.9 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.9 28.9 0 0 0 22 12a28.9 28.9 0 0 0-.42-4.81ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
      </svg>
    )
  return (
    <svg {...p}>
      <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7Z" />
    </svg>
  )
}

export function FigmaMark() {
  return (
    <svg viewBox="0 0 24 36" width="26" height="34" aria-hidden="true">
      <path d="M6 0h6v12H6a6 6 0 0 1 0-12Z" fill="#F24E1E" />
      <path d="M12 0h6a6 6 0 0 1 0 12h-6V0Z" fill="#FF7262" />
      <path d="M12 12h6a6 6 0 1 1-6 6v-6Z" fill="#1ABCFE" />
      <path d="M6 24h6v6a6 6 0 1 1-6-6Z" fill="#0ACF83" />
      <path d="M6 12h6v12H6a6 6 0 0 1 0-12Z" fill="#A259FF" />
    </svg>
  )
}

export function TechMark({ mark }: { mark: string }) {
  if (mark === "figma") return <FigmaMark />
  if (mark === "mongodb")
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true">
        <path d="M12.4 2.2c-.2-.3-.6-.3-.8 0C9.7 4.7 6.8 8.3 6.8 12.6c0 3.7 2.2 6.6 4.7 7.8v1.4c0 .3.2.5.5.5s.5-.2.5-.5v-1.4c2.5-1.2 4.7-4.1 4.7-7.8 0-4.3-2.9-7.9-4.8-10.4Zm-.4 16.5V7.1c.1 0 3.5 3.3 3.5 6.4 0 2.5-1.4 4.4-3.5 5.2Z" />
      </svg>
    )
  if (mark === "react")
    return (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    )
  if (mark === "node")
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z" />
        <text x="12" y="14.5" textAnchor="middle" fill="currentColor" stroke="none" fontSize="6.8" fontWeight="700" fontFamily="sans-serif">
          JS
        </text>
      </svg>
    )
  if (mark === "express")
    return (
      <svg viewBox="0 0 32 24" width="34" height="26" fill="none" aria-hidden="true">
        <text x="16" y="17" textAnchor="middle" fill="currentColor" fontSize="14.5" fontWeight="600" letterSpacing="-0.5" fontFamily="ui-sans-serif, system-ui, sans-serif">
          ex
        </text>
      </svg>
    )
  if (mark === "typescript")
    return (
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" aria-hidden="true">
        <text x="19" y="19" textAnchor="end" fill="currentColor" fontSize="13.5" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
          TS
        </text>
      </svg>
    )
  if (mark === "flutter")
    return (
      <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
        <path d="M14.3 2 4 12.3l3.2 3.2L20.7 2h-6.4Zm0 9.6-5.4 5.4 5.4 5.4h6.4l-5.4-5.4 5.4-5.4h-6.4Z" />
      </svg>
    )
  if (mark === "claude")
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true">
        <path d="M12.9 3.6c-.4-.1-.8.2-.9.6l-.9 4.7-2.7-4.1c-.3-.4-.8-.5-1.2-.2-.4.3-.5.8-.2 1.2l2.9 4-4.2-2.6c-.4-.2-.9-.1-1.2.3-.2.4-.1.9.3 1.2l4.3 2.4-4.8-.1c-.5 0-.8.3-.8.8 0 .4.3.8.8.8l4.7.2-4.1 2.5c-.4.2-.5.8-.3 1.2.2.4.8.5 1.2.3l4-2.5-2.1 4.3c-.2.4 0 .9.4 1.1.4.2.9 0 1.1-.4l2-4.2.4 4.6c0 .5.4.8.9.8.4 0 .8-.4.8-.9l-.4-4.6 2.8 3.9c.3.4.8.4 1.2.2.4-.3.4-.8.2-1.2l-2.9-3.9 4.1 2.4c.4.2.9.1 1.1-.3.2-.4.1-.9-.3-1.1l-4.2-2.3 4.8.3c.5 0 .8-.3.9-.8 0-.4-.3-.8-.8-.9l-4.8-.3 4.4-1.5c.4-.1.7-.6.5-1-.1-.4-.6-.7-1-.5l-4.3 1.5 3.1-3.6c.3-.3.3-.9-.1-1.2-.3-.3-.9-.3-1.2.1l-3 3.7.8-4.7c.1-.4-.2-.8-.6-.9Z" />
      </svg>
    )
  if (mark === "codex")
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
        <defs>
          <linearGradient id="codex-cloud" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#a5b4fc" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>
        <path
          fill="url(#codex-cloud)"
          d="M11.6 3.5a4.1 4.1 0 0 1 3.7 2.2 3.8 3.8 0 0 1 4.4 2.4 3.6 3.6 0 0 1 .2 5.4 3.8 3.8 0 0 1-3.4 5.2 4.2 4.2 0 0 1-4.8 1.6 4.1 4.1 0 0 1-5.8-1.3 3.9 3.9 0 0 1-2.8-5.1 3.7 3.7 0 0 1 1.6-5.2 4.1 4.1 0 0 1 3.6-4.1 4 4 0 0 1 3.3-1.1Z"
        />
        <path d="M7.6 9.6 10.1 12l-2.5 2.4M12 14.5h4.2" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  if (mark === "ai")
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
        <path
          d="M12.2 5H6.5A2.5 2.5 0 0 0 4 7.5v10A2.5 2.5 0 0 0 6.5 20h10a2.5 2.5 0 0 0 2.5-2.5v-4.7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <text x="11.2" y="15.3" textAnchor="middle" fill="currentColor" fontSize="7.6" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
          AI
        </text>
        <path
          fill="currentColor"
          d="M16.2 2.2 17 4.4l2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Zm3.9 1.6.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5.5-1.3Zm-1.4 3.8.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7Z"
        />
      </svg>
    )
  return <>{mark}</>
}
