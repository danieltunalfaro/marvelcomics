<script setup lang="ts">
import { ref } from 'vue'
import ChatMessages from '../components/chat/ChatMessages.vue'
import MessageBox from '../components/chat/MessageBox.vue'
import type { ChatMessage } from '../interfaces/chat-message.interface'
import { preguntasFrecuentes } from '../constants/preguntasSoporte'

const messages = ref<ChatMessage[]>([
  {
    id: 1,
    message: '¡Hola! Bienvenido al centro de soporte. Soy tu asistente virtual y puedo ayudarte a resolver dudas sobre nuestra plataforma de cómics. ¿En qué puedo ayudarte?',
    itsMine: false
  }
])

function generarRespuesta(texto: string): string {
  const pregunta = texto.toLowerCase()

  if (
    pregunta.includes('hola') ||
    pregunta.includes('buenas')
  ) {
    return '¡Hola! Estoy aquí para ayudarte. Puedes seleccionar alguna de las preguntas frecuentes o escribir tu duda.'
  }

  if (
    pregunta.includes('comprar') ||
    pregunta.includes('compra')
  ) {
    return preguntasFrecuentes[0].texto
  }

  if (
    pregunta.includes('editorial') ||
    pregunta.includes('marvel') ||
    pregunta.includes('dc comics') ||
    pregunta.includes('image comics')
  ) {
    return preguntasFrecuentes[1].texto
  }

  if (
    pregunta.includes('estreno') ||
    pregunta.includes('calendario') ||
    pregunta.includes('fecha')
  ) {
    return preguntasFrecuentes[2].texto
  }

  if (
    pregunta.includes('cuenta') ||
    pregunta.includes('registro') ||
    pregunta.includes('registrar') ||
    pregunta.includes('iniciar sesión') ||
    pregunta.includes('login')
  ) {
    return preguntasFrecuentes[3].texto
  }

  if (
    pregunta.includes('carrito') ||
    pregunta.includes('agregar') ||
    pregunta.includes('añadir')
  ) {
    return preguntasFrecuentes[4].texto
  }

  if (
    pregunta.includes('personaje') ||
    pregunta.includes('catálogo') ||
    pregunta.includes('catalogo') ||
    pregunta.includes('héroe') ||
    pregunta.includes('villano')
  ) {
    return preguntasFrecuentes[5].texto
  }

  if (pregunta.includes('gracias')) {
    return '¡Con gusto! Gracias por visitar nuestra plataforma. ¡Disfruta explorando el mundo de los cómics!'
  }

  return 'No tengo información suficiente para responder esa pregunta. Puedes seleccionar una de las preguntas frecuentes para consultar información sobre el catálogo, la tienda, el carrito, las editoriales o los estrenos.'
}

function onMessage(texto: string) {
  const mensaje = texto.trim()

  if (!mensaje) return

  messages.value.push({
    id: Date.now(),
    message: mensaje,
    itsMine: true
  })

  const respuesta = generarRespuesta(mensaje)

  messages.value.push({
    id: Date.now() + 1,
    message: respuesta,
    itsMine: false
  })
}
</script>

<template>
  <main class="soporte-view">

    <div class="soporte-encabezado">
      <span class="etiqueta">ESTAMOS PARA AYUDARTE</span>
      <h1>CENTRO DE <span>SOPORTE</span></h1>
      <p>
        ¿Tienes alguna duda sobre nuestra plataforma?
        Nuestro asistente virtual puede ayudarte.
      </p>
    </div>

    <div class="chat-contenedor">

      <div class="chat-header">
        <div class="chat-identidad">
          <div class="chat-icono">
            <span>CS</span>
          </div>

          <div class="chat-titulo">
            <h2>Asistente de soporte</h2>
            <p>
              <span class="estado-conexion"></span>
              Asistente virtual
            </p>
          </div>
        </div>

        <span class="chat-etiqueta">
          SOPORTE
        </span>
      </div>

      <ChatMessages :messages="messages" />

      <div
        v-if="messages.length === 1"
        class="preguntas-container"
      >
        <div class="preguntas-titulo">
          <h3>¿QUÉ NECESITAS SABER?</h3>
          <p>Selecciona una pregunta para comenzar.</p>
        </div>

        <div class="preguntas-grid">
          <button
            v-for="(pregunta, index) in preguntasFrecuentes"
            :key="index"
            class="pregunta-btn"
            @click="onMessage(pregunta.titulo)"
          >
            <span>{{ pregunta.titulo }}</span>
            <span class="flecha">→</span>
          </button>
        </div>
      </div>

      <div class="chat-footer">
        <MessageBox @send-message="onMessage" />
        <p class="aviso-chat">
          Asistente virtual · Respuestas automáticas
        </p>
      </div>

    </div>

  </main>
