"use strict";

/* =====================================================
   ZONA DA BOLA
   JOGOS.JS — NOVA VERSÃO
   PARTE 1/3
===================================================== */


/* =====================================================
   ELEMENTOS
===================================================== */

const estado =
    document.getElementById("estado");

const areaLive =
    document.getElementById("areaLive");

const dataAtual =
    document.getElementById("dataAtual");

const ultimaAtualizacao =
    document.getElementById("ultimaAtualizacao");

const diagESPN =
    document.getElementById("diagESPN");

const diagOpen =
    document.getElementById("diagOpen");

const diagTotal =
    document.getElementById("diagTotal");

const pesquisa =
    document.getElementById("pesquisa");

const botaoAtualizar =
    document.getElementById("botaoAtualizar");

const botaoFlutuante =
    document.getElementById("botaoFlutuante");


/* =====================================================
   ESTADO
===================================================== */

let dataSelecionada =
    new Date();

let jogos = [];

let filtroAtual =
    "todos";

let modoAoVivo =
    false;


/* =====================================================
   COMPETIÇÕES
===================================================== */

const competicoes = [

    /* INGLATERRA */

    {
        id: "eng.1",
        nome: "Premier League",
        filtro: "premier"
    },

    {
        id: "eng.2",
        nome: "Championship",
        filtro: "todos"
    },

    /* ESPANHA */

    {
        id: "esp.1",
        nome: "La Liga",
        filtro: "laliga"
    },

    {
        id: "esp.2",
        nome: "La Liga 2",
        filtro: "todos"
    },

    /* ITÁLIA */

    {
        id: "ita.1",
        nome: "Serie A",
        filtro: "seriea"
    },

    /* ALEMANHA */

    {
        id: "ger.1",
        nome: "Bundesliga",
        filtro: "bundesliga"
    },

    /* FRANÇA */

    {
        id: "fra.1",
        nome: "Ligue 1",
        filtro: "ligue1"
    },

    /* PORTUGAL */

    {
        id: "por.1",
        nome: "Liga Portugal",
        filtro: "portugal"
    },

    /* BRASIL */

    {
        id: "bra.1",
        nome: "Brasileirão Série A",
        filtro: "brasil"
    },

    {
        id: "bra.2",
        nome: "Brasileirão Série B",
        filtro: "brasil"
    },

    {
        id: "bra.copa_do_brazil",
        nome: "Copa do Brasil",
        filtro: "brasil"
    },

    /* EUROPA */

    {
        id: "uefa.champions",
        nome: "Champions League",
        filtro: "champions"
    },

    {
        id: "uefa.champions_qual",
        nome: "Champions Qualificação",
        filtro: "champions"
    },

    {
        id: "uefa.europa",
        nome: "Europa League",
        filtro: "europa"
    },

    {
        id: "uefa.europa_qual",
        nome: "Europa Qualificação",
        filtro: "europa"
    },

    {
        id: "uefa.europa.conf",
        nome: "Conference League",
        filtro: "europa"
    },

    {
        id: "uefa.europa.conf_qual",
        nome: "Conference Qualificação",
        filtro: "europa"
    },

    {
        id: "uefa.super_cup",
        nome: "Supertaça Europeia",
        filtro: "todos"
    },

    /* AMIGÁVEIS */

    {
        id: "club.friendly",
        nome: "Amigáveis de Clubes",
        filtro: "amigaveis"
    },

    {
        id: "fifa.friendly",
        nome: "Amigáveis Internacionais",
        filtro: "amigaveis"
    },

    {
        id: "fifa.friendly.w",
        nome: "Amigáveis Femininos",
        filtro: "amigaveis"
    },

    {
        id: "fifa.friendly_u21",
        nome: "Amigáveis Sub-21",
        filtro: "amigaveis"
    },

    {
        id: "fifa.u20.friendly",
        nome: "Amigáveis Sub-20",
        filtro: "amigaveis"
    },

    /* CONCACAF */

    {
        id: "concacaf.leagues.cup",
        nome: "Leagues Cup",
        filtro: "todos"
    },

    {
        id: "concacaf.champions",
        nome: "Concacaf Champions Cup",
        filtro: "todos"
    },

    /* AMÉRICA DO SUL */

    {
        id: "conmebol.libertadores",
        nome: "Copa Libertadores",
        filtro: "todos"
    },

    {
        id: "conmebol.sudamericana",
        nome: "Copa Sudamericana",
        filtro: "todos"
    },

    {
        id: "arg.1",
        nome: "Argentina",
        filtro: "todos"
    },

    {
        id: "mex.1",
        nome: "Liga MX",
        filtro: "todos"
    },

    {
        id: "usa.1",
        nome: "MLS",
        filtro: "todos"
    },

    /* ÁFRICA */

    {
        id: "ang.1",
        nome: "Girabola",
        filtro: "angola"
    },

    {
        id: "caf.nations",
        nome: "CAN",
        filtro: "todos"
    },

    {
        id: "caf.nations_qual",
        nome: "Qualificação CAN",
        filtro: "todos"
    },

    {
        id: "caf.champions",
        nome: "CAF Champions League",
        filtro: "todos"
    },

    /* FIFA */

    {
        id: "fifa.world",
        nome: "Mundial",
        filtro: "todos"
    },

    {
        id: "fifa.worldq",
        nome: "Qualificação Mundial",
        filtro: "todos"
    },

    {
        id: "fifa.worldq.caf",
        nome: "Qualificação Mundial CAF",
        filtro: "todos"
    },

    {
        id: "fifa.worldq.uefa",
        nome: "Qualificação Mundial UEFA",
        filtro: "todos"
    }

];


