import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, Eye, EyeOff, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react'
import { DEMO_PASSWORD } from '../../data/erpData'
import { isDemoMode } from '../../services/authService'

export default function FacultyLogin({onBack,onLogin,onForgot}) {
  const [show,setShow]=useState(false), [error,setError]=useState('')
  const [credentials,setCredentials]=useState({employeeId:'SCJC-FACULTY',password:DEMO_PASSWORD,remember:true})
  const submit=async event=>{
    event.preventDefault();setError('')
    try {
      const identity=isDemoMode?'faculty@scjc.demo':credentials.employeeId
      await onLogin(identity,credentials.password)
    } catch(err) { setError(err.message) }
  }
  return <main className="faculty-login">
    <section className="faculty-login-story">
      <button onClick={onBack}><ArrowLeft/> Back to website</button>
      <div className="faculty-login-brand"><span>SC</span><b>Sri Chaitanya<small>Junior College · Korutla</small></b></div>
      <div><span><BookOpen/> Faculty Digital Campus</span><h1>Teaching, planning and progress—<em>beautifully organized.</em></h1><p>A secure workspace designed around your classes, students and academic day.</p><ul><li><Check/> Role-protected access</li><li><Check/> Designed for every device</li><li><Check/> One calm teaching workspace</li></ul></div>
    </section>
    <section className="faculty-login-panel"><form onSubmit={submit}>
      <span className="faculty-login-shield"><ShieldCheck/></span><small>FACULTY PORTAL</small><h2>Welcome back</h2><p>Sign in with your Faculty ID to continue.</p>
      <label><UserRound/><input required value={credentials.employeeId} onChange={e=>setCredentials({...credentials,employeeId:e.target.value})} placeholder=" "/><span>Employee ID / Faculty ID</span></label>
      <label><LockKeyhole/><input required minLength="8" type={show?'text':'password'} value={credentials.password} onChange={e=>setCredentials({...credentials,password:e.target.value})} placeholder=" "/><span>Password</span><button type="button" onClick={()=>setShow(!show)} aria-label={show?'Hide password':'Show password'}>{show?<EyeOff/>:<Eye/>}</button></label>
      <div className="faculty-login-meta"><label><input type="checkbox" checked={credentials.remember} onChange={e=>setCredentials({...credentials,remember:e.target.checked})}/> Remember me</label><button type="button" onClick={onForgot}>Forgot password?</button></div>
      {error&&<div className="auth-error" role="alert">{error}</div>}
      <button className="faculty-login-submit">Login to Faculty Portal <ArrowRight/></button>
      {import.meta.env.DEV&&<small className="faculty-login-demo">Demo: SCJC-FACULTY · {DEMO_PASSWORD}</small>}
    </form></section>
  </main>
}
