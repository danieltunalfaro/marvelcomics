<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { carrito } from '../constants/carrito'
import { useSesion } from '../composables/useSesion'

const route = useRoute()

const {
  usuario,
  sesionIniciada,
  cerrarSesion
} = useSesion()

// Estado del menú principal
const menuAbierto = ref(false)

// Estado del menú de editoriales
const editorialesAbiertas = ref(false)

// Cerrar los menús
const cerrarMenu = () => {
  menuAbierto.value = false
  editorialesAbiertas.value = false
}

// Cerrar sesión
const salirSesion = () => {
  cerrarSesion()
  cerrarMenu()
}

// Cerrar automáticamente al cambiar de ruta
watch(
  () => route.fullPath,
  () => {
    cerrarMenu()
  }
)
</script>

<template>
  <header class="header">
    <div class="contenedor">

      <!-- LOGO -->
      <RouterLink to="/" class="logo" @click="cerrarMenu">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Marvel_Logo.svg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original"
          alt="Marvel"
        />
      </RouterLink>

      <!-- BOTÓN MENÚ HAMBURGUESA -->
      <button
        type="button"
        class="btn-menu"
        :class="{ abierto: menuAbierto }"
        :aria-expanded="menuAbierto"
        aria-label="Abrir o cerrar menú"
        aria-controls="menu-navegacion"
        @click="menuAbierto = !menuAbierto"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <!-- NAVEGACIÓN -->
      <nav
        id="menu-navegacion"
        class="navegacion"
        :class="{ 'menu-visible': menuAbierto }"
      >

        <RouterLink
          to="/"
          class="enlace"
          :class="{ activo: route.path === '/' }"
          @click="cerrarMenu"
        >
          Inicio
        </RouterLink>

        <!-- EDITORIALES -->
        <div
          class="dropdown"
          :class="{ 'dropdown-abierto': editorialesAbiertas }"
        >
          <div class="dropdown-superior">
            <RouterLink
              to="/catalogo"
              class="enlace"
              :class="{ activo: route.path === '/catalogo' }"
              @click="cerrarMenu"
            >
              Personajes
            </RouterLink>

            <button
              type="button"
              class="btn-dropdown"
              aria-label="Desplegar editoriales"
              :aria-expanded="editorialesAbiertas"
              @click="editorialesAbiertas = !editorialesAbiertas"
            >
              <span></span>
            </button>
          </div>

          <div class="dropdown-menu">
            <RouterLink
              to="/catalogo?compania=marvel"
              class="dropdown-item"
              @click="cerrarMenu"
            >
              Marvel
            </RouterLink>

            <RouterLink
              to="/catalogo?compania=dc"
              class="dropdown-item"
              @click="cerrarMenu"
            >
              DC Comics
            </RouterLink>

            <RouterLink
              to="/catalogo?compania=image"
              class="dropdown-item"
              @click="cerrarMenu"
            >
              Image Comics
            </RouterLink>
          </div>
        </div>

        <RouterLink
          to="/tienda"
          class="enlace"
          :class="{ activo: route.path === '/tienda' }"
          @click="cerrarMenu"
        >
          Tienda
        </RouterLink>

        <RouterLink
          to="/calendario"
          class="enlace"
          :class="{ activo: route.path === '/calendario' }"
          @click="cerrarMenu"
        >
          Calendario
        </RouterLink>

        <RouterLink
          to="/soporte"
          class="enlace"
          :class="{ activo: route.path === '/soporte' }"
          @click="cerrarMenu"
        >
          Soporte
        </RouterLink>

                <!-- CARRITO -->
        <RouterLink
          to="/carrito"
          class="carrito-nav"
          :class="{ activo: route.path === '/carrito' }"
          @click="cerrarMenu"
        >
          <span class="icono-carrito">🛒</span>

          <span class="contador-carrito">
            {{ carrito.length }}
          </span>
        </RouterLink>

        <!-- INICIO DE SESIÓN -->
        <RouterLink
          v-if="!sesionIniciada"
          to="/login"
          class="icono-usuario-nav"
          :class="{ activo: route.path === '/login' }"
          aria-label="Iniciar sesión"
          title="Iniciar sesión"
          @click="cerrarMenu"
        >
          <span class="icono-usuario">👤</span>
        </RouterLink>

        <!-- USUARIO AUTENTICADO -->
      <div v-if="sesionIniciada" class="usuario-nav">

        <button class="btn-usuario">
          <span class="saludo-usuario">
            Hola, {{ usuario?.nombre }}
          </span>

          <span class="icono-usuario">
            👤
          </span>
        </button>

        <div class="dropdown-usuario">
          <button
            class="btn-dropdown-salir"
            @click="salirSesion"
          >
            Cerrar sesión
          </button>
        </div>

      </div>



      </nav>
    </div>
  </header>
