<template>
  <div class="editoriales">
    <div class="section-heading centered">
      <div>
        <span class="eyebrow">TRES GRANDES UNIVERSOS</span>
        <h2>EXPLORA POR <span>EDITORIAL</span></h2>
        <p>Encuentra tus personajes e historias favoritas.</p>
      </div>
    </div>

    <div class="editoriales-grid">
      <RouterLink
        to="/catalogo?compania=marvel"
        class="editorial-card marvel"
      >
        <span>01 / EDITORIAL</span>
        <h3>MARVEL</h3>
        <p>Héroes, villanos y universos extraordinarios.</p>
        <strong>Explorar universo →</strong>
      </RouterLink>

      <RouterLink
        to="/catalogo?compania=dc"
        class="editorial-card dc"
      >
        <span>02 / EDITORIAL</span>
        <h3>DC COMICS</h3>
        <p>Legados, grandes héroes y mundos legendarios.</p>
        <strong>Explorar universo →</strong>
      </RouterLink>

      <RouterLink
        to="/catalogo?compania=image"
        class="editorial-card image"
      >
        <span>03 / EDITORIAL</span>
        <h3>IMAGE</h3>
        <p>Historias originales y propuestas diferentes.</p>
        <strong>Explorar universo →</strong>
      </RouterLink>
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

.editoriales {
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

.section-heading p {
  color: #999;
  font-size: 14px;
}

.editoriales-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.editorial-card {
  min-height: 280px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: end;
  text-decoration: none;
  color: white;
  position: relative;
  overflow: hidden;
  transition: .3s;
}

.editorial-card:hover {
  transform: translateY(-6px);
}

.editorial-card span {
  font-size: 10px;
  letter-spacing: 2px;
  opacity: .8;
}

.editorial-card h3 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 55px;
  margin: 15px 0 5px;
}

.editorial-card p {
  font-size: 13px;
  color: #eee;
  margin-bottom: 25px;
}

.editorial-card strong {
  font-size: 11px;
}

.marvel {
  background: linear-gradient(145deg, #e62429, #700b10);
}

.dc {
  background: linear-gradient(145deg, #075db8, #071b42);
}

.image {
  background: linear-gradient(145deg, #d68b16, #673b08);
}

@media (max-width: 1000px) {
  .editoriales {
    padding-left: 6vw;
    padding-right: 6vw;
  }
}

@media (max-width: 700px) {
  .editoriales-grid {
    grid-template-columns: 1fr;
  }

  .editorial-card {
    min-height: 230px;
  }
}

@media (max-width: 480px) {
  .editoriales {
    padding: 70px 6vw;
  }
}
</style>