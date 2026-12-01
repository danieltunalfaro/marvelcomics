<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSesion } from '../composables/useSesion'

const router = useRouter()
const { iniciarSesion } = useSesion()

const modoRegistro = ref(false)

const nombre = ref('')
const correo = ref('')
const contrasena = ref('')

const mensajeError = ref('')

const cambiarModo = () => {
  modoRegistro.value = !modoRegistro.value
  mensajeError.value = ''
}

const procesarFormulario = () => {
  mensajeError.value = ''

  if (!correo.value || !contrasena.value) {
    mensajeError.value = 'Completa todos los campos.'
    return
  }

  // Validar formato del correo
  const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!formatoCorreo.test(correo.value)) {
    mensajeError.value = 'Ingresa un correo electrónico válido.'
    return
  }

  if (modoRegistro.value && !nombre.value) {
    mensajeError.value = 'Ingresa tu nombre.'
    return
  }

  const nombreUsuario = modoRegistro.value
    ? nombre.value
    : correo.value.split('@')[0]

  iniciarSesion(nombreUsuario, correo.value)

  sessionStorage.removeItem('loginTienda')

  router.push('/tienda')
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">

      <div class="login-header">
        <span class="eyebrow">BIENVENIDO A UNIVERSO COMICS</span>

        <h1>
          {{ modoRegistro ? 'CREAR CUENTA' : 'INICIAR SESIÓN' }}
        </h1>

        <p>
          {{
            modoRegistro
              ? 'Regístrate para comenzar a explorar y comprar cómics.'
              : 'Inicia sesión para continuar con tu aventura.'
          }}
        </p>
      </div>

      <div class="login-form">

        <div v-if="modoRegistro" class="campo">
          <label for="nombre">Nombre</label>
          <input
            id="nombre"
            v-model="nombre"
            type="text"
            placeholder="Tu nombre"
          />
        </div>

        <div class="campo">
          <label for="correo">Correo electrónico</label>
          <input
            id="correo"
            v-model="correo"
            type="email"
            placeholder="correo@ejemplo.com"
          />
        </div>

        <div class="campo">
          <label for="contrasena">Contraseña</label>
          <input
            id="contrasena"
            v-model="contrasena"
            type="password"
            placeholder="Ingresa tu contraseña"
          />
        </div>

        <p v-if="mensajeError" class="mensaje-error">
          {{ mensajeError }}
        </p>

        <button
          type="button"
          class="btn-login"
          @click="procesarFormulario"
        >
          {{ modoRegistro ? 'Registrarme' : 'Iniciar sesión' }}
        </button>

        <div class="cambiar-modo">
          <span>
            {{
              modoRegistro
                ? '¿Ya tienes una cuenta?'
                : '¿Todavía no tienes una cuenta?'
            }}
          </span>

          <button type="button" @click="cambiarModo">
            {{
              modoRegistro
                ? 'Inicia sesión'
                : 'Regístrate'
            }}
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 20px;
  background:
    radial-gradient(circle at top, rgba(230, 36, 41, .15), transparent 45%),
    #101010;
}

.login-card {
  width: 100%;
  max-width: 460px;
  padding: 40px;
  background: #191919;
  border: 1px solid #333;
  border-top: 3px solid #e62429;
  box-shadow: 0 15px 45px rgba(0, 0, 0, .3);
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.eyebrow {
  color: #e62429;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 2px;
}

h1 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 48px;
  margin: 15px 0;
  line-height: 1;
}

.login-header p {
  color: #999;
  font-size: 13px;
  line-height: 1.7;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.campo label {
  color: #ddd;
  font-size: 12px;
  font-weight: bold;
}

.campo input {
  width: 100%;
  padding: 13px;
  color: white;
  background: #101010;
  border: 1px solid #383838;
  border-radius: 4px;
  outline: none;
  box-sizing: border-box;
}

.campo input:focus {
  border-color: #e62429;
}

.btn-login {
  padding: 15px;
  background: #e62429;
  border: none;
  border-radius: 4px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: .3s;
}

.btn-login:hover {
  background: #b71c1c;
}

.cambiar-modo {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  color: #999;
  font-size: 12px;
}

.cambiar-modo button {
  color: #e62429;
  background: none;
  border: none;
  font-weight: bold;
  cursor: pointer;
}

.mensaje-error {
  color: #ff6b6b;
  font-size: 12px;
  margin: 0;
}

.aviso {
  color: #777;
  font-size: 11px;
  line-height: 1.6;
  text-align: center;
}

@media (max-width: 480px) {
  .login-card {
    padding: 28px 20px;
  }
}
</style>
