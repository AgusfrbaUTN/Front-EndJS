// =========================================================
// BASE DE DATOS DE OPENINGS (ANIME Y PELÍCULAS: 2026 -> 1997)
// =========================================================
const OPENINGS_POKEMON = [
    // --- PÁGINA 1 (Más actuales: 2026 - 2023) ---
    {
        id: 1,
        titulo: "Tesoros de la Ruina (Ruins' Treasures)",
        tipo: "Anime",
        temporada: "Temporada 29 - Horizontes Pokémon: Tesoros de la Ruina",
        duracion: "1:30 min",
        anio: "2026",
        emision: "2026 - Presente",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1024.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Horizons+Tesoros+de+la+Ruina+Opening"
    },
    {
        id: 2,
        titulo: "¡Despega hacia el Horizonte! (Halo / Will)",
        tipo: "Anime",
        temporada: "Temporada 28 - Horizontes Pokémon: En busca de Laqua",
        duracion: "1:30 min",
        anio: "2025",
        emision: "2025 - 2026",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Horizons+Opening+2+Halo+Latino"
    },
    {
        id: 3,
        titulo: "Con el Corazón en Marcha (Dokimeki Diary)",
        tipo: "Anime",
        temporada: "Temporada 27 - Horizontes Pokémon (Liko y Rod)",
        duracion: "1:30 min",
        anio: "2024",
        emision: "2023 - 2025",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/906.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Horizontes+Opening+1+Latino"
    },
    {
        id: 4,
        titulo: "Ser un Maestro Pokémon (Especial Final de Ash)",
        tipo: "Anime",
        temporada: "Temporada 26 - Viajes Definitivos: Aventuras de un Maestro",
        duracion: "1:30 min",
        anio: "2023",
        emision: "2023",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Aventuras+de+un+Maestro+Opening+Latino"
    },

    // --- PÁGINA 2 (2022 - 2019) ---
    {
        id: 5,
        titulo: "¡El Viaje Comienza Hoy! (1・2・3 Versión Final)",
        tipo: "Anime",
        temporada: "Temporada 25 - Viajes Definitivos Pokémon",
        duracion: "1:30 min",
        anio: "2022",
        emision: "2022 - 2023",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Viajes+Definitivos+Opening+Latino"
    },
    {
        id: 6,
        titulo: "Los Secretos de la Selva (Strange and Wonderful Creatures)",
        tipo: "Película",
        temporada: "Película 23 - Pokémon: Los Secretos de la Selva",
        duracion: "2:15 min",
        anio: "2021",
        emision: "Estreno en cines / Netflix (2020 - 2021)",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/893.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Los+Secretos+de+la+Selva+Intro+Latino"
    },
    {
        id: 7,
        titulo: "Viajes Pokémon (1・2・3)",
        tipo: "Anime",
        temporada: "Temporada 23 - Viajes Pokémon",
        duracion: "1:30 min",
        anio: "2020",
        emision: "2020 - 2021",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Viajes+Opening+1+Latino"
    },
    {
        id: 8,
        titulo: "Mewtwo Contraataca: Evolución (Kaze to Issho ni)",
        tipo: "Película",
        temporada: "Película 22 - Pokémon: Mewtwo Contraataca: Evolución",
        duracion: "2:05 min",
        anio: "2019",
        emision: "Estreno mundial (2019 - 2020)",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
        youtube: "https://www.youtube.com/results?search_query=Mewtwo+Contraataca+Evolucion+Intro+Latino"
    },

    // --- PÁGINA 3 (2018 - 2016) ---
    {
        id: 9,
        titulo: "El Poder de Todos (Breath)",
        tipo: "Película",
        temporada: "Película 21 - Pokémon: El Poder de Todos",
        duracion: "2:10 min",
        anio: "2018",
        emision: "Estreno en cines (2018)",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+El+Poder+de+Todos+Intro+Latino"
    },
    {
        id: 10,
        titulo: "Bajo el Sol de Alola (Alola!!)",
        tipo: "Anime",
        temporada: "Temporada 20 - Pokémon Sol y Luna",
        duracion: "1:30 min",
        anio: "2017",
        emision: "2017 - 2018",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/791.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Sol+y+Luna+Opening+1+Latino"
    },
    {
        id: 11,
        titulo: "¡Yo te elijo! (Oración / Mezase Pokémon Master 20th)",
        tipo: "Película",
        temporada: "Película 20 - Pokémon: ¡Yo te elijo! (20° Aniversario)",
        duracion: "2:20 min",
        anio: "2017",
        emision: "Estreno en cines (2017)",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Yo+te+elijo+Opening+Latino"
    },
    {
        id: 12,
        titulo: "¡De Pie! (XY&Z)",
        tipo: "Anime",
        temporada: "Temporada 19 - Pokémon XYZ",
        duracion: "1:30 min",
        anio: "2016",
        emision: "2016 - 2017",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+XYZ+Opening+Latino+De+Pie"
    },

    // --- PÁGINA 4 (2014 - 2007) ---
    {
        id: 13,
        titulo: "¡Atrápalos Ya! - Versión XY (Volt)",
        tipo: "Anime",
        temporada: "Temporada 17 - Pokémon XY",
        duracion: "1:30 min",
        anio: "2014",
        emision: "2014 - 2015",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+XY+Opening+1+Latino"
    },
    {
        id: 14,
        titulo: "Negro y Blanco (Best Wishes!)",
        tipo: "Anime",
        temporada: "Temporada 14 - Pokémon Negro y Blanco",
        duracion: "1:30 min",
        anio: "2011",
        emision: "2011 - 2012",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/644.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Negro+y+Blanco+Opening+1+Latino"
    },
    {
        id: 15,
        titulo: "Zoroark: El Maestro de Ilusiones (Ice Cream Syndrome)",
        tipo: "Película",
        temporada: "Película 13 - Zoroark: El Maestro de Ilusiones",
        duracion: "2:00 min",
        anio: "2010",
        emision: "Estreno en cines (2010)",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/571.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Zoroark+El+Maestro+de+Ilusiones+Intro"
    },
    {
        id: 16,
        titulo: "Diamante y Perla (Together)",
        tipo: "Anime",
        temporada: "Temporada 10 - Pokémon Diamante y Perla",
        duracion: "1:30 min",
        anio: "2007",
        emision: "2007 - 2008",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/483.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Diamante+y+Perla+Opening+1+Latino"
    },

    // --- PÁGINA 5 (2005 - 2000) ---
    {
        id: 17,
        titulo: "Lucario y el Misterio de Mew (Hajimari no Uta)",
        tipo: "Película",
        temporada: "Película 8 - Pokémon: Lucario y el Misterio de Mew",
        duracion: "2:10 min",
        anio: "2005",
        emision: "Estreno en cines (2005)",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Lucario+y+el+Misterio+de+Mew+Intro"
    },
    {
        id: 18,
        titulo: "¡Quiero ser un Héroe! (Advance Adventure)",
        tipo: "Anime",
        temporada: "Temporada 6 - Pokémon: Fuerza Máxima (Hoenn)",
        duracion: "1:30 min",
        anio: "2004",
        emision: "2004 - 2005",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/257.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Quiero+ser+un+Heroe+Opening+Latino"
    },
    {
        id: 19,
        titulo: "¡Creo en Ti! (Master Quest)",
        tipo: "Anime",
        temporada: "Temporada 5 - Pokémon: La Búsqueda del Maestro",
        duracion: "1:00 min",
        anio: "2002",
        emision: "2002 - 2003",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/244.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Master+Quest+Opening+Latino+Creo+en+ti"
    },
    {
        id: 20,
        titulo: "Un Mundo Nuevo (Pokémon Johto)",
        tipo: "Anime",
        temporada: "Temporada 3 - Pokémon: Los Viajes Johto",
        duracion: "1:00 min",
        anio: "2000",
        emision: "2000 - 2001",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/157.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Johto+Opening+Latino+Un+Mundo+Nuevo"
    },

    // --- PÁGINA 6 (Los clásicos originales: 2000 - 1997) ---
    {
        id: 21,
        titulo: "Pokémon 2000: El Poder de Uno",
        tipo: "Película",
        temporada: "Película 2 - Pokémon 2000: El Poder de Uno",
        duracion: "1:55 min",
        anio: "2000",
        emision: "Estreno en cines (1999 - 2000)",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/144.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+2000+El+Poder+de+Uno+Intro+Latino"
    },
    {
        id: 22,
        titulo: "Mundo Pokémon (Pokémon World)",
        tipo: "Anime",
        temporada: "Temporada 2 - Las Aventuras en las Islas Naranja",
        duracion: "1:00 min",
        anio: "1999",
        emision: "1999 - 2000",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Islas+Naranja+Opening+Latino+Mundo+Pokemon"
    },
    {
        id: 23,
        titulo: "Mewtwo Contraataca (Tema Principal)",
        tipo: "Película",
        temporada: "Película 1 - Pokémon: La Película (Mewtwo vs. Mew)",
        duracion: "2:05 min",
        anio: "1998",
        emision: "Estreno en cines (1998 - 1999)",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+La+Pelicula+1+Mewtwo+Intro+Latino"
    },
    {
        id: 24,
        titulo: "¡Atrápalos Ya! (Tema Original)",
        tipo: "Anime",
        temporada: "Temporada 1 - Pokémon: Liga Añil (Indigo League)",
        duracion: "1:00 min",
        anio: "1997",
        emision: "1997 - 1999",
        imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
        youtube: "https://www.youtube.com/results?search_query=Pokemon+Opening+1+Atr%C3%A1palos+Ya+Latino"
    }
];

