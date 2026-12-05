<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { initTheme } from '@/composables/useTheme'
import IconSprite from '@/components/ui/IconSprite.vue'
import LoaderScreen from '@/components/layout/LoaderScreen.vue'
import NavBar from '@/components/layout/NavBar.vue'
import FooterBar from '@/components/layout/FooterBar.vue'
import WhatsAppButton from '@/components/layout/WhatsAppButton.vue'

initTheme()

const progress = ref(0)
const onScroll = () => {
  const h = document.documentElement
  const max = h.scrollHeight - h.clientHeight
  progress.value = max > 0 ? (h.scrollTop / max) * 100 : 0
}
// Luz que sigue al cursor sobre las tarjetas
const onMove = (e) => {
  const card = e.target.closest?.('.card')
  if (!card) return
  const r = card.getBoundingClientRect()
  card.style.setProperty('--mx', e.clientX - r.left + 'px')
  card.style.setProperty('--my', e.clientY - r.top + 'px')
}

onMounted(() => {
  addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('pointermove', onMove)
  onScroll()
})
onUnmounted(() => {
  removeEventListener('scroll', onScroll)
  document.removeEventListener('pointermove', onMove)
})
</script>

<template>
  <IconSprite />
  <LoaderScreen />
  <div id="prog" :style="{ width: progress + '%' }"></div>
  <NavBar />
  <RouterView />
  <FooterBar />
  <WhatsAppButton />
</template>
