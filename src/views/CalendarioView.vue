<script setup lang="ts">
import { ref } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/vue3/daygrid'
import timeGridPlugin from '@fullcalendar/vue3/timegrid'
import interactionPlugin from '@fullcalendar/vue3/interaction'
import listPlugin from '@fullcalendar/vue3/list'
import themePlugin from '@fullcalendar/vue3/themes/classic'

import '@fullcalendar/vue3/skeleton.css'
import '@fullcalendar/vue3/themes/classic/theme.css'
import '@fullcalendar/vue3/themes/classic/palette.css'

import { estrenos } from '../constants/estrenos'

interface EventoSeleccionado {
  titulo: string
  editorial: string
  autor: string
  fecha: string
  imagen: string
  precio: number
  color: string
}

const calendarioRef = ref<any>(null)

const eventoSeleccionado = ref<EventoSeleccionado | null>(null)

const companiaSeleccionada = ref('Todas')

const companias = [
  'Todas',
  'Marvel',
  'DC Comics',
  'Image Comics'
]


function obtenerColor(editorial: string): string {
  const nombre = editorial.toLowerCase()

  if (nombre.includes('marvel')) return '#e62429'
  if (nombre.includes('dc')) return '#0476f2'
  if (nombre.includes('image')) return '#f59e0b'

  return '#71717a'
}


const eventos = estrenos.map((comic) => {
  const color = obtenerColor(comic.editorial)

  return {
    id: String(comic.id),
    title: comic.titulo,
    start: comic.fechaestreno,
    backgroundColor: color,
    borderColor: color,
    textColor: '#ffffff',

    extendedProps: {
      autor: comic.autor,
      editorial: comic.editorial,
      imagen: comic.imagen,
      precio: comic.precio,
      color: color
    }
  }
})


function filtrarCompania(compania: string) {
  companiaSeleccionada.value = compania

  calendarioRef.value?.getApi().refetchEvents()
}


function seleccionarEvento(info: any) {
  const evento = info.event

  eventoSeleccionado.value = {
    titulo: evento.title,
    editorial: evento.extendedProps.editorial,
    autor: evento.extendedProps.autor,
    fecha: evento.startStr,
    imagen: evento.extendedProps.imagen,
    precio: evento.extendedProps.precio,
    color: evento.extendedProps.color
  }
}


function cerrarModal() {
  eventoSeleccionado.value = null
}


const opcionesCalendario = {
  plugins: [
    dayGridPlugin,
    timeGridPlugin,
    interactionPlugin,
    listPlugin,
    themePlugin
  ],

  initialView: 'dayGridMonth',

  locale: 'es',
  firstDay: 1,

  headerToolbar: {
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth'
  },

  buttonText: {
    today: 'Hoy',
    month: 'Mes',
    week: 'Semana',
    day: 'Día',
    list: 'Lista'
  },


events: (
  _fetchInfo: any,
  successCallback: (eventos: any[]) => void
) => {
  const eventosFiltrados = eventos.filter((evento) => {
    if (companiaSeleccionada.value === 'Todas') {
      return true
    }

    const editorial = evento.extendedProps.editorial.toLowerCase()

    if (companiaSeleccionada.value === 'Marvel') {
      return editorial.includes('marvel')
    }

    if (companiaSeleccionada.value === 'DC Comics') {
      return editorial.includes('dc')
    }

    if (companiaSeleccionada.value === 'Image Comics') {
      return editorial.includes('image')
    }

    return true
  })

  const eventosConColor = eventosFiltrados.map((evento) => {
    const color = obtenerColor(evento.extendedProps.editorial)

    return {
      ...evento,
      backgroundColor: color,
      borderColor: color,
      textColor: '#ffffff'
    }
  })

  successCallback(eventosConColor)
},

  height: 'auto',
  contentHeight: 650,
  dayMaxEvents: true,
  fixedWeekCount: false,

  eventClick: seleccionarEvento,

  eventDidMount: (info: any) => {
    const color = obtenerColor(info.event.extendedProps.editorial)

    info.el.style.setProperty('background-color', color, 'important')
    info.el.style.setProperty('border-color', color, 'important')
    info.el.style.setProperty('color', '#ffffff', 'important')
    info.el.style.cursor = 'pointer'
  }
}
</script>

