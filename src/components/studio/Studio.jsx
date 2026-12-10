import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowUp, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, FolderOpen, Images, LogOut, Plus, Trash2, Undo2, Upload } from 'lucide-react'
import { defaults, withDefaults } from '../../data/live'
import { img } from '../../data/siteData'
import { sections } from './schema'
import { call, post, uploadPhoto, uploadVideo } from './upload'
import './studio.css'

const get = (data, path) => path.split('.').reduce((x, k) => x?.[k], data)
function put(data, path, value) {
  const [k, ...rest] = path.split('.')
  const copy = Array.isArray(data) ? [...data] : { ...data }
  copy[k] = rest.length ? put(copy[k] ?? {}, rest.join('.'), value) : value
  return copy
}

// Blank lines and empty photo slots are dropped when saving.
function clean(value) {
  if (Array.isArray(value)) return value.map(clean).filter(x => x !== '')
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v)]))
  return typeof value === 'string' ? value.trim() : value
}

function Pick({ label, accept, multiple, onFiles, icon: Icon = Upload }) {
  return <label className="sd-btn">
    <Icon size={18} /> {label}
    <input type="file" accept={accept} multiple={multiple} onChange={e => { const files = [...e.target.files]; e.target.value = ''; if (files.length) onFiles(files) }} />
  </label>
}

function Photo({ value, onChange, tools, keepPng }) {
  const [choosing, setChoosing] = useState(false)
  const library = [...new Set([...defaults.photos.map(p => p.name), ...tools.data.photos.flatMap(p => [p.name, ...(p.more || [])]), ...tools.data.leaders.map(l => l.photo)])].filter(Boolean)
  return <div className="sd-photo">
    {value ? <img src={img(value, true)} alt="" /> : <span className="sd-empty">No photo</span>}
    <div>
      <Pick label={value ? 'Change' : 'Upload'} accept="image/*" onFiles={([file]) => tools.run('Uploading photo…', async () => onChange(await uploadPhoto(file, keepPng)))} />
      <button type="button" className="sd-btn light" onClick={() => setChoosing(!choosing)}><Images size={18} /> Choose</button>
      {value && <button type="button" className="sd-btn light" onClick={() => onChange('')}><Trash2 size={18} /> Remove</button>}
    </div>
    {choosing && <div className="sd-library">{library.map(n => <button type="button" key={n} onClick={() => { onChange(n); setChoosing(false) }}><img src={img(n, true)} alt={n} loading="lazy" /></button>)}</div>}
  </div>
}

function Photos({ value, onChange, tools }) {
  const move = (i, by) => { const next = [...value]; [next[i], next[i + by]] = [next[i + by], next[i]]; onChange(next) }
  return <div className="sd-photos">
    {value.map((name, i) => <div key={i}>
      <Photo value={name} tools={tools} onChange={v => onChange(v ? value.map((x, j) => (j === i ? v : x)) : value.filter((_, j) => j !== i))} />
      <span>
        <button type="button" disabled={!i} onClick={() => move(i, -1)} aria-label="Move up"><ArrowUp size={16} /></button>
        <button type="button" disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label="Move down"><ArrowDown size={16} /></button>
      </span>
    </div>)}
    <Pick label="Add photos" accept="image/*" multiple onFiles={files => tools.run('Uploading photos…', async progress => {
      const urls = []
      for (const [i, file] of files.entries()) { urls.push(await uploadPhoto(file)); progress(Math.round(((i + 1) / files.length) * 100)) }
      onChange([...value, ...urls])
    })} />
  </div>
}

function Video({ value, onChange, tools, field }) {
  const own = value.startsWith('/')
  return <div className="sd-video">
    {own && <video src={value} controls preload="metadata" playsInline />}
    <div>
      <Pick label={value ? 'Change video' : 'Upload video'} accept="video/mp4,video/webm" onFiles={([file]) => tools.run('Uploading video… keep this page open', async progress => {
        const url = await uploadVideo(file, progress)
        if (url) onChange(url)
      })} />
      {value && <button type="button" className="sd-btn light" onClick={() => onChange('')}><Trash2 size={18} /> Remove</button>}
    </div>
    {field.link && !own && <input type="url" value={value} placeholder={field.link} aria-label={field.link} onChange={e => onChange(e.target.value)} />}
  </div>
}

