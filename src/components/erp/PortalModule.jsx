import { useState } from 'react'
import { ArrowRight, CheckCircle2, Download, Filter, Plus, Search, Upload } from 'lucide-react'
import { portalModules } from '../../data/portalContent'

export default function PortalModule({role,module}) {
  const content=portalModules[role]?.[module]
  const [query,setQuery]=useState(''),[done,setDone]=useState(false)
  if(!content)return null
  const filtered=content.items.filter(x=>x.toLowerCase().includes(query.toLowerCase()))
  return <main className="dash-content portal-module">
    <header className="portal-page-head"><div><span>{role} workspace · Demonstration data</span><h1>{content.title}</h1><p>{content.subtitle}</p></div><button onClick={()=>setDone(true)}><Plus/> Primary action</button></header>
    {done&&<div className="portal-toast" role="status"><CheckCircle2/> Demo action recorded. Backend connection is required to persist changes.</div>}
    <section className="portal-metrics">{content.metrics.map((x,i)=><article key={x[1]}><small>0{i+1} · {x[1]}</small><b>{x[0]}</b><span>{i%2?'Demo status':'Updated placeholder'}</span></article>)}</section>
    <section className="module-workspace"><div className="module-toolbar"><label><Search/><span className="sr-only">Search this module</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={`Search ${content.title.toLowerCase()}`}/></label><button><Filter/>Filters</button><button><Download/>Export</button></div>
      <div className="module-list">{filtered.length?filtered.map((x,i)=><article key={x}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{x}</h3><p>Editable demonstration record prepared for future API integration.</p></div><b className="module-status"><i/> {i%2?'In progress':'Ready'}</b><button aria-label={`Open ${x}`}><ArrowRight/></button></article>):<div className="module-empty"><Search/><h3>No matching records</h3><p>Try another search term or clear the filters.</p></div>}</div>
    </section>
    {['assignments','attendance','marks','settings'].includes(module)&&<section className="module-form"><div><Upload/><h2>{module==='settings'?'Configuration panel':`New ${module} workflow`}</h2><p>This accessible form shell validates locally and is ready for backend authorization and file checks.</p></div><form onSubmit={e=>{e.preventDefault();setDone(true)}}><label>Title or reference<input required/></label><label>Category<select required defaultValue=""><option value="" disabled>Select</option><option>Academic</option><option>Administrative</option></select></label><label>Notes<textarea required/></label><button>Save demonstration entry</button></form></section>}
  </main>
}
