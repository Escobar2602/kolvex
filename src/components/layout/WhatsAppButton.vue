<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { waLink } from '@/data/site'

const y = ref(0)
const onScroll = () => (y.value = Math.sin(window.scrollY / 180) * 8)
onMounted(() => addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => removeEventListener('scroll', onScroll))
</script>

<template>
  <a
    id="wa-btn"
    :href="waLink('Hola Kolvex, quiero cotizar un proyecto')"
    target="_blank"
    rel="noopener"
    aria-label="Escribir por WhatsApp"
    :style="{ transform: `translateY(${y}px)` }"
  >
    <span>Escríbenos por WhatsApp</span>
    <b><AppIcon name="wa" /></b>
  </a>
</template>