function Field({ field, data, onEdit, tools }) {
  if (field.type === 'group') return <details className="sd-group">
    <summary>{field.label}<ChevronDown size={18} /></summary>
    <div>{field.fields.map(x => <Field key={x.key} field={x} data={data} onEdit={onEdit} tools={tools} />)}</div>
  </details>

  const value = get(data, field.key) ?? (['lines', 'photos', 'groups', 'list'].includes(field.type) ? [] : '')
  const set = v => onEdit(field.key, () => v)
  // A list may sit inside another list, so changes are passed up one level at a time.
  if (field.type === 'list') return <List field={field} items={value} edit={updater => onEdit(field.key, old => updater(old || []))} tools={tools} />

  const wrap = (control, Tag = 'div') => <Tag className="sd-field"><b>{field.label}</b>{control}{field.help && <small>{field.help}</small>}</Tag>
  if (field.type === 'photo') return wrap(<Photo value={value} onChange={set} tools={tools} keepPng={field.keepPng} />)
  if (field.type === 'photos') return wrap(<Photos value={value} onChange={set} tools={tools} />)
  if (field.type === 'video') return wrap(<Video value={value} onChange={set} tools={tools} field={field} />)
  if (field.type === 'groups') return wrap(<div className="sd-chips">{tools.data.programs.map(({ code }) => {
    const on = value.includes(code)
    return <button type="button" key={code} className={on ? 'on' : ''} aria-pressed={on} onClick={() => set(on ? value.filter(x => x !== code) : [...value, code])}>{code}</button>
  })}</div>)
  if (field.type === 'select') return wrap(<select value={value} onChange={e => set(e.target.value)}>{field.options.map(o => <option key={o}>{o}</option>)}</select>, 'label')
  if (field.type === 'lines') return wrap(<textarea rows={Math.min(10, Math.max(3, value.length + 1))} value={value.join('\n')} onChange={e => set(e.target.value.split('\n'))} />, 'label')
  if (field.type === 'area') return wrap(<textarea rows={3} value={value} onChange={e => set(e.target.value)} />, 'label')
  return wrap(<input type={field.input || 'text'} value={value} onChange={e => set(e.target.value)} />, 'label')
}

function List({ field, items, edit, tools }) {
  const [open, setOpen] = useState(-1)
  const onChange = next => edit(() => next)
  const add = (list, item) => (field.newFirst ? [item, ...list] : [...list, item])
  const move = (i, by) => {
    const next = [...items];
    [next[i], next[i + by]] = [next[i + by], next[i]]
    onChange(next); setOpen(i + by)
  }
  return <div className="sd-list">
    <h2>{field.label} <span>{items.length}</span></h2>
    {items.map((item, i) => <article key={i} className={open === i ? 'open' : ''}>
      <button type="button" className="sd-row" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
        {(field.thumb ? item[field.thumb] : item.photo) && <img src={img(field.thumb ? item[field.thumb] : item.photo, true)} alt="" />}
        <span>{field.title(item) || 'Empty'}</span><ChevronDown size={18} />
      </button>
      {open === i && <div className="sd-item">
        {field.item.map(x => <Field key={x.key} field={x} data={item} tools={tools} onEdit={(key, updater) => edit(list => list.map((it, j) => (j === i ? { ...it, [key]: updater(it[key]) } : it)))} />)}
        <div className="sd-tools">
          <button type="button" className="sd-btn light" disabled={!i} onClick={() => move(i, -1)}><ArrowUp size={16} /> Up</button>
          <button type="button" className="sd-btn light" disabled={i === items.length - 1} onClick={() => move(i, 1)}><ArrowDown size={16} /> Down</button>
          <button type="button" className="sd-btn danger" onClick={() => { if (window.confirm(`Delete “${field.title(item) || 'this'}”?`)) { onChange(items.filter((_, j) => j !== i)); setOpen(-1) } }}><Trash2 size={16} /> Delete</button>
        </div>
      </div>}
    </article>)}
    <div className="sd-tools">
      <button type="button" className="sd-btn" onClick={() => { onChange(add(items, structuredClone(field.blank))); setOpen(field.newFirst ? 0 : items.length) }}><Plus size={18} /> Add new</button>
      {field.bulk && <Pick label="Add many photos" icon={Images} accept="image/*" multiple onFiles={files => tools.run('Uploading photos…', async progress => {
        for (const [i, file] of files.entries()) {
          const url = await uploadPhoto(file)
          edit(list => add(list, field.bulk(url)))
          progress(Math.round(((i + 1) / files.length) * 100))
        }
      })} />}
    </div>
  </div>
}

