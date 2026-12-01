import { preguntasFrecuentes } from '../constants/preguntasSoporte'

export function generarRespuesta(texto: string): string {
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