// =========================================================
// CONFIGURACIÓN (4 openings por página = 2 columnas x 2 filas)
// =========================================================
const OPENINGS_POR_PAGINA = 4;

let tipoActual = "Todos";
let paginaOpeningActual = 1;

document.addEventListener("DOMContentLoaded", () => {
    const contenedorFiltros = document.getElementById("filtros-openings");
    const contenedorGrilla = document.getElementById("grilla-openings");
    const contenedorPaginacion = document.getElementById("paginacion-openings");

    // 1. Filtro por tipo (Todos, Anime, Película)
    contenedorFiltros.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-filtro")) {
            document.querySelectorAll("#filtros-openings .btn-filtro").forEach((b) => b.classList.remove("active"));
            e.target.classList.add("active");

            tipoActual = e.target.getAttribute("data-tipo");
            paginaOpeningActual = 1;
            actualizarPanelOpenings();
        }
    });

    // 2. Desplegar / contraer ficha al hacer clic en una tarjeta
    contenedorGrilla.addEventListener("click", (e) => {
        // Si tocó el botón rojo de YouTube, dejamos que abra el link normal sin cerrar la ficha
        if (e.target.closest(".btn-youtube-op")) {
            return;
        }

        const tarjeta = e.target.closest(".card-opening");
        if (tarjeta) {
            tarjeta.classList.toggle("abierta");
            const indicador = tarjeta.querySelector(".op-indicador");
            if (indicador) {
                indicador.textContent = tarjeta.classList.contains("abierta")
                    ? "▲ Ocultar info"
                    : "▼ Tocá para ver info";
            }
        }
    });

    // 3. Paginación inferior (1, 2, 3, 4, 5, 6)
    contenedorPaginacion.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-pagina")) {
            paginaOpeningActual = parseInt(e.target.getAttribute("data-pagina"));
            actualizarPanelOpenings();
            contenedorFiltros.scrollIntoView({ behavior: "smooth" });
        }
    });

    actualizarPanelOpenings();
});

