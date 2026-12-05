<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { audience } from '@/data/site'
</script>

<template>
  <section id="publico">
    <div class="wrap">
      <SectionHead
        tag="Para quién trabajamos"
        sub="Desde la idea de un estudiante hasta la plataforma de una gran organización."
      >
        Un equipo para cada <span class="grad">etapa</span>
      </SectionHead>
      <div class="grid3">
        <div v-for="(a, i) in audience" :key="a.title" v-reveal="i" class="card">
          <div class="ico"><AppIcon :name="a.icon" /></div>
          <h3>{{ a.title }}</h3>
          <p>{{ a.text }}</p>
          <ul>
            <li v-for="item in a.items" :key="item"><AppIcon name="ok" />{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
