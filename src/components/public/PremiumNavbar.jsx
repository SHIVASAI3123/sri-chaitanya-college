import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, LayoutDashboard, LogOut, Menu, Phone, Settings, UserRound, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AppContexts'

const links = ['Home','About','Courses','Faculty','Results','Gallery','Campus Life','Admissions','Contact']

export default function PremiumNavbar({ onLogin }) {
  const [open,setOpen]=useState(false)
  const [scrolled,setScrolled]=useState(false)
  const [profileOpen,setProfileOpen]=useState(false)
  const profileRef=useRef(null), profileTrigger=useRef(null)
  const {user,logout}=useAuth(), navigate=useNavigate(), location=useLocation()
  useEffect(()=>{
    document.body.style.overflow=open?'hidden':''
    document.body.classList.toggle('mobile-menu-open',open)
    const drawer=document.getElementById('mobile-navigation')
    const focusable=drawer?[...drawer.querySelectorAll('a,button')]:[]
    if(open) focusable[0]?.focus()
    const manage=e=>{
      if(e.key==='Escape')setOpen(false)
      if(open&&e.key==='Tab'&&focusable.length){const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
    }
    addEventListener('keydown',manage)
    return()=>{document.body.style.overflow='';document.body.classList.remove('mobile-menu-open');removeEventListener('keydown',manage)}
  },[open])
  useEffect(()=>{
    const update=()=>setScrolled(scrollY>28)
    update();addEventListener('scroll',update,{passive:true})
    return()=>removeEventListener('scroll',update)
  },[])
  useEffect(()=>{
    const close=e=>{
      if(e.key==='Escape'&&profileOpen){setProfileOpen(false);profileTrigger.current?.focus()}
      if(profileOpen&&!profileRef.current?.contains(e.target)&&e.type==='pointerdown')setProfileOpen(false)
    }
    addEventListener('keydown',close);addEventListener('pointerdown',close)
    return()=>{removeEventListener('keydown',close);removeEventListener('pointerdown',close)}
  },[profileOpen])
  const href=x=>x==='Home'?'/':`/${x.toLowerCase().replace(' ','-')}`
  const active=x=>location.pathname===`/${x.toLowerCase().replace(' ','-')}`||(x==='Home'&&location.pathname==='/')
  const openProfile=()=>{if(!user){onLogin();return}setProfileOpen(value=>!value)}
  const userBase=user?.role?.toLowerCase()==='faculty'?'/faculty-dashboard':`/${user?.role?.toLowerCase()}`
  return <>
    <div className="premium-topbar"><div>
      <a href="tel:+919052534757"><Phone/>+91 90525 34757</a>
      <span>Admissions Open 2026–27</span>
      <a href="#contact">Quick Contact</a>
      <button onClick={onLogin}>Student Login</button>
      <button onClick={onLogin}>Parent Login</button>
      <button className="top-profile" onClick={onLogin}><UserRound/> Profile</button>
    </div></div>
    <header className={`premium-nav-shell ${scrolled?'is-scrolled':''}`}>
      <div className="premium-navbar">
        <a className="premium-brand" href="#home" aria-label="Sri Chaitanya Junior College home">
          <span className="premium-monogram"><i>S</i><i>C</i></span>
          <span><b><em>SCJC</em><small>Sri Chaitanya</small></b><small>KORUTLA</small></span>
        </a>
        <nav>{links.map(x=><a className={active(x)?'active':''} aria-current={active(x)?'page':undefined} key={x} href={href(x)}>{x}</a>)}</nav>
        <div className="premium-nav-actions"><button className="premium-login" onClick={onLogin}>{user?'Portal':'Login'}</button><div className="profile-menu-wrap" ref={profileRef}><button ref={profileTrigger} className="premium-profile" aria-label={user?'Open profile menu':'Choose a portal'} aria-expanded={profileOpen} aria-controls="profile-dropdown" onClick={openProfile}>{user?<span>{user.name?.split(' ').map(x=>x[0]).slice(0,2).join('')}</span>:<UserRound/>}</button><AnimatePresence>{profileOpen&&<motion.div id="profile-dropdown" className="profile-dropdown" role="menu" initial={{opacity:0,scale:.96,y:-6}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.97,y:-5}} transition={{duration:.2}}><header><span>{user.name}</span><small>{user.email}</small></header><button role="menuitem" onClick={()=>navigate(userBase)}><LayoutDashboard/>Dashboard</button><button role="menuitem" onClick={()=>navigate(`${userBase}/profile`)}><UserRound/>My Profile</button><button role="menuitem" onClick={()=>navigate(`${userBase}/settings`)}><Settings/>Settings</button><button role="menuitem" onClick={()=>{logout();setProfileOpen(false)}}><LogOut/>Logout</button></motion.div>}</AnimatePresence></div></div>
        <button className="premium-menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
      <AnimatePresence>{open&&<><motion.button className="drawer-backdrop" aria-label="Close menu" onClick={()=>setOpen(false)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}/><motion.aside id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Site navigation" className="premium-drawer" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:30,stiffness:320}}><div><span>Navigate</span><button onClick={()=>setOpen(false)} aria-label="Close menu"><X/></button></div>{links.map((x,i)=><a onClick={()=>setOpen(false)} key={x} href={href(x)}><small>0{i+1}</small>{x}<ArrowUpRight/></a>)}<button className="premium-login" onClick={()=>{setOpen(false);onLogin()}}>Login / Profile</button><a className="premium-apply" href="#admissions" onClick={()=>setOpen(false)}>Apply Now</a></motion.aside></>}</AnimatePresence>
    </header>
  </>
}
