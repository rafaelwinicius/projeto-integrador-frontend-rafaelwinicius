// Dados fictícios para análise das obras

const dadosObras = [
    {
        id: 1,
        nome: "Reforma da unidade A",
        valor: 80000,
        percentualExecutado: 25,
        situacao: "Em execução",
        emRevisao: false
    },
    {
        id: 2,
        nome: "Reforma da unidade B",
        valor: 120000,
        percentualExecutado: 100,
        situacao: "Concluída",
        emRevisao: false
    },
    {
        id: 3,
        nome: "Construção da unidade C",
        valor: 250000,
        percentualExecutado: 60,
        situacao: "Em execução",
        emRevisao: false
    },
    {
        id: 4,
        nome: "Reforma da unidade D",
        valor: 90000,
        percentualExecutado: 40,
        situacao: "Paralisada",
        emRevisao: false
    },
    {
        id: 5,
        nome: "Construção da unidade E",
        valor: 180000,
        percentualExecutado: 85,
        situacao: "Em execução",
        emRevisao: false
    }
];

// Função para calcular o percentual restante de execução

function calcularRestante(percentualExecutado, meta = 100) {
    return Math.max(0, meta - percentualExecutado);
}

// Função para classificar o avanço físico da obra

function classificarExecucao(percentualRestante) {

    if (percentualRestante === 100) {
        return "Não iniciada";
    } else if (percentualRestante > 50) {
        return "Fase inicial";
    } else if (percentualRestante > 0) {
        return "Fase avançada";
    } else {
        return "Execução integral";
    }

}

// Função para criar uma linha da tabela de obras

function criarLinhaObra(obra) {

    const linha = document.createElement("tr");

    const nome = document.createElement("td");
    nome.textContent = obra.nome;

    const situacao = document.createElement("td");
    situacao.textContent = obra.situacao;

    const executado = document.createElement("td");
    executado.textContent = `${obra.percentualExecutado}%`;

    const restante = document.createElement("td");
    restante.textContent = `${obra.percentualRestante}%`;

    const classificacao = document.createElement("td");
    classificacao.textContent = obra.classificacao;

    // Aplicação da classe CSS conforme a classificação

    if (obra.classificacao === "Não iniciada") {
        classificacao.classList.add("fase-nao-iniciada");
    } else if (obra.classificacao === "Fase inicial") {
        classificacao.classList.add("fase-inicial");
    } else if (obra.classificacao === "Fase avançada") {
        classificacao.classList.add("fase-avancada");
    } else if (obra.classificacao === "Execução integral") {
        classificacao.classList.add("fase-integral");
    }

    // Criação do botão de revisão

    const acoes = document.createElement("td");

    const botaoRevisao = document.createElement("button");

    botaoRevisao.type = "button";
    botaoRevisao.textContent = "Marcar revisão";

    botaoRevisao.classList.add("botao-revisao");

    botaoRevisao.dataset.id = obra.id;
    botaoRevisao.dataset.acao = "revisao";

    botaoRevisao.setAttribute("aria-pressed", String(obra.emRevisao));

    botaoRevisao.setAttribute("aria-label", `Marcar revisão: ${obra.nome}`);

    acoes.append(botaoRevisao);

    linha.append(nome, situacao, executado, restante, classificacao, acoes);

    return linha;

}

// Seleção dos elementos da página

const tabelaResultado = document.querySelector("#resultado-obras");

const campoBusca = document.querySelector("#busca-obras");

const resumoObras = document.querySelector("#resumo-obras");

// Função para calcular o resumo das obras

function calcularResumo(listaObras) {

    const valorTotal = listaObras.reduce((acumulador, obra) => {
        return acumulador + obra.valor;
    }, 0);

    const pendentes = listaObras.filter(obra => {
        return obra.percentualRestante > 0;
    });

    const emRevisao = listaObras.filter(obra => {
        return obra.emRevisao === true;
    });

    return {
        quantidade: listaObras.length,
        valorTotal: valorTotal,
        pendentes: pendentes.length,
        emRevisao: emRevisao.length
    };

}

// Função para atualizar o resumo na página

