<script setup>
import { reactive } from 'vue'

// También se puede ref
const usuario = reactive({
  nombre: 'Ana',
  edad: 25,
  email: 'ana@example.com'
})

function envejecer() {
  // No value
  usuario.edad++
}
</script>

<template>
  <h3>{{ usuario.nombre }} ({{ usuario.edad }})</h3>
  <p>{{ usuario.email }}</p>
  <button @click="envejecer">Cumplir años</button>
</template>