<template>
  <div class="calendario">


    <div class="encabezado-calendario">
      <span class="etiqueta">UNIVERSO DEL CÓMIC</span>

      <h1>
        CALENDARIO DE <span>LANZAMIENTOS</span>
      </h1>

      <p>
        Consulta las próximas publicaciones de tus editoriales favoritas.
      </p>
    </div>


    <div class="leyenda">
      <div class="leyenda-item">
        <span class="punto marvel"></span>
        <span>Marvel Comics</span>
      </div>

      <div class="leyenda-item">
        <span class="punto dc"></span>
        <span>DC Comics</span>
      </div>

      <div class="leyenda-item">
        <span class="punto image"></span>
        <span>Image Comics</span>
      </div>
    </div>


    <div class="filtros-editorial">

      <span class="filtros-titulo">
        FILTRAR POR EDITORIAL
      </span>

      <div class="filtros-botones">
        <button
          v-for="compania in companias"
          :key="compania"
          class="filtro-btn"
          :class="{
            seleccionado: companiaSeleccionada === compania,
            marvel: compania === 'Marvel',
            dc: compania === 'DC Comics',
            image: compania === 'Image Comics'
          }"
          @click="filtrarCompania(compania)"
        >
          {{ compania }}
        </button>
      </div>

    </div>


    <div class="contenedor-calendario">

      <div class="titulo-seccion">
        <div>
          <span class="etiqueta">PUBLICACIONES</span>
          <h2>Próximos eventos</h2>
        </div>
      </div>

      <FullCalendar
        ref="calendarioRef"
        :options="opcionesCalendario"
      />

    </div>


    <div
      v-if="eventoSeleccionado"
      class="modal-fondo"
      @click.self="cerrarModal"
    >

      <div class="modal-contenido">

        <button
          class="cerrar-modal"
          @click="cerrarModal"
        >
          &times;
        </button>

        <div
          class="modal-imagen"
          :style="{ borderColor: eventoSeleccionado.color }"
        >
          <img
            :src="eventoSeleccionado.imagen"
            :alt="eventoSeleccionado.titulo"
          />
        </div>

        <div class="modal-informacion">

          <span
            class="editorial-etiqueta"
            :style="{ color: eventoSeleccionado.color }"
          >
            {{ eventoSeleccionado.editorial }}
          </span>

          <h2>{{ eventoSeleccionado.titulo }}</h2>

          <div class="dato-modal">
            <span>Autor</span>
            <p>{{ eventoSeleccionado.autor }}</p>
          </div>

          <div class="dato-modal">
            <span>Fecha de lanzamiento</span>
            <p>{{ eventoSeleccionado.fecha }}</p>
          </div>

          <div class="dato-modal">
            <span>Precio</span>
            <p>${{ eventoSeleccionado.precio }}</p>
          </div>

          <button
            class="btn-cerrar"
            @click="cerrarModal"
          >
            Regresar al calendario
          </button>

        </div>

      </div>

    </div>

  </div>
</template>

<style scoped>
.calendario {
  min-height: 100vh;
  padding: 55px 5%;
  background: #0b0b0b;
  color: white;
}



.encabezado-calendario {
  max-width: 1200px;
  margin: 0 auto 40px;
  text-align: center;
}

.etiqueta {
  color: #e62429;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.encabezado-calendario h1 {
  margin: 12px 0;
  font-size: clamp(28px, 4vw, 45px);
  font-weight: 900;
}

.encabezado-calendario h1 span {
  color: #e62429;
}

.encabezado-calendario p {
  color: #999;
  font-size: 14px;
}



.leyenda {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 25px;
  margin: 35px auto;
}

.leyenda-item {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #aaa;
  font-size: 12px;
  font-weight: 600;
}

