<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Catalogo from '../components/Catalogo.vue';

import { personajes } from '../constants/personajes';
import { dcPersonajes } from '../constants/dcPersonajes';
import { imagePersonajes } from '../constants/imagePersonajes';

import type { Personaje } from '../interfaces/Personaje';

const route = useRoute();
const router = useRouter();

const categoriaActual = ref('Todos');

const compania = computed(() => {
  return typeof route.query.compania === 'string'
    ? route.query.compania
    : 'marvel';
});

const personajesCompania = computed(() => {
  switch (compania.value) {
    case 'dc':
      return dcPersonajes;

    case 'image':
      return imagePersonajes;

    default:
      return personajes;
  }
});


const personajesFiltrados = computed(() => {
  if (categoriaActual.value === 'Todos') {
    return personajesCompania.value;
  }

  return personajesCompania.value.filter(
    personaje => personaje.categoria === categoriaActual.value
  );
});


function seleccionarPersonaje(personaje: Personaje) {
  router.push({
    path: '/caracteristicas',
    query: {
      personaje: personaje.nombre
    }
  });
}

function cambiarCategoria(categoria: string) {
  categoriaActual.value = categoria;
}
</script>

<template>
  <div class="catalogo-view">
    <Catalogo
      :personajes="personajesFiltrados"
      :categoria-actual="categoriaActual"
      @cambiar-categoria="cambiarCategoria"
      @seleccionar="seleccionarPersonaje"
    />
  </div>
</template>
