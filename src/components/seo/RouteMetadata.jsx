import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackEvent } from '../../services/analytics'

const defaultDescription = 'Sri Chaitanya Junior College, Korutla offers MPC with EAPCET and JEE Main coaching, BiPC with NEET coaching, and MEC and CEC with CA Foundation support.'
const metadata = {
  '/': ['Sri Chaitanya Junior College Korutla | MPC, BiPC, MEC & CEC', defaultDescription, 'home'],
  '/about': ['About Sri Chaitanya Junior College Korutla', 'Learn about the academic approach, mentoring and disciplined learning environment at Sri Chaitanya Junior College, Korutla.', 'about'],
  '/courses': ['Intermediate Courses in Korutla | MPC, BiPC, MEC & CEC', defaultDescription, null],
  '/courses/mpc': ['MPC with EAPCET & JEE Main Coaching in Korutla', 'Explore MPC intermediate education with integrated EAPCET and JEE Main preparation in Korutla.', null],
  '/courses/bipc': ['BiPC with NEET Coaching in Korutla', 'Explore BiPC intermediate education with integrated NEET preparation in Korutla.', null],
  '/courses/mec': ['MEC with CA Foundation Coaching in Korutla', 'Explore MEC intermediate education with CA Foundation support in Korutla.', null],
  '/courses/cec': ['CEC with CA Foundation Support in Korutla', 'Explore CEC intermediate education with CA Foundation support in Korutla.', null],
  '/faculty': ['Faculty | Sri Chaitanya Junior College Korutla', 'Meet the educators guiding students at Sri Chaitanya Junior College, Korutla.', 'faculty'],
  '/results': ['Academic Results | SCJC Korutla', 'Discover the academic progress and student success stories of Sri Chaitanya Junior College, Korutla.', 'results'],
  '/gallery': ['Campus Life Gallery | SCJC Korutla', 'Explore academics, activities and campus life at Sri Chaitanya Junior College, Korutla.', 'gallery'],
  '/campus-life': ['Campus Life | SCJC Korutla', 'Experience the focused and supportive learning environment at Sri Chaitanya Junior College, Korutla.', 'gallery'],
  '/admissions': ['Admissions 2026–27 | SCJC Korutla', 'Enquire about MPC, BiPC, MEC and CEC admissions for 2026–27 at Sri Chaitanya Junior College, Korutla.', 'admissions'],
  '/contact': ['Contact Sri Chaitanya Junior College Korutla', 'Contact the SCJC Korutla admissions team, arrange a campus visit or submit an enquiry.', 'contact'],
  '/notices': ['Notices | Sri Chaitanya Junior College Korutla', 'View clearly labelled demonstration notices ready for management-approved academic and admission updates.', null],
  '/events': ['Events | Sri Chaitanya Junior College Korutla', 'Explore clearly labelled demonstration event content for Sri Chaitanya Junior College, Korutla.', null],
}

function setMeta(selector, attribute, value) {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key,value]) => element.setAttribute(key,value))
}

export default function RouteMetadata() {
  const { pathname } = useLocation()
  useEffect(() => {
    const [title, description, target] = metadata[pathname] || [pathname.includes('login') ? 'Secure Login | SCJC Digital Campus' : 'SCJC Digital Campus', 'Secure role-based access to Sri Chaitanya Junior College digital services.', null]
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    const canonical = `https://www.scjckorutla.edu.in${pathname === '/' ? '/' : pathname}`
    setMeta('link[rel="canonical"]', 'href', canonical)
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    trackEvent('page_view', { path: pathname })
    if (target) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ block: 'start' }))
  }, [pathname])
  return null
}
