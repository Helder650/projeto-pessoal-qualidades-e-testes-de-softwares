const { cadastrarCarro, calcularDesconto } = require('../services/carroService')
const { listarCarros, limparBanco } = require('../database/dbCarro')

describe('carroService', () => {

  beforeEach(() => {
    limparBanco()
  })

  test('deve cadastrar carro com nome', () => {
    const carro = {
      nome: 'Civic',
      preco: 80000
    }

    const resultado = cadastrarCarro(carro)
    expect(resultado).toBe(true)
    expect(listarCarros().length).toBe(1)
  })

  test('não deve cadastrar carro sem nome', () => {
    const carro = {
      preco: 50000
    }

    const resultado = cadastrarCarro(carro)
    expect(resultado).toBe(false)
    expect(listarCarros().length).toBe(0)
  })

  test('não deve cadastrar carro com preço inválido', () => {
    const carro = {
      nome: 'HB20',
      preco: 0
    }

    const resultado = cadastrarCarro(carro)
    expect(resultado).toBe(false)
  })

  test('deve cadastrar vários carros', () => {
    cadastrarCarro({ nome: 'Civic', preco: 80000 })
    cadastrarCarro({ nome: 'Corolla', preco: 90000 })
    expect(listarCarros().length).toBe(2)
  })

  test('lista inicia vazia', () => {
    expect(listarCarros().length).toBe(0)
  })

  test('desconto até 50k', () => {
    expect(calcularDesconto(50000)).toBe(49000)
  })

  test('desconto até 100k', () => {
    expect(calcularDesconto(100000)).toBe(95000)
  })

  test('desconto até 200k', () => {
    expect(calcularDesconto(200000)).toBe(184000)
  })

  test('desconto até 500k', () => {
    expect(calcularDesconto(500000)).toBe(450000)
  })

  test('desconto até 1M', () => {
    expect(calcularDesconto(1000000)).toBe(880000)
  })

  test('desconto acima de 1M', () => {
    expect(calcularDesconto(2000000)).toBe(1700000)
  })

})