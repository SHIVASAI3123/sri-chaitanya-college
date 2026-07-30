import { useMemo, useState } from 'react'
import {
  Activity, Archive, ArrowLeftRight, BellRing, Boxes, Building2, CheckCircle2,
  ChevronRight, Cloud, Code2, Database, FileCog, FileText, FolderOpen, Gauge,
  HardDrive, KeyRound, LayoutDashboard, LockKeyhole, Menu, MonitorCog, Plug,
  RefreshCcw, Search, Settings, ShieldCheck, SlidersHorizontal, Users, X
} from 'lucide-react'
import {
  auditEvents, backupPoints, cmsSections, developerChecks, globalUsers, healthMetrics,
  mediaSummary, organizations, securityMetrics, systemAdminNavigation, systemKpis, systemRoles
} from '../../data/systemAdminData'

const icons = [LayoutDashboard, Building2, Users, KeyRound, FileCog, ArrowLeftRight, Gauge, HardDrive, FolderOpen, BellRing, Settings, ShieldCheck, FileText, Archive, Boxes, Plug, Activity, Code2]
const statusClass = value => value.toLowerCase().replaceAll(' ', '-')

function SystemSidebar({ active, setActive, open, close }) {
  return <aside className={`sys-sidebar ${open ? 'open' : ''}`}><header><span>SC</span><div><b>Master Control</b><small>System Owner Console</small></div><button onClick={close}><X/></button></header><nav>{systemAdminNavigation.map((item, index) => { const Icon = icons[index]; return <button key={item} className={active === item ? 'active' : ''} onClick={() => { setActive(item); close() }}><Icon/>{item}{item === 'Security' && <i>3</i>}</button> })}</nav><footer><span><i/>Production</span><small>v2.8.4 · Global cluster</small></footer></aside>
}
function Panel({ title, eyebrow, action, children, className = '' }) {
  return <section className={`sys-panel ${className}`}><header><div><small>{eyebrow}</small><h2>{title}</h2></div>{action && <button>{action}<ChevronRight/></button>}</header>{children}</section>
}

