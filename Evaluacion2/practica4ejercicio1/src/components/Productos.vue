<script setup>
import {reactive, ref} from 'vue'

const contador = ref(0)



function agregarProducto(){
   
}

</script>

<template>

    <h3>Productos</h3>
    <ul>
        <li v-for="producto in productos">
            {{ producto.nombre }} - {{ producto.precio }} 
            <button class="btn-agregar" @click="agregarProducto(producto.nombre, producto.precio)">
            Agregar
          </button>
        </li>
    </ul>

    <h3>Carrito</h3>
    <ul>
        <li>

        </li>
    </ul>


</template>