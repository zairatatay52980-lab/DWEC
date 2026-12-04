<script setup>
import { ref, computed } from 'vue'

const nombre = ref('')
const nombreMayus = computed(() => {
  // Por seguridad, prevenir null o undefined
  return (nombre.value || '').toUpperCase()
})
</script>

<template>
  <input
    type="text"
    placeholder="Tu nombre"
    @input="e => nombre = e.target.value"
  />
  <p>Normal: {{ nombre }}</p>
  <p>En mayúsculas: {{ nombreMayus }}</p>
</template>


