<script setup>
import Productos from './Productos.vue'

function agregarProducto(){
    contador.value++

    estado.matriculas.push({
        idMatricula: Date.now(), // ID único basado en la marca de tiempo
        alumno: nombreAlumno.value.trim(),
        nombreCiclo: ciclo.nombre
    });
}
</script>
<template>



</template>