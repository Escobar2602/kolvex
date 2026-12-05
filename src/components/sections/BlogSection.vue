<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { posts } from '@/data/site'
</script>

<template>
  <section id="blog" class="alt">
    <div class="wrap">
      <SectionHead tag="Blog" sub="Guías sobre desarrollo, escalabilidad y producto.">
        Ideas para construir <span class="grad">mejor</span>
      </SectionHead>
      <div class="grid3">
        <div v-for="(p, i) in posts" :key="p.title" v-reveal="i" class="card">
          <div class="ico"><AppIcon :name="p.icon" /></div>
          <span class="tag" style="margin-bottom: 10px">{{ p.tag }}</span>
          <h3 style="font-size: 20px">{{ p.title }}</h3>
          <p style="margin-top: 12px">Próximamente.</p>
        </div>
      </div>
    </div>
  </section>
</template>