/* =====================================================
   DATA PARA ESPN
===================================================== */

function dataESPN(data) {

    const ano =
        data.getFullYear();

    const mes =
        String(
            data.getMonth() + 1
        ).padStart(2, "0");

    const dia =
        String(
            data.getDate()
        ).padStart(2, "0");

    return (
        ano +
        mes +
        dia
    );

}


/* =====================================================
   DATA VISÍVEL
===================================================== */

function atualizarData() {

    dataAtual.textContent =
        dataSelecionada.toLocaleDateString(
            "pt-PT",
            {
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );

}


/* =====================================================
   ESCAPAR HTML
===================================================== */

function escaparHTML(valor) {

    if (
        valor === null ||
        valor === undefined
    ) {

        return "";

    }

    return String(valor)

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
   HORA
===================================================== */

function horaJogo(data) {

    if (!data) {

        return "--:--";

    }

    const d =
        new Date(data);

    if (
        isNaN(
            d.getTime()
        )
    ) {

        return "--:--";

    }

    return d.toLocaleTimeString(
        "pt-PT",
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );

}


/* =====================================================
   FETCH
===================================================== */

async function buscarJSON(url) {

    const resposta =
        await fetch(
            url,
            {
                method: "GET",
                cache: "no-store"
            }
        );

    if (
        !resposta.ok
    ) {

        throw new Error(
            "HTTP " +
            resposta.status
        );

    }

    return await resposta.json();

}


/* =====================================================
   BUSCAR ESPN
===================================================== */

async function buscarESPN() {

    const resultados = [];

    let fontesResponderam = 0;

    let eventosRecebidos = 0;

    const data =
        dataESPN(
            dataSelecionada
        );


    const pedidos =
        competicoes.map(
            async competencia => {

                const url =
                    "https://site.api.espn.com" +
                    "/apis/site/v2/sports/soccer/" +
                    competencia.id +
                    "/scoreboard?dates=" +
                    data;


                try {

                    const json =
                        await buscarJSON(
                            url
                        );


                    fontesResponderam++;


                    const eventos =
                        Array.isArray(
                            json.events
                        )
                            ? json.events
                            : [];


                    eventosRecebidos +=
                        eventos.length;


                    eventos.forEach(
                        evento => {

                            const comp =
                                evento.competitions &&
                                evento.competitions[0];


                            if (!comp) {

                                return;

                            }


                            const equipes =
                                comp.competitors ||
                                [];


                            let casa =
                                null;

                            let fora =
                                null;


                            equipes.forEach(
                                equipe => {

                                    if (
                                        equipe.homeAway ===
                                        "home"
                                    ) {

                                        casa =
                                            equipe;

                                    }


                                    if (
                                        equipe.homeAway ===
                                        "away"
                                    ) {

                                        fora =
                                            equipe;

                                    }

                                }
                            );


                            const status =
                                evento.status &&
                                evento.status.type
                                    ? evento.status.type
                                    : {};


                            resultados.push({

                                id:
                                    "espn-" +
                                    evento.id,

                                fonte:
                                    "ESPN",

                                liga:
                                    competencia.nome,

                                filtro:
                                    competencia.filtro,

                                data:
                                    evento.date,

                                estado:
                                    status.name ||
                                    "",

                                estadoTipo:
                                    status.state ||
                                    "",

                                descricaoEstado:
                                    status.shortDetail ||
                                    status.detail ||
                                    "",

                                casa:
                                    casa &&
                                    casa.team
                                        ? (
                                            casa.team.displayName ||
                                            casa.team.name ||
                                            "Casa"
                                        )
                                        : "Casa",

                                fora:
                                    fora &&
                                    fora.team
                                        ? (
                                            fora.team.displayName ||
                                            fora.team.name ||
                                            "Fora"
                                        )
                                        : "Fora",

                                escudoCasa:
                                    casa &&
                                    casa.team
                                        ? (
                                            casa.team.logo ||
                                            ""
                                        )
                                        : "",

                                escudoFora:
                                    fora &&
                                    fora.team
                                        ? (
                                            fora.team.logo ||
                                            ""
                                        )
                                        : "",

                                placarCasa:
                                    casa
                                        ? (
                                            casa.score ??
                                            ""
                                        )
                                        : "",

                                placarFora:
                                    fora
                                        ? (
                                            fora.score ??
                                            ""
                                        )
                                        : "",

                                statusCompleted:
                                    !!(
                                        status.completed
                                    )

                            });

                        }
                    );


                } catch (erro) {

                    console.warn(
                        "ESPN:",
                        competencia.id,
                        erro
                    );

                }

            }
        );


    await Promise.allSettled(
        pedidos
    );


    diagESPN.textContent =
        "🟢 ESPN: " +
        fontesResponderam +
        " fontes responderam • " +
        eventosRecebidos +
        " eventos";


    return resultados;

}


/* =====================================================
   REMOVER DUPLICADOS
===================================================== */

function removerDuplicados(lista) {

    const mapa =
        new Map();


    lista.forEach(
        jogo => {

            const chave =
                (
                    jogo.casa ||
                    ""
                )
                .toLowerCase()
                .trim() +

                "|" +

                (
                    jogo.fora ||
                    ""
                )
                .toLowerCase()
                .trim() +

                "|" +

                (
                    jogo.data ||
                    ""
                );


            if (
                !mapa.has(chave)
            ) {

                mapa.set(
                    chave,
                    jogo
                );

            }

        }
    );


    return Array.from(
        mapa.values()
    );

}
/* =====================================================
   ZONA DA BOLA — JOGOS.JS
   PARTE 2/3
===================================================== */


/* =====================================================
   IDENTIFICAR JOGO AO VIVO
===================================================== */

function jogoEstaAoVivo(jogo) {

    const estado =
        String(
            jogo.estado ||
            ""
        )
        .toUpperCase();


    const tipo =
        String(
            jogo.estadoTipo ||
            ""
        )
        .toUpperCase();


    const descricao =
        String(
            jogo.descricaoEstado ||
            ""
        )
        .toLowerCase();


    if (
        jogo.statusCompleted === true
    ) {

        return false;

    }


    return (

        tipo === "IN"

        ||

        estado.includes(
            "IN_PROGRESS"
        )

        ||

        estado.includes(
            "LIVE"
        )

        ||

        estado.includes(
            "HALFTIME"
        )

        ||

        estado.includes(
            "INPROGRESS"
        )

        ||

        descricao.includes(
            "live"
        )

        ||

        descricao.includes(
            "ao vivo"
        )

        ||

        descricao.includes(
            "half"
        )

    );

}


/* =====================================================
   FILTRO DE COMPETIÇÃO
===================================================== */

function jogoPertenceAoFiltro(jogo) {

    if (
        filtroAtual === "todos"
    ) {

        return true;

    }


    if (
        jogo.filtro ===
        filtroAtual
    ) {

        return true;

    }


    const texto =
        (
            (jogo.liga || "") +
            " " +
            (jogo.casa || "") +
            " " +
            (jogo.fora || "")
        )
        .toLowerCase();


    const filtros = {

        angola: [
            "angola",
            "girabola"
        ],

        portugal: [
            "portugal",
            "liga portugal"
        ],

        brasil: [
            "brasil",
            "brasileirão",
            "copa do brasil"
        ],

        premier: [
            "premier"
        ],

        laliga: [
            "la liga"
        ],

        seriea: [
            "serie a"
        ],

        bundesliga: [
            "bundesliga"
        ],

        ligue1: [
            "ligue 1"
        ],

        champions: [
            "champions"
        ],

        europa: [
            "europa",
            "conference"
        ],

        amigaveis: [
            "amigável",
            "amigaveis",
            "friendly"
        ]

    };


    const palavras =
        filtros[
            filtroAtual
        ] || [];


    return palavras.some(
        palavra =>
            texto.includes(
                palavra
            )
    );

}


/* =====================================================
   PESQUISA DE EQUIPA
===================================================== */

function jogoPassaNaPesquisa(
    jogo
) {

    const termo =
        (
            pesquisa.value ||
            ""
        )
        .toLowerCase()
        .trim();


    if (!termo) {

        return true;

    }


    const texto =
        (
            (jogo.casa || "") +
            " " +
            (jogo.fora || "") +
            " " +
            (jogo.liga || "")
        )
        .toLowerCase();


    return texto.includes(
        termo
    );

}


/* =====================================================
   JOGO FILTRADO
===================================================== */

function jogoPodeAparecer(
    jogo
) {

    if (
        !jogoPertenceAoFiltro(
            jogo
        )
    ) {

        return false;

    }


    if (
        !jogoPassaNaPesquisa(
            jogo
        )
    ) {

        return false;

    }


    if (
        modoAoVivo &&
        !jogoEstaAoVivo(
            jogo
        )
    ) {

        return false;

    }


    return true;

}


/* =====================================================
   CRIAR CARTÃO DO JOGO
===================================================== */

function criarCartaoJogo(
    jogo
) {

    const div =
        document.createElement(
            "div"
        );


    div.className =
        "jogo-card";


    const aoVivo =
        jogoEstaAoVivo(
            jogo
        );


    const temPlacar =
        jogo.placarCasa !== "" ||
        jogo.placarFora !== "";


    div.innerHTML = `

        <div class="jogo-topo">

            <span class="liga">

                ${escaparHTML(
                    jogo.liga
                )}

            </span>


            ${
                aoVivo

                ? `

                    <span
                        class="ao-vivo"
                    >
                        🔴 AO VIVO
                    </span>

                  `

                : `

                    <span
                        class="hora"
                    >
                        ${escaparHTML(
                            horaJogo(
                                jogo.data
                            )
                        )}
                    </span>

                  `
            }

        </div>


        <div class="equipas">


            <div class="equipa">

                ${
                    jogo.escudoCasa

                    ? `

                        <img
                            src="${escaparHTML(
                                jogo.escudoCasa
                            )}"
                            class="escudo"
                            alt=""
                            loading="lazy"
                            onerror="
                                this.style.display='none'
                            "
                        >

                      `

                    : `

                        <div
                            class="escudo-vazio"
                        >
                            ⚽
                        </div>

                      `
                }


                <strong>

                    ${escaparHTML(
                        jogo.casa
                    )}

                </strong>

            </div>


            <div
                class="resultado"
            >

                ${
                    temPlacar

                    ? `

                        <span>
                            ${escaparHTML(
                                jogo.placarCasa
                            )}
                        </span>

                        <b>
                            -
                        </b>

                        <span>
                            ${escaparHTML(
                                jogo.placarFora
                            )}
                        </span>

                      `

                    : `

                        <span
                            class="vs"
                        >
                            VS
                        </span>

                      `
                }

            </div>


            <div class="equipa">

                ${
                    jogo.escudoFora

                    ? `

                        <img
                            src="${escaparHTML(
                                jogo.escudoFora
                            )}"
                            class="escudo"
                            alt=""
                            loading="lazy"
                            onerror="
                                this.style.display='none'
                            "
                        >

                      `

                    : `

                        <div
                            class="escudo-vazio"
                        >
                            ⚽
                        </div>

                      `
                }


                <strong>

                    ${escaparHTML(
                        jogo.fora
                    )}

                </strong>

            </div>

        </div>


        <div class="jogo-footer">

            <span>

                📡
                ${escaparHTML(
                    jogo.fonte
                )}

            </span>


            <button
                type="button"
                class="ver-detalhes"
            >
                Detalhes
            </button>

        </div>

    `;


    const botao =
        div.querySelector(
            ".ver-detalhes"
        );


    if (botao) {

        botao.addEventListener(
            "click",
            function() {

                abrirDetalhes(
                    jogo
                );

            }
        );

    }


    return div;

}


