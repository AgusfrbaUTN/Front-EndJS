// =========================================================
// BASE DE DATOS DE NOTICIAS POKÉMON & SWITCH 2 (2026)
// =========================================================
const NOTICIAS_2026 = [
    // --- PÁGINA 1 (Tus noticias principales + Novedades 2026) ---
    {
        id: 1,
        titulo: "¡POKÉMON PRESENTA LA NUEVA EXPANSIÓN DEL JUEGO DE CARTAS COLECCIONABLES POKÉMON!",
        categoria: "TCG",
        fecha: "Oct 2026",
        imagen: "Imagenes/pokemoncardnew.jpg",
        enlace: "https://press.pokemon.com/es-MX/MEDIA-ALERT-Pokemon-Unveils-New-Pokemon-Trading-Card-Game-30th-Celebra"
    },
    {
        id: 2,
        titulo: "¡Pokémon presenta nuevos diseños oficiales de las evoluciones de Eevee para celebrar su 30 aniversario!",
        categoria: "TCG",
        fecha: "Oct 2026",
        imagen: "Imagenes/Noticiaevee.jpeg",
        enlace: "https://as.com/meristation/ocio/pokemon-presenta-nuevos-disenos-oficiales-de-las-evoluciones-de-eevee-para-celebrar-su-30-aniversario-f202610-n/"
    },
    {
        id: 3,
        titulo: "¡El argentino Diego Cassiraga logró el subcampeonato del mundial de cartas Pokémon!",
        categoria: "Competitivo",
        fecha: "Ago 2026",
        imagen: "Imagenes/pokemonworldcup.png",
        enlace: "https://culturageek.com.ar/el-argentino-diego-cassiraga-logro-el-subcampeonato-del-mundial-de-cartas-pokemon/"
    },
    {
        id: 4,
        titulo: "¡Coleccionista Pokémon es declarado culpable por hackeo de US$55 millones!",
        categoria: "TCG",
        fecha: "Sep 2026",
        imagen: "Imagenes/noticaestafadorcard.jpeg",
        enlace: "https://www.perfil.com/noticias/bloomberg/bc-coleccionista-pokemon-es-declarado-culpable-por-hackeo-de-us55-millones.phtml"
    },
    {
        id: 5,
        titulo: "¡El manga Pokémon Adventures estrenará una edición deluxe en tapa dura de su primer arco el 10 de noviembre de 2026!",
        categoria: "Anime",
        fecha: "Nov 2026",
        imagen: "Imagenes/mangapokemonnoticia.jpg",
        enlace: "https://www.nintenderos.com/2026/10/el-manga-pokemon-adventures-estrenara-una-edicion-deluxe-en-tapa-dura-de-su-primer-arco-el-10-de-noviembre-de-2026/"
    },
    {
        id: 6,
        titulo: "¡Pokémon Horizons estrena tráiler del arco Tesoros de la Ruina!",
        categoria: "Anime",
        fecha: "Oct 2026",
        imagen: "Imagenes/pokemonanimenew.png",
        enlace: "https://www.crunchyroll.com/es/news/latest/2026/10/9/pokemon-horizons-anime-tesoros-ruina-trailer"
    },
    {
        id: 7,
        titulo: "¡Lady Gaga, Lamine Yamal y más superestrellas revelan a su Pokémon favorito en el Super Bowl LX!",
        categoria: "Anime",
        fecha: "Feb 2026",
        imagen: "Imagenes/famosasnwes.jpg",
        enlace: "https://www.levelup.com/noticias/lady-gaga-lamine-yamal-y-mas-superestrellas-revelan-a-su-pokemon-favorito-en-el-super-bowl-lx/"
    },
    {
        id: 8,
        titulo: "¡Pokémon Escarlata y Púrpura, Splatoon 3 y más, entre los juegos más populares actualmente en Japón!",
        categoria: "Juegos",
        fecha: "Abr 2026",
        imagen: "Imagenes/pokemonsmasfamosonew.jpg",
        enlace: "https://www.nintenderos.com/2026/04/pokemon-escarlata-y-purpura-splatoon-3-y-mas-entre-los-juegos-mas-populares-actualmente-en-japon/"
    },

    // --- PÁGINA 2 ---
    {
        id: 9,
        titulo: "¡Dale un vistazo a todos los productos de JCC Pokémon que salen a la venta en octubre de 2026!",
        categoria: "TCG",
        fecha: "Oct 2026",
        imagen: "Imagenes/noticasjcc.png",
        enlace: "https://www.pokemon.com/el/noticias/dale-un-vistazo-a-todos-los-productos-de-jcc-pokemon-que-salen-a-la-venta-en-octubre-de-2026"
    },
    {
        id: 10,
        titulo: "¡Pokémon Champions abre el Desafío Global II de 2027 con Championship Points!",
        categoria: "Competitivo",
        fecha: "Nov 2026",
        imagen: "Imagenes/pokemon-champions-desafio-global-2027.png",
        enlace: "https://tierragamer.com/noticias/esports/pokemon-champions-desafio-global-ii-2027-torneo-online/"
    },
    {
        id: 11,
        titulo: "¡Varios juegos y servicios de Pokémon activan mantenimiento de emergencia por esta vulnerabilidad!",
        categoria: "Juegos",
        fecha: "Oct 2026",
        imagen: "Imagenes/Noticiajuego.jpg",
        enlace: "https://www.nintenderos.com/2026/10/varios-juegos-y-servicios-de-pokemon-activan-mantenimiento-de-emergencia-por-esta-vulnerabilidad/"
    },
    {
        id: 12,
        titulo: "¡Nintendo Switch 2 recibe parche de rendimiento 4K y 60 FPS estables para Leyendas Pokémon: Z-A!",
        categoria: "Switch 2",
        fecha: "Mar 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/718.png",
        enlace: "https://www.nintenderos.com/"
    },
    {
        id: 13,
        titulo: "¡Un jugador gana un regional entero usando solo un Bidoof nivel 100 con Cinta Elegida y se vuelve viral!",
        categoria: "Competitivo",
        fecha: "May 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/399.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 14,
        titulo: "¡Nintendo confirma que el nuevo botón C de los Joy-Con de Switch 2 tendrá función rápida en Pokémon HOME!",
        categoria: "Switch 2",
        fecha: "Jun 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/479.png",
        enlace: "https://www.nintendo.com/es-ar/"
    },
    {
        id: 15,
        titulo: "¡Subastan un Charizard ilustrado a mano por un niño en 1998 por error y alcanza los US$12.000!",
        categoria: "TCG",
        fecha: "Jul 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 16,
        titulo: "¡Pokémon Presents de 2026 rompe récord histórico con más de 4 millones de espectadores simultáneos!",
        categoria: "Juegos",
        fecha: "Feb 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },

    // --- PÁGINA 3 ---
    {
        id: 17,
        titulo: "¡Nintendo Direct de otoño 2026 adelanta el primer teaser de la 10ª Generación exclusiva para Switch 2!",
        categoria: "Switch 2",
        fecha: "Sep 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png",
        enlace: "https://www.nintendo.com/es-ar/"
    },
    {
        id: 18,
        titulo: "¡Un Snorlax inflable gigante se escapa por el viento en Tokio y corta el tránsito durante 40 minutos!",
        categoria: "Anime",
        fecha: "Ago 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 19,
        titulo: "¡Pokémon TCG Pocket supera los 150 millones de descargas y regala sobres dorados del 30° aniversario!",
        categoria: "TCG",
        fecha: "Jul 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 20,
        titulo: "¡La nueva actualización de Switch 2 elimina por fin las caídas de FPS en el Lago Cazola de Paldea!",
        categoria: "Switch 2",
        fecha: "Abr 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/978.png",
        enlace: "https://www.nintenderos.com/"
    },
    {
        id: 21,
        titulo: "¡Liko y Rod se enfrentan a un Rayquaza Variocolor descontrolado en el episodio más visto del año!",
        categoria: "Anime",
        fecha: "Jun 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png",
        enlace: "https://www.crunchyroll.com/es"
    },
    {
        id: 22,
        titulo: "¡Un speedrunner pasa Pokémon Rojo en 1 hora y 14 minutos jugando con una alfombra de baile!",
        categoria: "Juegos",
        fecha: "May 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
        enlace: "https://www.levelup.com/"
    },
    {
        id: 23,
        titulo: "¡El Mundial Pokémon 2026 corona a sus nuevos campeones en una final infartante de VGC!",
        categoria: "Competitivo",
        fecha: "Ago 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/727.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 24,
        titulo: "¡Nintendo lanza una edición especial de Switch 2 temática de Gengar con Joy-Con translúcidos violetas!",
        categoria: "Switch 2",
        fecha: "Oct 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
        enlace: "https://www.nintendo.com/es-ar/"
    },

    // --- PÁGINA 4 ---
    {
        id: 25,
        titulo: "¡Científicos bautizan a una nueva especie de escarabajo australiano como 'Heracross' por su cuerno!",
        categoria: "Juegos",
        fecha: "Mar 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/214.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 26,
        titulo: "¡Filtración de Switch 2 revela compatibilidad nativa con GameCube y Pokémon Colosseum en Nintendo Switch Online!",
        categoria: "Switch 2",
        fecha: "Jul 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png",
        enlace: "https://www.nintenderos.com/"
    },
    {
        id: 27,
        titulo: "¡Prohíben una carta de Ditto en torneos oficiales tras descubrirse un combo infinito en el turno 1!",
        categoria: "TCG",
        fecha: "Jun 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/132.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 28,
        titulo: "¡Se anuncia película live-action enfocada en las investigaciones del Detective Pikachu 2 para 2027!",
        categoria: "Anime",
        fecha: "Sep 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/54.png",
        enlace: "https://www.crunchyroll.com/es"
    },
    {
        id: 29,
        titulo: "¡El formato Reglamento H de VGC vuelve a dejar afuera a los legendarios y reviven equipos clásicos!",
        categoria: "Competitivo",
        fecha: "Abr 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/445.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 30,
        titulo: "¡Un restaurante en Osaka sirve curry azul con forma de Quagsire y agota reservas hasta diciembre!",
        categoria: "Anime",
        fecha: "Oct 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/195.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 31,
        titulo: "¡Switch 2 incorpora chat de voz integrado sin celular para armar incursiones Teracristal al instante!",
        categoria: "Switch 2",
        fecha: "May 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png",
        enlace: "https://www.nintendo.com/es-ar/"
    },
    {
        id: 32,
        titulo: "¡Un jugador tarda 9 años en completar una Pokédex Shiny viviendo solo de intercambios prodigiosos!",
        categoria: "Juegos",
        fecha: "Ene 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/130.png",
        enlace: "https://www.levelup.com/"
    },

    // --- PÁGINA 5 ---
    {
        id: 33,
        titulo: "¡The Pokémon Company anuncia torneo oficial de Magikarp Jump con premios en cartas promocionales!",
        categoria: "Competitivo",
        fecha: "Abr 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/129.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 34,
        titulo: "¡Lanzan peluche tamaño real de Wailord de 14 metros en Japón y cuesta más que un auto usado!",
        categoria: "TCG",
        fecha: "Ago 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/321.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 35,
        titulo: "¡Pokémon GO celebra su 10° aniversario en 2026 con eventos presenciales en Buenos Aires y Madrid!",
        categoria: "Juegos",
        fecha: "Jul 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
        enlace: "https://pokemongolive.com/"
    },
    {
        id: 36,
        titulo: "¡Nintendo Switch 2 supera los 25 millones de consolas vendidas impulsada por el pack de Pokémon!",
        categoria: "Switch 2",
        fecha: "Nov 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
        enlace: "https://www.nintendo.com/es-ar/"
    },
    {
        id: 37,
        titulo: "¡Vuelve el Equipo Rocket clásico en un especial nostálgico por los 30 años del anime Pokémon!",
        categoria: "Anime",
        fecha: "Nov 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/52.png",
        enlace: "https://www.crunchyroll.com/es"
    },
    {
        id: 38,
        titulo: "¡Encuentran una caja sellada de Base Set 1999 en el altillo de una abuela y se vende en US$380.000!",
        categoria: "TCG",
        fecha: "Mar 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 39,
        titulo: "¡Un Mimikyu gana encuesta mundial de popularidad en Halloween 2026 superando incluso a Pikachu!",
        categoria: "Anime",
        fecha: "Oct 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/778.png",
        enlace: "https://www.pokemon.com/el/noticias"
    },
    {
        id: 40,
        titulo: "¡Resumen del año 2026: todos los anuncios de Pokémon y Nintendo Switch 2 que se vienen en 2027!",
        categoria: "Switch 2",
        fecha: "Nov 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/493.png",
        enlace: "https://www.nintenderos.com/"
    }
];

// =========================================================
// CONFIGURACIÓN Y ESTADO (8 noticias = 4 columnas x 2 filas)
// =========================================================
const NOTICIAS_POR_PAGINA = 8;

let categoriaActual = localStorage.getItem("noticias_categoria") || "Todas";
let paginaActual = parseInt(localStorage.getItem("noticias_pagina")) || 1;

// =========================================================
// INICIALIZACIÓN DEL DOM Y EVENTOS
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const contenedorFiltros = document.getElementById("filtros-noticias");
    const contenedorPaginacion = document.getElementById("paginacion-noticias");

    sincronizarBotonesFiltro();

    // Delegación de eventos para los botones de filtro
    contenedorFiltros.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-filtro")) {
            categoriaActual = e.target.getAttribute("data-categoria");
            paginaActual = 1;
            guardarEstado();
            sincronizarBotonesFiltro();
            actualizarPanelNoticias();
        }
    });

    // Delegación de eventos para los botones 1, 2, 3, 4, 5
    contenedorPaginacion.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-pagina")) {
            paginaActual = parseInt(e.target.getAttribute("data-pagina"));
            guardarEstado();
            actualizarPanelNoticias();
            contenedorFiltros.scrollIntoView({ behavior: "smooth" });
        }
    });

    actualizarPanelNoticias();
});

