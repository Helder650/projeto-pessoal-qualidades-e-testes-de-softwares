const carros = []

function salvarCarro(carro) {
  carros.push(carro)
}

function listarCarros() {
  return carros
}

function limparBanco() {
  carros.length = 0
}

module.exports = {
  salvarCarro,
  listarCarros,
  limparBanco
}