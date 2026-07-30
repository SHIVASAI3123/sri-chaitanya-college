import { useMemo, useState } from 'react'
import {
  BarChart3, BookMarked, Bookmark, CheckCircle2, Download, Edit3, ExternalLink,
  Eye, FileArchive, FilePlus2, FileQuestion, FileText, Film, FolderOpen,
  GraduationCap, Heart, Library, Paperclip, Play, Search, Trash2,
  UploadCloud, Users
} from 'lucide-react'
import { initialMaterials, materialOptions, previousPapers, videoResources } from '../../data/facultyMaterialsData'
import { materialStorage, validateMaterialFile } from '../../services/materialStorageService'

const tabs = [
  ['dashboard', 'Dashboard', BarChart3], ['upload', 'Upload Material', UploadCloud],
  ['library', 'Subject Library', Library], ['papers', 'Previous Papers', FileArchive],
  ['questions', 'Question Banks', FileQuestion], ['videos', 'Video Resources', Film],
  ['downloads', 'Downloads', Download], ['favorites', 'Favorites', Heart],
]

function MaterialTabs({ active, setActive }) {
  return <nav className="material-tabs" aria-label="Study material sections">{tabs.map(([id, label, Icon]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => setActive(id)}><Icon/>{label}</button>)}</nav>
}

function Field({ label, type = 'select', value, onChange, options = [], ...props }) {
  return <label className="material-field"><span>{label}</span>{type === 'select' ? <select value={value} onChange={onChange}>{options.map(option => <option key={option}>{option}</option>)}</select> : type === 'textarea' ? <textarea value={value} onChange={onChange} {...props}/> : <input type={type} value={value} onChange={onChange} {...props}/>}</label>
}

function UploadMaterial({ addMaterial }) {
  const options = materialOptions
  const initial = { academicYear: options.academicYears[0], course: options.courses[0], year: options.years[0], section: options.sections[0], subject: options.subjects[0], type: options.types[0], title: '', description: '', attachment: '', videoUrl: '', visibility: options.visibility[0], publishDate: new Date().toISOString().slice(0, 10), status: options.statuses[1] }
  const [form, setForm] = useState(initial)
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const update = (key, value) => { setForm(current => ({ ...current, [key]: value })); setMessage('') }
  const submit = async event => {
    event.preventDefault()
    if (!form.title.trim() || !form.description.trim() || !form.publishDate) { setMessage('Complete every required material detail.'); return }
    if (form.type === 'Video Link' && !/^https?:\/\//i.test(form.videoUrl)) { setMessage('Enter a valid YouTube or recorded-class URL.'); return }
    if (form.type !== 'Video Link') {
      const validation = validateMaterialFile(file)
      if (!validation.valid) { setMessage(validation.message); return }
    }
    try {
      const stored = file ? await materialStorage.upload(file, { course: form.course, year: form.year, section: form.section, subject: form.subject }) : null
      addMaterial({ id: `MAT-${Date.now()}`, ...form, faculty: 'Dr. S. Kumar', uploadedAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), downloads: 0, fileSize: file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : 'Video', category: form.type, favorite: false, storageKey: stored?.objectKey || null })
      setMessage('Material prepared successfully for the assigned subject.')
    } catch (error) { setMessage(error.message) }
  }
  const selectFields = [['Academic Year', 'academicYear', options.academicYears], ['Course', 'course', options.courses], ['Year', 'year', options.years], ['Section', 'section', options.sections], ['Subject', 'subject', options.subjects], ['Material Type', 'type', options.types], ['Visibility', 'visibility', options.visibility], ['Status', 'status', options.statuses]]
  return <form className="faculty-card material-upload" onSubmit={submit}><header><div><small>Faculty upload center</small><h2>Upload Learning Material</h2><p>Resources are limited to your assigned Physics subject and selected classes.</p></div><span><UploadCloud/> Storage ready</span></header><div className="material-form-grid">{selectFields.map(([label, key, values]) => <Field key={key} label={label} value={form[key]} options={values} onChange={event => update(key, event.target.value)}/>)}
    <Field label="Material Title" type="text" value={form.title} placeholder="Enter resource title" onChange={event => update('title', event.target.value)}/><Field label="Publish Date" type="date" value={form.publishDate} onChange={event => update('publishDate', event.target.value)}/><Field label="Description" type="textarea" value={form.description} placeholder="Add keywords and a concise learning summary" onChange={event => update('description', event.target.value)}/>
    {form.type === 'Video Link' ? <Field label="YouTube / Recorded Class Link" type="url" value={form.videoUrl} placeholder="https://…" onChange={event => update('videoUrl', event.target.value)}/> : <label className="material-file"><span>Attachment</span><input type="file" accept=".pdf,.ppt,.pptx,image/*" onChange={event => { const selected = event.target.files?.[0] || null; setFile(selected); update('attachment', selected?.name || '') }}/><div><Paperclip/><b>{form.attachment || 'Choose PDF, PPT or image'}</b><small>Maximum 25 MB</small></div></label>}
  </div>{message && <div className={message.includes('successfully') ? 'material-notice' : 'material-error'} role="status"><CheckCircle2/>{message}</div>}<footer><span>Metadata is cloud-provider neutral; no local file paths are stored.</span><button className="faculty-primary" type="submit"><UploadCloud/> Upload Material</button></footer></form>
}

