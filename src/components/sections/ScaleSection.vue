<script setup>
import SectionHead from '@/components/ui/SectionHead.vue'
import { stages } from '@/data/site'
</script>

<template>
  <section id="escala">
    <div class="wrap">
      <SectionHead
        tag="Escalabilidad"
        sub="Empiezas pequeño y creces por etapas, sin rehacer el trabajo anterior."
      >
        Del MVP a un sistema <span class="grad">sin límites</span>
      </SectionHead>
      <div class="stages">
        <div v-for="(s, i) in stages" :key="s.title" v-reveal="i" class="stage">
          <small>ETAPA {{ i + 1 }}</small>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
          <div class="blk"><i v-for="(b, j) in s.blocks" :key="j" :class="b"></i></div>
        </div>
      </div>
    </div>
  </section>
</template>
