import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, GraduationCap, LockKeyhole, Mail, ShieldCheck, Sparkles } from 'lucide-react'
import { DEMO_PASSWORD } from '../../data/erpData'
import { isDemoMode } from '../../services/authService'

const roles = ['student','parent','faculty','admin']

export default function PremiumAuth({ mode='login', role='student', onRole, onMode, onBack, onLogin }) {
  const [show,setShow]=useState(false), [error,setError]=useState(''), [done,setDone]=useState(false)
  const accountDomain = isDemoMode ? 'scjc.demo' : 'scjc.local'
  const [credentials,setCredentials]=useState({email:`${role}@${accountDomain}`,password:DEMO_PASSWORD})
  const title=mode==='signup'?'Create your SCJC account':mode==='forgot'?'Recover your account':'Welcome back'
  const submit=async e=>{
    e.preventDefault();setError('')
    if(mode!=='login'){setDone(true);return}
    try{await onLogin(credentials.email,credentials.password)}catch(err){setError(err.message)}
  }
  return <main className="auth-experience">
    <section className="auth-visual">
      <img src="/images/college-hero.png" alt="Sri Chaitanya Junior College students"/>
      <div className="auth-visual-shade"/>
      <button onClick={onBack}><ArrowLeft/> Back to website</button>
      <div className="auth-brand"><span>SC</span><b>SCJC<small>Digital Campus · Korutla</small></b></div>
      <div className="auth-promise"><span><Sparkles/> A calmer way to stay connected</span><h1>Your entire academic journey.<br/><em>One intelligent workspace.</em></h1><div>{['Secure role-based access','Progress at a glance','Designed for every device'].map(x=><span key={x}><Check/>{x}</span>)}</div></div>
    </section>
    <section className="auth-panel"><motion.div className="auth-card" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}}>
      <div className="auth-mobile-brand"><span>SC</span><b>SCJC</b></div>
      <span className="auth-kicker"><ShieldCheck/> Secure digital campus</span>
      <h2>{title}</h2>
      <p>{mode==='login'?'Choose your workspace and continue securely.':mode==='signup'?'Join the Sri Chaitanya digital campus.':'We’ll guide you through secure account recovery.'}</p>
      {mode==='login'&&<div className="auth-roles">{roles.map(x=><button type="button" className={role===x?'active':''} onClick={()=>{setCredentials(current=>({...current,email:`${x}@${accountDomain}`}));setError('');onRole(x)}} key={x}>{x}</button>)}</div>}
      <AnimatePresence mode="wait">{done?<motion.div className="auth-success" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}}><span><Check/></span><h3>{mode==='signup'?'Account request received':'Verification code sent'}</h3><p>{mode==='signup'?'Admissions will verify your details before access is activated.':'Check your email for the next secure step.'}</p><button onClick={()=>onMode('login')}>Return to login</button></motion.div>:<motion.form key={mode} onSubmit={submit} initial={{opacity:0,x:12}} animate={{opacity:1,x:0}}>
        {mode==='signup'&&<><label><input required placeholder=" "/><span>Full name</span></label><label><input required inputMode="tel" placeholder=" "/><span>Mobile number</span></label></>}
        <label><Mail/><input required type="email" value={mode==='login'?credentials.email:undefined} onChange={e=>setCredentials({...credentials,email:e.target.value})} placeholder=" "/><span>Email address</span></label>
        {mode!=='forgot'&&<label><LockKeyhole/><input required minLength="8" type={show?'text':'password'} value={mode==='login'?credentials.password:undefined} onChange={e=>setCredentials({...credentials,password:e.target.value})} placeholder=" "/><span>Password</span><button type="button" onClick={()=>setShow(!show)} aria-label={show?'Hide password':'Show password'}>{show?<EyeOff/>:<Eye/>}</button></label>}
        {mode==='signup'&&<><label><LockKeyhole/><input required minLength="8" type="password" placeholder=" "/><span>Confirm password</span></label><label className="auth-select"><select required defaultValue=""><option value="" disabled>Select course</option><option>MPC</option><option>BiPC</option><option>MEC</option><option>CEC</option></select></label><label className="auth-agree"><input required type="checkbox"/> I agree to the Terms and Privacy Policy</label></>}
        {mode==='login'&&<div className="auth-meta"><label><input type="checkbox"/>Remember me</label><button type="button" onClick={()=>onMode('forgot')}>Forgot password?</button></div>}
        {error&&<div className="auth-error" role="alert">{error}</div>}
        <button className="auth-submit">{mode==='signup'?'Create Account':mode==='forgot'?'Send Verification Code':'Login to Digital Campus'} <ArrowRight/></button>
      </motion.form>}</AnimatePresence>
      <div className="auth-switch">{mode==='login'?<>Don’t have an account? <button onClick={()=>onMode('signup')}>Create Account</button></>:<>Already registered? <button onClick={()=>onMode('login')}>Sign in</button></>}</div>
      {mode==='login'&&import.meta.env.DEV&&<small className="auth-demo"><GraduationCap/> Development demo password: {DEMO_PASSWORD}</small>}
    </motion.div></section>
  </main>
}