// =========================================================
// FUNCIONES MODULARES DE FILTRADO, RENDER Y PAGINACIÓN
// =========================================================
function obtenerNoticiasFiltradas() {
    if (categoriaActual === "Todas") {
        return NOTICIAS_2026;
    }
    return NOTICIAS_2026.filter((noticia) => noticia.categoria === categoriaActual);
}

function actualizarPanelNoticias() {
    const listaFiltrada = obtenerNoticiasFiltradas();
    const totalPaginas = Math.max(1, Math.ceil(listaFiltrada.length / NOTICIAS_POR_PAGINA));

    if (paginaActual > totalPaginas) {
        paginaActual = 1;
    }

    const inicio = (paginaActual - 1) * NOTICIAS_POR_PAGINA;
    const fin = inicio + NOTICIAS_POR_PAGINA;
    const noticiasDeLaPagina = listaFiltrada.slice(inicio, fin);

    renderizarTarjetasNoticias(noticiasDeLaPagina);
    renderizarBotonesPaginacion(totalPaginas);
}

function renderizarTarjetasNoticias(noticias) {
    const contenedor = document.getElementById("contenedor-noticias");
    contenedor.innerHTML = "";

    noticias.forEach(({ titulo, categoria, fecha, imagen, enlace }) => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "ContenedorN";

        tarjeta.innerHTML = `
            <div class="noticia-top">
                <span class="noticia-badge">${categoria}</span>
                <span class="noticia-fecha">${fecha}</span>
            </div>
            <a href="${enlace}" target="_blank" rel="noopener noreferrer">
                <img src="${imagen}" alt="${titulo}" loading="lazy" onerror="this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png'">
            </a>
            <p class="texto-noticia">${titulo}</p>
            <a href="${enlace}" target="_blank" rel="noopener noreferrer" class="noticia-link-btn">Leer nota ➔</a>
        `;

        contenedor.appendChild(tarjeta);
    });
}

function renderizarBotonesPaginacion(totalPaginas) {
    const contenedorPaginacion = document.getElementById("paginacion-noticias");
    contenedorPaginacion.innerHTML = "";

    for (let i = 1; i <= totalPaginas; i++) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = `btn-pagina ${i === paginaActual ? "active" : ""}`;
        boton.textContent = i;
        boton.setAttribute("data-pagina", i);
        contenedorPaginacion.appendChild(boton);
    }
}

function sincronizarBotonesFiltro() {
    const botones = document.querySelectorAll(".btn-filtro");
    botones.forEach((btn) => {
        const cat = btn.getAttribute("data-categoria");
        if (cat === categoriaActual) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

function guardarEstado() {
    localStorage.setItem("noticias_categoria", categoriaActual);
    localStorage.setItem("noticias_pagina", paginaActual);
}