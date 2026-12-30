// Lightweight line-icon system (24x24, stroke = currentColor).
// Usage: <Icon name="shield-check" size={22} />

const FILLED = new Set(['star', 'quote'])

const ICONS = {
  'shield': <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  'shield-check': (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  'globe': (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </>
  ),
  'building': (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16" />
      <path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1" />
    </>
  ),
  'users': (
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  'heart-pulse': (
    <>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
      <path d="M3.5 12h3l2-3 2 5 1.5-2h4.5" />
    </>
  ),
  'car': (
    <>
      <path d="M3 12l1.6-4.5A2 2 0 0 1 6.5 6h11a2 2 0 0 1 1.9 1.5L21 12v5a1 1 0 0 1-1 1h-1.5M3 12v5a1 1 0 0 0 1 1h1.5M3 12h18" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
    </>
  ),
  'home': <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />,
  'plane': (
    <path d="M17.8 19.2 16 11l3.5-3.5c1.5-1.5 2-3.4 1.5-4-.6-.5-2.5 0-4 1.5L13.5 8.5 5 6.5c-.4-.1-.8.1-1 .5l-.2.4c-.2.4-.1.9.3 1.2L9 12l-2 3H4.5l-1 1 3 1.8L8.3 21l1-1V17.5l3-2 3.3 4.6c.3.4.8.5 1.2.3l.5-.2c.4-.2.6-.6.5-1z" />
  ),
  'umbrella': (
    <>
      <path d="M23 12a11.05 11.05 0 0 0-22 0z" />
      <path d="M12 12v7a3 3 0 0 1-6 0" />
    </>
  ),
  'briefcase': (
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <path d="M2 12h20" />
    </>
  ),
  'lock': (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  'ship': (
    <>
      <path d="M3 16l1.5-5h15L21 16" />
      <path d="M12 4v7M5 11l7-3 7 3" />
      <path d="M3 16c1.5 1.5 3 2 4.5 2s3-.5 4.5-2 3-2 4.5-2 3 .5 4.5 2" />
    </>
  ),
  'flame': (
    <path d="M12 22a7 7 0 0 0 7-7c0-3.500-2-5.500-3.500-7.500C14 5.500 13.500 4 13.500 2 10 4 8.500 7 9 10.500 7.800 10 7.200 9 7 8c-1.300 1.800-2 4-2 7a7 7 0 0 0 7 7zM12 22a3 3 0 0 0 3-3c0-1.800-1.500-2.800-3-4.500-1.500 1.700-3 2.700-3 4.500a3 3 0 0 0 3 3z" />
  ),
  'graduation': (
    <>
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5M22 10v6" />
    </>
  ),
  'wallet': (
    <>
      <path d="M3 7h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
      <path d="M3 7l2-3h11l2 3M17 13h.5" />
    </>
  ),
  'scale': (
    <>
      <path d="M12 3v18M8 21h8" />
      <path d="M7 7h10M7 7 4 14a3 3 0 0 0 6 0L7 7zM17 7l-3 7a3 3 0 0 0 6 0l-3-7z" />
    </>
  ),
  'activity': <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  'award': (
    <>
      <circle cx="12" cy="8" r="6" />
      <path d="M8.5 13 7 22l5-3 5 3-1.5-9" />
    </>
  ),
  'clock': (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  'phone': (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  ),
  'mail': (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
  'map-pin': (
    <>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  'chat': (
    <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5z" />
  ),
  'robot': (
    <>
      <path d="M12 8V5" />
      <circle cx="12" cy="3.4" r="1.4" />
      <rect x="4" y="8" width="16" height="12" rx="3.5" />
      <path d="M2 13v3M22 13v3" />
      <circle cx="9" cy="14" r="1.15" />
      <circle cx="15" cy="14" r="1.15" />
      <path d="M9.5 17.5h5" />
    </>
  ),
  'headset': (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2v-2zM20 14a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2v-2z" />
      <path d="M18 18a4 4 0 0 1-4 3h-2" />
    </>
  ),
  'check': <path d="M20 6 9 17l-5-5" />,
  'check-circle': (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-4.5" />
    </>
  ),
  'whatsapp': (
    <>
      <path d="M3 21l1.7-5A8.900 8.900 0 1 1 8.100 19.300z" />
      <path d="M8.600 8.200c-.5 3.600 3.600 7.700 7.200 7.200l.6-1.900-2.200-1.100-1 1c-1.200-.4-2.200-1.400-2.600-2.600l1-1-1.100-2.200z" />
    </>
  ),
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  'menu': <path d="M4 7h16M4 12h16M4 17h16" />,
  'close': <path d="M6 6l12 12M18 6 6 18" />,
  'arrow-right': <path d="M5 12h14M13 5l7 7-7 7" />,
  'send': <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />,
  'document': (
    <>
      <path d="M14 3v4a1 1 0 0 0 1 1h4" />
      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5z" />
      <path d="M9 13h6M9 17h6" />
    </>
  ),
  'star': (
    <path d="M12 2 15.1 8.3 22 9.3l-5 4.8 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.8 6.9-1z" />
  ),
  'quote': (
    <path d="M9 7H5.5A2.5 2.5 0 0 0 3 9.5V13h4v-2H5.5V9.5H9V7zm10 0h-3.5A2.5 2.5 0 0 0 13 9.5V13h4v-2h-1.5V9.5H19V7z" />
  ),
  'handshake': (
    <>
      <path d="M11 17 8.5 14.5a1.5 1.5 0 0 1 0-2l5-5 3 3" />
      <path d="M2 10l4-4 5 5M22 10l-4-4-3 3" />
      <path d="m13 11 2 2a1.5 1.5 0 0 1 0 2l-.5.5a1.5 1.5 0 0 1-2 0" />
    </>
  ),
}

export default function Icon({ name, size = 24, className = '', ...rest }) {
  const body = ICONS[name] || ICONS['shield-check']
  const filled = FILLED.has(name)
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {body}
    </svg>
  )
}