function Files({ saved, draft, tools }) {
  const [files, setFiles] = useState(null)
  const load = useCallback(() => call('media').then(setFiles).catch(e => tools.fail(e)), [tools])
  useEffect(() => { load() }, [load])
  // A file is kept if the website or the unsaved changes still use it.
  const used = JSON.stringify([saved, draft])
  if (!files) return <p>Loading…</p>
  const total = files.reduce((sum, x) => sum + x.size, 0)
  return <>
    <p className="sd-note">{files.length} files · {(total / 1048576).toFixed(1)} MB of about 10,000 MB free. Delete files that are not used any more.</p>
    <div className="sd-files">{files.map(x => <div key={x.url}>
      {/\.(mp4|webm)$/.test(x.url) ? <video src={x.url} preload="metadata" muted playsInline controls /> : <img src={x.url} alt="" loading="lazy" />}
      <span>{(x.size / 1048576).toFixed(1)} MB</span>
      {used.includes(x.url)
        ? <em>In use</em>
        : <button type="button" className="sd-btn danger" onClick={() => { if (window.confirm('Delete this file for ever? Undo cannot bring it back.')) call(`media?url=${encodeURIComponent(x.url)}`, { method: 'DELETE' }).then(load).catch(e => tools.fail(e)) }}><Trash2 size={16} /> Delete</button>}
    </div>)}</div>
  </>
}

function Login({ onDone }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = e => {
    e.preventDefault(); setBusy(true); setError('')
    post('login', { password }).then(onDone).catch(x => setError(x.message)).finally(() => setBusy(false))
  }
  return <form className="sd-login" onSubmit={submit}>
    <h1>Website dashboard</h1>
    <p>Only the website owner can sign in.</p>
    <input type="text" name="username" autoComplete="username" value="owner" readOnly hidden />
    <label>Password<input type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required autoFocus /></label>
    {error && <p className="sd-error" role="alert">{error}</p>}
    <button className="sd-btn" disabled={busy}>{busy ? 'Checking…' : 'Sign in'}</button>
  </form>
}

