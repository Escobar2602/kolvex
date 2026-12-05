<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import { stats } from '@/data/site'

const bars = [35, 52, 44, 78, 64, 96]
</script>

<template>
  <section id="inicio" class="hero">
    <div class="g1"></div>
    <div class="g2"></div>
    <div class="gridbg"></div>
    <div class="wrap">
      <div>
        <div v-reveal class="pill"><i></i>Desarrollo web a medida</div>
        <h1 v-reveal="1">Construimos software que <span class="grad">crece contigo.</span></h1>
        <p v-reveal="2" class="lead">
          Aplicativos web para pequeñas y grandes empresas, y proyectos universitarios diseñados
          desde el primer día para escalar.
        </p>
        <div v-reveal="3" class="cta">
          <a class="btn p" href="#contacto">Cotiza tu proyecto <AppIcon name="arrow" /></a>
          <a class="btn" href="#servicios">Ver servicios</a>
        </div>
        <div v-reveal="4" class="stats">
          <div v-for="[value, label] in stats" :key="label">
            <b v-count class="grad">{{ value }}</b
            ><span>{{ label }}</span>
          </div>
        </div>
      </div>
      <div v-reveal="3" class="mock r">
        <div class="chip" style="left: 50px; top: 0"><AppIcon name="bolt" />API en línea</div>
        <div class="win a">
          <div class="bar"><i></i><i></i><i></i></div>
          <div class="bars">
            <span v-for="(h, n) in bars" :key="n" :style="{ '--h': h + '%', '--n': n }"></span>
          </div>
          <em>Crecimiento mensual de usuarios</em>
        </div>
        <div class="win b">
          <h4>Usuarios activos</h4>
          <span class="n">12.480</span><small>+24%</small>
          <svg viewBox="0 0 210 70" width="100%" height="70" style="margin-top: 14px">
            <defs>
              <linearGradient id="lg">
                <stop offset="0" stop-color="#7C5CFF" />
                <stop offset="1" stop-color="#22D3EE" />
              </linearGradient>
            </defs>
            <path
              d="M0 60C30 55 45 40 70 44S110 20 140 26 190 6 210 4"
              fill="none"
              stroke="url(#lg)"
              stroke-width="3"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <div class="chip" style="left: 140px; bottom: 10px">
          <AppIcon name="layers" />Escala automática
        </div>
      </div>
    </div>
  </section>
</template>
