type IconProps = { className?: string }

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.8.55A11.5 11.5 0 0 0 23.5 12A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function TelegramIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.94 4.3 18.9 19.1c-.23 1.02-.84 1.27-1.7.79l-4.7-3.46-2.27 2.18c-.25.25-.46.46-.94.46l.33-4.75 8.63-7.8c.38-.33-.08-.52-.58-.19L6.9 13.3l-4.6-1.44c-1-.31-1.02-1 .21-1.47l17.98-6.93c.83-.3 1.56.2 1.45 1.84Z" />
    </svg>
  )
}

export function FirefoxIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.7 8.1c-.2-.5-.5-1-.8-1.5a7 7 0 0 0-1.4-2.1l-.3 1.6c-.2.9-.6 1.8-1.2 2.5.2-1.4-.1-2.6-.7-3.6-.8-1.4-2-2.3-2.9-2.9-1.1-.7-2-1-2.2-1l-.1.1c.9 1 1.5 2.1 1.6 3.2.2 1.6-.4 3-1.5 4.3-1.3 1.6-2.4 3-2.4 5 0 1 .4 2 1.1 2.8-1.5-.4-2.7-1.3-3.5-2.5.6 2.6 2.6 4.7 5.2 5.3-.9-.9-1.5-2.1-1.5-3.4 0-1.4.7-2.3 1.9-3.6 1-1 1.9-2.3 2.2-3.8.2.6.4 1.2.4 1.9 0 .5-.1 1-.2 1.5.8-.6 1.4-1.4 1.8-2.3.5-1.1.7-2.3.4-3.5.4.5.8 1.1 1 1.8.3.9.4 1.9.2 2.9.3-.5.5-1.1.6-1.7.2-1.1 0-2.3-.3-3.4Z" />
      <path d="M12 22a9.7 9.7 0 0 1-3.7-.7c2.2-.2 3.9-1.2 4.9-2.6.9-1.3 1.2-2.9.7-4.3 1 .5 1.7 1.4 2 2.5.2.7.2 1.4 0 2.1 2.2-1.3 3.4-3.4 3.4-5.6 0-.5 0-1-.1-1.5 1.1 1.4 1.7 3.1 1.7 4.9C20.9 19.6 17 22 12 22Z" opacity=".55" />
    </svg>
  )
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z" />
    </svg>
  )
}

export function ForkIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <circle cx="6" cy="5" r="2.4" />
      <circle cx="18" cy="5" r="2.4" />
      <circle cx="12" cy="19" r="2.4" />
      <path d="M6 7.4v2.1a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7.4M12 12.5v4.1" />
    </svg>
  )
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <circle cx="11" cy="11" r="6.4" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  )
}

export function SunIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6" />
    </svg>
  )
}

export function MoonIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M20.5 14.4A8.6 8.6 0 0 1 9.6 3.5a8.7 8.7 0 1 0 10.9 10.9Z" />
    </svg>
  )
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  )
}

export function ArrowUp({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  )
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function ExtensionsIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M9 3h4.5a1.8 1.8 0 0 1 1.8 1.8V7a2 2 0 1 0 0 4v2.2A1.8 1.8 0 0 1 13.5 15H11a2 2 0 1 0-4 0H4.8A1.8 1.8 0 0 1 3 13.2V9.8h1.7a2 2 0 1 0 0-4H3V5.8A1.8 1.8 0 0 1 4.8 4H9V3Z" />
    </svg>
  )
}

export function PythonIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M12 3.5c-2.6 0-4.2.6-4.2 2.4v2.4h4.4v.9H6.3c-1.8 0-3 1.2-3 3.6s1 3.7 2.7 3.7h1.5v-2.3c0-1.8 1.4-3.1 3.2-3.1h3.6c1.6 0 2.7-1.1 2.7-2.6V5.9c0-1.8-1.4-2.4-4-2.4Z" />
      <path d="M12 20.5c2.6 0 4.2-.6 4.2-2.4v-2.4H11.8v-.9h5.9c1.8 0 3-1.2 3-3.6s-1-3.7-2.7-3.7h-1.5v2.3c0 1.8-1.4 3.1-3.2 3.1H9.7c-1.6 0-2.7 1.1-2.7 2.6v2.6c0 1.8 1.4 2.4 4 2.4Z" opacity=".7" />
    </svg>
  )
}

export function PenIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M16.5 3.8a2 2 0 0 1 2.8 2.8L8.4 17.6l-3.8 1 1-3.8L16.5 3.8Z" />
      <path d="m14.7 5.6 3.4 3.4" />
    </svg>
  )
}

export function CodeIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="m8 8-4.5 4L8 16M16 8l4.5 4L16 16M13.5 5l-3 14" />
    </svg>
  )
}

export function AlertIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M12 3.5 21 19.5H3L12 3.5Z" />
      <path d="M12 9v4.2M12 16.6v.2" />
    </svg>
  )
}

export function ExternalIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M14 4h6v6M20 4 10 14M18 14.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7.5A1.5 1.5 0 0 1 5 6h4.5" />
    </svg>
  )
}