</template>

<style scoped>
/* HEADER GENERAL */

.header {
  width: 100%;
  background-color: #151515;
  border-bottom: 2px solid #e62429;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.contenedor {
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 25px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
}

/* LOGO */

.logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.logo img {
  width: 90px;
  height: auto;
  object-fit: contain;
}

/* NAVEGACIÓN */

.navegacion {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  flex: 1;
}

.enlace {
  color: white;
  text-decoration: none;
  font-weight: bold;
  font-size: 14px;
  transition: color 0.3s;
  white-space: nowrap;
}

.enlace:hover,
.enlace.activo {
  color: #e62429;
}

/* BOTÓN HAMBURGUESA */

.btn-menu {
  display: none;
  width: 42px;
  height: 42px;
  padding: 9px;
  background: transparent;
  border: 1px solid #444;
  border-radius: 6px;
  cursor: pointer;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
}

.btn-menu span {
  display: block;
  width: 21px;
  height: 2px;
  background: white;
  border-radius: 5px;
  transition: .3s;
}

/* ANIMACIÓN DEL ICONO */

.btn-menu.abierto span:first-child {
  transform: translateY(7px) rotate(45deg);
}

.btn-menu.abierto span:nth-child(2) {
  opacity: 0;
}

.btn-menu.abierto span:last-child {
  transform: translateY(-7px) rotate(-45deg);
}

/* MENÚ DE EDITORIALES */

.dropdown {
  position: relative;
  display: flex;
  align-items: center;
  height: 40px;
}

.dropdown-superior {
  display: flex;
  align-items: center;
  gap: 5px;
}

.dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 160px;
  background-color: #151515;
  border: 1px solid #333;
  border-top: 2px solid #e62429;
  border-radius: 0 0 6px 6px;
  padding: 8px 0;
  z-index: 1000;
}

.dropdown:hover .dropdown-menu {
  display: block;
}

.dropdown-item {
  display: block;
  color: white;
  text-decoration: none;
  padding: 12px 15px;
  font-size: 14px;
  transition: background-color 0.3s;
}

.dropdown-item:hover,
.dropdown-item.router-link-active {
  background-color: #b71c1c;
  color: white;
}

/* BOTÓN DEL SUBMENÚ */

.btn-dropdown {
  display: none;
  background: transparent;
  border: none;
  padding: 8px;
  cursor: pointer;
}

.btn-dropdown span {
  display: block;
  width: 8px;
  height: 8px;
  border-right: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(45deg);
  transition: .3s;
}

.dropdown-abierto .btn-dropdown span {
  transform: rotate(225deg);
}

/* CARRITO */

.carrito-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-decoration: none;
  background-color: #252525;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #444;
  transition: background-color 0.3s;
  flex-shrink: 0;
}

.carrito-nav:hover,
.carrito-nav.activo {
  background-color: #b71c1c;
}

.icono-carrito,
.icono-usuario {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  line-height: 24px;
}

.contador-carrito {
  color: white;
  background-color: #e62429;
  font-size: 12px;
  font-weight: bold;
  min-width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* INICIO DE SESIÓN */

.icono-usuario-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  text-decoration: none;
  background-color: #252525;
  border: 1px solid #444;
  border-radius: 8px;
  transition: background-color 0.3s;
  flex-shrink: 0;
}

