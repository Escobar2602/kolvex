<script setup>
import SectionHead from '@/components/ui/SectionHead.vue'
import { techs } from '@/data/site'

const loop = [...techs, ...techs] // duplicado para el bucle infinito
</script>

<template>
  <section id="tec">
    <div class="wrap">
      <SectionHead tag="Tecnologías"
        >Herramientas <span class="grad">modernas</span> y probadas</SectionHead
      >
      <div class="mq">
        <div>
          <div v-for="(t, i) in loop" :key="i" class="t"><i></i>{{ t }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
