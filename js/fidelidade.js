/* =========================================================
   CUIDADO PET - PLANO FIDELIDADE
   fidelidade.js
========================================================= */

/* =========================================================
   CONFIGURAÇÕES DO CLIENTE
========================================================= */

/*
    Temporariamente estamos utilizando este cliente
    fictício.

    Posteriormente podemos substituir esta informação
    pelos dados reais salvos no perfil.html.
*/

const cliente = {
  nome: "Cliente Teste",

  pets: {
    cachorro: true,
    gato: false,
    ave: false,
    peixe: false,
    coelho: false,
  },
};

/* =========================================================
   PRODUTOS
========================================================= */

/*
    loyaltyDiscount:
    
    0  = preço normal
    5  = 5% de desconto
    10 = 10% de desconto
    15 = 15% de desconto
*/

const produtos = [
  {
    id: "racao-premium",
    nome: "Ração Premium para Cães",
    categoria: "cachorros",
    preco: 100.0,
    descontoFidelidade: 15,
    imagem: "images/PRODUTOS/racao.png",
  },

  {
    id: "petisco-dog",
    nome: "Petisco Bifinho para Cães",
    categoria: "cachorros",
    preco: 40.0,
    descontoFidelidade: 10,
    imagem: "images/PRODUTOS/petisco.png",
  },

  {
    id: "brinquedo-cao",
    nome: "Brinquedo para Cães",
    categoria: "cachorros",
    preco: 30.0,
    descontoFidelidade: 0,
    imagem: "images/PRODUTOS/brinquedo.png",
  },

  {
    id: "cama-pet",
    nome: "Cama Confortável para Pet",
    categoria: "cachorros",
    preco: 150.0,
    descontoFidelidade: 10,
    imagem: "images/PRODUTOS/cama.png",
  },

  {
    id: "racao-gatos",
    nome: "Ração Premium para Gatos",
    categoria: "gatos",
    preco: 90.0,
    descontoFidelidade: 15,
    imagem: "images/PRODUTOS/racao-gato.png",
  },

  {
    id: "areia-gatos",
    nome: "Areia Higiênica para Gatos",
    categoria: "gatos",
    preco: 45.0,
    descontoFidelidade: 10,
    imagem: "images/PRODUTOS/areia.png",
  },
];

/* =========================================================
   COMPRAS ANTIGAS - EXEMPLO
========================================================= */

/*
    Posteriormente esta lista deverá ser alimentada
    pelo histórico real de compras do cliente.
*/

const comprasAntigas = [
  {
    id: "compra-001",

    data: "20/08/2026",

    total: 170.0,

    produtos: [
      {
        id: "racao-premium",
        quantidade: 1,
      },

      {
        id: "petisco-dog",
        quantidade: 1,
      },

      {
        id: "brinquedo-cao",
        quantidade: 1,
      },
    ],
  },

  {
    id: "compra-002",

    data: "01/08/2026",

    total: 250.0,

    produtos: [
      {
        id: "racao-premium",
        quantidade: 2,
      },

      {
        id: "cama-pet",
        quantidade: 1,
      },
    ],
  },
];

/* =========================================================
   VARIÁVEIS DO SISTEMA
========================================================= */

let compraAtual = [];

let tipoCompraAtual = null;

let planoFidelidade =
  JSON.parse(localStorage.getItem("planoFidelidade")) || null;

/* =========================================================
   INICIALIZAÇÃO
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  carregarProdutos();

  carregarComprasAntigas();

  atualizarStatusPlano();

  configurarEventosPagamento();

  configurarEventosFrequencia();
});

/* =========================================================
   IDENTIFICAR PETS DO CLIENTE
========================================================= */

function categoriasDoCliente() {
  const categorias = [];

  if (cliente.pets.cachorro) {
    categorias.push("cachorros");
  }

  if (cliente.pets.gato) {
    categorias.push("gatos");
  }

  if (cliente.pets.ave) {
    categorias.push("aves");
  }

  if (cliente.pets.peixe) {
    categorias.push("peixes");
  }

  if (cliente.pets.coelho) {
    categorias.push("coelhos");
  }

  return categorias;
}

/* =========================================================
   PRODUTOS PERSONALIZADOS
========================================================= */

