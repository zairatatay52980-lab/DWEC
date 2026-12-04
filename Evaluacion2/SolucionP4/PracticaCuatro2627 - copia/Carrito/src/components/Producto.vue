<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  producto: Object
})

const emit = defineEmits(['agregar'])

function fAgregar() {
  emit('agregar', props.producto)
}
</script>

<template>
  <div>
    <strong>{{ producto.nombre }}</strong> — {{ producto.precio }}€
    <button @click="fAgregar">Agregar</button>
  </div>
</template>
