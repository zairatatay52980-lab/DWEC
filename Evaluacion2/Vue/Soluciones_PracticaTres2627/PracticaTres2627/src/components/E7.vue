<script setup>
import { reactive, computed } from 'vue'

const usuario = reactive({
  nombre: '',
  edad: 0,
  ciudad: ''
})

const descripcion = computed(() => {
  if (!usuario.nombre) return 'Completa los datos...'
  return `${usuario.nombre} tiene ${usuario.edad} años y vive en ${usuario.ciudad || 'algún lugar misterioso'}.`
})
</script>

<template>
  <h2>Perfil de usuario</h2>
  <input placeholder="Nombre" @input="e => usuario.nombre = e.target.value" />
  <input type="number" placeholder="Edad" @input="e => usuario.edad = Number(e.target.value)" />
  <input placeholder="Ciudad" @input="e => usuario.ciudad = e.target.value" />
  <p>{{ descripcion }}</p>
</template>