function produtosDoCliente() {
  const categorias = categoriasDoCliente();

  return produtos.filter((produto) => categorias.includes(produto.categoria));
}

/* =========================================================
   CALCULAR PREÇO COM DESCONTO
========================================================= */

function calcularPrecoFidelidade(produto) {
  if (!produto.descontoFidelidade || produto.descontoFidelidade <= 0) {
    return produto.preco;
  }

  return produto.preco - (produto.preco * produto.descontoFidelidade) / 100;
}

/* =========================================================
   FORMATAR DINHEIRO
========================================================= */

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/* =========================================================
   MOSTRAR PRODUTOS
========================================================= */

function carregarProdutos() {
  const container = document.getElementById("produtosFidelidade");

  if (!container) return;

  const produtosCliente = produtosDoCliente();

  if (produtosCliente.length === 0) {
    container.innerHTML = `
            <div class="mensagem-vazia">
                <p>
                    Não encontramos produtos personalizados
                    para o seu perfil no momento.
                </p>
            </div>
        `;

    return;
  }

  container.innerHTML = produtosCliente
    .map((produto) => {
      const precoFinal = calcularPrecoFidelidade(produto);

      const temDesconto = produto.descontoFidelidade > 0;

      return `

                    <article class="produto-card">

                        ${
                          temDesconto
                            ? `
                                    <span class="desconto-badge">
                                        -${produto.descontoFidelidade}%
                                    </span>
                                `
                            : ""
                        }


                        <img
                            src="${produto.imagem}"
                            alt="${produto.nome}"
                            onerror="this.style.display='none'"
                        >


                        <div class="produto-info">

                            <h3>
                                ${produto.nome}
                            </h3>


                            ${
                              temDesconto
                                ? `
                                        <span class="preco-normal">
                                            ${formatarMoeda(produto.preco)}
                                        </span>

                                        <div class="preco-fidelidade">
                                            ${formatarMoeda(precoFinal)}
                                        </div>

                                        <p>
                                            ⭐ Preço Fidelidade
                                        </p>
                                    `
                                : `
                                        <div class="preco-normal-sem-desconto">
                                            ${formatarMoeda(produto.preco)}
                                        </div>

                                        <p>
                                            Preço normal
                                        </p>
                                    `
                            }


                            <button
                                type="button"
                                onclick="adicionarProduto(
                                    '${produto.id}'
                                )">

                                + Adicionar

                            </button>

                        </div>

                    </article>

                `;
    })
    .join("");
}

/* =========================================================
   ADICIONAR PRODUTO
========================================================= */

function adicionarProduto(id) {
  const produto = produtos.find((item) => item.id === id);

  if (!produto) return;

  const itemExistente = compraAtual.find((item) => item.id === id);

  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    compraAtual.push({
      id: produto.id,

      quantidade: 1,
    });
  }

  mostrarMensagem("Produto adicionado à compra!");

  mostrarResumo();
}

/* =========================================================
   MOSTRAR MENSAGEM
========================================================= */

function mostrarMensagem(texto) {
  const existente = document.querySelector(".mensagem-sucesso");

  if (existente) {
    existente.remove();
  }

  const mensagem = document.createElement("div");

  mensagem.className = "mensagem-sucesso";

  mensagem.textContent = texto;

  const container = document.querySelector(".container");

  container.prepend(mensagem);

  setTimeout(() => mensagem.remove(), 3000);
}

/* =========================================================
   ADERIR AO PLANO
========================================================= */

function aderirPlano() {
  if (planoFidelidade?.ativo) {
    alert("Você já possui um Plano Fidelidade ativo.");

    return;
  }

  const confirmar = confirm("Deseja aderir ao Plano Fidelidade Cuidado Pet?");

  if (!confirmar) return;

  planoFidelidade = {
    ativo: true,

    cliente: cliente.nome,

    dataAdesao: new Date().toISOString(),

    frequencia: null,

    pagamento: null,

    produtos: [],

    proximaCompra: null,
  };

  salvarPlano();

  atualizarStatusPlano();

  alert("Plano Fidelidade ativado com sucesso!");
}

/* =========================================================
   SALVAR PLANO
========================================================= */

function salvarPlano() {
  localStorage.setItem("planoFidelidade", JSON.stringify(planoFidelidade));
}

