<script setup>
import { ref, reactive, computed } from 'vue';

// ==========================================
// 1. ESTRUCTURA DE DATOS (ref y reactive)
// ==========================================

// Primitivos con ref (en el script se acceden con .value)
const nombreAlumno = ref('');
const centroSeleccionado = ref('todos');
const mensajeAlerta = ref('');

// Array estático para poblar el <select> de centros
const listaCentros = [
    { codigo: 'ar', nombre: 'Arriaga' },
    { codigo: 'jo', nombre: 'Jesús Obrero' },
    { codigo: 'mo', nombre: 'Molinuevo' },
    { codigo: 'nc', nombre: 'Nieves Cano' }
];

// Estado complejo con reactive (se accede directamente sin .value)
const estado = reactive({
    ciclos: [
    { id: 1, nombre: 'Desarrollo de Aplicaciones Web (DAW)', centro: 'ar', plazasTotales: 25, plazasOcupadas: 24, activo: true },
    { id: 2, nombre: 'Desarrollo de Aplicaciones Multiplataforma (DAM)', centro: 'ar', plazasTotales: 25, plazasOcupadas: 25, activo: true },
    { id: 3, nombre: 'Automatización y Robótica Industrial', centro: 'jo', plazasTotales: 20, plazasOcupadas: 15, activo: true },
    { id: 4, nombre: 'Integración Social', centro: 'mo', plazasTotales: 30, plazasOcupadas: 10, activo: true },
    { id: 5, nombre: 'Administración y Finanzas', centro: 'nc', plazasTotales: 25, plazasOcupadas: 25, activo: false }
    ],
    matriculas: []
});

// ==========================================
// 2. PROPIEDADES COMPUTADAS (computed)
// ==========================================

// Filtra los ciclos según el campus seleccionado
const ciclosFiltrados = computed(() => {
    if (centroSeleccionado.value === 'todos' || centroSeleccionado.value === '') {
    return estado.ciclos;
    }
    return estado.ciclos.filter(ciclo => ciclo.centro === centroSeleccionado.value);
});

// Suma las plazas libres únicamente de los ciclos que están activos
const totalPlazasLibres = computed(() => {
    return estado.ciclos.reduce((acumulador, ciclo) => {
        if (!ciclo.activo) return acumulador;
        return acumulador + (ciclo.plazasTotales - ciclo.plazasOcupadas);
    }, 0);
});

// Devuelve true si queda al menos 1 plaza libre en todo el centro
const hayPlazasGlobales = computed(() => {
    return totalPlazasLibres.value > 0;
});

// ==========================================
// 3. LÓGICA DE EVENTOS (Funciones)
// ==========================================

// Función auxiliar para traducir el código ('ar') al nombre ('Arriaga')
const obtenerNombreCentro = (codigo) => {
    const encontrado = listaCentros.find(c => c.codigo === codigo);
    return encontrado ? encontrado.nombre : codigo;
};

// Matricular a un alumno en un ciclo concreto
const matricularAlumno = (ciclo) => {
  // 1. Validar que el nombre no esté vacío
    if (nombreAlumno.value.trim() === '') {
        mensajeAlerta.value = '⚠️ Por favor, escribe el nombre del alumno antes de matricular.';
        return;
    }
    // try

  // 2. Validar disponibilidad
    const plazasDisponibles = ciclo.plazasTotales - ciclo.plazasOcupadas;
    if (!ciclo.activo || plazasDisponibles <= 0) {
        mensajeAlerta.value = '⚠️ Este ciclo no admite más matrículas.';
        return;
    }

  // 3. Incrementar plazas ocupadas (reactividad profunda en acción)
    ciclo.plazasOcupadas++;

  // 4. Registrar la matrícula en el historial
    estado.matriculas.push({
        idMatricula: Date.now(), // ID único basado en la marca de tiempo
        alumno: nombreAlumno.value.trim(),
        nombreCiclo: ciclo.nombre
    });

    // 5. Limpiar el formulario y posibles alertas previas
    nombreAlumno.value = '';
    mensajeAlerta.value = '';
};

// Evento @keyup.enter: matricula en el primer ciclo disponible visible
const matricularRapido = () => {
  if (nombreAlumno.value.trim() === '') {
    mensajeAlerta.value = '⚠️ Escribe un nombre antes de pulsar Enter.';
    return;
  }

  // Busca el primer ciclo de los filtrados que esté activo y tenga hueco
  const primerDisponible = ciclosFiltrados.value.find(
    c => c.activo && (c.plazasTotales - c.plazasOcupadas) > 0
  );

  if (primerDisponible) {
    matricularAlumno(primerDisponible);
  } else {
    mensajeAlerta.value = '⚠️ No hay ningún ciclo disponible en este filtro para matrícula rápida.';
  }
};

// Cancelar una matrícula y liberar la plaza
const cancelarMatricula = (index, nombreCiclo) => {
  // 1. Eliminar del array de matrículas usando su índice
  estado.matriculas.splice(index, 1);

  // 2. Buscar el ciclo original y restar 1 plaza ocupada
  const cicloAfectado = estado.ciclos.find(c => c.nombre === nombreCiclo);
  if (cicloAfectado && cicloAfectado.plazasOcupadas > 0) {
    cicloAfectado.plazasOcupadas--;
  }
};
</script>

