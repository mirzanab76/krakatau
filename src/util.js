// Smooth-scroll to an anchor using Lenis when available.
export function smoothTo(e, id) {
  if (e) e.preventDefault()
  const el = document.querySelector(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -10, duration: 1.3 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
