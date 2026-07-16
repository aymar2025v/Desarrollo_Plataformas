<script setup>
import { ref } from 'vue'

const peliculas = ref([])
const nuevoTitulo = ref('')
const nuevoAnio = ref('')

function agregarPelicula() {
  if (nuevoTitulo.value.trim() === '' || nuevoAnio.value === '') {
    alert('Completa ambos campos')
    return
  }
  peliculas.value.push({
    titulo: nuevoTitulo.value,
    anio: Number(nuevoAnio.value)
  })
  nuevoTitulo.value = ''
  nuevoAnio.value = ''
}

function eliminarPelicula(index) {
  peliculas.value.splice(index, 1)
}
</script>
<template>
  <h2>🎬 Gestor de películas</h2>

  <div>
    <input v-model="nuevoTitulo" placeholder="Título de la película" />
    <input v-model="nuevoAnio" placeholder="Año" type="number" />
    <button @click="agregarPelicula">Agregar</button>
  </div>

  <ul>
    <li v-for="(pelicula, index) in peliculas" :key="index">
      {{ pelicula.titulo }} ({{ pelicula.anio }})
      <button @click="eliminarPelicula(index)">Eliminar</button>
    </li>
  </ul>

  <p v-if="peliculas.length === 0">No hay películas aún. ¡Agrega una!</p>
</template>