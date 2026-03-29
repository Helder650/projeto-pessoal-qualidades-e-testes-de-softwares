const service = require("../services/carroService")

class CarroController {
  cadastrar(req) {
    const { nome, preco } = req

    const carro = service.cadastrar(nome, preco)

    if (!carro) {
      return { status: 400, mensagem: "Dados inválidos" }
    }

    return { status: 201, data: carro }
  }

  listar() {
    return { status: 200, data: service.listar() }
  }

  listarComDesconto() {
    return { status: 200, data: service.listarComDesconto() }
  }
}

module.exports = new CarroController()