function Overview() {
  return <><section className="sys-kpis">{systemKpis.map(([label, value, note], index) => { const Icon = icons[(index + 1) % icons.length]; return <article key={label}><span><Icon/></span><small>{label}</small><b>{value}</b><em>{note}</em></article> })}</section><div className="sys-overview-grid"><Panel title="Platform Usage" eyebrow="Last 6 months" action="Analytics" className="sys-usage"><div>{[48, 56, 63, 71, 78, 89].map((height, index) => <i key={index} style={{ height: `${height}%` }}><small>{['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'][index]}</small></i>)}</div><footer><span>18,921 active users</span><b>+14.2%</b></footer></Panel><Panel title="System Health" eyebrow="Global services" action="View health" className="sys-health-mini">{healthMetrics.slice(0, 5).map(([label, value, status]) => <div key={label}><span className="online"/><b>{label}</b><em>{status}</em><small>{value}%</small></div>)}</Panel><Panel title="System Alerts" eyebrow="Notification center" className="sys-alerts">{[['Failed Logins', '26 attempts detected', 'high'], ['Database', 'Replication healthy', 'ok'], ['Backup', 'Daily backup completed', 'ok'], ['Storage', '57% capacity used', 'medium']].map(([title, note, level]) => <article key={title}><span className={level}><BellRing/></span><p><b>{title}</b><small>{note}</small></p><ChevronRight/></article>)}</Panel></div></>
}
function Organizations() {
  return <Panel title="Organizations" eyebrow="Multi-college architecture" action="Create Organization"><div className="org-grid">{organizations.map(org => <article key={org.id}><header><span style={{ background: org.color }}>{org.logo}</span><div><b>{org.name}</b><small>{org.id} · {org.academicYear}</small></div><em className={statusClass(org.status)}>{org.status}</em></header><dl><div><dt>Principal</dt><dd>{org.principal}</dd></div><div><dt>Correspondent</dt><dd>{org.correspondent}</dd></div><div><dt>Students</dt><dd>{org.students.toLocaleString()}</dd></div><div><dt>Faculty</dt><dd>{org.faculty}</dd></div><div><dt>Storage</dt><dd>{org.storage}</dd></div></dl><button>Manage Organization <ChevronRight/></button></article>)}</div></Panel>
}
function UsersView() {
  const [search, setSearch] = useState(''), [role, setRole] = useState('All')
  const users = useMemo(() => globalUsers.filter(user => `${user.name} ${user.email} ${user.organization}`.toLowerCase().includes(search.toLowerCase()) && (role === 'All' || user.role === role)), [search, role])
  return <Panel title="Global Users" eyebrow="Identity management" action="Create User"><div className="sys-filters"><label><Search/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search users or organizations"/></label><select value={role} onChange={event => setRole(event.target.value)}>{['All', 'Admin', 'Faculty', 'Student', 'Parent'].map(item => <option key={item}>{item}</option>)}</select></div><div className="sys-user-table"><div className="sys-user-row sys-table-head"><span>User</span><span>Role</span><span>Organization</span><span>Status</span><span>Last Login</span><span>Actions</span></div>{users.map(user => <article className="sys-user-row" key={user.id}><strong data-label="User">{user.name}<small>{user.email}</small></strong><b data-label="Role">{user.role}</b><span data-label="Organization">{user.organization}</span><em data-label="Status" className={statusClass(user.status)}>{user.status}</em><time data-label="Last Login">{user.login}</time><div data-label="Actions"><button>Reset</button><button>Unlock</button><button>Disable</button></div></article>)}</div></Panel>
}
function Roles() {
  return <div className="sys-role-grid">{systemRoles.map(([role, users, permissions]) => <article key={role}><span><KeyRound/></span><small>SYSTEM ROLE</small><h3>{role}</h3><dl><div><dt>Users</dt><dd>{users.toLocaleString()}</dd></div><div><dt>Permissions</dt><dd>{permissions}</dd></div></dl><button>Configure Permissions <SlidersHorizontal/></button></article>)}</div>
}
function Cms() {
  return <Panel title="Website CMS" eyebrow="No-code content management" action="Preview Website"><div className="cms-grid">{cmsSections.map((item, index) => <button key={item}><span>{String(index + 1).padStart(2, '0')}</span><div><b>{item}</b><small>Last updated {index + 1} day(s) ago</small></div><FileCog/><ChevronRight/></button>)}</div></Panel>
}
function Media() {
  return <><section className="media-kpis">{mediaSummary.map(([type, count, size]) => <article key={type}><FolderOpen/><small>{type}</small><b>{count.toLocaleString()}</b><em>{size}</em></article>)}</section><Panel title="Media Library" eyebrow="Global object storage" action="Upload Media"><div className="media-folders">{['College Logos', 'Website Gallery', 'Student Documents', 'Study Materials', 'Admission Files', 'System Exports'].map((folder, index) => <article key={folder}><FolderOpen/><b>{folder}</b><small>{[48, 842, 3246, 1864, 528, 94][index]} files</small><button><ChevronRight/></button></article>)}</div></Panel></>
}
function SettingsView() {
  const fields = [['College Name', 'Global Institution Network'], ['Academic Year', '2026-27'], ['Primary Color', '#17479A'], ['Secondary Color', '#D02036'], ['Timezone', 'Asia/Kolkata'], ['Language', 'English'], ['Email Settings', 'SMTP Connected'], ['SMS Settings', 'Provider Connected'], ['WhatsApp Settings', 'Business API Ready']]
  return <Panel title="Global Settings" eyebrow="Platform configuration" action="Save Changes"><div className="settings-grid">{fields.map(([label, value]) => <label key={label}><span>{label}</span><input defaultValue={value}/></label>)}</div></Panel>
}
function Security() {
  return <div className="security-grid">{securityMetrics.map(([title, value, note], index) => <article key={title}><span><ShieldCheck/></span><small>SECURITY CONTROL</small><h3>{title}</h3><b>{value}</b><p>{note}</p><button>{index < 3 ? 'Configure' : 'Review'}<ChevronRight/></button></article>)}</div>
}
function Audit() {
  return <Panel title="Audit Logs" eyebrow="Immutable activity trail" action="Export Logs"><div className="audit-table">{auditEvents.map(([type, event, ip, browser, time]) => <article key={event}><span><Activity/></span><div><small>{type}</small><b>{event}</b></div><code>{ip}</code><em>{browser}</em><time>{time}</time></article>)}</div></Panel>
}
function Backup() {
  return <div className="backup-layout"><Panel title="Backup Center" eyebrow="Recovery architecture" action="Run Manual Backup"><div className="backup-points">{backupPoints.map(([name, date, status, size]) => <article key={name}><Archive/><div><b>{name}</b><small>{date}</small></div><span>{size}</span><em>{status}</em><button>Restore</button><button>Download</button></article>)}</div></Panel><Panel title="Backup Schedule" eyebrow="Automation"><div className="backup-settings"><span><b>Daily incremental</b><small>Every day · 02:00 AM</small><i/></span><span><b>Weekly full</b><small>Sunday · 01:00 AM</small><i/></span><span><b>Retention</b><small>90 days · Encrypted</small><i/></span></div></Panel></div>
}
function Health() {
  return <section className="health-grid">{healthMetrics.map(([label, value, status]) => <article key={label}><header><Activity/><em>{status}</em></header><small>{label}</small><b>{value}%</b><div><i style={{ width: `${value}%` }}/></div><footer>Last checked just now</footer></article>)}</section>
}
function Developer() {
  return <><aside className="developer-warning"><LockKeyhole/><div><b>Developer-only controls</b><small>Actions in this area can affect every organization and active user.</small></div></aside><section className="developer-grid">{developerChecks.map(([label, status], index) => <article key={label}><span>{index < 2 ? <Code2/> : index < 4 ? <Cloud/> : <Database/>}</span><small>RUNTIME SERVICE</small><h3>{label}</h3><b>{status}</b><button>{index === 2 ? <><RefreshCcw/> Clear Cache</> : 'Inspect'} </button></article>)}</section></>
}
function Generic({ active }) {
  return <Panel title={active} eyebrow="System administration" action="Configure"><div className="generic-system"><MonitorCog/><h3>{active} Control Center</h3><p>Global configuration, tenant scoping, permissions and operational controls are prepared for backend integration.</p><div><span>Multi-tenant ready</span><span>Audit protected</span><span>SUPER_ADMIN only</span></div></div></Panel>
}

