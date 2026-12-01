<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

import {
  carrito,
  eliminarDelCarrito,
  vaciarCarrito
} from '../constants/carrito'


type ComicCarrito = (typeof carrito.value)[number] & {
  cantidad: number
}

interface Compra {
  id: number
  fecha: string
  comics: ComicCarrito[]
  total: number
}


const mostrarPopup = ref(false)

function cargarHistorial(): Compra[] {
  try {
    const historialGuardado = localStorage.getItem('historialCompras')

    return historialGuardado
      ? JSON.parse(historialGuardado)
      : []
  } catch {
    return []
  }
}

const historialCompras = ref<Compra[]>(cargarHistorial())


const comicsCarrito = computed(() => {
  const agrupados = new Map<number, ComicCarrito>()

  carrito.value.forEach(comic => {
    if (agrupados.has(comic.id)) {
      agrupados.get(comic.id)!.cantidad++
    } else {
      agrupados.set(comic.id, {
        ...comic,
        cantidad: 1
      })
    }
  })

  return Array.from(agrupados.values())
})


const totalCompra = computed(() => {
  return comicsCarrito.value.reduce((total, comic) => {
    return total + comic.precio * comic.cantidad
  }, 0)
})


const cantidadTotal = computed(() => {
  return carrito.value.length
})


function quitarComic(id: number) {
  eliminarDelCarrito(id)
}


function guardarHistorial() {
  localStorage.setItem(
    'historialCompras',
    JSON.stringify(historialCompras.value)
  )
}


function finalizarCompra() {
  if (carrito.value.length === 0) {
    return
  }


  const nuevaCompra: Compra = {
    id: Date.now(),
    fecha: new Date().toISOString(),
    comics: comicsCarrito.value.map(comic => ({
      ...comic
    })),
    total: totalCompra.value
  }


  historialCompras.value.unshift(nuevaCompra)


  guardarHistorial()


  vaciarCarrito()


  mostrarPopup.value = true
}


