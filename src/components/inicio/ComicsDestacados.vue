<script setup lang="ts">
import { comics } from '../../constants/comics'

const comicsDestacados = comics.slice(0, 4)
</script>

<template>
  <div class="contenido">
    <div class="section-heading">
      <div>
        <span class="eyebrow">DESCUBRE NUEVAS HISTORIAS</span>
        <h2>CÓMICS <span>DESTACADOS</span></h2>
        <p>Algunas historias que no pueden faltar en tu colección.</p>
      </div>

      <RouterLink to="/tienda" class="text-link">
        Ver toda la tienda →
      </RouterLink>
    </div>

    <div class="comics-grid">
      <div
        v-for="comic in comicsDestacados"
        :key="comic.id"
        class="comic-card"
      >
        <div class="comic-image">
          <img
            v-if="comic.imagen"
            :src="comic.imagen"
            :alt="comic.nombre"
          />

          <div v-else class="image-placeholder">
            <span>COMIC BOOK</span>
            <strong>{{ comic.nombre }}</strong>
          </div>

          <span class="editorial-tag">{{ comic.editorial }}</span>
        </div>

        <div class="comic-info">
          <h3>{{ comic.nombre }}</h3>
          <p>{{ comic.autor }}</p>

          <div class="comic-bottom">
            <strong>${{ comic.precio }} MXN</strong>
            <RouterLink to="/tienda">Ver tienda →</RouterLink>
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

.comics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}

.comic-card {
  background: #191919;
  border: 1px solid #292929;
  transition: .3s;
}

.comic-card:hover {
  transform: translateY(-7px);
  border-color: var(--red, #e62429);
}

.comic-image {
  height: 280px;
  position: relative;
  background: #242424;
  overflow: hidden;
}

.comic-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: .4s;
}

.comic-card:hover img {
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

.editorial-tag {
  position: absolute;
  bottom: 12px;
  left: 12px;
  background: var(--red, #e62429);
  padding: 7px 10px;
  font-size: 10px;
  font-weight: bold;
}

.comic-info {
  padding: 18px;
}

.comic-info h3 {
  font-size: 15px;
  margin-bottom: 8px;
}

.comic-info p {
  color: #888;
  font-size: 12px;
}

.comic-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 22px;
}

.comic-bottom strong {
  color: var(--red, #e62429);
  font-size: 13px;
}

.comic-bottom a {
  color: white;
  font-size: 11px;
  text-decoration: none;
}

@media (max-width: 1000px) {
  .comics-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .contenido {
    padding-left: 6vw;
    padding-right: 6vw;
  }
}

@media (max-width: 700px) {
  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .comics-grid {
    grid-template-columns: 1fr;
  }

  .contenido {
    padding: 70px 6vw;
  }
}
</style>