</template>

<style scoped>
.soporte-view {
  min-height: 100vh;
  padding: 65px 7vw 80px;
  background: #0b0b0b;
  color: white;
}

.soporte-encabezado {
  max-width: 850px;
  margin: 0 auto 35px;
  text-align: center;
}

.etiqueta {
  color: #e62429;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 3px;
}

.soporte-encabezado h1 {
  margin: 12px 0;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(38px, 5vw, 55px);
  letter-spacing: 1px;
}

.soporte-encabezado h1 span {
  color: #e62429;
}

.soporte-encabezado p {
  color: #999;
  font-size: 14px;
  line-height: 1.7;
}

.chat-contenedor {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 950px;
  min-height: 620px;
  max-height: 780px;
  margin: 0 auto;
  overflow: hidden;
  background: #111;
  border: 1px solid #292929;
  border-radius: 12px;
  box-shadow: 0 15px 45px rgba(0, 0, 0, .3);
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 25px;
  background: #151515;
  border-bottom: 1px solid #292929;
}

.chat-identidad {
  display: flex;
  align-items: center;
  gap: 14px;
}

.chat-icono {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  background: #e62429;
  border-radius: 10px;
}

.chat-icono span {
  font-size: 15px;
  font-weight: 900;
}

.chat-titulo h2 {
  margin: 0 0 5px;
  font-size: 16px;
  font-weight: 800;
}

.chat-titulo p {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0;
  color: #999;
  font-size: 12px;
}

.estado-conexion {
  width: 7px;
  height: 7px;
  background: #35c979;
  border-radius: 50%;
}

.chat-etiqueta {
  padding: 7px 12px;
  color: #e62429;
  background: rgba(230, 36, 41, .1);
  border: 1px solid rgba(230, 36, 41, .25);
  border-radius: 5px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1px;
}

.preguntas-container {
  padding: 15px 25px 25px;
  background: #111;
}

.preguntas-titulo {
  margin-bottom: 15px;
}

.preguntas-titulo h3 {
  margin: 0 0 6px;
  color: #e62429;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 1.5px;
}

.preguntas-titulo p {
  margin: 0;
  color: #888;
  font-size: 12px;
}

.preguntas-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.pregunta-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 52px;
  padding: 12px 15px;
  color: #ccc;
  background: #181818;
  border: 1px solid #292929;
  border-radius: 7px;
  text-align: left;
  font-size: 12px;
  cursor: pointer;
  transition: .25s ease;
}

.pregunta-btn:hover {
  color: white;
  background: #201414;
  border-color: #e62429;
  transform: translateY(-2px);
}

.flecha {
  color: #e62429;
  font-size: 17px;
  flex-shrink: 0;
}

.chat-footer {
  padding: 12px 20px;
  background: #151515;
  border-top: 1px solid #292929;
}

.aviso-chat {
  margin: 8px 0 0;
  color: #666;
  text-align: center;
  font-size: 10px;
}

@media (max-width: 650px) {
  .soporte-view {
    padding: 45px 5vw 60px;
  }

  .chat-contenedor {
    min-height: 650px;
    max-height: 850px;
  }

  .chat-header {
    padding: 16px;
  }

  .preguntas-container {
    padding: 15px;
  }

  .preguntas-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .pregunta-btn {
    min-height: 46px;
  }
}

@media (max-width: 400px) {
  .chat-etiqueta {
    display: none;
  }

  .chat-footer {
    padding: 10px;
  }
}
</style>
