<script setup>
import { reactive, computed } from 'vue'

const carrito = reactive({
  productos: [
    { nombre: 'Libro', precio: 15 },
    { nombre: 'Café', precio: 3 },
    { nombre: 'Bolígrafo', precio: 2 }
  ]
})

const total = computed(() => 
  carrito.productos.reduce((suma, p) => suma + p.precio, 0)
)
</script>

<template>
  <h3>Carrito</h3>
  <ul>
    <li v-for="p in carrito.productos">{{ p.nombre }} - ${{ p.precio }}</li>
  </ul>
  <p><strong>Total:</strong> ${{ total }}</p>
</template>
