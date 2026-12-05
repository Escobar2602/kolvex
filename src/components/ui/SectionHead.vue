<script setup>
defineProps({ tag: String, sub: String, center: Boolean })
</script>

<template>
  <div>
    <span v-reveal class="tag">{{ tag }}</span>
    <h2 v-reveal="1"><slot /></h2>
    <p v-if="sub" v-reveal="2" class="sub" :style="center ? { margin: '0 auto' } : null">
      {{ sub }}
    </p>
  </div>
</template>
