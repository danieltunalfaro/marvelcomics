<template>
  <div id="inicio" class="hero">
    <div class="hero-content">
      <span class="eyebrow">EL UNIVERSO DE LOS CÓMICS</span>

      <h1>
        EXPLORA<br />
        <span>GRANDES</span><br />
        HISTORIAS
      </h1>

      <p>
        Descubre personajes legendarios, explora historias increíbles
        y conoce todo sobre el universo de Marvel, DC Comics e Image Comics.
        Tu próximo cómic favorito está aquí.
      </p>

      <div class="hero-buttons">
        <RouterLink to="/catalogo" class="btn-primary">
          Explorar catálogo
        </RouterLink>

        <RouterLink to="/calendario" class="btn-secondary">
          Próximos estrenos
        </RouterLink>
      </div>

      <div class="hero-info">
        <div>
          <strong>03</strong>
          <span>EDITORIALES</span>
        </div>

        <div>
          <strong>∞</strong>
          <span>HISTORIAS</span>
        </div>

        <div>
          <strong>01</strong>
          <span>UNIVERSO</span>
        </div>
      </div>
    </div>

    <!--
    <div class="hero-decoration">
      <div class="tarjeta-hero tarjeta-roja">
        <span class="texto-pequeno">HEROES</span>
        <h2>UNITED</h2>
      </div>

      <div class="tarjeta-hero tarjeta-azul">
        <span class="texto-pequeno">THE WORLD</span>
        <h2>NEEDS<br />HEROES</h2>
      </div>

      <div class="tarjeta-hero tarjeta-naranja">
        <span class="texto-pequeno">LEGENDS</span>
        <h2>NEVER<br />DIE</h2>
      </div>
    </div>
    -->
  </div>
</template>

<style scoped>
.eyebrow {
  color: var(--red, #e62429);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2.5px;
}

.hero {
  min-height: 720px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 130px 9vw 90px;
  position: relative;

  background:
    linear-gradient(
      90deg,
      rgba(10, 10, 10, 0.95) 0%,
      rgba(10, 10, 10, 0.75) 45%,
      rgba(10, 10, 10, 0.35) 100%
    ),
    url('https://i.pinimg.com/originals/24/80/33/24803399b1e822aa1cc59606fe4e8624.gif');

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.hero-content {
  max-width: 680px;
  position: relative;
  z-index: 2;
}

.hero h1 {
  margin: 22px 0;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(75px, 10vw, 140px);
  line-height: .85;
  letter-spacing: 2px;
}

.hero h1 span {
  color: var(--red, #e62429);
}

.hero-content > p {
  max-width: 550px;
  color: #aaa;
  line-height: 1.8;
  font-size: 15px;
}

.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 32px;
}

.btn-primary,
.btn-secondary {
  display: inline-block;
  padding: 15px 24px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
  text-decoration: none;
  transition: .3s;
}

.btn-primary {
  background: var(--red, #e62429);
  color: white;
}

.btn-primary:hover {
  background: #bd151a;
  transform: translateY(-3px);
}

.btn-secondary {
  border: 1px solid #555;
  color: white;
}

.btn-secondary:hover {
  border-color: var(--red, #e62429);
  color: var(--red, #e62429);
}

.hero-info {
  display: flex;
  gap: 45px;
  margin-top: 65px;
}

.hero-info div {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.hero-info strong {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 35px;
}

.hero-info span {
  color: #888;
  font-size: 9px;
  letter-spacing: 1.5px;
}

/* TARJETAS DECORATIVAS */

.hero-decoration {
  width: 380px;
  height: 420px;
  position: relative;
  flex-shrink: 0;
}

.tarjeta-hero {
  width: 280px;
  min-height: 300px;
  padding: 30px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border: 5px solid white;
  box-shadow: 8px 8px 0 #000;
  overflow: hidden;
  position: absolute;
}

.tarjeta-roja {
  background-color: #b5121b;
  transform: rotate(-6deg);
  top: 0;
  left: 10px;
  z-index: 2;
}

.tarjeta-azul {
  background-color: #174d83;
  transform: rotate(8deg);
  top: 115px;
  right: 0;
  z-index: 3;
}

.tarjeta-naranja {
  background-color: #f39213;
  transform: rotate(-10deg);
  bottom: 0;
  left: 0;
  z-index: 1;
}

.texto-pequeno {
  font-size: clamp(12px, 2vw, 17px);
  letter-spacing: 3px;
  font-weight: 600;
  max-width: 100%;
  overflow-wrap: break-word;
}

.tarjeta-hero h2 {
  font-size: clamp(28px, 5vw, 52px);
  line-height: .9;
  margin: 8px 0 0;
  max-width: 100%;
  box-sizing: border-box;
  overflow-wrap: anywhere;
}

/* RESPONSIVE */

@media (max-width: 1000px) {
  .hero {
    padding-left: 6vw;
    padding-right: 6vw;
  }

  .hero-decoration {
    transform: scale(.8);
    margin-right: -35px;
  }
}

@media (max-width: 700px) {
  .hero {
    background-position: center;
    background-size: cover;
  }

  .hero-decoration {
    align-self: center;
    margin: 10px 0 0;
    transform: scale(.85);
  }

  .hero-info {
    gap: 25px;
  }
}

@media (max-width: 480px) {
  .hero h1 {
    font-size: 75px;
  }

  .hero-decoration {
    transform: scale(.7);
    transform-origin: top center;
    margin-bottom: -100px;
  }

  .hero-info {
    gap: 20px;
  }
}
</style>