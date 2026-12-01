<script setup lang="ts">
import { estrenos } from '../../constants/estrenos'

const proximosEstrenos = estrenos.slice(0, 3)

const formatearFecha = (fecha: string) => {
  return new Date(fecha + 'T12:00:00').toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}
</script>

<template>
  <div class="contenido estrenos">
    <div class="section-heading">
      <div>
        <span class="eyebrow">NO TE PIERDAS NINGÚN LANZAMIENTO</span>
        <h2>PRÓXIMOS <span>ESTRENOS</span></h2>
        <p>Mantente al día con los nuevos lanzamientos.</p>
      </div>

      <RouterLink to="/calendario" class="text-link">
        Ver calendario →
      </RouterLink>
    </div>

    <div class="estrenos-grid">
      <div
        v-for="estreno in proximosEstrenos"
        :key="estreno.titulo"
        class="estreno-card"
      >
        <div class="estreno-image">
          <img
            v-if="estreno.imagen"
            :src="estreno.imagen"
            :alt="estreno.titulo"
          />

          <div v-else class="image-placeholder">
            <span>PRÓXIMO LANZAMIENTO</span>
            <strong>{{ estreno.titulo }}</strong>
          </div>
        </div>

        <div class="estreno-info">
          <span>{{ estreno.editorial }}</span>
          <h3>{{ estreno.titulo }}</h3>
          <p>{{ estreno.autor }}</p>

          <div class="estreno-bottom">
            <strong>${{ estreno.precio }} MXN</strong>
            <small>{{ formatearFecha(estreno.fechaestreno) }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.eyebrow {
  color: var(--red, #e62429);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2.5px;
}

.contenido {
  padding: 100px 9vw;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 25px;
  margin-bottom: 40px;
}

.section-heading h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(38px, 5vw, 65px);
  margin: 12px 0;
}

.section-heading h2 span {
  color: var(--red, #e62429);
}

.section-heading p {
  color: #999;
  font-size: 14px;
}

.text-link {
  color: white;
  text-decoration: none;
  font-size: 12px;
  font-weight: bold;
  white-space: nowrap;
}

.text-link:hover {
  color: var(--red, #e62429);
}

.estrenos-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.estreno-card {
  background: #191919;
  border: 1px solid #292929;
  transition: .3s;
  overflow: hidden;
}

.estreno-card:hover {
  border-color: var(--red, #e62429);
}

.estreno-image {
  height: 230px;
  position: relative;
  background: #242424;
  overflow: hidden;
}

.estreno-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: .4s;
}

.estreno-card:hover img {
  transform: scale(1.05);
}

.image-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  padding: 20px;
  text-align: center;
  background: radial-gradient(circle, #383838, #181818);
}

.image-placeholder span {
  color: var(--red, #e62429);
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 2px;
}

.image-placeholder strong {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 27px;
}

.estreno-info {
  padding: 20px;
}

.estreno-info > span {
  color: var(--red, #e62429);
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 1px;
}

.estreno-info h3 {
  font-size: 15px;
  margin-top: 12px;
  margin-bottom: 8px;
}

.estreno-info p {
  color: #888;
  font-size: 12px;
}

.estreno-bottom {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 10px;
  margin-top: 22px;
}

.estreno-bottom strong {
  color: var(--red, #e62429);
  font-size: 13px;
}

.estreno-bottom small {
  color: #999;
  font-size: 10px;
  text-align: right;
}

@media (max-width: 1000px) {
  .contenido {
    padding-left: 6vw;
    padding-right: 6vw;
  }
}

@media (max-width: 700px) {
  .estrenos-grid {
    grid-template-columns: 1fr;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .contenido {
    padding: 70px 6vw;
  }
}
</style>