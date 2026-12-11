// Local stroke icon set — no icon dependency, no emoji.
import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = ({ size = 20, ...props }: IconProps): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
  ...props,
})

export const IconCode = (p: IconProps) => (
  <svg {...base(p)}><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
)

export const IconServer = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="4" width="18" height="6" rx="2" />
    <rect x="3" y="14" width="18" height="6" rx="2" />
    <path d="M7 7h.01M7 17h.01" />
  </svg>
)

export const IconDatabase = (p: IconProps) => (
  <svg {...base(p)}>
    <ellipse cx="12" cy="5" rx="8" ry="3" />
    <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
    <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
  </svg>
)

export const IconBrain = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8V15a3 3 0 0 0 4 2.8M15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8V15a3 3 0 0 1-4 2.8" />
    <path d="M9 4v16M15 4v16M9 9h3M12 9h3M9 14h3M12 14h3" />
  </svg>
)

export const IconTool = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.9-.6-.6-2.9z" />
  </svg>
)

export const IconGithub = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3M15 21v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7A5.2 5.2 0 0 0 18.8 4a4.8 4.8 0 0 0-.1-3.5S17.4 0 15 1.8a12.4 12.4 0 0 0-6 0C6.6 0 5.3.5 5.3.5A4.8 4.8 0 0 0 5.2 4a5.2 5.2 0 0 0-1.4 3.8c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.6V21" transform="translate(0 1)" />
  </svg>
)

export const IconLinkedIn = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 9v11M6 5.5v.01M11 20v-7a3 3 0 0 1 6 0v7M11 9v11" />
  </svg>
)

export const IconArrow = (p: IconProps) => (
  <svg {...base(p)}><path d="M5 12h14m0 0-5-5m5 5-5 5" /></svg>
)

export const IconExternal = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M14 4h6v6M20 4l-9 9" />
    <path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
  </svg>
)

export const IconMenu = (p: IconProps) => (
  <svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
)

export const IconClose = (p: IconProps) => (
  <svg {...base(p)}><path d="M6 6 18 18M18 6 6 18" /></svg>
)

export const IconCheck = (p: IconProps) => (
  <svg {...base(p)}><path d="m5 12 4 4L19 6" /></svg>
)

export const IconSpark = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

export const IconExpand = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
)

export const skillIcon = {
  code: IconCode,
  server: IconServer,
  database: IconDatabase,
  brain: IconBrain,
  tool: IconTool,
}
