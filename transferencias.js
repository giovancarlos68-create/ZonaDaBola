/* =====================================================
   ZONA DA BOLA
   TRANSFERENCIAS.JS — PARTE 1/3

   Mercado de transferências baseado em notícias reais
   da ESPN.

   Não são criadas transferências falsas.
===================================================== */


/* =====================================================
   CONFIGURAÇÃO
===================================================== */

const TRANSFER_CONFIG = {

    fontes: [

        "https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/esp.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/ita.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/ger.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/fra.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/news"

    ],

    limite: 40

};


/* =====================================================
   ESTADO
===================================================== */

let transferencias = [];

let tipoAtual = "todos";

let pesquisaTransfer = "";


/* =====================================================
   ELEMENTOS
===================================================== */

const transferArea =
    document.getElementById(
        "transferArea"
    );

const transferDestaque =
    document.getElementById(
        "transferDestaque"
    );

const transferPesquisa =
    document.getElementById(
        "transferPesquisa"
    );

const transferAtualizar =
    document.getElementById(
        "transferAtualizar"
    );

const transferEstado =
    document.getElementById(
        "transferEstado"
    );

const transferData =
    document.getElementById(
        "transferAtualizacao"
    );


/* =====================================================
   INICIAR
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    iniciarTransferencias
);


function iniciarTransferencias() {

    configurarFiltrosTransfer();

    configurarPesquisaTransfer();

    configurarAtualizarTransfer();

    carregarTransferencias();

}


/* =====================================================
   FILTROS
===================================================== */

function configurarFiltrosTransfer() {

    const botoes =
        document.querySelectorAll(
            ".transfer-filter"
        );


    botoes.forEach(
        botao => {

            botao.addEventListener(
                "click",
                () => {

                    botoes.forEach(
                        item => {

                            item.classList.remove(
                                "ativo"
                            );

                        }
                    );


                    botao.classList.add(
                        "ativo"
                    );


                    tipoAtual =
                        botao.dataset.tipo
                        || "todos";


                    mostrarTransferencias();

                }
            );

        }
    );

}


/* =====================================================
   PESQUISA
===================================================== */

function configurarPesquisaTransfer() {

    if (!transferPesquisa) {

        return;

    }


    transferPesquisa.addEventListener(
        "input",
        () => {

            pesquisaTransfer =
                transferPesquisa.value
                    .trim()
                    .toLowerCase();


            mostrarTransferencias();

        }
    );

}


/* =====================================================
   BOTÃO ATUALIZAR
===================================================== */

function configurarAtualizarTransfer() {

    if (!transferAtualizar) {

        return;

    }


    transferAtualizar.addEventListener(
        "click",
        () => {

            carregarTransferencias();

        }
    );

}


/* =====================================================
   CARREGAR TRANSFERÊNCIAS
===================================================== */

async function carregarTransferencias() {

    mostrarCarregandoTransfer();


    const resultados =
        await Promise.allSettled(

            TRANSFER_CONFIG.fontes.map(
                url =>
                    buscarFonteTransfer(
                        url
                    )
            )

        );


    let noticiasMercado = [];


    resultados.forEach(
        resultado => {

            if (
                resultado.status ===
                "fulfilled"
            ) {

                noticiasMercado =
                    noticiasMercado.concat(
                        resultado.value
                    );

            }

        }
    );


    transferencias =
        removerDuplicadasTransfer(
            noticiasMercado
        );


    transferencias =
        ordenarTransferencias(
            transferencias
        );


    transferencias =
        transferencias.slice(
            0,
            TRANSFER_CONFIG.limite
        );


    if (!transferencias.length) {

        mostrarErroTransfer(
            "Nenhuma notícia de mercado foi encontrada."
        );

        return;

    }


    mostrarTransferencias();

    atualizarDataTransfer();

}


/* =====================================================
   BUSCAR FONTE
===================================================== */

async function buscarFonteTransfer(
    url
) {

    const resposta =
        await fetch(
            url,
            {
                method: "GET",
                cache: "no-store"
            }
        );


    if (!resposta.ok) {

        throw new Error(
            "HTTP "
            +
            resposta.status
        );

    }


    const dados =
        await resposta.json();


    return normalizarNoticiasMercado(
        dados
    );

}


