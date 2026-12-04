<script setup>
import { reactive } from 'vue'

const estado = reactive({
  tareas: ['Aprender Vue', 'Practicar JavaScript']
})

function agregarTarea() {
  estado.tareas.push(`Nueva tarea ${estado.tareas.length + 1}`)
}
</script>

<template>
  <h3>Mis tareas ({{ estado.tareas.length }})</h3>
  <ul>
    <li v-for="t in estado.tareas">{{ t }}</li>
  </ul>
  <button @click="agregarTarea">Agregar tarea</button>
</template>