/* =====================================================
   MOSTRAR JOGOS
===================================================== */

function mostrarJogos() {

    const lista =
        jogos
        .filter(
            jogo =>
                jogoPodeAparecer(
                    jogo
                )
        );


    areaLive.innerHTML =
        "";

    estado.innerHTML =
        "";


    /* =================================================
       MODO AO VIVO
    ================================================= */

    if (
        modoAoVivo
    ) {

        if (
            lista.length === 0
        ) {

            areaLive.innerHTML = `

                <div class="sem-jogos">

                    <div
                        style="
                            font-size:52px;
                        "
                    >
                        🔴
                    </div>


                    <h3>
                        Nenhum jogo ao vivo
                    </h3>


                    <p>
                        Neste momento não existem
                        jogos em andamento.
                    </p>

                </div>

            `;

        } else {

            const titulo =
                document.createElement(
                    "div"
                );


            titulo.className =
                "live-title";


            titulo.textContent =
                "🔴 JOGOS AO VIVO";


            areaLive.appendChild(
                titulo
            );


            lista.forEach(
                jogo => {

                    areaLive.appendChild(
                        criarCartaoJogo(
                            jogo
                        )
                    );

                }
            );

        }


        diagTotal.textContent =
            "📊 Jogos encontrados: " +
            lista.length;


        return;

    }


    /* =================================================
       ÁREA AO VIVO NA PÁGINA NORMAL
    ================================================= */

    const aoVivo =
        lista.filter(
            jogo =>
                jogoEstaAoVivo(
                    jogo
                )
        );


    if (
        aoVivo.length > 0
    ) {

        const tituloLive =
            document.createElement(
                "div"
            );


        tituloLive.className =
            "live-title";


        tituloLive.innerHTML =
            "🔴 JOGOS AO VIVO";


        areaLive.appendChild(
            tituloLive
        );


        aoVivo.forEach(
            jogo => {

                areaLive.appendChild(
                    criarCartaoJogo(
                        jogo
                    )
                );

            }
        );

    }


    /* =================================================
       JOGOS NORMAIS
    ================================================= */

    const normais =
        lista.filter(
            jogo =>
                !jogoEstaAoVivo(
                    jogo
                )
        );


    if (
        normais.length === 0 &&
        aoVivo.length === 0
    ) {

        estado.innerHTML = `

            <div class="sem-jogos">

                <div
                    style="
                        font-size:52px;
                    "
                >
                    ⚽
                </div>


                <h3>
                    Nenhum jogo encontrado
                </h3>


                <p>
                    Não existem jogos disponíveis
                    para esta data ou filtro.
                </p>

            </div>

        `;

    }


    if (
        normais.length > 0
    ) {

        const titulo =
            document.createElement(
                "div"
            );


        titulo.className =
            "jogos-titulo";


        titulo.textContent =
            "⚽ JOGOS";


        estado.appendChild(
            titulo
        );


        normais.forEach(
            jogo => {

                estado.appendChild(
                    criarCartaoJogo(
                        jogo
                    )
                );

            }
        );

    }


    diagTotal.textContent =
        "📊 Jogos encontrados: " +
        lista.length;

}


