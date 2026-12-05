import { ref } from 'vue'

const theme = ref('dark')

function apply(value) {
  theme.value = value
  document.documentElement.setAttribute('data-theme', value)
  try {
    localStorage.setItem('kx-theme', value)
  } catch {
    /* almacenamiento no disponible */
  }
}

export function initTheme() {
  let value = 'dark'
  try {
    value =
      localStorage.getItem('kx-theme') ||
      (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  } catch {
    /* usa el tema por defecto */
  }
  apply(value)
}

export const useTheme = () => ({
  theme,
  toggle: () => apply(theme.value === 'dark' ? 'light' : 'dark'),
})
