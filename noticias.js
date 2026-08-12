/* =====================================================
   ZONA DA BOLA
   NOTICIAS.JS — PARTE 1/3
   Notícias reais via ESPN
===================================================== */


/* =====================================================
   CONFIGURAÇÃO
===================================================== */

const NOTICIAS_CONFIG = {

    /*
       ESPN — notícias de futebol
       Não precisa de chave API.
    */

    fontes: [

        "https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/esp.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/ita.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/ger.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/fra.1/news",

        "https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/news"

    ],

    limite: 30

};


/* =====================================================
   ESTADO
===================================================== */

let noticias = [];

let categoriaAtual = "todos";

let pesquisaAtual = "";


/* =====================================================
   ELEMENTOS
===================================================== */

const area =
    document.getElementById(
        "noticiasArea"
    );

const destaque =
    document.getElementById(
        "noticiaDestaque"
    );

const pesquisa =
    document.getElementById(
        "newsPesquisa"
    );

const atualizar =
    document.getElementById(
        "newsAtualizar"
    );

const estado =
    document.getElementById(
        "noticiasEstado"
    );

const ultima =
    document.getElementById(
        "noticiasAtualizacao"
    );


/* =====================================================
   INICIAR
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    iniciarNoticias
);


function iniciarNoticias() {

    configurarFiltrosNoticias();

    configurarPesquisaNoticias();

    configurarAtualizarNoticias();

    carregarNoticias();

}


/* =====================================================
   FILTROS
===================================================== */

function configurarFiltrosNoticias() {

    const botoes =
        document.querySelectorAll(
            ".news-filter"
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


                    categoriaAtual =
                        botao.dataset.categoria
                        || "todos";


                    mostrarNoticias();

                }
            );

        }
    );

}


/* =====================================================
   PESQUISA
===================================================== */

function configurarPesquisaNoticias() {

    if (!pesquisa) {

        return;

    }


    pesquisa.addEventListener(
        "input",
        () => {

            pesquisaAtual =
                pesquisa.value
                    .trim()
                    .toLowerCase();


            mostrarNoticias();

        }
    );

}


/* =====================================================
   ATUALIZAR
===================================================== */

function configurarAtualizarNoticias() {

    if (!atualizar) {

        return;

    }


    atualizar.addEventListener(
        "click",
        () => {

            carregarNoticias();

        }
    );

}


/* =====================================================
   CARREGAR
===================================================== */

async function carregarNoticias() {

    mostrarCarregando();


    if (estado) {

        estado.textContent =
            "🟡 A consultar fontes de notícias...";

    }


    const resultados =
        await Promise.allSettled(

            NOTICIAS_CONFIG.fontes.map(
                url =>
                    buscarFonteNoticias(
                        url
                    )
            )

        );


    let encontrados = [];


    resultados.forEach(
        resultado => {

            if (
                resultado.status ===
                "fulfilled"
            ) {

                encontrados =
                    encontrados.concat(
                        resultado.value
                    );

            }

        }
    );


    noticias =
        removerDuplicadas(
            encontrados
        );


    noticias =
        ordenarNoticias(
            noticias
        );


    noticias =
        noticias.slice(
            0,
            NOTICIAS_CONFIG.limite
        );


    if (!noticias.length) {

        mostrarErro(
            "Nenhuma fonte de notícias respondeu."
        );

        return;

    }


    mostrarNoticias();

    atualizarData();

}


/* =====================================================
   BUSCAR UMA FONTE
===================================================== */

async function buscarFonteNoticias(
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


    return normalizarNoticiasESPN(
        dados
    );

}
/* =====================================================
   ZONA DA BOLA
   NOTICIAS.JS — PARTE 2/3
===================================================== */


/* =====================================================
   NORMALIZAR NOTÍCIAS ESPN
===================================================== */

function normalizarNoticiasESPN(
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

                const imagem =
                    obterImagemESPN(
                        artigo
                    );


                const titulo =
                    artigo.headline
                    ||
                    artigo.title
                    ||
                    "Notícia de futebol";


                const descricao =
                    artigo.description
                    ||
                    artigo.summary
                    ||
                    "";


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


                const data =
                    artigo.published
                    ||
                    artigo.lastModified
                    ||
                    "";


                const fonte =
                    artigo.source
                    ||
                    "ESPN";


                return {

                    titulo:
                        titulo,

                    descricao:
                        descricao,

                    imagem:
                        imagem,

                    url:
                        url,

                    fonte:
                        fonte,

                    data:
                        data

                };

            }
        )
        .filter(
            noticia =>
                noticia.titulo
        );

}


/* =====================================================
   OBTER IMAGEM
===================================================== */

function obterImagemESPN(
    artigo
) {

    try {

        if (
            artigo.images
            &&
            Array.isArray(
                artigo.images
            )
            &&
            artigo.images.length
        ) {

            const imagem =
                artigo.images.find(
                    item =>
                        item.url
                );


            if (imagem) {

                return imagem.url;

            }

        }


        if (
            artigo.image
            &&
            typeof artigo.image ===
            "string"
        ) {

            return artigo.image;

        }

    }

    catch (erro) {

        console.warn(
            "Imagem ESPN:",
            erro
        );

    }


    return imagemPadraoNoticias();

}


