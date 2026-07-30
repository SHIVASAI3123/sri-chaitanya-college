import { useEffect, useState } from 'react'
import { ArrowUp, BellOff, BookOpen, CreditCard, ImageOff, MessageCircle, SearchX } from 'lucide-react'

export function Skeleton({ className = '' }) { return <span aria-hidden="true" className={`skeleton ${className}`}/> }
export function LoadingPanel() { return <div className="loading-panel" aria-label="Loading"><Skeleton/><Skeleton/><Skeleton/></div> }
const emptyIcons = { assignments: BookOpen, notifications: BellOff, fees: CreditCard, marks: SearchX, search: SearchX, gallery: ImageOff }
export function EmptyState({ type = 'search', title = 'Nothing here yet', message = 'New information will appear here when available.' }) {
  const Icon = emptyIcons[type]
  return <div className="empty-state"><span><Icon/></span><h3>{title}</h3><p>{message}</p></div>
}
export function ScrollProgress() {
  const [value, setValue] = useState(0)
  useEffect(() => { const update=()=>setValue(scrollY/(document.documentElement.scrollHeight-innerHeight)*100||0); addEventListener('scroll',update,{passive:true});return()=>removeEventListener('scroll',update) },[])
  return <div className="scroll-progress" style={{width:`${value}%`}}/>
}
export function FloatingActions() {
  const [visible,setVisible]=useState(false)
  useEffect(()=>{const update=()=>setVisible(scrollY>550);addEventListener('scroll',update,{passive:true});return()=>removeEventListener('scroll',update)},[])
  return <div className="floating-actions"><a className="whatsapp" href="https://wa.me/919052534757" aria-label="Chat with SCJC on WhatsApp"><MessageCircle/></a>{visible&&<button onClick={()=>scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top"><ArrowUp/></button>}</div>
}