/* =========================================================
   ATUALIZAR STATUS
========================================================= */

function atualizarStatusPlano() {
  const badge = document.getElementById("statusBadge");

  const titulo = document.getElementById("statusTitulo");

  const descricao = document.getElementById("statusDescricao");

  const minhaFidelidade = document.getElementById("minhaFidelidade");

  if (!badge) return;

  if (planoFidelidade && planoFidelidade.ativo) {
    badge.textContent = "ATIVO";

    badge.classList.add("ativo");

    titulo.textContent = "Plano Fidelidade Ativo";

    descricao.textContent = `Olá, ${cliente.nome}! Seu plano está ativo.`;

    if (minhaFidelidade) {
      minhaFidelidade.classList.remove("hidden");
    }

    atualizarPainelFidelidade();
  } else {
    badge.textContent = "INATIVO";

    badge.classList.remove("ativo");

    titulo.textContent = "Plano Fidelidade";

    descricao.textContent = "Você ainda não aderiu ao Plano Fidelidade.";
  }
}

/* =========================================================
   MOSTRAR COMPRAS ANTIGAS
========================================================= */

function mostrarComprasAntigas() {
  tipoCompraAtual = "compra-antiga";

  const section = document.getElementById("comprasAntigas");

  section.classList.remove("hidden");

  document.getElementById("novaCompra")?.classList.add("hidden");

  section.scrollIntoView({
    behavior: "smooth",
  });
}

/* =========================================================
   CARREGAR COMPRAS ANTIGAS
========================================================= */

function carregarComprasAntigas() {
  const container = document.getElementById("listaComprasAntigas");

  if (!container) return;

  container.innerHTML = comprasAntigas
    .map(
      (compra) => `

                <div class="compra-antiga">

                    <div>

                        <h3>
                            Compra #${compra.id}
                        </h3>

                        <p>
                            Data:
                            ${compra.data}
                        </p>

                        <p>
                            Valor original:
                            ${formatarMoeda(compra.total)}
                        </p>

                    </div>


                    <button
                        type="button"
                        onclick="repetirCompra(
                            '${compra.id}'
                        )">

                        🔄 Repetir compra

                    </button>

                </div>

            `,
    )
    .join("");
}

/* =========================================================
   REPETIR COMPRA ANTIGA
========================================================= */

function repetirCompra(id) {
  const compra = comprasAntigas.find((item) => item.id === id);

  if (!compra) return;

  compraAtual = compra.produtos.map((item) => ({
    id: item.id,
    quantidade: item.quantidade,
  }));

  tipoCompraAtual = "compra-antiga";

  document.getElementById("frequenciaSection").classList.remove("hidden");

  document.getElementById("pagamentoSection").classList.remove("hidden");

  mostrarResumo();

  document.getElementById("frequenciaSection").scrollIntoView({
    behavior: "smooth",
  });
}

/* =========================================================
   CRIAR NOVA COMPRA
========================================================= */

function criarNovaCompra() {
  tipoCompraAtual = "nova-compra";

  const section = document.getElementById("novaCompra");

  section.classList.remove("hidden");

  document.getElementById("comprasAntigas")?.classList.add("hidden");

  const container = document.getElementById("produtosNovaCompra");

  container.innerHTML = produtosDoCliente()
    .map((produto) => {
      const preco = calcularPrecoFidelidade(produto);

      return `

                        <article
                            class="produto-card">

                            <img
                                src="${produto.imagem}"
                                alt="${produto.nome}"
                                onerror="this.style.display='none'"
                            >

                            <div
                                class="produto-info">

                                <h3>
                                    ${produto.nome}
                                </h3>

                                <div
                                    class="preco-fidelidade">

                                    ${formatarMoeda(preco)}

                                </div>

                                <button
                                    type="button"
                                    onclick="adicionarProduto(
                                        '${produto.id}'
                                    )">

                                    + Adicionar

                                </button>

                            </div>

                        </article>

                    `;
    })
    .join("");

  section.scrollIntoView({
    behavior: "smooth",
  });
}

/* =========================================================
   FREQUÊNCIA
========================================================= */

function configurarEventosFrequencia() {
  const radios = document.querySelectorAll('input[name="frequencia"]');

  radios.forEach((radio) => {
    radio.addEventListener("change", mostrarResumo);
  });
}