/* =====================================================
   NORMALIZAR NOTÍCIAS DE MERCADO
===================================================== */

function normalizarNoticiasMercado(
    dados
) {

    if (
        !dados
        ||
        !Array.isArray(
            dados.articles
        )
    ) {

        return [];

    }


    return dados.articles

        .map(
            artigo => {

                const titulo =
                    artigo.headline
                    ||
                    artigo.title
                    ||
                    "";


                const descricao =
                    artigo.description
                    ||
                    artigo.summary
                    ||
                    "";


                const texto =
                    (
                        titulo
                        +
                        " "
                        +
                        descricao
                    )
                    .toLowerCase();


                /*
                   Só aceitamos notícias que tenham
                   relação clara com mercado.
                */

                if (
                    !ehNoticiaDeTransferencia(
                        texto
                    )
                ) {

                    return null;

                }


                const imagem =
                    obterImagemTransfer(
                        artigo
                    );


                const url =
                    artigo.links
                    &&
                    artigo.links.web
                    &&
                    artigo.links.web.href
                    ?
                    artigo.links.web.href
                    :
                    "#";


                return {

                    jogador:
                        extrairJogador(
                            titulo
                        ),

                    origem:
                        "—",

                    destino:
                        "—",

                    tipo:
                        classificarTransferencia(
                            texto
                        ),

                    valor:
                        "Não divulgado",

                    data:
                        artigo.published
                        ||
                        artigo.lastModified
                        ||
                        "",

                    imagem:
                        imagem,

                    fonte:
                        artigo.source
                        ||
                        "ESPN",

                    url:
                        url,

                    titulo:
                        titulo,

                    descricao:
                        descricao

                };

            }
        )

        .filter(
            item =>
                item !== null
        );

}
/* =====================================================
   ZONA DA BOLA
   TRANSFERENCIAS.JS — PARTE 2/3
===================================================== */


/* =====================================================
   DETECTAR NOTÍCIA DE TRANSFERÊNCIA
===================================================== */

function ehNoticiaDeTransferencia(
    texto
) {

    const palavras = [

        "transfer",
        "transferência",
        "transferencias",
        "mercado",
        "mercado de transferências",
        "fichagem",
        "fichou",
        "contratou",
        "contratação",
        "assina",
        "assinou",
        "negociação",
        "negociações",
        "rumor",
        "rumores",
        "interesse",
        "interessado",
        "acordo",
        "acertado",
        "chegada",
        "sai",
        "saída",
        "emprestado",
        "empréstimo",
        "loan",
        "signing",
        "transfer",
        "deal",
        "agreed",
        "joins",
        "leaves",
        "swap",
        "free agent"

    ];


    return palavras.some(
        palavra =>
            texto.includes(
                palavra
            )
    );

}


/* =====================================================
   CLASSIFICAR TRANSFERÊNCIA
===================================================== */

function classificarTransferencia(
    texto
) {

    /*
       CONFIRMADAS
    */

    if (
        texto.includes(
            "confirmed"
        )
        ||
        texto.includes(
            "official"
        )
        ||
        texto.includes(
            "oficial"
        )
        ||
        texto.includes(
            "confirmado"
        )
        ||
        texto.includes(
            "confirmada"
        )
        ||
        texto.includes(
            "assinou"
        )
        ||
        texto.includes(
            "signed"
        )
        ||
        texto.includes(
            "joins"
        )
    ) {

        return "confirmadas";

    }


    /*
       ENTRADAS
    */

    if (
        texto.includes(
            "chegada"
        )
        ||
        texto.includes(
            "contratou"
        )
        ||
        texto.includes(
            "contratação"
        )
        ||
        texto.includes(
            "fichou"
        )
        ||
        texto.includes(
            "joins"
        )
        ||
        texto.includes(
            "signing"
        )
        ||
        texto.includes(
            "arrival"
        )
    ) {

        return "entradas";

    }


    /*
       SAÍDAS
    */

    if (
        texto.includes(
            "saída"
        )
        ||
        texto.includes(
            "saiu"
        )
        ||
        texto.includes(
            "leaves"
        )
        ||
        texto.includes(
            "depart"
        )
        ||
        texto.includes(
            "leaving"
        )
        ||
        texto.includes(
            "emprestado"
        )
        ||
        texto.includes(
            "loan"
        )
    ) {

        return "saidas";

    }


    /*
       RESTANTE = RUMOR
    */

    return "rumores";

}