function MaterialCard({ material, toggleFavorite, editable = false }) {
  const Icon = material.type === 'Video Link' ? Film : material.type === 'Question Bank' ? FileQuestion : material.type === 'Previous Paper' ? FileArchive : FileText
  return <article className={`material-card type-${material.type.toLowerCase().replaceAll(' ', '-')}`}><div className="material-thumb"><Icon/><span>{material.type}</span>{material.status === 'Draft' && <em>Draft</em>}</div><div className="material-card-body"><small>{material.subject} · {material.course} {material.year}</small><h3>{material.title}</h3><p>{material.faculty} · {material.uploadedAt}</p><dl><div><dt><Download/> Downloads</dt><dd>{material.downloads}</dd></div><div><dt><FileArchive/> File size</dt><dd>{material.fileSize}</dd></div></dl><footer><button className="material-download"><Download/> Download</button><button className={material.favorite ? 'favorite' : ''} onClick={() => toggleFavorite(material.id)} aria-label="Bookmark material"><Bookmark/></button>{editable && <><button aria-label="Edit material"><Edit3/></button><button aria-label="Delete material"><Trash2/></button></>}</footer></div></article>
}

function LibraryView({ materials, toggleFavorite, mode = 'library' }) {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({ course: 'All', year: 'All', subject: 'All', type: 'All', sort: 'Recently Uploaded' })
  const result = useMemo(() => materials.filter(item => {
    const query = `${item.title} ${item.subject} ${item.faculty} ${item.type} ${item.description}`.toLowerCase()
    const modeMatch = mode === 'favorites' ? item.favorite : mode === 'downloads' ? item.downloads >= 180 : true
    return modeMatch && query.includes(search.toLowerCase()) && (filters.course === 'All' || item.course === filters.course) && (filters.year === 'All' || item.year === filters.year) && (filters.subject === 'All' || item.subject === filters.subject) && (filters.type === 'All' || item.type === filters.type)
  }).sort((a, b) => filters.sort === 'Most Downloaded' ? b.downloads - a.downloads : b.id.localeCompare(a.id)), [materials, search, filters, mode])
  return <div className="material-library"><section className="faculty-card library-toolbar"><label><Search/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search subject, faculty, material, keyword or type"/></label><div>{[['Course', 'course', materialOptions.courses], ['Year', 'year', materialOptions.years], ['Subject', 'subject', materialOptions.subjects], ['Material Type', 'type', materialOptions.types], ['Sort', 'sort', ['Recently Uploaded', 'Most Downloaded']]].map(([label, key, values]) => <Field key={key} label={label} value={filters[key]} options={key === 'sort' ? values : ['All', ...values]} onChange={event => setFilters(current => ({ ...current, [key]: event.target.value }))}/>)}</div></section><header className="library-results-head"><div><small>{mode === 'favorites' ? 'Bookmarked resources' : mode === 'downloads' ? 'Download history' : 'Physics collection'}</small><h2>{mode === 'favorites' ? 'Favorites' : mode === 'downloads' ? 'Recently Downloaded & Most Viewed' : 'Subject Library'}</h2></div><span>{result.length} resources</span></header><section className="material-grid">{result.map(material => <MaterialCard key={material.id} material={material} toggleFavorite={toggleFavorite} editable/>)}</section>{!result.length && <div className="material-empty"><BookMarked/><h3>No materials found</h3><p>Try changing the search or filters.</p></div>}</div>
}

