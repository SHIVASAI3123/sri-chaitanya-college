const provider = import.meta.env.VITE_ANALYTICS_PROVIDER

export function trackEvent(name, properties = {}) {
  if (!provider || navigator.globalPrivacyControl) return
  window.dispatchEvent(new CustomEvent('scjc:analytics', { detail: { name, properties, provider } }))
}

export function initializeAnalytics() {
  document.addEventListener('click', event => {
    const target = event.target.closest('a,button')
    if (!target) return
    const href = target.getAttribute('href') || ''
    const label = target.textContent.trim().slice(0, 80)
    if (href.startsWith('tel:')) trackEvent('phone_click', { label })
    else if (href.includes('wa.me')) trackEvent('whatsapp_click', { label })
    else if (/admission|apply/i.test(label)) trackEvent('admissions_cta', { label, href })
    else if (/brochure/i.test(label)) trackEvent('brochure_download', { label })
  })
}