/* =====================================================
   EXTRAIR NOME DO JOGADOR
===================================================== */

function extrairJogador(
    titulo
) {

    if (!titulo) {

        return "Mercado de transferências";

    }


    /*
       Tentativa simples de encontrar
       o nome antes de palavras de mercado.
    */

    const separadores = [

        " linked ",
        " joins ",
        " signs ",
        " leaves ",
        " to ",
        " para ",
        " por ",
        " no ",
        " ao ",
        " interested ",
        " interest in "

    ];


    let resultado =
        titulo;


    for (
        const separador
        of separadores
    ) {

        const posicao =
            resultado
                .toLowerCase()
                .indexOf(
                    separador
                );


        if (
            posicao > 0
        ) {

            resultado =
                resultado.substring(
                    0,
                    posicao
                );

            break;

        }

    }


    /*
       Limpeza
    */

    resultado =
        resultado
            .replace(
                /\[.*?\]/g,
                ""
            )
            .replace(
                /\(.*?\)/g,
                ""
            )
            .trim();


    if (
        resultado.length > 70
    ) {

        resultado =
            resultado.substring(
                0,
                70
            )
            +
            "...";

    }


    return resultado
        ||
        "Mercado de transferências";

}


/* =====================================================
   IMAGEM
===================================================== */

function obterImagemTransfer(
    artigo
) {

    if (
        artigo.images
        &&
        Array.isArray(
            artigo.images
        )
        &&
        artigo.images.length
    ) {

        const primeira =
            artigo.images[0];


        if (
            primeira
            &&
            primeira.url
        ) {

            return primeira.url;

        }

    }


    if (
        artigo.image
    ) {

        return artigo.image;

    }


    return imagemPadraoTransfer();

}


/* =====================================================
   REMOVER DUPLICADAS
===================================================== */

function removerDuplicadasTransfer(
    lista
) {

    const mapa =
        new Map();


    lista.forEach(
        item => {

            const chave =
                (
                    item.titulo
                    ||
                    ""
                )
                .toLowerCase()
                .trim();


            if (
                chave
                &&
                !mapa.has(
                    chave
                )
            ) {

                mapa.set(
                    chave,
                    item
                );

            }

        }
    );


    return Array.from(
        mapa.values()
    );

}


/* =====================================================
   ORDENAR
===================================================== */

function ordenarTransferencias(
    lista
) {

    return lista.sort(
        (
            a,
            b
        ) => {

            const dataA =
                new Date(
                    a.data
                ).getTime()
                ||
                0;


            const dataB =
                new Date(
                    b.data
                ).getTime()
                ||
                0;


            return dataB - dataA;

        }
    );

}


/* =====================================================
   MOSTRAR TRANSFERÊNCIAS
===================================================== */

function mostrarTransferencias() {

    if (!transferArea) {

        return;

    }


    let lista =
        [...transferencias];


    /*
       FILTRO
    */

    if (
        tipoAtual
        &&
        tipoAtual !== "todos"
    ) {

        lista =
            lista.filter(
                item =>
                    item.tipo
                    === tipoAtual
            );

    }


    /*
       PESQUISA
    */

    if (
        pesquisaTransfer
    ) {

        lista =
            lista.filter(
                item => {

                    const texto =
                        (
                            item.jogador
                            + " "
                            + item.titulo
                            + " "
                            + item.descricao
                        )
                        .toLowerCase();


                    return texto.includes(
                        pesquisaTransfer
                    );

                }
            );

    }


    /*
       NADA ENCONTRADO
    */

    if (
        !lista.length
    ) {

        mostrarVazioTransfer();

        return;

    }


    /*
       DESTAQUE
    */

    mostrarTransferDestaque(
        lista[0]
    );


    /*
       RESTANTE
    */

    transferArea.innerHTML =
        lista
            .slice(1)
            .map(
                criarTransferCard
            )
            .join("");


    if (transferEstado) {

        transferEstado.innerHTML =
            "🟢 "
            +
            lista.length
            +
            " notícias de mercado encontradas";

    }

}


/* =====================================================
   DESTAQUE
===================================================== */

