<template>
  <div class="caracteristicas">
    <div class="section-heading centered">
      <div>
        <span class="eyebrow">MUCHO MÁS QUE UNA WIKI</span>
        <h2>DESCUBRE TODO LO QUE <span>OFRECEMOS</span></h2>
      </div>
    </div>

    <div class="features-grid">
      <div class="feature-card">
        <div class="feature-icon">✦</div>
        <h3>Catálogo de personajes</h3>
        <p>
          Conoce héroes y villanos, sus habilidades, historias,
          debilidades y características.
        </p>
        <RouterLink to="/catalogo">Explorar personajes →</RouterLink>
      </div>

      <div class="feature-card">
        <div class="feature-icon">▣</div>
        <h3>Tienda de cómics</h3>
        <p>
          Descubre diferentes cómics, consulta sus precios
          y agrega tus favoritos al carrito.
        </p>
        <RouterLink to="/tienda">Visitar tienda →</RouterLink>
      </div>

      <div class="feature-card">
        <div class="feature-icon">▦</div>
        <h3>Calendario de estrenos</h3>
        <p>
          Consulta los próximos lanzamientos y mantente
          informado sobre nuevas publicaciones.
        </p>
        <RouterLink to="/calendario">Ver calendario →</RouterLink>
      </div>

      <div class="feature-card">
        <div class="feature-icon">▶</div>
        <h3>Contenido multimedia</h3>
        <p>
          Explora recomendaciones y contenido relacionado
          con el mundo de los cómics.
        </p>
        <RouterLink to="/influencers">Ver contenido →</RouterLink>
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

.caracteristicas {
  padding: 100px 9vw;
  background: #171717;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 25px;
  margin-bottom: 40px;
}

.centered {
  justify-content: center;
  text-align: center;
}

.section-heading h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(38px, 5vw, 65px);
  margin: 12px 0;
}

.section-heading h2 span {
  color: var(--red, #e62429);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.feature-card {
  padding: 28px 22px;
  background: #202020;
  border: 1px solid #303030;
  transition: .3s;
}

.feature-card:hover {
  border-color: var(--red, #e62429);
  transform: translateY(-5px);
}

.feature-icon {
  color: var(--red, #e62429);
  font-size: 35px;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 15px;
  margin-bottom: 12px;
}

.feature-card p {
  color: #999;
  font-size: 12px;
  line-height: 1.8;
  min-height: 85px;
}

.feature-card a {
  color: white;
  font-size: 11px;
  font-weight: bold;
  text-decoration: none;
}

.feature-card a:hover {
  color: var(--red, #e62429);
}

@media (max-width: 1000px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .caracteristicas {
    padding-left: 6vw;
    padding-right: 6vw;
  }
}

@media (max-width: 480px) {
  .features-grid {
    grid-template-columns: 1fr;
  }

  .caracteristicas {
    padding: 70px 6vw;
  }
}
</style>