// Everything the public website shows. The values below are the built-in defaults;
// whatever the owner saves in /studio is laid over them.
import {
  contact, facts, faculty, faqs, heroPhotos, heroVideo, languages, leaders, parentReviews, photos, programs, reasons, reels,
  spaces, steps, studentReviews, toppers, videos,
} from './siteData'
import { programs as detail } from './publicContent'
import { developerContact, socialLinks } from './socialLinks'
import { syllabus } from './syllabus'
import { text } from './siteText'

function subjectList() {
  const found = new Map()
  for (const [code, list] of Object.entries(syllabus)) {
    for (const s of list) {
      if (!found.has(s.name)) found.set(s.name, { name: s.name, groups: [], year1: s.years[0] || [], year2: s.years[1] || [] })
      found.get(s.name).groups.push(code)
    }
  }
  const order = ['Mathematics A', 'Mathematics B', 'Botany', 'Zoology', 'Civics', 'Physics', 'Chemistry', 'Economics', 'Commerce', 'English', 'Sanskrit', 'Arabic']
  return order.map(n => found.get(n)).filter(Boolean)
}

export const defaults = {
  logo: '/images/logo.webp',
  admissionYear: '2027–28',
  contact: { phoneDisplay: contact.phoneDisplay, whatsapp: contact.whatsapp, enquiry: '', address: contact.address, hours: contact.hours, mapUrl: contact.mapUrl },
  social: { instagram: socialLinks.college.instagram, facebook: '', youtube: '' },
  developer: {
    ...developerContact,
    show: 'yes',
    name: 'Shivasai Jagilam',
    initials: 'SJ',
    roles: 'Website Developer · Social Media Marketer · Content Creator · Digital Branding & Marketing',
    bio: 'Shivasai Jagilam is a digital creator and web developer focused on building modern digital experiences, website solutions, social media marketing strategies and creative brand promotions.',
    skills: ['Website Development', 'Social Media Marketing', 'Digital Marketing', 'Content Creation', 'Video Production', 'Branding & Promotions'],
  },
  heroVideo,
  heroPhotos,
  videos,
  reels,
  studentReviews,
  parentReviews,
  videoSections: [],
  facts,
  spaces,
  reasons,
  toppers,
  leaders,
  faculty: faculty.map(f => ({ designation: '', ...f })),
  photos,
  homePhotos: ['entrance', 'class-girls-1', 'class-boys-2', 'reception', 'class-girls-2', 'class-boys-4'],
  aboutPhotos: ['reception', 'gate', 'corridor', 'class-teaching'],
  facultyPhotos: ['class-teaching', 'class-boys-3', 'class-girls-2'],
  programs: programs.map(p => {
    const more = detail[p.code.toLowerCase()]
    return { ...p, intro: more.intro, overview: more.overview, journey: more.journey, careers: more.careers }
  }),
  languages,
  syllabus: subjectList(),
  steps,
  faqs,
  text,
}

const plain = v => v && typeof v === 'object' && !Array.isArray(v)

// Objects are combined key by key (so new settings keep their default); lists are taken as saved.
function merge(base, saved) {
  if (saved === undefined || saved === null) return base
  if (!plain(base)) return Array.isArray(base) === Array.isArray(saved) ? saved : base
  if (!plain(saved)) return base
  return Object.fromEntries(Object.keys({ ...base, ...saved }).map(k => [k, merge(base[k], saved[k])]))
}

function finish(data) {
  const digits = data.contact.phoneDisplay.replace(/[^\d+]/g, '')
  const phoneLink = digits.length === 10 ? `+91${digits}` : digits
  return { ...data, contact: { ...data.contact, phoneLink, whatsapp: data.contact.whatsapp.replace(/\D/g, ''), enquiry: data.contact.enquiry.replace(/\D/g, '') } }
}

export const withDefaults = saved => merge(defaults, saved)

export let site = finish(defaults)

export function setSite(saved) {
  site = finish(withDefaults(saved))
}

// "{year}" in any text is replaced by the admission year.
export const t = value => String(value ?? '').replaceAll('{year}', site.admissionYear)