function mostrarTransferDestaque(
    transferencia
) {

    if (!transferDestaque) {

        return;

    }


    const imagem =
        transferencia.imagem
        ||
        imagemPadraoTransfer();


    transferDestaque.innerHTML = `

        <article
            class="transfer-feature"
        >

            <img
                class="transfer-feature-image"
                src="${escaparTransfer(
                    imagem
                )}"
                alt=""
                loading="lazy"
                onerror="
                    this.src='${imagemPadraoTransfer()}'
                "
            >


            <div
                class="transfer-feature-content"
            >

                <span
                    class="transfer-tag ${transferencia.tipo}"
                >
                    ${textoTipo(
                        transferencia.tipo
                    )}
                </span>


                <h2>
                    ${escaparTransfer(
                        transferencia.titulo
                    )}
                </h2>


                <p>
                    ${escaparTransfer(
                        transferencia.descricao
                    )}
                </p>


                <div
                    class="transfer-meta"
                >

                    <span>
                        📰
                        ${escaparTransfer(
                            transferencia.fonte
                        )}
                    </span>


                    <span>
                        📅
                        ${formatarDataTransfer(
                            transferencia.data
                        )}
                    </span>

                </div>


                ${
                    transferencia.url
                    &&
                    transferencia.url !== "#"
                    ?
                    `
                    <a
                        href="${escaparTransfer(
                            transferencia.url
                        )}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="ler-transfer"
                    >
                        Ver informação original →
                    </a>
                    `
                    :
                    ""
                }

            </div>

        </article>

    `;

}
/* =====================================================
   ZONA DA BOLA
   TRANSFERENCIAS.JS — PARTE 3/3
===================================================== */


/* =====================================================
   CARD DE TRANSFERÊNCIA
===================================================== */

function criarTransferCard(
    transferencia
) {

    const imagem =
        transferencia.imagem
        ||
        imagemPadraoTransfer();


    return `

        <article
            class="transfer-card"
        >

            <div
                class="transfer-card-image"
            >

                <img
                    src="${escaparTransfer(
                        imagem
                    )}"
                    alt=""
                    loading="lazy"
                    onerror="
                        this.src='${imagemPadraoTransfer()}'
                    "
                >

            </div>


            <div
                class="transfer-card-content"
            >

                <div
                    class="transfer-card-header"
                >

                    <span
                        class="transfer-tag ${transferencia.tipo}"
                    >
                        ${textoTipo(
                            transferencia.tipo
                        )}
                    </span>


                    <span
                        class="transfer-date"
                    >
                        ${formatarDataTransfer(
                            transferencia.data
                        )}
                    </span>

                </div>


                <h3>
                    ${escaparTransfer(
                        transferencia.titulo
                    )}
                </h3>


                <p>
                    ${escaparTransfer(
                        transferencia.descricao
                    )}
                </p>


                <div
                    class="transfer-card-footer"
                >

                    <span>
                        📰
                        ${escaparTransfer(
                            transferencia.fonte
                        )}
                    </span>


                    ${
                        transferencia.url
                        &&
                        transferencia.url !== "#"
                        ?
                        `
                        <a
                            href="${escaparTransfer(
                                transferencia.url
                            )}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Ver →
                        </a>
                        `
                        :
                        ""
                    }

                </div>

            </div>

        </article>

    `;

}


/* =====================================================
   TEXTO DO TIPO
===================================================== */

function textoTipo(
    tipo
) {

    switch (
        tipo
    ) {

        case "confirmadas":

            return "✅ CONFIRMADA";


        case "entradas":

            return "🟢 ENTRADA";


        case "saidas":

            return "🔴 SAÍDA";


        case "rumores":

            return "💭 RUMOR";


        default:

            return "🔄 TRANSFERÊNCIA";

    }

}


/* =====================================================
   CARREGANDO
===================================================== */

function mostrarCarregandoTransfer() {

    if (transferDestaque) {

        transferDestaque.innerHTML = "";

    }


    if (transferArea) {

        transferArea.innerHTML = `

            <div
                class="carregando"
            >

                <div
                    class="spinner"
                ></div>


                <p>
                    A procurar transferências...
                </p>

            </div>

        `;

    }


    if (transferEstado) {

        transferEstado.innerHTML =
            "🟡 A consultar fontes de mercado...";

    }

}


/* =====================================================
   VAZIO
===================================================== */

