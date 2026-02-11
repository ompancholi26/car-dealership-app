export function ShreejiLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer circle */}
      <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="2" />
      {/* Car body */}
      <path
        d="M8 24.5h24v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2Z"
        fill="currentColor"
      />
      <path
        d="M10.5 24.5l2.5-6a1 1 0 0 1 .9-.6h12.2a1 1 0 0 1 .9.6l2.5 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.15"
      />
      {/* Roof */}
      <path
        d="M14.5 17.9l1.5-4a1 1 0 0 1 .9-.6h6.2a1 1 0 0 1 .9.6l1.5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Windows */}
      <path
        d="M15.8 14.8L14.8 17.9h4.7v-3.7h-2.9a.6.6 0 0 0-.55.35Z"
        fill="currentColor"
        fillOpacity="0.3"
      />
      <path
        d="M24.2 14.8L25.2 17.9h-4.7v-3.7h2.9a.6.6 0 0 1 .55.35Z"
        fill="currentColor"
        fillOpacity="0.3"
      />
      {/* Wheels */}
      <circle cx="14" cy="27" r="2.5" fill="currentColor" />
      <circle cx="14" cy="27" r="1" fill="hsl(var(--background))" />
      <circle cx="26" cy="27" r="2.5" fill="currentColor" />
      <circle cx="26" cy="27" r="1" fill="hsl(var(--background))" />
      {/* Headlights accent */}
      <rect x="29" y="22" width="2.5" height="1.5" rx="0.5" fill="hsl(var(--accent))" />
      <rect x="8.5" y="22" width="2.5" height="1.5" rx="0.5" fill="hsl(var(--accent))" />
    </svg>
  )
}
