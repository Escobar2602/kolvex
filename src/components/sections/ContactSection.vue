<script setup>
import { reactive } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { waLink } from '@/data/site'

const types = ['Pequeña empresa', 'Gran empresa', 'Proyecto universitario']
const form = reactive({ name: '', email: '', type: types[0], message: '' })

// Por ahora abre WhatsApp. Cuando exista el backend, cambiar por un fetch('/api/contact').
const submit = () => {
  const text = `Hola Kolvex, soy ${form.name} (${form.email}). Proyecto: ${form.type}. ${form.message}`
  window.open(waLink(text), '_blank', 'noopener')
}
</script>

<template>
  <section id="contacto" style="padding-top: 20px">
    <div class="wrap">
      <div v-reveal class="cbox">
        <div>
          <span class="tag">Contacto</span>
          <h2>Hablemos de tu <span class="grad">proyecto</span></h2>
          <p>Cuéntanos tu idea y te respondemos con una propuesta clara en menos de 48 horas.</p>
          <div class="ci"><AppIcon name="wa" />+57 321 611 1272</div>
          <div class="ci"><AppIcon name="mail" />hola@kolvex.com</div>
          <div class="ci"><AppIcon name="pin" />Colombia</div>
          <a
            class="btn"
            style="margin-top: 24px"
            target="_blank"
            rel="noopener"
            :href="waLink('Hola Kolvex, quiero agendar una llamada')"
          >
            <AppIcon name="cal" />Agendar una llamada
          </a>
        </div>
        <form @submit.prevent="submit">
          <label>Nombre</label>
          <input v-model="form.name" placeholder="Tu nombre" required />
          <label>Correo electrónico</label>
          <input v-model="form.email" type="email" placeholder="tucorreo@ejemplo.com" required />
          <label>Tipo de proyecto</label>
          <select v-model="form.type">
            <option v-for="t in types" :key="t">{{ t }}</option>
          </select>
          <label>Mensaje</label>
          <textarea v-model="form.message" placeholder="Cuéntanos sobre tu proyecto…"></textarea>
          <button class="btn p">Enviar mensaje <AppIcon name="arrow" /></button>
        </form>
      </div>
    </div>
  </section>
</template>