function formatearFecha(fecha: string) {
  return new Date(fecha).toLocaleString('es-MX', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}


function cerrarPopup() {
  mostrarPopup.value = false
}
</script>

<template>
  <div class="carrito-view">


    <div class="encabezado">
      <h1>Mi carrito</h1>
      <p>Revisa los cómics que has agregado a tu compra.</p>
    </div>


    <div v-if="carrito.length === 0" class="carrito-vacio">

      <h2>Tu carrito está vacío</h2>
      <p>Aún no has agregado ningún cómic.</p>

      <RouterLink to="/tienda" class="btn-tienda">
        Ir a la tienda
      </RouterLink>

    </div>

    <div v-else class="contenido-carrito">


      <div class="lista-comics">

        <div
          v-for="comic in comicsCarrito"
          :key="comic.id"
          class="comic-carrito"
        >

          <div class="comic-imagen">
            <img
              :src="comic.imagen"
              :alt="comic.nombre"
            />
          </div>

          <div class="comic-info">

            <h2>{{ comic.nombre }}</h2>

            <p>
              <strong>Autor:</strong>
              {{ comic.autor }}
            </p>

            <p>
              <strong>Editorial:</strong>
              {{ comic.editorial }}
            </p>

            <p>
              <strong>Precio:</strong>
              ${{ comic.precio }} MXN
            </p>

            <p>
              <strong>Cantidad:</strong>
              {{ comic.cantidad }}
            </p>

            <h3>
              Subtotal: ${{ comic.precio * comic.cantidad }} MXN
            </h3>

            <button
              class="btn-eliminar"
              @click="quitarComic(comic.id)"
            >
              Eliminar
            </button>

          </div>

        </div>

      </div>


      <div class="resumen">

        <h2>Resumen de compra</h2>

        <div class="resumen-dato">
          <span>Artículos:</span>
          <span>{{ cantidadTotal }}</span>
        </div>

        <div class="resumen-dato total">
          <span>Total:</span>
          <span>${{ totalCompra }} MXN</span>
        </div>

        <button
          class="btn-vaciar"
          @click="vaciarCarrito"
        >
          Vaciar carrito
        </button>

        <button
          class="btn-comprar"
          @click="finalizarCompra"
        >
          Finalizar compra
        </button>

      </div>

    </div>


    <div class="historial">

      <div class="historial-encabezado">
        <div>
          <h2>Historial de compras</h2>
          <p>Consulta los cómics que has comprado anteriormente.</p>
        </div>

        <span class="contador-compras">
          {{ historialCompras.length }}
          {{ historialCompras.length === 1 ? 'compra' : 'compras' }}
        </span>
      </div>


      <div
        v-if="historialCompras.length === 0"
        class="historial-vacio"
      >
        <h3>Aún no tienes compras registradas</h3>
        <p>
          Cuando finalices una compra, aparecerá aquí con sus detalles.
        </p>
      </div>


      <div v-else class="lista-compras">

        <div
          v-for="compra in historialCompras"
          :key="compra.id"
          class="compra-historial"
        >


          <div class="compra-encabezado">

            <div>
              <span class="compra-numero">
                COMPRA #{{ compra.id }}
              </span>

              <p class="compra-fecha">
                {{ formatearFecha(compra.fecha) }}
              </p>
            </div>

            <span class="compra-estado">
              Completada
            </span>

          </div>


          <div class="productos-comprados">

            <div
              v-for="comic in compra.comics"
              :key="comic.id"
              class="producto-comprado"
            >

              <div class="producto-imagen">
                <img
                  :src="comic.imagen"
                  :alt="comic.nombre"
                />
              </div>

              <div class="producto-informacion">

                <h3>{{ comic.nombre }}</h3>

                <p>{{ comic.editorial }}</p>

                <p>
                  Cantidad: {{ comic.cantidad }}
                </p>

              </div>

              <div class="producto-precio">
                ${{ comic.precio * comic.cantidad }} MXN
              </div>

            </div>

          </div>


          <div class="compra-total">
            <span>Total de compra</span>

            <strong>
              ${{ compra.total }} MXN
            </strong>
          </div>

        </div>

      </div>

    </div>


    <div
      v-if="mostrarPopup"
      class="popup-fondo"
    >

      <div class="popup-compra">

        <div class="popup-icono">
          ✓
        </div>

        <h2>¡Gracias por su compra!</h2>

        <p>
          Tu compra se ha realizado correctamente.
          ¡Esperamos que disfrutes tus cómics!
        </p>

        <button
          class="btn-popup"
          @click="cerrarPopup"
        >
          Aceptar
        </button>

      </div>

    </div>

  </div>
</template>

<style scoped>
.carrito-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 35px 25px;
  color: white;
}

.encabezado {
  margin-bottom: 30px;
}

.encabezado h1 {
  color: #e62429;
  font-size: 32px;
  margin-bottom: 10px;
}

.encabezado p {
  color: #ccc;
}



.carrito-vacio {
  text-align: center;
  background-color: #181818;
  padding: 50px 20px;
  border-radius: 10px;
}

.carrito-vacio h2 {
  color: #e62429;
}

.carrito-vacio p {
  color: #ccc;
  margin-bottom: 25px;
}

.btn-tienda {
  display: inline-block;
  background-color: #e62429;
  color: white;
  padding: 12px 20px;
  border-radius: 6px;
  text-decoration: none;
}



.contenido-carrito {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 25px;
  align-items: start;
}



