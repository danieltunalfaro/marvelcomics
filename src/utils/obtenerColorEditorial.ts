export function obtenerColorEditorial(editorial: string): string {
  const nombre = editorial.toLowerCase()

  if (nombre.includes('marvel')) return '#e62429'
  if (nombre.includes('dc')) return '#0476f2'
  if (nombre.includes('image')) return '#f59e0b'

  return '#71717a'
}
