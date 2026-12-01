import { ref, computed } from 'vue';
const usuarioGuardado = sessionStorage.getItem('usuarioDemo');
const usuario = ref(usuarioGuardado ? JSON.parse(usuarioGuardado) : null);
const sesionIniciada = computed(() => usuario.value !== null);
export const useSesion = () => {
    const iniciarSesion = (nombre, correo) => {
        const nuevoUsuario = {
            nombre,
            correo
        };
        usuario.value = nuevoUsuario;
        sessionStorage.setItem('usuarioDemo', JSON.stringify(nuevoUsuario));
    };
    const cerrarSesion = () => {
        usuario.value = null;
        sessionStorage.removeItem('usuarioDemo');
    };
    return {
        usuario,
        sesionIniciada,
        iniciarSesion,
        cerrarSesion
    };
};
