// Dados fictícios para análise das obras

const dadosObras = [
    {
        nome: "Reforma da unidade A",
        valor: 80000,
        percentualExecutado: 25,
        situacao: "Em execução"
    },
    {
        nome: "Reforma da unidade B",
        valor: 120000,
        percentualExecutado: 100,
        situacao: "Concluída"
    },
    {
        nome: "Construção da unidade C",
        valor: 250000,
        percentualExecutado: 60,
        situacao: "Em execução"
    },
    {
        nome: "Reforma da unidade D",
        valor: 90000,
        percentualExecutado: 40,
        situacao: "Paralisada"
    },
    {
        nome: "Construção da unidade E",
        valor: 180000,
        percentualExecutado: 85,
        situacao: "Em execução"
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
// Processamento dos dados das obras com map

const obrasProcessadas = dadosObras.map(obra => {

    const restante = calcularRestante(obra.percentualExecutado);

    const classificacao = classificarExecucao(restante);

    return {
        ...obra,
        percentualRestante: restante,
        classificacao: classificacao
    };

});

// Seleção das obras com execução física pendente

const obrasPendentes = obrasProcessadas.filter(obra => {
    return obra.percentualRestante > 0;
});

// Cálculo do valor total contratado

const valorTotalContratado = obrasProcessadas.reduce((acumulador, obra) => {
    return acumulador + obra.valor;
}, 0);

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

    linha.append(nome, situacao, executado, restante, classificacao);

    return linha;

}

// Seleção do corpo da tabela

const tabelaResultado = document.querySelector("#resultado-obras");

// Inserção das obras na tabela

if (tabelaResultado !== null) {

    for (const obra of obrasProcessadas) {

        const linha = criarLinhaObra(obra);

        tabelaResultado.append(linha);

    }

} else {

    console.error("Área de resultado das obras não encontrada.");

}

// Apresentação do resumo das obras

const resumoObras = document.querySelector("#resumo-obras");

if (resumoObras !== null) {

    resumoObras.textContent =
        `Valor total contratado: ${valorTotalContratado.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })} | Obras com execução física pendente: ${obrasPendentes.length}`;

} else {

    console.error("Área de resumo das obras não encontrada.");

}