<script setup>
import E1 from './components/E1.vue'
import E2 from './components/E2.vue'
import E3 from './components/E3.vue'
import E4 from './components/E4.vue'
import E5 from './components/E5.vue'
import E6 from './components/E6.vue'
import E7 from './components/E7.vue'
import EjercicioCompleto from './components/EjercicioCompleto.vue'
</script>

<template>
  <main>
    <EjercicioCompleto/>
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