/* =====================================================
   DETALHES
===================================================== */

function abrirDetalhes(
    jogo
) {

    const janela =
        document.getElementById(
            "detalhes"
        );

    const title =
        document.getElementById(
            "detailTitle"
        );

    const content =
        document.getElementById(
            "detailContent"
        );


    if (
        !janela ||
        !title ||
        !content
    ) {

        return;

    }


    title.textContent =
        jogo.casa +
        " x " +
        jogo.fora;


    content.innerHTML = `

        <div class="detail-league">

            ${escaparHTML(
                jogo.liga
            )}

        </div>


        <div class="detail-teams">


            <div>

                ${
                    jogo.escudoCasa

                    ? `

                        <img
                            src="${escaparHTML(
                                jogo.escudoCasa
                            )}"
                            class="detail-logo"
                            alt=""
                        >

                      `

                    : ""
                }


                <strong>

                    ${escaparHTML(
                        jogo.casa
                    )}

                </strong>

            </div>


            <div
                class="detail-score"
            >

                ${
                    jogo.placarCasa !== "" ||
                    jogo.placarFora !== ""

                    ? `

                        ${escaparHTML(
                            jogo.placarCasa
                        )}

                        -

                        ${escaparHTML(
                            jogo.placarFora
                        )}

                      `

                    : `

                        ${escaparHTML(
                            horaJogo(
                                jogo.data
                            )
                        )}

                      `
                }

            </div>


            <div>

                ${
                    jogo.escudoFora

                    ? `

                        <img
                            src="${escaparHTML(
                                jogo.escudoFora
                            )}"
                            class="detail-logo"
                            alt=""
                        >

                      `

                    : ""
                }


                <strong>

                    ${escaparHTML(
                        jogo.fora
                    )}

                </strong>

            </div>

        </div>


        <div class="detail-info">

            <p>
                🏆 Competição:
                ${escaparHTML(
                    jogo.liga
                )}
            </p>


            <p>
                🕒 Horário:
                ${escaparHTML(
                    horaJogo(
                        jogo.data
                    )
                )}
            </p>


            <p>
                📡 Fonte:
                ${escaparHTML(
                    jogo.fonte
                )}
            </p>


            <p>
                📊 Estado:
                ${escaparHTML(
                    jogo.descricaoEstado ||
                    "Agendado"
                )}
            </p>

        </div>

    `;


    janela.classList.add(
        "aberto"
    );

}
/* =====================================================
   ZONA DA BOLA — JOGOS.JS
   PARTE 3/3
===================================================== */