function atualizarResumo(listaObras) {

    const resumo = calcularResumo(listaObras);

    resumoObras.textContent =
        `Obras exibidas: ${resumo.quantidade} | ` +
        `Valor contratado: ${resumo.valorTotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })} | ` +
        `Com execução pendente: ${resumo.pendentes} | ` +
        `Marcadas para revisão: ${resumo.emRevisao}`;

}

// Função para atualizar a tabela de obras

// Função para atualizar os indicadores gerais

function atualizarIndicadores() {

    const total = dadosObras.length;

    const naoIniciadas = dadosObras.filter(obra => {
        return obra.situacao === "Não iniciada";
    }).length;

    const emExecucao = dadosObras.filter(obra => {
        return obra.situacao === "Em execução";
    }).length;

    const paralisadas = dadosObras.filter(obra => {
        return obra.situacao === "Paralisada";
    }).length;

    const concluidas = dadosObras.filter(obra => {
        return obra.situacao === "Concluída";
    }).length;

    document.querySelector("#indicador-total").textContent = total;

    document.querySelector("#indicador-nao-iniciadas").textContent = naoIniciadas;

    document.querySelector("#indicador-em-execucao").textContent = emExecucao;

    document.querySelector("#indicador-paralisadas").textContent = paralisadas;

    document.querySelector("#indicador-concluidas").textContent = concluidas;

}

// Aula 05 - Gráfico de distribuição das obras em Canvas

function desenharGrafico() {

    const canvas = document.querySelector("#grafico-obras");

    if (canvas === null) {
        return;
    }

    const contexto = canvas.getContext("2d");

    if (contexto === null) {
        return;
    }

    const categorias = [
        { situacao: "Não iniciada", rotulo: "Não iniciadas", cor: "#737373" },
        { situacao: "Em execução", rotulo: "Em execução", cor: "#2563eb" },
        { situacao: "Paralisada", rotulo: "Paralisadas", cor: "#b45309" },
        { situacao: "Concluída", rotulo: "Concluídas", cor: "#15803d" }
    ];

    const total = dadosObras.length;

    contexto.clearRect(0, 0, canvas.width, canvas.height);

    contexto.font = "15px Arial";

    for (let i = 0; i < categorias.length; i++) {

        const categoria = categorias[i];

        const quantidade = dadosObras.filter(obra => {
            return obra.situacao === categoria.situacao;
        }).length;

        const larguraBarra = total > 0
            ? (quantidade / total) * 300
            : 0;

        const posicaoY = 18 + i * 50;

        // Rótulo da categoria

        contexto.fillStyle = "#262626";

        contexto.fillText(categoria.rotulo, 10, posicaoY + 18);

        // Fundo da barra

        contexto.fillStyle = "#e5e5e5";

        contexto.fillRect(140, posicaoY, 300, 26);

        // Barra proporcional à quantidade de obras

        contexto.fillStyle = categoria.cor;

        contexto.fillRect(140, posicaoY, larguraBarra, 26);

        // Quantidade de obras

        contexto.fillStyle = "#262626";

        contexto.fillText(quantidade, 454, posicaoY + 18);

    }

}

function desenhar() {

    if (tabelaResultado === null ||
        campoBusca === null ||
        resumoObras === null) {

        console.error("Elementos necessários não encontrados.");
        return;

    }

    const busca = campoBusca.value.trim().toLowerCase();

    const obrasProcessadas = dadosObras.map(obra => {

        const restante = calcularRestante(obra.percentualExecutado);

        return {
            ...obra,
            percentualRestante: restante,
            classificacao: classificarExecucao(restante)
        };

    });

    const obrasFiltradas = obrasProcessadas.filter(obra => {
        return obra.nome.toLowerCase().includes(busca);
    });

    tabelaResultado.replaceChildren();

    for (const obra of obrasFiltradas) {

        const linha = criarLinhaObra(obra);

        tabelaResultado.append(linha);

    }

    atualizarResumo(obrasFiltradas);

    atualizarIndicadores();

    desenharGrafico();

}

// Evento de busca das obras

function tratarBusca() {
    desenhar();
}

function iniciarBusca() {

    if (campoBusca !== null) {
        campoBusca.addEventListener("input", tratarBusca);
    }

}

// Delegação de eventos da tabela de obras

