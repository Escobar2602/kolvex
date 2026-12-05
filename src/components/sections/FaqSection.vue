<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { faqs } from '@/data/site'
</script>

<template>
  <section id="faq">
    <div class="wrap" style="max-width: 820px">
      <SectionHead tag="Preguntas frecuentes"
        >Resolvemos tus <span class="grad">dudas</span></SectionHead
      >
      <details v-for="[q, a] in faqs" :key="q" v-reveal>
        <summary>{{ q }}<AppIcon name="chev" /></summary>
        <p>{{ a }}</p>
      </details>
    </div>
  </section>
</template>
