<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { services } from '@/data/site'
</script>

<template>
  <section id="servicios" class="alt">
    <div class="wrap">
      <SectionHead
        tag="Servicios"
        sub="Diseñamos, desarrollamos y mantenemos aplicaciones web completas."
      >
        Todo lo que tu producto <span class="grad">necesita</span>
      </SectionHead>
      <div class="grid3">
        <div v-reveal class="card wide">
          <div>
            <div class="ico"><AppIcon name="browser" /></div>
            <h3>Aplicaciones web a medida</h3>
            <p>
              Software hecho exactamente para tu negocio: sin plantillas, sin límites y con la
              tecnología correcta para cada caso.
            </p>
          </div>
          <div class="sk">
            <i></i><i></i><i style="width: 80%"></i>
            <div><u></u><u></u></div>
          </div>
        </div>
        <div v-for="(s, i) in services" :key="s.title" v-reveal="i + 1" class="card">
          <div class="ico"><AppIcon :name="s.icon" /></div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
