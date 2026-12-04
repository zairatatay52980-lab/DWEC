<script setup>
import { defineProps,inject,computed,defineEmits} from 'vue';

import ProductoCarro from './ProductoCarro.vue'

const props=defineProps({carrito: Array})
const emit = defineEmits(['eliminar','cambiar'])

// Viene desde app.vue
const iva = inject("iva")
// propiedad computada que muestra el importe de la compra
const total = computed(()=>{
    let total=0
    for(const p of props.carrito)
    {
        total = total + p.precio * p.cantidad;
    }
    return total + (total * iva.value)

    // reduce, decimales, ...

})


</script>

<template>
    <div>
        <h2>Carrito</h2>
        <div v-if="carrito.length === 0">Carrito vacío</div>
        <ProductoCarro v-for="p in carrito" 
        :key="p.id"
        :producto="p"
        @eliminar="emit('eliminar',$event)"
        @cambiar="emit('cambiar',$event)"/>



        <h3 v-if="carrito.length !== 0">Total: {{ total }}</h3>
    </div>
</template>