/* =====================================================
   REMOVER DUPLICADAS
===================================================== */

function removerDuplicadas(
    lista
) {

    const mapa =
        new Map();


    lista.forEach(
        noticia => {

            const chave =
                noticia.url !== "#"
                ?
                noticia.url
                :
                noticia.titulo;


            if (
                !mapa.has(
                    chave
                )
            ) {

                mapa.set(
                    chave,
                    noticia
                );

            }

        }
    );


    return Array.from(
        mapa.values()
    );

}


/* =====================================================
   ORDENAR POR DATA
===================================================== */

function ordenarNoticias(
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
                || 0;


            const dataB =
                new Date(
                    b.data
                ).getTime()
                || 0;


            return dataB - dataA;

        }
    );

}


/* =====================================================
   MOSTRAR NOTÍCIAS
===================================================== */

function mostrarNoticias() {

    if (!area) {

        return;

    }


    let lista =
        [...noticias];


    /* FILTRO */

    if (
        categoriaAtual
        &&
        categoriaAtual !==
        "todos"
    ) {

        lista =
            lista.filter(
                noticia =>
                    noticiaPertenceCategoria(
                        noticia,
                        categoriaAtual
                    )
            );

    }


    /* PESQUISA */

    if (pesquisaAtual) {

        lista =
            lista.filter(
                noticia => {

                    const texto =
                        (
                            noticia.titulo
                            +
                            " "
                            +
                            noticia.descricao
                        )
                        .toLowerCase();


                    return texto.includes(
                        pesquisaAtual
                    );

                }
            );

    }


    if (!lista.length) {

        mostrarVazio();

        return;

    }


    /* DESTAQUE */

    mostrarDestaqueNoticias(
        lista[0]
    );


    /* RESTANTES */

    const restantes =
        lista.slice(1);


    area.innerHTML =
        restantes
            .map(
                criarCardNoticia
            )
            .join("");


    atualizarEstado(
        lista.length
    );

}


/* =====================================================
   CATEGORIAS
===================================================== */

function noticiaPertenceCategoria(
    noticia,
    categoria
) {

    const texto =
        (
            noticia.titulo
            +
            " "
            +
            noticia.descricao
        )
        .toLowerCase();


    switch (
        categoria
    ) {

        case "futebol":

            return true;


        case "transferencias":

            return (
                texto.includes(
                    "transfer"
                )
                ||
                texto.includes(
                    "mercado"
                )
                ||
                texto.includes(
                    "contratação"
                )
                ||
                texto.includes(
                    "reforço"
                )
                ||
                texto.includes(
                    "rumor"
                )
            );


        case "champions":

            return (
                texto.includes(
                    "champions"
                )
                ||
                texto.includes(
                    "liga dos campeões"
                )
            );


        case "real":

            return (
                texto.includes(
                    "real madrid"
                )
            );


        case "barcelona":

            return (
                texto.includes(
                    "barcelona"
                )
            );


        case "premier":

            return (
                texto.includes(
                    "premier league"
                )
                ||
                texto.includes(
                    "manchester"
                )
                ||
                texto.includes(
                    "liverpool"
                )
                ||
                texto.includes(
                    "arsenal"
                )
                ||
                texto.includes(
                    "chelsea"
                )
            );


        default:

            return true;

    }

}


/* =====================================================
   DESTAQUE
===================================================== */

function mostrarDestaqueNoticias(
    noticia
) {

    if (!destaque) {

        return;

    }


    const imagem =
        noticia.imagem
        ||
        imagemPadraoNoticias();


    destaque.innerHTML = `

        <article
            class="noticia-feature"
        >

            <img
                src="${escaparNoticias(
                    imagem
                )}"
                alt=""
                loading="lazy"
                onerror="
                    this.src='${imagemPadraoNoticias()}'
                "
            >


            <div
                class="noticia-feature-conteudo"
            >

                <span
                    class="noticia-tag"
                >
                    DESTAQUE
                </span>


                <h2>
                    ${escaparNoticias(
                        noticia.titulo
                    )}
                </h2>


                <p>
                    ${escaparNoticias(
                        noticia.descricao
                    )}
                </p>


                <div
                    class="noticia-meta"
                >

                    <span>
                        ${escaparNoticias(
                            noticia.fonte
                        )}
                    </span>


                    <span>
                        ${formatarDataNoticias(
                            noticia.data
                        )}
                    </span>

                </div>


                <a
                    href="${escaparNoticias(
                        noticia.url
                    )}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ler-noticia"
                >
                    Ler notícia →
                </a>

            </div>

        </article>

    `;

}


/* =====================================================
   CARD
===================================================== */

