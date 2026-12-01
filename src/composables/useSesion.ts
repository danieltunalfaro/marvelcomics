import { ref, computed } from 'vue'

interface Usuario {
  nombre: string
  correo: string
}

const usuarioGuardado = sessionStorage.getItem('usuarioDemo')

const usuario = ref<Usuario | null>(
  usuarioGuardado ? JSON.parse(usuarioGuardado) : null
)

const sesionIniciada = computed(() => usuario.value !== null)

export const useSesion = () => {
  const iniciarSesion = (nombre: string, correo: string) => {
    const nuevoUsuario: Usuario = {
      nombre,
      correo
    }

    usuario.value = nuevoUsuario

    sessionStorage.setItem(
      'usuarioDemo',
      JSON.stringify(nuevoUsuario)
    )
  }

  const cerrarSesion = () => {
    usuario.value = null
    sessionStorage.removeItem('usuarioDemo')
  }

  return {
    usuario,
    sesionIniciada,
    iniciarSesion,
    cerrarSesion
  }
}