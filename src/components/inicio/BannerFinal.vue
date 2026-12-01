<template>
  <div class="final-banner">
    <span class="eyebrow">TU AVENTURA COMIENZA AQUÍ</span>

    <h2>
      ¿LISTO PARA DESCUBRIR<br />
      <span>UNA NUEVA HISTORIA?</span>
    </h2>

    <p>
      Explora nuestro catálogo y encuentra tu próximo cómic favorito.
    </p>

    <RouterLink to="/catalogo" class="btn-primary">
      Comenzar a explorar →
    </RouterLink>
  </div>
</template>

<style scoped>
.eyebrow {
  color: var(--red, #e62429);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2.5px;
}

.final-banner {
  margin: 80px 9vw;
  padding: 80px 30px;
  text-align: center;
  background:
    radial-gradient(
      ellipse at center,
      rgba(230, 36, 41, .23),
      transparent 65%
    ),
    #1b1b1b;
  border: 1px solid #333;
}

.final-banner h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(40px, 6vw, 75px);
  line-height: .95;
  margin: 20px 0;
}

.final-banner h2 span {
  color: var(--red, #e62429);
}

.final-banner p {
  color: #aaa;
  font-size: 14px;
  margin-bottom: 30px;
}

.btn-primary {
  display: inline-block;
  padding: 15px 24px;
  background: var(--red, #e62429);
  color: white;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
  text-decoration: none;
  transition: .3s;
}

.btn-primary:hover {
  background: #bd151a;
  transform: translateY(-3px);
}

@media (max-width: 480px) {
  .final-banner {
    margin: 40px 6vw;
    padding: 60px 20px;
  }
}
</style>