// Classe principal Parquimetro
class Parquimetro {
  constructor() {
    this.tabela = [
      { valor: 1.00, tempo: 30 },
      { valor: 1.75, tempo: 60 },
      { valor: 3.00, tempo: 120 }
    ];
  }

  calcular(valorInserido) {
    if (valorInserido < 1.00) {
      return { mensagem: "Valor insuficiente.", tempo: 0, troco: 0 };
    }

    // Encontra o maior tempo possível dentro do valor inserido
    let opcao = this.tabela.find(o => valorInserido < o.valor);
    let tempo, troco;

    if (!opcao) {
      tempo = 120;
      troco = valorInserido - 3.00;
    } else if (valorInserido < 1.75) {
      tempo = 30;
      troco = valorInserido - 1.00;
    } else {
      tempo = 60;
      troco = valorInserido - 1.75;
    }

    return {
      mensagem: `Tempo de permanência: ${tempo} minutos`,
      tempo,
      troco: troco > 0 ? troco.toFixed(2) : 0
    };
  }
}

// Lógica de interação com o DOM
document.getElementById('btnCalcular').addEventListener('click', () => {
  const valor = parseFloat(document.getElementById('valor').value);
  const parquimetro = new Parquimetro();
  const resultado = parquimetro.calcular(valor);

  const divResultado = document.getElementById('resultado');
  if (resultado.mensagem === "Valor insuficiente.") {
    divResultado.innerHTML = `<p class="erro">${resultado.mensagem}</p>`;
  } else {
    divResultado.innerHTML = `
      <p>${resultado.mensagem}</p>
      <p>Troco: R$ ${resultado.troco}</p>
    `;
  }
});
