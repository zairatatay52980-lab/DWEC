<script setup>
import { reactive, provide,ref} from 'vue'
import ListaProductos from './components/ListaProductos.vue'
import Carrito from './components/Carrito.vue'

const productos = [
  { id: 1, nombre: "Teclado", precio: 25 },
  { id: 2, nombre: "Ratón", precio: 15 },
  { id: 3, nombre: "Monitor", precio: 180 }
]

const carrito = reactive([])

const iva=ref(0.21)
provide("iva",iva)

function fAgregar(producto) {
  // Si ya está suma un uno a cantidad. Si no está lo añade.
  const existe = carrito.find(p => p.id === producto.id)

  if (existe) {
    existe.cantidad++
  } else {
    console.log("Añadimos al carrito" + producto.nombre)
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1
    })
  }
}

function fEliminar(id)
{
  const i = carrito.findIndex(p => p.id === id)
  carrito.splice(i,1)
}

function fCambiar(objeto)
{
  const prod = carrito.find(p=>p.id === objeto.id)
  prod.cantidad = objeto.cantidad
}
</script>

<template>
  <div>
    <h1>Tienda de informática EGIBIDE-ARRIAGA</h1>

    <ListaProductos :productos="productos" @agregar="fAgregar" />

    <Carrito :carrito="carrito" @eliminar="fEliminar" @cambiar="fCambiar"/>
  </div>
</template>