function criarCardNoticia(
    noticia
) {

    const imagem =
        noticia.imagem
        ||
        imagemPadraoNoticias();


    return `

        <article
            class="noticia-card"
        >

            <img
                src="${escaparNoticias(
                    imagem
                )}"
                alt=""
                loading="lazy"
                onerror="
                    this.src='${imagemPadraoNoticias()}'
                "
            >


            <div
                class="noticia-card-content"
            >

                <div
                    class="noticia-meta"
                >

                    <span>
                        ${escaparNoticias(
                            noticia.fonte
                        )}
                    </span>


                    <span>
                        ${formatarDataNoticias(
                            noticia.data
                        )}
                    </span>

                </div>


                <h3>
                    ${escaparNoticias(
                        noticia.titulo
                    )}
                </h3>


                <p>
                    ${escaparNoticias(
                        noticia.descricao
                    )}
                </p>


                <a
                    href="${escaparNoticias(
                        noticia.url
                    )}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ler-noticia"
                >
                    Ler notícia →
                </a>

            </div>

        </article>

    `;

}
/* =====================================================
   ZONA DA BOLA
   NOTICIAS.JS — PARTE 3/3
===================================================== */


/* =====================================================
   CARREGANDO
===================================================== */

function mostrarCarregando() {

    if (destaque) {

        destaque.innerHTML = "";

    }


    if (area) {

        area.innerHTML = `

            <div class="carregando">

                <div class="spinner"></div>

                <p>
                    A procurar notícias...
                </p>

            </div>

        `;

    }


    if (estado) {

        estado.textContent =
            "🟡 A consultar notícias...";

    }

}


/* =====================================================
   ESTADO
===================================================== */

function atualizarEstado(
    total
) {

    if (!estado) {

        return;

    }


    estado.innerHTML =

        "🟢 ESPN: "
        +
        total
        +
        " notícias encontradas";

}


/* =====================================================
   VAZIO
===================================================== */

function mostrarVazio() {

    if (destaque) {

        destaque.innerHTML = "";

    }


    if (area) {

        area.innerHTML = `

            <div class="sem-jogos">

                <div
                    style="
                        font-size:42px;
                        margin-bottom:10px;
                    "
                >
                    🔎
                </div>


                <h3>
                    Nenhuma notícia encontrada
                </h3>


                <p>
                    Tenta outra categoria
                    ou pesquisa.
                </p>

            </div>

        `;

    }


    if (estado) {

        estado.textContent =
            "📊 Notícias encontradas: 0";

    }

}


/* =====================================================
   ERRO
===================================================== */

function mostrarErro(
    mensagem
) {

    if (destaque) {

        destaque.innerHTML = "";

    }


    if (area) {

        area.innerHTML = `

            <div class="sem-jogos">

                <div
                    style="
                        font-size:42px;
                        margin-bottom:10px;
                    "
                >
                    ⚠️
                </div>


                <h3>
                    Não foi possível carregar
                    as notícias
                </h3>


                <p>
                    ${escaparNoticias(
                        mensagem
                    )}
                </p>


                <button
                    type="button"
                    onclick="carregarNoticias()"
                    style="
                        margin-top:15px;
                        padding:11px 17px;
                        border:0;
                        border-radius:10px;
                        background:#20bd6a;
                        color:#031109;
                        font-weight:900;
                    "
                >
                    ↻ Tentar novamente
                </button>

            </div>

        `;

    }


    if (estado) {

        estado.textContent =
            "🔴 Erro ao consultar notícias";

    }

}


/* =====================================================
   DATA
===================================================== */

function formatarDataNoticias(
    data
) {

    if (!data) {

        return "";

    }


    const dataObj =
        new Date(data);


    if (
        Number.isNaN(
            dataObj.getTime()
        )
    ) {

        return "";

    }


    return dataObj.toLocaleDateString(
        "pt-PT",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    );

}


/* =====================================================
   ATUALIZAÇÃO
===================================================== */

function atualizarData() {

    if (!ultima) {

        return;

    }


    const agora =
        new Date();


    ultima.textContent =
        "Última atualização: "
        +
        agora.toLocaleTimeString(
            "pt-PT"
        );

}


/* =====================================================
   IMAGEM PADRÃO
===================================================== */

function imagemPadraoNoticias() {

    return (
        "data:image/svg+xml,"
        +
        encodeURIComponent(`

            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="800"
                height="450"
                viewBox="0 0 800 450"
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
                            stop-color="#0d3020"
                        />

                        <stop
                            offset="100%"
                            stop-color="#020806"
                        />

                    </linearGradient>

                </defs>


                <rect
                    width="800"
                    height="450"
                    fill="url(#fundo)"
                />


                <circle
                    cx="400"
                    cy="190"
                    r="75"
                    fill="#123e28"
                />


                <text
                    x="400"
                    y="215"
                    text-anchor="middle"
                    font-size="70"
                >
                    ⚽
                </text>


                <text
                    x="400"
                    y="320"
                    text-anchor="middle"
                    fill="#50e496"
                    font-size="34"
                    font-family="Arial"
                    font-weight="bold"
                >
                    ZONA DA BOLA
                </text>

            </svg>

        `)
    );

}


/* =====================================================
   SEGURANÇA
===================================================== */

function escaparNoticias(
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
   AUTO-ATUALIZAÇÃO
===================================================== */

setInterval(
    () => {

        carregarNoticias();

    },
    10 * 60 * 1000
);


/* =====================================================
   FIM
===================================================== */