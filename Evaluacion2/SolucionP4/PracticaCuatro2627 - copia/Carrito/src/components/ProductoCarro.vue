<script setup>
import {defineProps,defineEmits} from 'vue'
const emit = defineEmits(['eliminar','cambiar'])
const props = defineProps({
  producto: Object
})
</script>
<template>
 <div>
    <strong>{{ producto.nombre }}</strong> — {{ producto.precio }}€
    <input type="number" v-model="producto.cantidad"
    @change="emit   ('cambiar',{id:producto.id,cantidad:producto.cantidad})"/>
    <button @click="emit('eliminar',producto.id)">Eliminar</button>
  </div>
</template>
 