.lista-comics {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.comic-carrito {
  display: flex;
  gap: 20px;
  background-color: #181818;
  border: 1px solid #333;
  padding: 20px;
  border-radius: 10px;
}

.comic-imagen {
  width: 130px;
  height: 180px;
  flex-shrink: 0;
}

.comic-imagen img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.comic-info {
  flex: 1;
}

.comic-info h2 {
  color: #e62429;
  font-size: 20px;
  margin-top: 0;
}

.comic-info p {
  color: #ccc;
  font-size: 14px;
  margin: 8px 0;
}

.comic-info h3 {
  color: white;
}

.btn-eliminar {
  background-color: #444;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 6px;
  cursor: pointer;
}

.btn-eliminar:hover {
  background-color: #b71c1c;
}



.resumen {
  background-color: #181818;
  border: 1px solid #333;
  border-radius: 10px;
  padding: 25px;
  position: sticky;
  top: 110px;
}

.resumen h2 {
  color: #e62429;
  margin-top: 0;
}

.resumen-dato {
  display: flex;
  justify-content: space-between;
  margin: 15px 0;
  color: #ccc;
}

.total {
  border-top: 1px solid #444;
  padding-top: 15px;
  font-size: 20px;
  font-weight: bold;
  color: white;
}

.btn-vaciar,
.btn-comprar {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 6px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  margin-top: 12px;
}

.btn-vaciar {
  background-color: #444;
}

.btn-vaciar:hover {
  background-color: #666;
}

.btn-comprar {
  background-color: #e62429;
}

.btn-comprar:hover {
  background-color: #b71c1c;
}



.historial {
  margin-top: 55px;
}

.historial-encabezado {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
}

.historial-encabezado h2 {
  color: #e62429;
  font-size: 25px;
  margin: 0 0 8px;
}

.historial-encabezado p {
  color: #aaa;
  font-size: 14px;
  margin: 0;
}

.contador-compras {
  background-color: #292929;
  color: #ddd;
  padding: 9px 15px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  white-space: nowrap;
}

.historial-vacio {
  text-align: center;
  background-color: #181818;
  border: 1px solid #333;
  border-radius: 10px;
  padding: 35px 20px;
}

.historial-vacio h3 {
  color: white;
  font-size: 17px;
}

.historial-vacio p {
  color: #999;
  font-size: 14px;
}



.lista-compras {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.compra-historial {
  background-color: #181818;
  border: 1px solid #333;
  border-radius: 10px;
  padding: 22px;
}

.compra-encabezado {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding-bottom: 18px;
  border-bottom: 1px solid #333;
}

.compra-numero {
  color: #e62429;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
}

.compra-fecha {
  color: #999;
  font-size: 13px;
  margin: 7px 0 0;
}

.compra-estado {
  background-color: #173b2a;
  color: #70d99b;
  padding: 7px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: bold;
}



.productos-comprados {
  display: flex;
  flex-direction: column;
}

.producto-comprado {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 18px 0;
  border-bottom: 1px solid #292929;
}

.producto-imagen {
  width: 65px;
  height: 90px;
  flex-shrink: 0;
}

.producto-imagen img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.producto-informacion {
  flex: 1;
}

.producto-informacion h3 {
  color: white;
  font-size: 15px;
  margin: 0 0 7px;
}

.producto-informacion p {
  color: #999;
  font-size: 12px;
  margin: 5px 0;
}

.producto-precio {
  color: white;
  font-size: 14px;
  font-weight: bold;
  white-space: nowrap;
}

.compra-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 18px;
  color: #ccc;
}

.compra-total strong {
  color: #e62429;
  font-size: 19px;
}



.popup-fondo {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  padding: 20px;
  box-sizing: border-box;
}

.popup-compra {
  width: 100%;
  max-width: 420px;
  background-color: #181818;
  border: 1px solid #444;
  border-top: 4px solid #e62429;
  border-radius: 12px;
  padding: 35px 25px;
  text-align: center;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.5);
  animation: aparecer 0.3s ease;
}

.popup-icono {
  width: 65px;
  height: 65px;
  margin: 0 auto 20px;
  border-radius: 50%;
  background-color: #e62429;
  color: white;
  font-size: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.popup-compra h2 {
  color: #e62429;
  font-size: 25px;
  margin-bottom: 12px;
}

.popup-compra p {
  color: #ccc;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 25px;
}

.btn-popup {
  width: 100%;
  padding: 13px;
  background-color: #e62429;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-popup:hover {
  background-color: #b71c1c;
}



@keyframes aparecer {
  from {
    opacity: 0;
    transform: scale(0.85);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}



@media (max-width: 800px) {
  .contenido-carrito {
    grid-template-columns: 1fr;
  }

  .resumen {
    position: static;
  }
}

@media (max-width: 500px) {
  .carrito-view {
    padding: 25px 15px;
  }

  .comic-carrito {
    flex-direction: column;
  }

  .comic-imagen {
    width: 100%;
    height: 250px;
  }

  .historial-encabezado {
    align-items: flex-start;
  }

  .producto-comprado {
    gap: 10px;
  }

  .producto-imagen {
    width: 50px;
    height: 75px;
  }

  .producto-precio {
    font-size: 12px;
  }

  .compra-historial {
    padding: 15px;
  }
}
</style>
