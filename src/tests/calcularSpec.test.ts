import { describe, it, expect } from 'vitest'
import { calcularTotal } from '../utils/calcularTotal'

describe('Prueba de calcularTotal', () => {

  it('Debe multiplicar el precio por la cantidad', () => {
    const resultado = calcularTotal(100, 3)

    expect(resultado).toBe(300)
  })

})