.icono-usuario-nav:hover,
.icono-usuario-nav.activo {
  background-color: #b71c1c;
}

/* USUARIO AUTENTICADO */

.usuario-nav {
  position: relative;
  display: flex;
  align-items: center;
}

.btn-usuario {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 10px 14px;
  background-color: #252525;
  border: 1px solid #444;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  transition: background-color 0.3s;
  white-space: nowrap;
}

.saludo-usuario {
  font-size: 13px;
  font-weight: bold;
}

.btn-usuario .icono-usuario {
  font-size: 22px;
}

.btn-usuario:hover {
  background-color: #333;
}

/* DROPDOWN DE CERRAR SESIÓN */

.dropdown-usuario {
  display: none;
  position: absolute;
  top: 100%;
  right: 0;
  min-width: 160px;
  padding-top: 8px;
  z-index: 1001;
}

.usuario-nav:hover .dropdown-usuario,
.usuario-nav:focus-within .dropdown-usuario {
  display: block;
}

.btn-dropdown-salir {
  width: 100%;
  padding: 12px 15px;
  background-color: #252525;
  border: 1px solid #444;
  border-radius: 6px;
  color: white;
  text-align: left;
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-dropdown-salir:hover {
  background-color: #b71c1c;
}

/* TABLETS Y CELULARES */

@media (max-width: 900px) {

  .contenedor {
    flex-wrap: wrap;
    padding: 12px 20px;
    gap: 12px;
  }

  .logo {
    order: 1;
  }

  .btn-menu {
    display: flex;
    order: 2;
    margin-left: auto;
  }

  /* MENÚ PRINCIPAL */

  .navegacion {
    display: none;
    order: 3;
    flex: 0 0 100%;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 10px 0 5px;
    border-top: 1px solid #333;
    box-sizing: border-box;
  }

  .navegacion.menu-visible {
    display: flex;
  }

  .enlace {
    display: block;
    width: 100%;
    box-sizing: border-box;
    padding: 13px 10px;
    font-size: 14px;
  }

  .enlace:hover,
  .enlace.activo {
    background: #222;
  }

  /* SUBMENÚ DE EDITORIALES */

  .dropdown {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    height: auto;
  }

  .dropdown-superior {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .dropdown-superior .enlace {
    flex: 1;
  }

  .btn-dropdown {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 45px;
    height: 42px;
  }

  .dropdown-menu {
    display: none;
    position: static;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    background: #202020;
    border: none;
    border-left: 2px solid #e62429;
    border-radius: 0;
    padding: 5px 0;
  }

  .dropdown:hover .dropdown-menu {
    display: none;
  }

  .dropdown-abierto .dropdown-menu {
    display: block;
  }

  .dropdown-item {
    padding: 12px 25px;
  }

  /* CARRITO */

  .carrito-nav {
    align-self: flex-start;
    margin: 12px 10px;
  }

  /* INICIO DE SESIÓN */

  .icono-usuario-nav {
    margin: 12px 10px;
  }

  /* USUARIO AUTENTICADO */

  .usuario-nav {
    width: 100%;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 13px 10px;
    gap: 0;
    border-top: 1px solid #333;
    box-sizing: border-box;
  }

  .btn-usuario {
    min-width: 170px;
  }

  /* DROPDOWN DENTRO DEL MENÚ */

  .dropdown-usuario {
    position: static;
    display: none;
    width: 100%;
    min-width: 0;
    padding-top: 8px;
    box-sizing: border-box;
  }

  .usuario-nav:focus-within .dropdown-usuario {
    display: block;
  }

  .btn-dropdown-salir {
    width: 170px;
  }
}

/* CELULARES PEQUEÑOS */

@media (max-width: 480px) {

  .contenedor {
    padding: 10px 15px;
  }

  .logo img {
    width: 80px;
  }

  .navegacion {
    padding-top: 10px;
  }

  .enlace {
    font-size: 13px;
  }
}
</style>
