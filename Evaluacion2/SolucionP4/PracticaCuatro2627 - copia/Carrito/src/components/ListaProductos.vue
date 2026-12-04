<script setup>
import { defineProps, defineEmits } from 'vue'
import Producto from './Producto.vue'

const props = defineProps({
  productos: Array
})

const emit = defineEmits(['agregar'])
</script>

<template>
  <div>
    <h2>Productos</h2>

    <Producto 
      v-for="p in productos" :key="p.id" :producto="p"
      @agregar="$emit('agregar',$event)"
    />
  </div>
</template>