export default function Studio() {
  const [state, setState] = useState('checking')
  const [saved, setSaved] = useState(null)
  const [draft, setDraft] = useState(null)
  const [version, setVersion] = useState(0)
  const [busy, setBusy] = useState(null)
  const [note, setNote] = useState('')
  const [params, setParams] = useSearchParams()
  const section = sections.find(s => s.id === params.get('s'))
  const filesOpen = params.get('s') === 'files'
  const noteTimer = useRef(0)
  const dirty = draft !== saved

  const say = useCallback(message => {
    setNote(message)
    clearTimeout(noteTimer.current)
    noteTimer.current = setTimeout(() => setNote(''), 6000)
  }, [])
  const failed = useCallback(error => {
    if (error.status === 401) setState('login')
    say(error.message)
  }, [say])

  const apply = useCallback(data => {
    const content = withDefaults(data.content)
    setSaved(content); setDraft(content); setVersion(data.version)
  }, [])

  const open = useCallback(() => call('session')
    .then(() => call('content'))
    .then(data => { apply(data); setState('ready') })
    .catch(error => { setState(error.status === 401 ? 'login' : 'offline'); if (error.status !== 401) setNote(error.message) }), [apply])

  useEffect(() => {
    document.title = 'Website dashboard'
    const robots = document.querySelector('meta[name="robots"]')
    const before = robots?.content
    if (robots) robots.content = 'noindex, nofollow'
    open()
    return () => { if (robots) robots.content = before }
  }, [open])
  useEffect(() => {
    if (!dirty) return undefined
    const warn = e => e.preventDefault()
    addEventListener('beforeunload', warn)
    return () => removeEventListener('beforeunload', warn)
  }, [dirty])
  useEffect(() => { window.scrollTo(0, 0) }, [params])

  const run = useCallback(async (label, task) => {
    setBusy({ label, percent: 0 })
    try { await task(percent => setBusy({ label, percent })) } catch (error) { failed(error) } finally { setBusy(null) }
  }, [failed])

  if (state === 'checking') return <div className="sd"><p className="sd-center">Opening…</p></div>
  if (state === 'login') return <div className="sd"><Login onDone={() => { setNote(''); if (draft) setState('ready'); else open() }} /></div>
  if (state === 'offline') return <div className="sd"><div className="sd-login"><h1>Dashboard not available</h1><p>{note}</p><button className="sd-btn" onClick={() => { setState('checking'); open() }}>Try again</button></div></div>

  const tools = {
    data: draft,
    run,
    fail: failed,
  }
  const edit = (path, updater) => setDraft(d => put(d, path, updater(get(d, path))))
  const save = () => run('Saving…', async () => {
    const content = clean(draft)
    const result = await post('content', { baseVersion: version, content }, 'PUT')
    setSaved(content); setDraft(content); setVersion(result.version)
    say('Saved. The website shows it now.')
  })
  const undo = () => {
    if (!window.confirm('Bring back the website as it was before your last save?')) return
    run('Undoing…', async () => { apply(await post('undo', {})); say('Last save undone.') })
  }
  const go = id => setParams(id ? { s: id } : {})

  return <div className="sd">
    <header className="sd-top">
      {section || filesOpen
        ? <button type="button" onClick={() => go('')} aria-label="Back to all sections"><ChevronLeft size={22} /></button>
        : <span />}
      <h1>{section?.label || (filesOpen ? 'Uploaded files' : 'Website dashboard')}</h1>
      <a href="/" target="_blank" rel="noreferrer" aria-label="Open the website"><ExternalLink size={20} /></a>
    </header>

    <main>
      {section && section.fields.map((x, i) => <Field key={`${section.id}-${x.key || i}`} field={x} data={draft} onEdit={edit} tools={tools} />)}
      {filesOpen && <Files saved={saved} draft={draft} tools={tools} />}
      {!section && !filesOpen && <>
        <div className="sd-menu">{sections.map(s => <button type="button" key={s.id} onClick={() => go(s.id)}><span><b>{s.label}</b><small>{s.hint}</small></span><ChevronRight size={18} /></button>)}
          <button type="button" onClick={() => go('files')}><span><b>Uploaded files</b><small>See and delete photos and videos</small></span><FolderOpen size={18} /></button>
        </div>
        <div className="sd-tools">
          <button type="button" className="sd-btn light" onClick={undo} disabled={!version || dirty}><Undo2 size={18} /> Undo last save</button>
          <button type="button" className="sd-btn light" onClick={() => run('Signing out…', async () => { await post('logout', {}); setDraft(null); setSaved(null); setState('login') })}><LogOut size={18} /> Sign out</button>
        </div>
      </>}
    </main>

    {note && <p className="sd-toast" role="status">{note}</p>}
    {dirty && <footer className="sd-save">
      <button type="button" className="sd-btn light" onClick={() => { if (window.confirm('Throw away the changes that are not saved?')) setDraft(saved) }}>Cancel</button>
      <button type="button" className="sd-btn" onClick={save}>Save to website</button>
    </footer>}
    {busy && <div className="sd-busy" role="alert"><div><b>{busy.label}</b>{busy.percent > 0 && <><progress max="100" value={busy.percent} /><span>{busy.percent}%</span></>}</div></div>}
  </div>
}
