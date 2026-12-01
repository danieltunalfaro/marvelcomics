<script setup lang="ts">
import type { Personaje } from '../interfaces/Personaje'

const props = defineProps<{
  personaje: Personaje
}>()

const emit = defineEmits<{
  select: [personaje: Personaje]
}>()
</script>

<template>
  <article class="character-card">
    <div class="card-image-wrap">
      <img
        :src="props.personaje.imagen"
        :alt="`Imagen de ${props.personaje.nombre}`"
        class="card-image"
      />

      <span class="universe-tag">
        {{ props.personaje.universo }}
      </span>
    </div>

    <div class="card-content">
      <span class="card-category">
        {{ props.personaje.categoria }}
      </span>

      <h3>{{ props.personaje.nombre }}</h3>

      <p class="alter-ego">
        {{ props.personaje.alterEgo }}
      </p>

      <div class="power-level">
        <span class="power-label">Nivel de poder</span>

        <div class="power-stars">
          <span
            v-for="estrella in 5"
            :key="estrella"
            :class="{ activa: estrella <= props.personaje.nivelPoder }"
          >
            ★
          </span>
        </div>
      </div>

      <button
        class="details-btn"
        @click="emit('select', props.personaje)"
      >
        Ver características →
      </button>
    </div>
  </article>
</template>

<style scoped>
.character-card {
  background: #111;
  border: 1px solid #242424;
  overflow: hidden;
}

.card-image-wrap {
  position: relative;
  height: 330px;
  overflow: hidden;
  background: #1b1b1b;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: saturate(.85);
}

.universe-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 6px 8px;
  background: rgba(0,0,0,.75);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
}

.card-content {
  padding: 22px;
}

.card-category {
  color: var(--red);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.card-content h3 {
  margin-top: 5px;
  font-family: 'Bebas Neue';
  font-size: 38px;
}

.alter-ego {
  color: #777;
  font-size: 11px;
  margin-bottom: 12px;
}

.power-level {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 18px 0;
  padding: 12px 0;
  border-top: 1px solid #242424;
  border-bottom: 1px solid #242424;
}

.power-label {
  color: #aaa;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
}

.power-stars {
  display: flex;
  gap: 3px;
}

.power-stars span {
  color: #444;
  font-size: 21px;
}

.power-stars span.activa {
  color: #ffc107;
}

.details-btn {
  width: 100%;
  padding: 11px;
  border: 1px solid #333;
  background: transparent;
  color: white;
  cursor: pointer;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  transition: .3s;
}

.details-btn:hover {
  border-color: var(--red);
  background: var(--red);
}
</style>
