import { useId } from 'react'

// Raised, glossy buttons for Instagram, WhatsApp, Gmail, calling and the map, drawn here (no image files).
const faces = {
  instagram: { side: '#8a1670', stops: [['0', '#ffd776'], ['.28', '#f77737'], ['.55', '#e1306c'], ['.8', '#a832b4'], ['1', '#4f5bd5']], from: [0, 1], to: [1, 0] },
  whatsapp: { side: '#0b7a2c', stops: [['0', '#6bf58a'], ['1', '#11a83c']], from: [0, 0], to: [0, 1] },
  gmail: { side: '#b9c1d6', stops: [['0', '#ffffff'], ['1', '#e9edf6']], from: [0, 0], to: [0, 1] },
  call: { side: '#0c2a73', stops: [['0', '#5b8cff'], ['1', '#1d48c9']], from: [0, 0], to: [0, 1] },
  maps: { side: '#b9c1d6', stops: [['0', '#ffffff'], ['1', '#e9edf6']], from: [0, 0], to: [0, 1] },
}

const marks = {
  call: <path transform="translate(10.5 9.5) scale(1.25)" fill="#fff" d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.3 1z" />,
  maps: <>
    <path d="M24 7.5c-7 0-12 5.2-12 11.800 0 8.700 12 19.200 12 19.200s12-10.5 12-19.2C36 12.700 31 7.500 24 7.500z" fill="#ea4335" />
    <circle cx="24" cy="19" r="4.6" fill="#7a1b14" />
  </>,
  instagram: <g fill="none" stroke="#fff" strokeWidth="3.2">
    <rect x="11" y="10" width="26" height="26" rx="8" />
    <circle cx="24" cy="23" r="6.4" />
    <circle cx="31.6" cy="15.6" r="2.1" fill="#fff" stroke="none" />
  </g>,
  whatsapp: <>
    <path d="M24 8.5a14.5 14.5 0 0 0-12.5 21.8L9.5 37.8l7.7-2A14.5 14.5 0 1 0 24 8.5z" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    <path transform="translate(15.6 14.6) scale(.7)" fill="#fff" d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.500.6 3.600a1 1 0 0 1-.3 1z" />
  </>,
  gmail: <>
    <path d="M10 16h6v18h-4.500a1.5 1.5 0 0 1-1.5-1.5z" fill="#4285f4" />
    <path d="M32 16h6v16.500a1.5 1.5 0 0 1-1.500 1.5H32z" fill="#34a853" />
    <path d="M10 16v-1.500c0-3 3.400-4.700 5.800-2.900L24 17.800l8.2-6.200c2.400-1.800 5.800-.1 5.8 2.9V16L24 26.500z" fill="#ea4335" />
    <path d="M10 16v-1.5c0-3 3.4-4.7 5.8-2.9l.2.15V20.500z" fill="#c5221f" />
    <path d="M38 16v-1.5c0-3-3.4-4.7-5.8-2.9l-.2.15V20.500z" fill="#fbbc04" />
  </>,
}

export default function BrandLogo({ kind }) {
  const id = useId()
  const face = faces[kind]
  return <svg className="st-logo3d" viewBox="0 0 48 50" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}f`} x1={face.from[0]} y1={face.from[1]} x2={face.to[0]} y2={face.to[1]}>{face.stops.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />)}</linearGradient>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
    </defs>
    <rect x="2" y="5" width="44" height="43" rx="13" fill={face.side} />
    <rect x="2" y="1" width="44" height="43" rx="13" fill={`url(#${id}f)`} />
    <g>{marks[kind]}</g>
    <path d="M3.500 14C3.500 7 8 2.500 15 2.500h18c7 0 11.500 4.500 11.500 11.5-6 5-13 6.500-20.500 6.500S9.500 19 3.500 14z" fill={`url(#${id}g)`} />
  </svg>
}