function Dashboard({ materials, setActive }) {
  const published = materials.filter(item => item.status === 'Published')
  const stats = [['Resources', materials.length, Library], ['Published', published.length, CheckCircle2], ['Total Downloads', materials.reduce((sum, item) => sum + item.downloads, 0), Download], ['Favorites', materials.filter(item => item.favorite).length, Heart]]
  return <div className="material-dashboard"><section className="material-stats">{stats.map(([label, value, Icon]) => <article key={label}><span><Icon/></span><small>{label}</small><b>{value.toLocaleString()}</b></article>)}</section><section className="faculty-card material-feature"><div><small>DIGITAL LEARNING CENTER</small><h2>Physics resources,<br/><em>organized for every learner.</em></h2><p>Share notes, papers, question banks, presentations and recorded lessons from one secure library.</p><button className="faculty-primary" onClick={() => setActive('upload')}><FilePlus2/> Upload New Material</button></div><aside><FolderOpen/><b>{published.length}</b><span>Live resources</span><small>Available to assigned students</small></aside></section><section className="material-dashboard-grid"><article className="faculty-card material-activity"><header><div><small>Student activity</small><h2>Most Downloaded</h2></div><button onClick={() => setActive('downloads')}>View all</button></header>{[...materials].sort((a, b) => b.downloads - a.downloads).slice(0, 4).map(item => <div key={item.id}><span><FileText/></span><p><b>{item.title}</b><small>{item.type} · {item.fileSize}</small></p><em>{item.downloads}<small>downloads</small></em></div>)}</article><article className="faculty-card material-access"><header><div><small>Role security</small><h2>Library Access</h2></div></header>{[['Faculty', 'Upload · Edit · Delete', GraduationCap], ['Students', 'View · Download · Bookmark', Users], ['Parents', 'View only', Eye]].map(([role, access, Icon]) => <div key={role}><Icon/><span><b>{role}</b><small>{access}</small></span><CheckCircle2/></div>)}</article></section></div>
}

function PaperCards({ questionBanks = false }) {
  const items = questionBanks ? initialMaterials.filter(item => item.type === 'Question Bank') : previousPapers
  return <section className="paper-grid">{items.map(item => <article key={item.id}><span>{questionBanks ? <FileQuestion/> : <FileArchive/>}</span><small>{questionBanks ? item.subject : `${item.examType} · ${item.year}`}</small><h3>{item.title}</h3><p>{questionBanks ? 'Unit-wise practice questions with solutions.' : `${item.subject} examination resource`}</p><footer><b><Download/> {item.downloads} downloads</b><button><Download/> PDF</button></footer></article>)}</section>
}

function Videos() {
  return <section className="video-grid">{videoResources.map(video => <article key={video.id}><div><Play/><span>{video.duration}</span></div><small>{video.source}</small><h3>{video.title}</h3><p>{video.faculty}</p><footer><b><Eye/> {video.views} views</b><button><ExternalLink/> Open Video</button></footer></article>)}</section>
}

export default function FacultyStudyMaterials() {
  const [active, setActive] = useState('dashboard')
  const [materials, setMaterials] = useState(initialMaterials)
  const addMaterial = material => setMaterials(current => [material, ...current])
  const toggleFavorite = id => setMaterials(current => current.map(item => item.id === id ? { ...item, favorite: !item.favorite } : item))
  return <div className="faculty-page faculty-material-page"><header className="faculty-heading material-heading"><div><span>Faculty · Digital Learning Center</span><h1>Study Materials</h1><p>Publish secure learning resources and organize every subject asset.</p></div><div className="material-heading-badge"><Library/><span><b>{materials.length}</b> Resources</span></div></header><MaterialTabs active={active} setActive={setActive}/>{active === 'dashboard' ? <Dashboard materials={materials} setActive={setActive}/> : active === 'upload' ? <UploadMaterial addMaterial={addMaterial}/> : ['library', 'downloads', 'favorites'].includes(active) ? <LibraryView materials={materials} toggleFavorite={toggleFavorite} mode={active}/> : active === 'papers' ? <PaperCards/> : active === 'questions' ? <PaperCards questionBanks/> : <Videos/>}</div>
}
