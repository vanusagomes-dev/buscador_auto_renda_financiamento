/* ============================================================
   Projeto: Buscador Automático de Renda
   Arquivo: static/script.js
   Autor: vanusagomes-dev-full-stack
   Descrição: Controla a comunicação com a API HTTP, montagem
              dinâmica da tabela, animação de busca, rolagem,
              impressão e efeitos visuais do cursor.
   ============================================================ */

const rendaInput = document.getElementById("renda");
const btnPesquisar = document.getElementById("btnPesquisar");
const btnImprimir = document.getElementById("btnImprimir");
const mensagem = document.getElementById("mensagem");
const cabecalhoTabela = document.getElementById("cabecalhoTabela");
const corpoTabela = document.getElementById("corpoTabela");

let colunas = [];
let paginas = [];
let meta = [];


/* ============================================================
   MENSAGEM
============================================================ */

/** Exibe feedback textual e aplica classe de estado visual. */
function mostrarMensagem(texto, classe = "") {
    mensagem.textContent = texto;
    mensagem.className = `mensagem ${classe}`;
}


/* ============================================================
   CABEÇALHO
============================================================ */

/** Constrói os elementos <th> da tabela a partir dos metadados do backend. */
function montarCabecalho() {
    cabecalhoTabela.innerHTML = "";

    colunas.forEach((coluna, indiceColuna) => {
        const th = document.createElement("th");

        th.textContent =
            indiceColuna === 12
                ? "TIPOS"
                : coluna;

        cabecalhoTabela.appendChild(th);
    });
}


/* ============================================================
   RENDERIZA AS 4 PÁGINAS EM SEQUÊNCIA
============================================================ */

/** Renderiza todas as páginas lógicas e associa atributos data-* para destaque. */
function renderizarTabelaCompleta() {
    corpoTabela.innerHTML = "";

    paginas.forEach((pagina, numeroPagina) => {
        const paginaMeta = meta[numeroPagina];

        pagina.forEach((linha, indiceLinha) => {
            const tr = document.createElement("tr");

            tr.dataset.pagina = numeroPagina + 1;
            tr.dataset.indice = indiceLinha;
            tr.dataset.indiceGlobal = obterIndiceGlobal(
                numeroPagina,
                indiceLinha
            );

            const informacao = paginaMeta
                ? paginaMeta[indiceLinha]
                : null;

            if (informacao && informacao.faixa) {
                tr.dataset.faixa = informacao.faixa;
            }

            linha.forEach((valor, indiceColuna) => {
                const td = document.createElement("td");

                td.textContent = valor;

                if (
                    indiceColuna === 0 &&
                    valor.trim() !== ""
                ) {
                    td.classList.add("marcador");
                }

                if (indiceColuna === 1) {
                    td.classList.add("coluna-renda");
                }

                tr.appendChild(td);
            });

            corpoTabela.appendChild(tr);
        });
    });
}


/* ============================================================
   ÍNDICE GLOBAL DA TABELA
============================================================ */

/** Converte (página, índice local) no índice acumulado dentro do <tbody>. */
function obterIndiceGlobal(numeroPagina, indiceLinha) {
    let total = 0;

    for (
        let pagina = 0;
        pagina < numeroPagina;
        pagina++
    ) {
        total += paginas[pagina].length;
    }

    return total + indiceLinha;
}


/* ============================================================
   LIMPA DESTAQUES
============================================================ */

/** Remove classes temporárias de varredura e de correspondência encontrada. */
function limparDestaques() {
    document
        .querySelectorAll(".linha-percorrida")
        .forEach(linha => {
            linha.classList.remove("linha-percorrida");
        });

    document
        .querySelectorAll(".linha-encontrada")
        .forEach(linha => {
            linha.classList.remove("linha-encontrada");
        });
}


/* ============================================================
   ESPERA
============================================================ */

/** Pausa a execução assíncrona pelo tempo informado em milissegundos. */
function esperar(tempo) {
    return new Promise(resolve => {
        setTimeout(resolve, tempo);
    });
}


/* ============================================================
   ROLAGEM RÁPIDA E SUAVE ATÉ A LINHA ENCONTRADA
============================================================ */

