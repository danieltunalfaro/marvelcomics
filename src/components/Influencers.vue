<script setup lang="ts">
import { influencers } from '../constants/influencers'
</script>

<template>
  <div class="influencers-view">

    <!-- ENCABEZADO -->
    <div class="encabezado">
      <div>
        <h1>Creadores de contenido</h1>
        <p>
          Conoce personas y canales que comparten contenido
          sobre cómics y el universo Marvel.
        </p>
      </div>
    </div>

    <!-- CATÁLOGO DE INFLUENCERS -->
    <div class="catalogo-influencers">

      <div
        v-for="influencer in influencers"
        :key="influencer.nombre"
        class="influencer-card"
      >

        <!-- IMAGEN -->
        <div class="influencer-imagen">
          <img
            :src="influencer.imagen"
            :alt="influencer.nombre"
          />
        </div>

        <!-- INFORMACIÓN -->
        <div class="influencer-informacion">

          <h2>{{ influencer.nombre }}</h2>

          <p>{{ influencer.descripcion }}</p>

          <div class="influencer-pie">
            <a
              :href="influencer.enlace"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-contenido"
            >
              Consultar contenido
              <span>↗</span>
            </a>
          </div>

        </div>

      </div>

    </div>

  </div>
</template>

<style scoped>
/* CONTENEDOR PRINCIPAL */

.influencers-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 35px 25px;
  color: white;
}

/* ENCABEZADO */

.encabezado {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 35px;
}

.encabezado h1 {
  color: #e62429;
  font-size: 32px;
  margin-bottom: 10px;
}

.encabezado p {
  color: #cccccc;
  margin: 0;
  line-height: 1.6;
}

/* CATÁLOGO */

.catalogo-influencers {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px;
}

/* TARJETAS */

.influencer-card {
  background-color: #181818;
  border: 1px solid #333;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s, border-color 0.3s;
}

.influencer-card:hover {
  transform: translateY(-5px);
  border-color: #e62429;
}

/* IMAGEN */

.influencer-imagen {
  width: 100%;
  height: 220px;
  background-color: #252525;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;
}

.influencer-imagen img {
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #444;
}

/* INFORMACIÓN */

.influencer-informacion {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.influencer-informacion h2 {
  color: #e62429;
  font-size: 20px;
  margin: 0 0 15px;
}

.influencer-informacion p {
  color: #cccccc;
  font-size: 14px;
  margin: 0;
  line-height: 1.6;
}

/* PIE DE TARJETA */

.influencer-pie {
  margin-top: auto;
  padding-top: 25px;
}

.btn-contenido {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  background-color: #e62429;
  color: white;
  padding: 12px 8px;
  border-radius: 6px;
  font-weight: bold;
  font-size: 13px;
  text-decoration: none;
  transition: background-color 0.3s;
}

.btn-contenido:hover {
  background-color: #b71c1c;
}

/* DISEÑO RESPONSIVO */

@media (max-width: 900px) {
  .catalogo-influencers {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .encabezado {
    flex-direction: column;
    align-items: flex-start;
  }

  .catalogo-influencers {
    grid-template-columns: 1fr;
  }

  .influencer-imagen {
    height: 200px;
  }
}
</style>
