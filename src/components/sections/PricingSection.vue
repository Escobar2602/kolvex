<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { plans, money, waLink } from '@/data/site'
</script>

<template>
  <section id="precios" class="alt">
    <div class="wrap">
      <SectionHead
        tag="Planes"
        sub="Precios de referencia en pesos colombianos. Cada proyecto se cotiza a medida."
      >
        Un plan para cada <span class="grad">etapa</span>
      </SectionHead>
      <div class="grid3">
        <div
          v-for="(p, i) in plans"
          :key="p.name"
          v-reveal="i"
          :class="['card', 'price', { hot: p.hot }]"
        >
          <em v-if="p.hot" class="bdg">Más elegido</em>
          <h3>{{ p.name }}</h3>
          <div class="pr">{{ p.price ? 'Desde ' + money(p.price) : 'A la medida' }}</div>
          <p>{{ p.text }}</p>
          <ul>
            <li v-for="item in p.items" :key="item"><AppIcon name="ok" />{{ item }}</li>
          </ul>
          <a
            :class="['btn', { p: p.hot }]"
            style="margin-top: 26px; width: 100%; justify-content: center"
            target="_blank"
            rel="noopener"
            :href="waLink('Hola Kolvex, me interesa el plan ' + p.name)"
            >Elegir plan</a
          >
        </div>
      </div>
    </div>
  </section>
</template>