/* =====================================================
   FECHAR DETALHES
===================================================== */

const fecharDetalhes =
    document.getElementById(
        "fecharDetalhes"
    );


if (fecharDetalhes) {

    fecharDetalhes.addEventListener(
        "click",
        function() {

            const janela =
                document.getElementById(
                    "detalhes"
                );


            if (janela) {

                janela.classList.remove(
                    "aberto"
                );

            }

        }
    );

}


/* =====================================================
   FECHAR DETALHES AO CLICAR FORA
===================================================== */

const janelaDetalhes =
    document.getElementById(
        "detalhes"
    );


if (janelaDetalhes) {

    janelaDetalhes.addEventListener(
        "click",
        function(evento) {

            if (
                evento.target ===
                janelaDetalhes
            ) {

                janelaDetalhes.classList.remove(
                    "aberto"
                );

            }

        }
    );

}


/* =====================================================
   BOTÃO AO VIVO
   CRIADO AUTOMATICAMENTE
===================================================== */

function criarBotaoAoVivo() {

    let botao =
        document.getElementById(
            "botaoAoVivo"
        );


    if (botao) {

        return botao;

    }


    botao =
        document.createElement(
            "button"
        );


    botao.id =
        "botaoAoVivo";


    botao.type =
        "button";


    botao.innerHTML =
        "🔴 AO VIVO";


    botao.style.cssText = `

        display:block;
        width:100%;
        margin:12px 0;
        padding:14px 18px;
        border:0;
        border-radius:14px;
        background:#151515;
        color:#ffffff;
        font-size:16px;
        font-weight:800;
        cursor:pointer;
        box-shadow:0 6px 18px rgba(0,0,0,.20);

    `;


    const filtros =
        document.getElementById(
            "filtros"
        );


    if (filtros) {

        filtros.parentNode.insertBefore(
            botao,
            filtros
        );

    } else {

        const container =
            document.querySelector(
                ".container"
            );


        if (container) {

            container.prepend(
                botao
            );

        }

    }


    botao.addEventListener(
        "click",
        function() {

            modoAoVivo =
                !modoAoVivo;


            if (
                modoAoVivo
            ) {

                botao.innerHTML =
                    "🔴 AO VIVO • ATIVO";


                botao.style.background =
                    "#d71920";


                dataAtual.style.opacity =
                    "0.55";

            } else {

                botao.innerHTML =
                    "🔴 AO VIVO";


                botao.style.background =
                    "#151515";


                dataAtual.style.opacity =
                    "1";

            }


            mostrarJogos();

        }
    );


    return botao;

}