.punto {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.punto.marvel {
  background: #e62429;
}

.punto.dc {
  background: #0476f2;
}

.punto.image {
  background: #f59e0b;
}



.filtros-editorial {
  max-width: 1200px;
  margin: 0 auto 25px;
}

.filtros-titulo {
  display: block;
  margin-bottom: 12px;
  color: #a1a1aa;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

.filtros-botones {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filtro-btn {
  padding: 10px 18px;
  background: #181818;
  color: #aaa;
  border: 1px solid #333;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.25s ease;
}

.filtro-btn:hover {
  color: white;
  border-color: #e62429;
  transform: translateY(-2px);
}

.filtro-btn.seleccionado {
  background: #e62429;
  color: white;
  border-color: #e62429;
}

.filtro-btn.marvel.seleccionado {
  background: #e62429;
  border-color: #e62429;
}

.filtro-btn.dc.seleccionado {
  background: #0476f2;
  border-color: #0476f2;
}

.filtro-btn.image.seleccionado {
  background: #f59e0b;
  border-color: #f59e0b;
  color: #181818;
}



.contenedor-calendario {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;
  background: #fff;
  color: #181818;
  border-radius: 12px;
}

.titulo-seccion {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.titulo-seccion h2 {
  margin-top: 5px;
  font-size: 23px;
  font-weight: 800;
}



:deep(.fc .fc-button-primary) {
  background: #e62429;
  border-color: #e62429;
  box-shadow: none;
  text-transform: capitalize;
}

:deep(.fc .fc-button-primary:hover) {
  background: #bd1e22;
  border-color: #bd1e22;
}

:deep(.fc .fc-button-primary:disabled) {
  background: #999;
  border-color: #999;
}

:deep(.fc .fc-toolbar-title) {
  font-size: 22px;
  font-weight: 800;
  text-transform: capitalize;
}

:deep(.fc .fc-daygrid-day-number) {
  color: #333;
  text-decoration: none;
}

:deep(.fc .fc-col-header-cell-cushion) {
  color: #333;
  text-decoration: none;
  text-transform: capitalize;
}

:deep(.fc .fc-event) {
  border-radius: 4px;
  padding: 2px 4px;
}



.modal-fondo {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.85);
}

.modal-contenido {
  position: relative;
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 30px;
  width: 100%;
  max-width: 650px;
  padding: 35px;
  background: #181818;
  border: 1px solid #333;
  border-radius: 12px;
}

.cerrar-modal {
  position: absolute;
  top: 12px;
  right: 18px;
  background: none;
  border: none;
  color: #aaa;
  font-size: 30px;
  cursor: pointer;
}

.cerrar-modal:hover {
  color: white;
}

.modal-imagen {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid;
  border-radius: 8px;
  overflow: hidden;
}

.modal-imagen img {
  width: 100%;
  height: 280px;
  object-fit: cover;
}

.modal-informacion {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.editorial-etiqueta {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.modal-informacion h2 {
  margin: 0;
  font-size: 23px;
  font-weight: 800;
}

.dato-modal span {
  color: #888;
  font-size: 11px;
  text-transform: uppercase;
}

.dato-modal p {
  margin: 4px 0 0;
  color: white;
  font-size: 14px;
}

.btn-cerrar {
  margin-top: 10px;
  padding: 12px;
  background: #e62429;
  border: none;
  border-radius: 5px;
  color: white;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
}

.btn-cerrar:hover {
  background: #bd1e22;
}



@media (max-width: 700px) {
  .calendario {
    padding: 35px 4%;
  }

  .contenedor-calendario {
    padding: 15px;
  }

  .filtros-botones {
    gap: 7px;
  }

  .filtro-btn {
    padding: 9px 13px;
    font-size: 11px;
  }

  .modal-contenido {
    grid-template-columns: 1fr;
    max-width: 380px;
    max-height: 90vh;
    overflow-y: auto;
    padding: 25px;
  }

  .modal-imagen img {
    height: 220px;
    object-fit: contain;
  }

  :deep(.fc .fc-toolbar) {
    flex-direction: column;
    gap: 12px;
  }

  :deep(.fc .fc-toolbar-title) {
    font-size: 18px;
  }

  :deep(.fc .fc-button) {
    padding: 5px 8px;
    font-size: 11px;
  }
}
</style>
