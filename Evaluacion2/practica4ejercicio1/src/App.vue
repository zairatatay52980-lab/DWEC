<script setup>
import {ref} from 'vue'

//pagina 57 y 58
import Productos from './components/Productos.vue'
import Carrito from './components/Carrito.vue'

const productos = reactive(
    [
        {nombre: 'Teclado', precio: 25}, 
        {nombre: 'Raton', precio: 15},
        {nombre: 'Monitor', precio: 180} 
    ]
)

</script>

<template>
 

  <main>
    <h2>Tienda de informatica EGIBIDE-ARRIAGA</h2>
    <div>
      <Productos />
    </div>
    <div>
      <Carrito />
    </div>
  </main>
</template>





<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