/* =====================================================
   BOTÃO VOLTAR PARA TODOS
===================================================== */

function criarBotaoVoltarAoVivo() {

    let botao =
        document.getElementById(
            "botaoVoltarJogos"
        );


    if (botao) {

        return botao;

    }


    botao =
        document.createElement(
            "button"
        );


    botao.id =
        "botaoVoltarJogos";


    botao.type =
        "button";


    botao.textContent =
        "← Voltar aos jogos";


    botao.style.cssText = `

        display:none;
        width:100%;
        margin:8px 0;
        padding:12px;
        border:0;
        border-radius:12px;
        background:#eeeeee;
        color:#111111;
        font-weight:700;
        cursor:pointer;

    `;


    botao.addEventListener(
        "click",
        function() {

            modoAoVivo =
                false;


            const aoVivo =
                document.getElementById(
                    "botaoAoVivo"
                );


            if (aoVivo) {

                aoVivo.innerHTML =
                    "🔴 AO VIVO";

                aoVivo.style.background =
                    "#151515";

            }


            botao.style.display =
                "none";


            dataAtual.style.opacity =
                "1";


            mostrarJogos();

        }
    );


    const container =
        document.querySelector(
            ".container"
        );


    if (container) {

        const filtros =
            document.getElementById(
                "filtros"
            );


        if (filtros) {

            filtros.parentNode.insertBefore(
                botao,
                filtros
            );

        } else {

            container.prepend(
                botao
            );

        }

    }


    return botao;

}