export default function SystemAdminDashboard() {
  const [active, setActive] = useState('Dashboard'), [menu, setMenu] = useState(false)
  const content = active === 'Dashboard' ? <Overview/> : active === 'Organizations' ? <Organizations/> : active === 'Users' ? <UsersView/> : active === 'Role Management' ? <Roles/> : active === 'Website CMS' ? <Cms/> : ['Storage', 'Media Library'].includes(active) ? <Media/> : active === 'Settings' ? <SettingsView/> : active === 'Security' ? <Security/> : active === 'Audit Logs' ? <Audit/> : active === 'Backup' ? <Backup/> : active === 'System Health' ? <Health/> : active === 'Developer Tools' ? <Developer/> : <Generic active={active}/>
  return <div className="system-admin">{menu && <button className="sys-backdrop" onClick={() => setMenu(false)}/>}<SystemSidebar active={active} setActive={setActive} open={menu} close={() => setMenu(false)}/><main><header className="sys-topbar"><button onClick={() => setMenu(true)}><Menu/></button><div><small>SUPER ADMIN · GLOBAL CONTROL</small><b>{active}</b></div><label><Search/><input placeholder="Search students, faculty, admissions, fees, website and media"/><kbd>⌘ K</kbd></label><button className="sys-notify"><BellRing/><i>4</i></button><div className="sys-owner"><span>DV</span><p><b>System Owner</b><small>SUPER_ADMIN</small></p></div></header><div className="sys-content"><header className="sys-heading"><div><span>Platform administration</span><h1>{active}</h1><p>Secure global operations across every connected institution.</p></div><aside><i/>All systems operational</aside></header>{content}</div></main></div>
}
