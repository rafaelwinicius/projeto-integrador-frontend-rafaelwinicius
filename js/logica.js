/*
Tema: Acompanhamento de obras.

Entrada: dados das obras e valor contratual de referência
informado pelo usuário.

Processamento: classificação das obras por percentual de
execução e situação, contagem e soma dos valores contratuais.

Saída: relatório das obras e indicadores apresentados
no console do navegador.

Pseudocódigo:
1. Declarar os dados das obras.
2. Solicitar e validar o valor de referência.
3. Percorrer as obras cadastradas.
4. Classificar o percentual de execução de cada obra.
5. Identificar a situação de cada obra.
6. Contabilizar as obras e somar os valores contratuais.
7. Apresentar os resultados.
8. Solicitar comandos até o usuário digitar sair.
*/

// Dados fictícios das obras cadastradas

const obras = [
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

// Solicitação e validação da entrada do usuário

const entradaValor = prompt("Informe o valor contratual de referência (R$):");

const valorReferencia = Number(entradaValor);

let entradaValida = false;

if (entradaValor === null) {
    console.log("Operação cancelada.");
} else if (entradaValor.trim() === "") {
    console.log("Nenhum valor informado.");
} else if (Number.isNaN(valorReferencia)) {
    console.log("Informe um valor numérico.");
} else if (!Number.isFinite(valorReferencia) || valorReferencia <= 0) {
    console.log("Informe um valor finito e maior que zero.");
} else {
    entradaValida = true;
    console.log(`Valor de referência: R$ ${valorReferencia}`);
}

// Classificação das obras por percentual de execução

if (entradaValida) {

    for (const obra of obras) {

        let classificacao;

        if (obra.percentualExecutado === 0) {
            classificacao = "Não iniciada";
        } else if (obra.percentualExecutado < 50) {
            classificacao = "Fase inicial";
        } else if (obra.percentualExecutado < 100) {
            classificacao = "Fase avançada";
        } else {
            classificacao = "Execução integral";
        }

        console.log(`${obra.nome}: ${classificacao}`);

    }

}

// Análise da situação das obras

if (entradaValida) {

    for (const obra of obras) {

        let mensagem;

        switch (obra.situacao) {

            case "Em execução":
                mensagem = "Acompanhar a execução dos serviços.";
                break;

            case "Concluída":
                mensagem = "Verificar os procedimentos de recebimento.";
                break;

            case "Paralisada":
                mensagem = "Verificar os motivos da paralisação.";
                break;

            default:
                mensagem = "Situação não identificada.";
                break;

        }

        console.log(`${obra.nome}: ${mensagem}`);

    }

}

// Contagem das obras e acumulação dos valores

if (entradaValida) {

    let totalObras = 0;
    let obrasEmExecucao = 0;
    let obrasParalisadas = 0;
    let obrasConcluidas = 0;
    let obrasAcimaReferencia = 0;

    let valorTotal = 0;
    let somaPercentuais = 0;

    for (const obra of obras) {

        totalObras++;

        valorTotal += obra.valor;

        somaPercentuais += obra.percentualExecutado;

        if (obra.situacao === "Em execução") {
            obrasEmExecucao++;
        } else if (obra.situacao === "Paralisada") {
            obrasParalisadas++;
        } else if (obra.situacao === "Concluída") {
            obrasConcluidas++;
        }

        if (obra.valor >= valorReferencia) {
            obrasAcimaReferencia++;
        }

        console.log({
            totalObras,
            obrasEmExecucao,
            obrasParalisadas,
            obrasConcluidas,
            obrasAcimaReferencia,
            valorTotal,
            somaPercentuais
        });
    }

    const mediaExecucao = somaPercentuais / totalObras;

    console.log(`Total de obras: ${totalObras}`);
    console.log(`Em execução: ${obrasEmExecucao}`);
    console.log(`Paralisadas: ${obrasParalisadas}`);
    console.log(`Concluídas: ${obrasConcluidas}`);
    console.log(`Valor total contratado: R$ ${valorTotal}`);
    console.log(`Execução física média: ${mediaExecucao}%`);
    console.log(`Obras com valor igual ou superior à referência: ${obrasAcimaReferencia}`);

}

// Consulta das obras utilizando while

if (entradaValida) {

    let comando = "";

    while (comando !== "sair") {

        comando = prompt("Digite listar para consultar as obras ou sair para encerrar:");

        if (comando === null) {
            comando = "sair";
        } else if (comando === "listar") {
            console.table(obras);
        } else if (comando === "sair") {
            console.log("Consulta encerrada.");
        } else {
            console.log("Comando inválido.");
        }

    }

}

/*
Teste de mesa - Laço de contagem e acumulação

Valor de referência: R$ 100000

Variável               Inicial    1ª volta    2ª volta    3ª volta
totalObras                   0           1           2           3
obrasEmExecucao              0           1           1           2
obrasParalisadas             0           0           0           0
obrasConcluidas              0           0           1           1
obrasAcimaReferencia         0           0           1           2
valorTotal                   0       80000      200000      450000
somaPercentuais              0          25         125         185
*/