/* =====================================================
   MUDAR DIA
===================================================== */

function mudarDia(
    quantidade
) {

    modoAoVivo =
        false;


    const botaoAoVivo =
        document.getElementById(
            "botaoAoVivo"
        );


    if (botaoAoVivo) {

        botaoAoVivo.innerHTML =
            "🔴 AO VIVO";


        botaoAoVivo.style.background =
            "#151515";

    }


    dataSelecionada.setDate(
        dataSelecionada.getDate() +
        quantidade
    );


    atualizarData();


    carregarJogos();

}


/* =====================================================
   DIA ANTERIOR
===================================================== */

const diaAnterior =
    document.getElementById(
        "diaAnterior"
    );


if (diaAnterior) {

    diaAnterior.addEventListener(
        "click",
        function() {

            mudarDia(-1);

        }
    );

}


/* =====================================================
   DIA SEGUINTE
===================================================== */

const diaSeguinte =
    document.getElementById(
        "diaSeguinte"
    );


if (diaSeguinte) {

    diaSeguinte.addEventListener(
        "click",
        function() {

            mudarDia(1);

        }
    );

}


/* =====================================================
   FILTROS
===================================================== */

document
    .querySelectorAll(
        ".filtro"
    )
    .forEach(
        function(botao) {

            botao.addEventListener(
                "click",
                function() {

                    document
                        .querySelectorAll(
                            ".filtro"
                        )
                        .forEach(
                            function(outro) {

                                outro.classList.remove(
                                    "ativo"
                                );

                            }
                        );


                    botao.classList.add(
                        "ativo"
                    );


                    filtroAtual =
                        botao.dataset.filtro ||
                        "todos";


                    modoAoVivo =
                        false;


                    const aoVivo =
                        document.getElementById(
                            "botaoAoVivo"
                        );


                    if (aoVivo) {

                        aoVivo.innerHTML =
                            "🔴 AO VIVO";


                        aoVivo.style.background =
                            "#151515";

                    }


                    mostrarJogos();

                }
            );

        }
    );