/** Centraliza verticalmente a linha encontrada usando easing cúbico. */
function rolarAteLinha(elemento, duracao = 350) {
    const inicio = window.scrollY;

    const retangulo =
        elemento.getBoundingClientRect();

    const posicaoAbsoluta =
        retangulo.top + window.scrollY;

    const destino =
        Math.max(
            0,
            posicaoAbsoluta -
                window.innerHeight / 2 +
                retangulo.height / 2
        );

    const distancia =
        destino - inicio;

    const inicioTempo =
        performance.now();


    function animar(tempoAtual) {
        const tempoDecorrido =
            tempoAtual - inicioTempo;

        const progresso =
            Math.min(
                tempoDecorrido / duracao,
                1
            );

        const suavizacao =
            1 -
            Math.pow(
                1 - progresso,
                3
            );

        window.scrollTo(
            0,
            inicio +
                distancia *
                suavizacao
        );

        if (progresso < 1) {
            requestAnimationFrame(animar);
        }
    }


    requestAnimationFrame(animar);
}


/* ============================================================
   PERCORRE A TABELA E MOSTRA A RENDA ENCONTRADA
============================================================ */

/** Desliza diretamente até a linha encontrada e aplica o destaque final. */
async function percorrerTabela(indiceEncontrado) {
    limparDestaques();

    const linhas =
        corpoTabela.querySelectorAll("tr");

    const linhaEncontrada =
        linhas[indiceEncontrado];

    if (!linhaEncontrada) {
        return;
    }

    linhaEncontrada.classList.add(
        "linha-encontrada"
    );

    rolarAteLinha(
        linhaEncontrada,
        220
    );
}


/* ============================================================
   PESQUISA
============================================================ */

/** Consulta /api/buscar com o valor digitado e coordena o destaque visual. */
async function pesquisarRenda() {
    const renda =
        rendaInput.value.trim();

    if (!renda) {
        mostrarMensagem(
            "Digite uma RENDA.",
            "erro"
        );

        rendaInput.focus();

        return;
    }

    btnPesquisar.disabled = true;
    btnPesquisar.textContent = "PESQUISANDO";

    mostrarMensagem(
        "Percorrendo a tabela...",
        "pesquisando"
    );

    try {
        const resposta = await fetch(
            `/api/buscar?renda=${encodeURIComponent(renda)}`
        );

        const resultado =
            await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.mensagem
            );
        }

        if (!resultado.encontrado) {
            mostrarMensagem(
                resultado.mensagem,
                "erro"
            );

            return;
        }

        const indiceGlobal =
            obterIndiceGlobal(
                resultado.pagina - 1,
                resultado.indice
            );

        await percorrerTabela(
            indiceGlobal
        );

        mostrarMensagem(
            `RENDA encontrada: ${resultado.dados[1]}`,
            "sucesso"
        );

    } catch (erro) {
        mostrarMensagem(
            erro.message ||
            "Não foi possível realizar a pesquisa.",
            "erro"
        );

    } finally {
        btnPesquisar.disabled = false;
        btnPesquisar.textContent = "PESQUISAR";
    }
}


/* ============================================================
   ENTER NO CAMPO DE RENDA
============================================================ */

rendaInput.addEventListener("keydown", evento => {
    if (evento.key === "Enter") {
        pesquisarRenda();
    }
});


/* ============================================================
   BOTÃO PESQUISAR
============================================================ */

btnPesquisar.addEventListener(
    "click",
    pesquisarRenda
);


/* ============================================================
   IMPRIMIR / SALVAR PDF
============================================================ */

btnImprimir.addEventListener("click", () => {
    window.print();
});


/* ============================================================
   CARREGAR TODA A TABELA
============================================================ */

/** Busca /api/dados na inicialização e monta cabeçalho e linhas. */
async function carregarTabela() {
    try {
        const resposta =
            await fetch("/api/dados");

        const resultado =
            await resposta.json();

        colunas = resultado.colunas;
        paginas = resultado.paginas;
        meta = resultado.meta;

        montarCabecalho();
        renderizarTabelaCompleta();

    } catch (erro) {
        mostrarMensagem(
            "Não foi possível carregar a tabela.",
            "erro"
        );
    }
}

carregarTabela();


/* ============================================================
   TOCHA DE FOGO NO CURSOR
============================================================ */

const chamaCursor =
    document.createElement("div");

chamaCursor.className =
    "chama-cursor";

chamaCursor.textContent =
    "🔥";

document.body.appendChild(
    chamaCursor
);


document.addEventListener(
    "mousemove",
    evento => {
        chamaCursor.style.left =
            `${evento.clientX}px`;

        chamaCursor.style.top =
            `${evento.clientY}px`;
    }
);