function obtenerOpeningsFiltrados() {
    if (tipoActual === "Todos") {
        return OPENINGS_POKEMON;
    }
    return OPENINGS_POKEMON.filter((op) => op.tipo === tipoActual);
}

function actualizarPanelOpenings() {
    const filtrados = obtenerOpeningsFiltrados();
    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / OPENINGS_POR_PAGINA));

    if (paginaOpeningActual > totalPaginas) {
        paginaOpeningActual = 1;
    }

    const inicio = (paginaOpeningActual - 1) * OPENINGS_POR_PAGINA;
    const fin = inicio + OPENINGS_POR_PAGINA;
    const openingsPagina = filtrados.slice(inicio, fin);

    renderizarCardsOpenings(openingsPagina);
    renderizarPaginacionOpenings(totalPaginas);
}

function renderizarCardsOpenings(lista) {
    const contenedor = document.getElementById("grilla-openings");
    contenedor.innerHTML = "";

    lista.forEach((op) => {
        const esPelicula = op.tipo === "Película";
        const card = document.createElement("article");
        card.className = "card-opening";

        card.innerHTML = `
            <div class="op-cabecera">
                <span class="op-badge ${esPelicula ? "badge-peli" : "badge-anime"}">${op.tipo}</span>
                <span class="op-anio">Año ${op.anio}</span>
            </div>

            <div class="op-imagen-box">
                <img src="${op.imagen}" alt="${op.titulo}" loading="lazy">
                <span class="op-indicador">▼ Tocá para ver info</span>
            </div>

            <h3 class="op-titulo">${op.titulo}</h3>

            <!-- Menú desplegable con toda la información -->
            <div class="opening-detalle">
                <ul class="op-lista-datos">
                    <li><strong>🎵 Nombre del OP:</strong> ${op.titulo}</li>
                    <li><strong>📺 Pertenece a:</strong> ${op.temporada}</li>
                    <li><strong>⏱️ Duración:</strong> ${op.duracion}</li>
                    <li><strong>📅 Año de estreno:</strong> ${op.anio}</li>
                    <li><strong>📡 En emisión:</strong> ${op.emision}</li>
                </ul>

                <a href="${op.youtube}" target="_blank" rel="noopener noreferrer" class="btn-youtube-op">
                    ▶ Ver en YouTube
                </a>
            </div>
        `;

        contenedor.appendChild(card);
    });
}

function renderizarPaginacionOpenings(totalPaginas) {
    const contenedorPag = document.getElementById("paginacion-openings");
    contenedorPag.innerHTML = "";

    for (let i = 1; i <= totalPaginas; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `btn-pagina ${i === paginaOpeningActual ? "active" : ""}`;
        btn.textContent = i;
        btn.setAttribute("data-pagina", i);
        contenedorPag.appendChild(btn);
    }
}