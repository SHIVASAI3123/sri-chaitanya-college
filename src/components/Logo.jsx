export default function Logo({ compact = false, inverse = false }) {
  return <a href="#home" className="focus-ring inline-flex items-center gap-3 rounded-lg" aria-label="Sri Chaitanya Junior College home">
    <svg className={compact ? 'h-11 w-11' : 'h-14 w-14'} viewBox="0 0 64 64" role="img" aria-label="Sri Chaitanya emblem"><path fill="#102D8F" d="M32 4 58 16v5L32 33 6 21v-5L32 4Z"/><path fill="#D41414" d="M12 27v15c10 9 30 9 40 0V27L32 38 12 27Z"/><path fill="#fff" d="m20 29 12 6 12-6v9c-7 5-17 5-24 0v-9Z"/><path fill="#102D8F" d="M55 21h3v19h-3z"/><circle cx="56.5" cy="43" r="3" fill="#D41414"/></svg>
    <span className="hidden leading-none min-[360px]:block"><span className={`${compact ? 'text-sm' : 'text-lg'} block font-black tracking-tight ${inverse?'text-white':'text-brand-blue'}`}>SRI CHAITANYA</span><span className={`${compact ? 'text-[11px]' : 'text-sm'} mt-1 block font-extrabold tracking-[.14em] ${inverse?'text-blue-200':'text-brand-red'}`}>JUNIOR COLLEGE</span></span>
  </a>
}
