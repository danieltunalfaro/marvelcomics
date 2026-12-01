<script setup lang="ts">
import PersonajeCard from './PersonajeCard.vue'
import type { Personaje } from '../interfaces/Personaje'

defineProps<{
  personajes: Personaje[]
  categoriaActual: string
}>()

const emit = defineEmits<{
  cambiarCategoria: [categoria: string]
  seleccionar: [personaje: Personaje]
}>()

const categorias = ['Todos', 'Héroe', 'Villano']
</script>

<template>
  <section id="catalogo" class="catalogo-section">

    <!-- ENCABEZADO -->
    <div class="section-heading">
      <span class="section-label">DESCUBRE SUS HISTORIAS</span>

      <h2>EXPLORA LOS PERSONAJES</h2>

      <p>
        Selecciona un personaje para consultar sus poderes,
        habilidades y principales características.
      </p>
    </div>

    <!-- FILTROS -->
    <div class="filters-container">
      <span class="filters-title">FILTRAR POR CATEGORÍA</span>

      <div class="filters">
        <button
          v-for="categoria in categorias"
          :key="categoria"
          class="filter-btn"
          :class="{ selected: categoriaActual === categoria }"
          @click="emit('cambiarCategoria', categoria)"
        >
          {{ categoria }}
        </button>
      </div>
    </div>

    <!-- TARJETAS -->
    <div v-if="personajes.length > 0" class="character-grid">
      <PersonajeCard
        v-for="personaje in personajes"
        :key="personaje.id"
        :personaje="personaje"
        @select="emit('seleccionar', $event)"
      />
    </div>

    <!-- SIN RESULTADOS -->
    <div v-else class="sin-resultados">
      <span>NO HAY PERSONAJES DISPONIBLES</span>
      <p>Intenta seleccionar otra categoría.</p>
    </div>

  </section>
</template>

<style scoped>
.catalogo-section {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px 0 60px;
}

/* ENCABEZADO */
.section-heading {
  max-width: 650px;
  margin-bottom: 40px;
}

.section-label {
  color: var(--red, #e62429);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2.5px;
}

.section-heading h2 {
  margin: 10px 0 12px;
  color: white;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(30px, 4vw, 42px);
}

.section-heading p {
  color: #999;
  font-size: 13px;
  line-height: 1.8;
  margin: 0;
}

/* FILTROS */
.filters-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 28px;
  padding: 18px 20px;
  background: #141414;
  border: 1px solid #292929;
}

.filters-title {
  color: #888;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 9px 17px;
  background: transparent;
  color: #aaa;
  border: 1px solid #333;
  cursor: pointer;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  transition: .3s;
}

.filter-btn.selected,
.filter-btn:hover {
  color: #fff;
  border-color: var(--red, #e62429);
  background: rgba(230, 36, 41, 0.12);
}

/* CUADRÍCULA */
.character-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px;
}

/* SIN RESULTADOS */
.sin-resultados {
  padding: 60px 20px;
  text-align: center;
  background: #141414;
  border: 1px solid #292929;
}

.sin-resultados span {
  color: var(--red, #e62429);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.sin-resultados p {
  color: #888;
  font-size: 12px;
  margin-top: 10px;
}

/* RESPONSIVE */
@media (max-width: 1000px) {
  .character-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
}

@media (max-width: 650px) {
  .catalogo-section {
    padding: 10px 0 40px;
  }

  .section-heading {
    margin-bottom: 30px;
  }

  .filters-container {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
    padding: 16px;
  }

  .filters {
    width: 100%;
  }

  .filter-btn {
    flex: 1;
    padding: 10px;
  }

  .character-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
