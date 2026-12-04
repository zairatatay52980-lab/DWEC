<script setup>
import TheWelcome from '../components/TheWelcome.vue'
</script>

<template>
  <div>
    <h1>Acceso a banca online</h1>

    <div>
      <label for="identificador">Identificador :</label>
       <input type="text" name="identificador" >
    </div>
    <div>
      <label for="contrasenna">Contraseña :</label>
      <input type="password" name="contrasenna">
    </div>

    <button @click="fIniciarSesion">Iniciar Sesion</button>
  </div>
</template>