/* =========================================================
   PAGAMENTO
========================================================= */

function configurarEventosPagamento() {
  const radios = document.querySelectorAll('input[name="pagamento"]');

  radios.forEach((radio) => {
    radio.addEventListener("change", function () {
      atualizarParcelamento();

      mostrarResumo();
    });
  });
}

/* =========================================================
   OBTER TOTAL DA COMPRA
========================================================= */

function calcularTotais() {
  let subtotal = 0;

  let totalDesconto = 0;

  compraAtual.forEach((item) => {
    const produto = produtos.find((p) => p.id === item.id);

    if (!produto) return;

    const precoNormal = produto.preco;

    const precoFidelidade = calcularPrecoFidelidade(produto);

    subtotal += precoNormal * item.quantidade;

    totalDesconto += (precoNormal - precoFidelidade) * item.quantidade;
  });

  const totalProdutos = subtotal - totalDesconto;

  return {
    subtotal,
    desconto: totalDesconto,
    totalProdutos,
  };
}

/* =========================================================
   FRETE
========================================================= */

/*
    Neste primeiro momento estamos usando
    R$ 6,00 como exemplo.

    Depois podemos integrar aqui o sistema
    de frete por bairro que você definiu:
    
    - R$ 6,00 para bairros próximos à Boa Vista
    - R$ 12,00 para demais regiões
*/

function calcularFrete() {
  return 6.0;
}

/* =========================================================
   MOSTRAR RESUMO
========================================================= */

function mostrarResumo() {
  const section = document.getElementById("resumoSection");

  if (!section) return;

  if (compraAtual.length === 0) {
    section.classList.add("hidden");

    return;
  }

  section.classList.remove("hidden");

  const valores = calcularTotais();

  const frete = calcularFrete();

  const total = valores.totalProdutos + frete;

  const container = document.getElementById("resumoProdutos");

  container.innerHTML = compraAtual
    .map((item) => {
      const produto = produtos.find((p) => p.id === item.id);

      if (!produto) return "";

      const preco = calcularPrecoFidelidade(produto);

      return `

                    <div class="resumo-item">

                        <span>
                            ${produto.nome}
                            × ${item.quantidade}
                        </span>

                        <strong>
                            ${formatarMoeda(preco * item.quantidade)}
                        </strong>

                    </div>

                `;
    })
    .join("");

  document.getElementById("resumoSubtotal").textContent = formatarMoeda(
    valores.subtotal,
  );

  document.getElementById("resumoDesconto").textContent =
    "- " + formatarMoeda(valores.desconto);

  document.getElementById("resumoFrete").textContent = formatarMoeda(frete);

  document.getElementById("resumoTotal").textContent = formatarMoeda(total);

  atualizarProximaCompra();

  atualizarParcelamento();
}

/* =========================================================
   PRÓXIMA COMPRA
========================================================= */

function calcularProximaData(dias) {
  const data = new Date();

  data.setDate(data.getDate() + Number(dias));

  return data.toLocaleDateString("pt-BR");
}

function atualizarProximaCompra() {
  const frequencia = document.querySelector('input[name="frequencia"]:checked');

  const elemento = document.getElementById("proximaCompra");

  if (!elemento) return;

  if (!frequencia) {
    elemento.textContent = "Escolha uma frequência";

    return;
  }

  elemento.textContent = calcularProximaData(frequencia.value);
}

/* =========================================================
   PARCELAMENTO
========================================================= */

function obterQuantidadeParcelas(total) {
  if (total > 650) {
    return 4;
  }

  if (total > 450) {
    return 3;
  }

  if (total >= 250) {
    return 2;
  }

  return 1;
}

function atualizarParcelamento() {
  const pagamento = document.querySelector('input[name="pagamento"]:checked');

  const container = document.getElementById("parcelamentoContainer");

  const select = document.getElementById("parcelas");

  if (!pagamento || pagamento.value !== "cartao") {
    container?.classList.add("hidden");

    return;
  }

  const valores = calcularTotais();

  const total = valores.totalProdutos + calcularFrete();

  const quantidadeMaxima = obterQuantidadeParcelas(total);

  container.classList.remove("hidden");

  select.innerHTML = "";

  for (let i = 1; i <= quantidadeMaxima; i++) {
    const valorParcela = total / i;

    const option = document.createElement("option");

    option.value = i;

    option.textContent = `${i}x de ${formatarMoeda(valorParcela)}`;

    select.appendChild(option);
  }
}

