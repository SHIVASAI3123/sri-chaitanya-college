import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, LayoutDashboard, LogIn, LogOut, Menu, MessageCircle, Phone, Settings, UserRound, X } from 'lucide-react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AppContexts'
import { homeForRole, UserRole } from '../../permissions/rbac'

const links = ['Home','About','Courses','Results','Faculty','Campus','Gallery','Events','Admissions','Contact']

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
  const href=x=>x==='Home'?'/':x==='Campus'?'/campus-life':`/${x.toLowerCase().replace(' ','-')}`
  const active=x=>location.pathname===href(x)
  const openProfile=()=>{if(!user){onLogin();return}setProfileOpen(value=>!value)}
  const userBase=homeForRole(user?.role)
  const hiddenDeveloper=user?.role===UserRole.SUPER_ADMIN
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
        <Link className="premium-brand" to="/" aria-label="Sri Chaitanya Junior College home">
          <span className="premium-monogram"><i>S</i><i>C</i></span>
          <span><b><em>Sri Chaitanya</em><small>Junior College</small></b><small>KORUTLA</small></span>
        </Link>
        <nav>{links.map(x=><NavLink className={({isActive})=>isActive?'active':''} key={x} to={href(x)} end={x==='Home'}>{x}</NavLink>)}</nav>
        <div className="premium-nav-actions"><button className="premium-login" onClick={onLogin}>{user&&!hiddenDeveloper?'Portal':'Login'}</button><div className="profile-menu-wrap" ref={profileRef}><button ref={profileTrigger} className="premium-profile" aria-label={user?'Open profile menu':'Choose a portal'} aria-expanded={profileOpen} aria-controls="profile-dropdown" onClick={openProfile}>{user?<span>{user.name?.split(' ').map(x=>x[0]).slice(0,2).join('')}</span>:<UserRound/>}</button><AnimatePresence>{profileOpen&&<motion.div id="profile-dropdown" className="profile-dropdown" role="menu" initial={{opacity:0,scale:.96,y:-6}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.97,y:-5}} transition={{duration:.2}}><header><span>{user.name}</span><small>{user.email}</small></header>{!hiddenDeveloper&&<><button role="menuitem" onClick={()=>navigate(userBase)}><LayoutDashboard/>Dashboard</button><button role="menuitem" onClick={()=>navigate(`${userBase}/profile`)}><UserRound/>My Profile</button>{[UserRole.STUDENT,UserRole.PARENT].includes(user.role)&&<button role="menuitem" onClick={()=>navigate(`${userBase}/settings`)}><Settings/>Settings</button>}</>}<button role="menuitem" onClick={()=>{logout();setProfileOpen(false)}}><LogOut/>Logout</button></motion.div>}</AnimatePresence></div></div>
        <div className="premium-mobile-actions"><button className="mobile-login-action" aria-label="Login" onClick={onLogin}><LogIn/></button><button className="mobile-profile-action" aria-label={user?'Open profile':'Choose a profile'} onClick={()=>user&&!hiddenDeveloper?navigate(`${userBase}/profile`):onLogin()}>{user?<span>{user.name?.split(' ').map(x=>x[0]).slice(0,2).join('')}</span>:<UserRound/>}</button></div>
        <button className="premium-menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
      <AnimatePresence>{open&&<><motion.button className="drawer-backdrop" aria-label="Close menu" onClick={()=>setOpen(false)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}/><motion.aside id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Site navigation" className="premium-drawer" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:30,stiffness:320}}><div className="drawer-head"><span>Navigate</span><button onClick={()=>setOpen(false)} aria-label="Close menu"><X/></button></div>{links.map((x,i)=><a className={active(x)?'active':''} aria-current={active(x)?'page':undefined} onClick={()=>setOpen(false)} key={x} href={href(x)}><small>{String(i+1).padStart(2,'0')}</small>{x}<ArrowUpRight/></a>)}<div className="drawer-portals"><button onClick={()=>{setOpen(false);onLogin()}}><LogIn/> Login</button><a href="/login/student" onClick={()=>setOpen(false)}>Student Login</a><a href="/login/parent" onClick={()=>setOpen(false)}>Parent Login</a><a href="/login/faculty" onClick={()=>setOpen(false)}>Faculty Login</a><a href="/admin/login" onClick={()=>setOpen(false)}>Admin Login</a><button onClick={()=>{setOpen(false);user?navigate(`${userBase}/profile`):onLogin()}}><UserRound/> Profile</button></div><section className="drawer-footer"><b>Admissions Open 2026â€“27</b><a href="tel:+919052534757"><Phone/> +91 90525 34757</a><a href="https://wa.me/919052534757"><MessageCircle/> WhatsApp Admissions</a></section></motion.aside></>}</AnimatePresence>
    </header>
  </>
}
