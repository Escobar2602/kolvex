<script setup>
import { ref, onMounted } from 'vue'
import { releaseReveal } from '@/directives/reveal'

const hidden = ref(false)
const finish = () => {
  hidden.value = true
  releaseReveal()
}

onMounted(() => {
  const go = () => setTimeout(finish, 700)
  if (document.readyState === 'complete') go()
  else addEventListener('load', go, { once: true })
  setTimeout(finish, 3000)
})
</script>

<template>
  <div id="ld" :class="{ x: hidden }"><b>K</b></div>
</template>
