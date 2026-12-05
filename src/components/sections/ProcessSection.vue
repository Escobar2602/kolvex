<script setup>
import SectionHead from '@/components/ui/SectionHead.vue'
import { steps } from '@/data/site'
</script>

<template>
  <section id="proceso" class="alt">
    <div class="wrap" style="text-align: center">
      <SectionHead tag="Proceso" center sub="Un camino claro, con entregas visibles en cada fase."
        >Cómo trabajamos</SectionHead
      >
      <div class="steps">
        <div v-for="([title, text], i) in steps" :key="title" v-reveal="i" class="step">
          <div class="dot">{{ i + 1 }}</div>
          <h3>{{ title }}</h3>
          <p>{{ text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
