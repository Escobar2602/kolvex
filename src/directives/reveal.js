// Animaciones al hacer scroll. Esperan a que termine la pantalla de carga.
let open
const gate = new Promise((resolve) => (open = resolve))
export const releaseReveal = () => open()

let io
const observer = () =>
  (io ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      }),
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  ))

// v-reveal  |  v-reveal="2" (retraso escalonado)
export const reveal = {
  mounted(el, { value }) {
    el.classList.add('rv')
    if (value != null) el.style.setProperty('--d', value)
    gate.then(() => observer().observe(el))
  },
}

// v-count: anima números como "+50" o "100%"
export const count = {
  mounted(el) {
    const m = el.textContent.match(/^(\D*)(\d+)(\D*)$/)
    if (!m) return
    const n = Number(m[2])
    gate.then(() => {
      const obs = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return
          obs.disconnect()
          const t0 = performance.now()
          const tick = (t) => {
            const p = Math.min((t - t0) / 1600, 1)
            el.textContent = m[1] + Math.round(n * (1 - (1 - p) ** 3)) + m[3]
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        },
        { threshold: 0.5 },
      )
      obs.observe(el)
    })
  },
}
