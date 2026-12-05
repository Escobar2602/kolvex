<script setup>
import { reactive, computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import { quote, money, waLink } from '@/data/site'

const sel = reactive({ type: 0, features: [], deadline: 0 })

const total = computed(() => {
  let base = quote.types[sel.type].price
  sel.features.forEach((i) => (base += quote.features[i].price))
  return Math.round(base * quote.deadlines[sel.deadline].factor)
})
const range = computed(() => `${money(total.value)} – ${money(Math.round(total.value * 1.25))}`)
const summary = computed(() => {
  const extras = sel.features.map((i) => quote.features[i].name)
  return quote.types[sel.type].name + (extras.length ? ' + ' + extras.join(', ') : '')
})
const message = computed(
  () =>
    `Hola Kolvex, hice una cotización: ${summary.value} (${quote.deadlines[sel.deadline].name}). Estimado: ${range.value}`,
)
const toggleFeature = (i) => {
  const at = sel.features.indexOf(i)
  if (at > -1) sel.features.splice(at, 1)
  else sel.features.push(i)
}
</script>

<template>
  <section id="cotizador">
    <div class="wrap">
      <SectionHead tag="Cotizador" sub="Elige lo que necesitas y recibe un estimado al instante.">
        Calcula tu proyecto en <span class="grad">segundos</span>
      </SectionHead>
      <div class="quo">
        <div v-reveal class="card">
          <label>Tipo de proyecto</label>
          <div class="opts">
            <button
              v-for="(t, i) in quote.types"
              :key="t.name"
              type="button"
              :class="['o', { on: sel.type === i }]"
              @click="sel.type = i"
            >
              {{ t.name }}
            </button>
          </div>
          <label>Funciones adicionales</label>
          <div class="opts">
            <button
              v-for="(f, i) in quote.features"
              :key="f.name"
              type="button"
              :class="['o', { on: sel.features.includes(i) }]"
              @click="toggleFeature(i)"
            >
              {{ f.name }}
            </button>
          </div>
          <label>Plazo</label>
          <div class="opts" style="margin-bottom: 0">
            <button
              v-for="(d, i) in quote.deadlines"
              :key="d.name"
              type="button"
              :class="['o', { on: sel.deadline === i }]"
              @click="sel.deadline = i"
            >
              {{ d.name }}
            </button>
          </div>
        </div>
        <div v-reveal="1" class="card">
          <span class="tag">Estimado referencial</span>
          <div class="tot grad">{{ range }}</div>
          <p style="margin: 10px 0 22px">
            {{ summary }}. Valor aproximado; la propuesta final puede variar.
          </p>
          <a class="btn p" target="_blank" rel="noopener" :href="waLink(message)"
            ><AppIcon name="wa" />Solicitar por WhatsApp</a
          >
        </div>
      </div>
    </div>
  </section>
</template>