/* =====================================================
   PESQUISA
===================================================== */

if (pesquisa) {

    pesquisa.addEventListener(
        "input",
        function() {

            mostrarJogos();

        }
    );

}


/* =====================================================
   ATUALIZAR
===================================================== */

if (botaoAtualizar) {

    botaoAtualizar.addEventListener(
        "click",
        function() {

            carregarJogos();

        }
    );

}


/* =====================================================
   BOTÃO FLUTUANTE
===================================================== */

if (botaoFlutuante) {

    botaoFlutuante.addEventListener(
        "click",
        function() {

            carregarJogos();

        }
    );

}


/* =====================================================
   CARREGAR JOGOS
===================================================== */

async function carregarJogos() {

    estado.innerHTML = `

        <div class="carregando">

            <div class="spinner"></div>

            <p>
                A procurar jogos...
            </p>

        </div>

    `;


    areaLive.innerHTML =
        "";


    diagESPN.textContent =
        "⏳ ESPN: a consultar...";


    diagOpen.textContent =
        "⏳ OpenLigaDB: reserva";


    diagTotal.textContent =
        "📊 Jogos encontrados: 0";


    try {

        const resultado =
            await buscarESPN();


        jogos =
            Array.isArray(
                resultado
            )
                ? resultado
                : [];


        jogos =
            removerDuplicados(
                jogos
            );


        jogos.sort(
            function(a, b) {

                const dataA =
                    new Date(
                        a.data || 0
                    ).getTime();


                const dataB =
                    new Date(
                        b.data || 0
                    ).getTime();


                return (
                    dataA -
                    dataB
                );

            }
        );


        mostrarJogos();


        ultimaAtualizacao.textContent =
            "Última atualização: " +
            new Date()
                .toLocaleTimeString(
                    "pt-PT"
                );


    } catch (erro) {

        console.error(
            "Erro:",
            erro
        );


        diagESPN.textContent =
            "🔴 ESPN: erro";


        estado.innerHTML = `

            <div class="sem-jogos">

                <div
                    style="
                        font-size:48px;
                    "
                >
                    ⚠️
                </div>


                <h3>
                    Não foi possível carregar
                </h3>


                <p>
                    Verifica a internet e tenta
                    novamente.
                </p>

            </div>

        `;

    }

}


/* =====================================================
   INICIALIZAÇÃO
===================================================== */

atualizarData();

criarBotaoAoVivo();

criarBotaoVoltarAoVivo();

carregarJogos();


/* =====================================================
   ATUALIZAÇÃO AUTOMÁTICA
   A CADA 60 SEGUNDOS
===================================================== */

setInterval(
    function() {

        carregarJogos();

    },
    60000
);