function mostrarVazioTransfer() {

    if (transferDestaque) {

        transferDestaque.innerHTML = "";

    }


    if (transferArea) {

        transferArea.innerHTML = `

            <div
                class="sem-jogos"
            >

                <div
                    style="
                        font-size:44px;
                        margin-bottom:10px;
                    "
                >
                    🔎
                </div>


                <h3>
                    Nenhuma transferência encontrada
                </h3>


                <p>
                    Tenta outro filtro ou pesquisa.
                </p>

            </div>

        `;

    }


    if (transferEstado) {

        transferEstado.innerHTML =
            "📊 Transferências encontradas: 0";

    }

}


/* =====================================================
   ERRO
===================================================== */

function mostrarErroTransfer(
    mensagem
) {

    if (transferDestaque) {

        transferDestaque.innerHTML = "";

    }


    if (transferArea) {

        transferArea.innerHTML = `

            <div
                class="sem-jogos"
            >

                <div
                    style="
                        font-size:44px;
                        margin-bottom:10px;
                    "
                >
                    ⚠️
                </div>


                <h3>
                    Erro ao carregar o mercado
                </h3>


                <p>
                    ${escaparTransfer(
                        mensagem
                    )}
                </p>


                <button
                    type="button"
                    onclick="
                        carregarTransferencias()
                    "
                    style="
                        margin-top:15px;
                        padding:11px 18px;
                        border:0;
                        border-radius:10px;
                        background:#20bd6a;
                        color:#04140b;
                        font-weight:900;
                        cursor:pointer;
                    "
                >
                    ↻ Tentar novamente
                </button>

            </div>

        `;

    }


    if (transferEstado) {

        transferEstado.innerHTML =
            "🔴 Erro ao consultar mercado";

    }

}


/* =====================================================
   DATA
===================================================== */

function formatarDataTransfer(
    data
) {

    if (!data) {

        return "Data não disponível";

    }


    const d =
        new Date(data);


    if (
        Number.isNaN(
            d.getTime()
        )
    ) {

        return "Data não disponível";

    }


    return d.toLocaleDateString(
        "pt-PT",
        {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    );

}


/* =====================================================
   ATUALIZAÇÃO
===================================================== */

function atualizarDataTransfer() {

    if (!transferData) {

        return;

    }


    const agora =
        new Date();


    transferData.textContent =
        "Última atualização: "
        +
        agora.toLocaleTimeString(
            "pt-PT"
        );

}


/* =====================================================
   IMAGEM PADRÃO
===================================================== */

function imagemPadraoTransfer() {

    return (
        "data:image/svg+xml,"
        +
        encodeURIComponent(`

            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1000"
                height="560"
                viewBox="0 0 1000 560"
            >

                <defs>

                    <linearGradient
                        id="fundo"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                    >

                        <stop
                            offset="0%"
                            stop-color="#103a24"
                        />

                        <stop
                            offset="100%"
                            stop-color="#020705"
                        />

                    </linearGradient>

                </defs>


                <rect
                    width="1000"
                    height="560"
                    fill="url(#fundo)"
                />


                <circle
                    cx="500"
                    cy="235"
                    r="82"
                    fill="#16472d"
                />


                <text
                    x="500"
                    y="265"
                    text-anchor="middle"
                    font-size="78"
                >
                    ⚽
                </text>


                <text
                    x="500"
                    y="385"
                    text-anchor="middle"
                    fill="#50df91"
                    font-size="40"
                    font-family="Arial"
                    font-weight="bold"
                >
                    ZONA DA BOLA
                </text>


                <text
                    x="500"
                    y="430"
                    text-anchor="middle"
                    fill="#a1b8aa"
                    font-size="23"
                    font-family="Arial"
                >
                    MERCADO DE TRANSFERÊNCIAS
                </text>

            </svg>

        `)
    );

}


/* =====================================================
   SEGURANÇA
===================================================== */

function escaparTransfer(
    texto
) {

    if (
        texto === null
        ||
        texto === undefined
    ) {

        return "";

    }


    return String(texto)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


/* =====================================================
   ATUALIZAÇÃO AUTOMÁTICA
===================================================== */

setInterval(
    () => {

        carregarTransferencias();

    },
    10 * 60 * 1000
);


/* =====================================================
   FIM
===================================================== */