<script setup>
import { ref } from 'vue'

const texto = ref('')

function actualizar(e) {
  // e.target es el elemento que genera el evento (la caja de texto)
  texto.value = e.target.value
}
</script>

<template>
  <input type="text" @input="actualizar" placeholder="Escribe algo..." />
  <p>Has escrito: {{ texto }}</p>
</template>