/* =========================================================
   CONFIRMAR PROGRAMAÇÃO
========================================================= */

function confirmarProgramacao() {
  if (!planoFidelidade || !planoFidelidade.ativo) {
    alert("Primeiro você precisa aderir ao Plano Fidelidade.");

    return;
  }

  if (compraAtual.length === 0) {
    alert("Escolha pelo menos um produto.");

    return;
  }

  const frequencia = document.querySelector('input[name="frequencia"]:checked');

  if (!frequencia) {
    alert("Escolha a frequência da compra.");

    return;
  }

  const pagamento = document.querySelector('input[name="pagamento"]:checked');

  if (!pagamento) {
    alert("Escolha a forma de pagamento.");

    return;
  }

  let parcelas = 1;

  if (pagamento.value === "cartao") {
    parcelas = Number(document.getElementById("parcelas").value) || 1;
  }

  const valores = calcularTotais();

  const frete = calcularFrete();

  const total = valores.totalProdutos + frete;

  const proximaCompra = calcularProximaData(frequencia.value);

  planoFidelidade = {
    ...planoFidelidade,

    frequencia: Number(frequencia.value),

    pagamento: {
      tipo: pagamento.value,

      parcelas: parcelas,
    },

    produtos: compraAtual,

    subtotal: valores.subtotal,

    desconto: valores.desconto,

    frete: frete,

    total: total,

    proximaCompra: proximaCompra,
  };

  salvarPlano();

  atualizarStatusPlano();

  alert(
    `Compra programada com sucesso!

Próxima compra: ${proximaCompra}

Total: ${formatarMoeda(total)}`,
  );
}

/* =========================================================
   ATUALIZAR PAINEL
========================================================= */

function atualizarPainelFidelidade() {
  if (!planoFidelidade) return;

  const frequencia = document.getElementById("fidelidadeFrequencia");

  const proxima = document.getElementById("fidelidadeProximaCompra");

  const pagamento = document.getElementById("fidelidadePagamento");

  if (frequencia) {
    frequencia.textContent = planoFidelidade.frequencia
      ? `A cada ${planoFidelidade.frequencia} dias`
      : "Não definida";
  }

  if (proxima) {
    proxima.textContent = planoFidelidade.proximaCompra || "Não definida";
  }

  if (pagamento) {
    if (planoFidelidade.pagamento) {
      const nomes = {
        pix: "PIX",

        boleto: "Boleto",

        cartao: "Cartão de crédito",
      };

      pagamento.textContent =
        nomes[planoFidelidade.pagamento.tipo] || "Não definido";
    } else {
      pagamento.textContent = "Não definido";
    }
  }
}

/* =========================================================
   ALTERAR COMPRA
========================================================= */

function alterarCompra() {
  document.getElementById("novaCompra")?.classList.remove("hidden");

  document.getElementById("novaCompra")?.scrollIntoView({
    behavior: "smooth",
  });
}

/* =========================================================
   ALTERAR FREQUÊNCIA
========================================================= */

function alterarFrequencia() {
  document.getElementById("frequenciaSection")?.classList.remove("hidden");

  document.getElementById("frequenciaSection")?.scrollIntoView({
    behavior: "smooth",
  });
}

/* =========================================================
   ALTERAR PAGAMENTO
========================================================= */

function alterarPagamento() {
  document.getElementById("pagamentoSection")?.classList.remove("hidden");

  document.getElementById("pagamentoSection")?.scrollIntoView({
    behavior: "smooth",
  });
}

/* =========================================================
   CANCELAR PLANO
========================================================= */

function cancelarPlano() {
  const confirmar = confirm(
    "Tem certeza que deseja cancelar seu Plano Fidelidade?",
  );

  if (!confirmar) return;

  planoFidelidade = null;

  localStorage.removeItem("planoFidelidade");

  compraAtual = [];

  atualizarStatusPlano();

  alert("Seu Plano Fidelidade foi cancelado.");
}
