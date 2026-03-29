const { salvarCarro, listarCarros } = require('../database/dbCarro')

function cadastrarCarro(carro) {
  if (!carro.nome || carro.preco <= 0) 
    return false

  salvarCarro(carro)
  return true
}

function calcularDesconto(preco) {
  if (preco <= 50000) return preco * 0.98
  if (preco <= 100000) return preco * 0.95
  if (preco <= 200000) return preco * 0.92
  if (preco <= 500000) return preco * 0.90
  if (preco <= 1000000) return preco * 0.88
  return preco * 0.85
}

module.exports = {
  cadastrarCarro,
  calcularDesconto
}