<template>
  <main class="contenedor">
    <h1>Gestión de Matrículas - Egibide</h1>

    <!-- RESUMEN SUPERIOR (v-if / v-else) -->
    <section class="panel-resumen">
      <p v-if="hayPlazasGlobales" class="info-plazas">
        Plazas libres totales en campus activos: <strong>{{ totalPlazasLibres }}</strong>
      </p>
      <p v-else class="alerta-roja">
        Matrícula cerrada: no quedan plazas disponibles en ningún campus.
      </p>
    </section>

    <!-- CONTROLES: FORMULARIO Y FILTRO (v-model, v-for, @keyup.enter) -->
    <section class="controles">
      <div class="campo">
        <label for="alumno">Nombre del alumno:</label>
        <input
          id="alumno"
          type="text"
          v-model="nombreAlumno"
          @keyup.enter="matricularRapido"
          placeholder="Ej. Ane García (Pulsa Enter para matrícula rápida)"
        />
      </div>

      <div class="campo">
        <label for="filtro-centro">Filtrar por campus:</label>
        <select id="filtro-centro" v-model="centroSeleccionado">
          <option value="todos">Todos los campus</option>
          <option v-for="centro in listaCentros" :key="centro.codigo" :value="centro.codigo">
            {{ centro.nombre }}
          </option>
        </select>
      </div>
    </section>

    <!-- MENSAJE DE ERROR DINÁMICO (v-if) -->
    <p v-if="mensajeAlerta" class="mensaje-error">
      {{ mensajeAlerta }}
    </p>

    <!-- LISTADO DE CICLOS (v-for, :class, :disabled, @click) -->
    <section class="grid-ciclos">
      <article
        v-for="ciclo in ciclosFiltrados"
        :key="ciclo.id"
        class="tarjeta-ciclo"
        :class="{ 'ciclo-no-disponible': !ciclo.activo || (ciclo.plazasTotales - ciclo.plazasOcupadas) === 0 }"
      >
        <div class="info-ciclo">
          <span class="badge-centro">{{ obtenerNombreCentro(ciclo.centro) }}</span>
          <h3>{{ ciclo.nombre }}</h3>
          <p v-if="ciclo.activo">
            Plazas disponibles:
            <strong>{{ ciclo.plazasTotales - ciclo.plazasOcupadas }}</strong> / {{ ciclo.plazasTotales }}
          </p>
          <p v-else class="texto-inactivo">Ciclo desactivado este curso</p>
        </div>

        <button
          @click="matricularAlumno(ciclo)"
          :disabled="!ciclo.activo || (ciclo.plazasTotales - ciclo.plazasOcupadas) === 0"
        >
          {{ (ciclo.plazasTotales - ciclo.plazasOcupadas) === 0 ? 'Completo' : 'Matricular' }}
        </button>
      </article>
    </section>

    <!-- HISTORIAL DE MATRÍCULAS (v-if / v-else, v-for, @click) -->
    <section class="historial">
      <h2>Matrículas registradas en esta sesión ({{ estado.matriculas.length }})</h2>

      <p v-if="estado.matriculas.length === 0" class="vacio">
        Aún no se ha registrado ninguna matrícula en esta sesión.
      </p>

      <ul v-else class="lista-matriculas">
        <li v-for="(matricula, index) in estado.matriculas" :key="matricula.idMatricula">
          <span>
            <strong>{{ matricula.alumno }}</strong> — {{ matricula.nombreCiclo }}
          </span>
          <button class="btn-cancelar" @click="cancelarMatricula(index, matricula.nombreCiclo)">
            Cancelar
          </button>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.contenedor {
  max-width: 800px;
  margin: 0 auto;
  font-family: system-ui, sans-serif;
  padding: 1.5rem;
  color: #2c3e50;
}

.panel-resumen {
  background: #f4f6f8;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.alerta-roja {
  color: #c0392b;
  font-weight: bold;
  margin: 0;
}

.controles {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.campo {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 240px;
}

input, select {
  padding: 0.6rem;
  margin-top: 0.3rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
}

.mensaje-error {
  background-color: #fdecea;
  color: #b71c1c;
  padding: 0.75rem;
  border-radius: 6px;
  border-left: 4px solid #b71c1c;
}

.grid-ciclos {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin: 1.5rem 0;
}

.tarjeta-ciclo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
  transition: opacity 0.2s;
}

/* Clase dinámica aplicada con :class */
.ciclo-no-disponible {
  opacity: 0.55;
  background-color: #f9f9f9;
}

.badge-centro {
  background: #e0f2fe;
  color: #0369a1;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: bold;
}

.info-ciclo h3 {
  margin: 0.4rem 0;
  font-size: 1.1rem;
}

.texto-inactivo {
  color: #7f8c8d;
  font-style: italic;
}

button {
  padding: 0.6rem 1.2rem;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}

button:disabled {
  background-color: #94a3b8;
  cursor: not-allowed;
}

.historial {
  margin-top: 2rem;
  border-top: 2px solid #eee;
  padding-top: 1rem;
}

.lista-matriculas {
  list-style: none;
  padding: 0;
}

.lista-matriculas li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.6rem;
  border-bottom: 1px solid #eee;
}

.btn-cancelar {
  background-color: #ef4444;
  padding: 0.4rem 0.8rem;
  font-size: 0.85rem;
}
</style>