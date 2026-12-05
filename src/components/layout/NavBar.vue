<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import { navLinks } from '@/data/site'
import { useTheme } from '@/composables/useTheme'

const { toggle } = useTheme()
</script>

<template>
  <header>
    <div class="wrap nav">
      <a class="logo" href="#inicio"><b>K</b>Kolvex</a>
      <nav class="links">
        <a v-for="[href, label] in navLinks" :key="href" :href="href">{{ label }}</a>
      </nav>
      <div class="acts">
        <button id="theme" aria-label="Cambiar tema" @click="toggle">
          <AppIcon name="moon" class="moon" /><AppIcon name="sun" class="sun" />
        </button>
        <a class="btn p hero-cta" href="#contacto" style="padding: 11px 20px">Cotizar proyecto</a>
      </div>
    </div>
  </header>
</template>