function tratarCliqueTabela(evento) {

    const botao = evento.target.closest('button[data-acao="revisao"]');

    if (botao === null) {
        return;
    }

    const idObra = Number(botao.dataset.id);

    const obra = dadosObras.find(item => {
        return item.id === idObra;
    });

    if (obra === undefined) {
        return;
    }

    obra.emRevisao = !obra.emRevisao;

    desenhar();

    // Recuperação do foco após o redesenho da tabela

    const novoBotao = tabelaResultado.querySelector(
        `button[data-id="${idObra}"]`
    );

    if (novoBotao !== null) {
        novoBotao.focus();
    }

}

// Registro do ouvinte de eventos da tabela

function iniciarTabela() {

    if (tabelaResultado !== null) {
        tabelaResultado.addEventListener("click", tratarCliqueTabela);
    }

}

// Seleção dos elementos do formulário

const formularioObra = document.querySelector("#form-cadastro-obra");

const mensagemCadastro = document.querySelector("#mensagem-cadastro");

// Função para cadastrar uma nova obra

function tratarCadastro(evento) {

    evento.preventDefault();

    const dadosFormulario = new FormData(formularioObra);

    const nomeObra = dadosFormulario.get("nome-obra").trim();

    const valorObra = Number(dadosFormulario.get("valor-contratado"));

    if (nomeObra === "" ||
        !Number.isFinite(valorObra) ||
        valorObra <= 0) {

        mensagemCadastro.textContent = "Informe um nome e um valor válido.";
        return;

    }

    const novaObra = {
        id: dadosObras.length + 1,
        nome: nomeObra,
        valor: valorObra,
        percentualExecutado: 0,
        situacao: "Não iniciada",
        emRevisao: false,
        empresaContratada: dadosFormulario.get("empresa-contratada"),
        cnpj: dadosFormulario.get("cnpj"),
        dataAssinatura: dadosFormulario.get("data-assinatura"),
        prazoContratual: Number(dadosFormulario.get("prazo-contratual")),
        emailContratada: dadosFormulario.get("email-contratada"),
        telefoneResponsavel: dadosFormulario.get("telefone-responsavel"),
        tipoIntervencao: dadosFormulario.get("tipo-intervencao"),
        etapas: dadosFormulario.getAll("etapas"),
        fiscalContrato: dadosFormulario.get("fiscal-contrato")
    };

    dadosObras.push(novaObra);

    formularioObra.reset();

    campoBusca.value = "";

    desenhar();

    mensagemCadastro.textContent =
        `Obra "${nomeObra}" cadastrada com sucesso.`;

}

// Registro do evento de cadastro

function iniciarCadastro() {

    if (formularioObra !== null &&
        mensagemCadastro !== null) {

        formularioObra.addEventListener("submit", tratarCadastro);

    }

}

// Seleção dos elementos do menu de navegação

const botaoMenu = document.querySelector(".menu-hamburguer");

const menuPrincipal = document.querySelector("#menu-principal");

// Função para alterar o estado do menu

function alterarMenu(aberto) {

    menuPrincipal.classList.toggle("aberto", aberto);

    botaoMenu.setAttribute("aria-expanded", String(aberto));

    if (aberto) {
        botaoMenu.setAttribute("aria-label", "Fechar menu");
    } else {
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    }

}

// Evento de clique no botão hambúrguer

function tratarCliqueMenu() {

    const aberto = botaoMenu.getAttribute("aria-expanded") === "true";

    alterarMenu(!aberto);

    if (!aberto) {

        const primeiroLink = menuPrincipal.querySelector("a");

        if (primeiroLink !== null) {
            primeiroLink.focus();
        }

    }

}

// Fechamento do menu pela tecla Escape

function tratarTecladoMenu(evento) {

    if (evento.key === "Escape" &&
        botaoMenu.getAttribute("aria-expanded") === "true") {

        alterarMenu(false);

        botaoMenu.focus();

    }

}

// Registro dos eventos do menu

function iniciarMenu() {

    if (botaoMenu !== null && menuPrincipal !== null) {

        botaoMenu.addEventListener("click", tratarCliqueMenu);

        document.addEventListener("keydown", tratarTecladoMenu);

    }

}

// Inicialização dos eventos

iniciarBusca();
iniciarTabela();
iniciarCadastro();
iniciarMenu();

// Exibição inicial da tabela

desenhar();