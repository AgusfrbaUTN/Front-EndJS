// =========================================================
// DICCIONARIOS Y CONFIGURACIÓN INICIAL
// =========================================================
const API_URL = "https://pokeapi.co/api/v2";

const TIPOS_ES = {
    normal: { nombre: "Normal", color: "#A8A77A" },
    fire: { nombre: "Fuego", color: "#EE8130" },
    water: { nombre: "Agua", color: "#6390F0" },
    grass: { nombre: "Planta", color: "#7AC74C" },
    electric: { nombre: "Eléctrico", color: "#F7D02C" },
    ice: { nombre: "Hielo", color: "#96D9D6" },
    fighting: { nombre: "Lucha", color: "#C22E28" },
    poison: { nombre: "Veneno", color: "#A33EA1" },
    ground: { nombre: "Tierra", color: "#E2BF65" },
    flying: { nombre: "Volador", color: "#A98FF3" },
    psychic: { nombre: "Psíquico", color: "#F95587" },
    bug: { nombre: "Bicho", color: "#A6B91A" },
    rock: { nombre: "Roca", color: "#B6A136" },
    ghost: { nombre: "Fantasma", color: "#735797" },
    dragon: { nombre: "Dragón", color: "#6F35FC" },
    dark: { nombre: "Siniestro", color: "#705746" },
    steel: { nombre: "Acero", color: "#B7B7CE" },
    fairy: { nombre: "Hada", color: "#D685AD" }
};

const PIEDRAS_ES = {
    "fire-stone": "Piedra Fuego",
    "water-stone": "Piedra Agua",
    "thunder-stone": "Piedra Trueno",
    "leaf-stone": "Piedra Hoja",
    "moon-stone": "Piedra Lunar",
    "sun-stone": "Piedra Solar",
    "shiny-stone": "Piedra Día",
    "dusk-stone": "Piedra Noche",
    "dawn-stone": "Piedra Alba",
    "ice-stone": "Piedra Hielo"
};

// Lista base en memoria para no saturar la API
let listaMaestraPokemones = [];

// =========================================================
// INICIO DE LA APLICACIÓN (DOMContentLoaded)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    // Referencias al DOM
    const dispositivo = document.getElementById("pokedex-dispositivo");
    const btnToggle = document.getElementById("btn-toggle-pokedex");
    const textoTocar = btnToggle.querySelector(".texto-tocar");
    const subtitulo = document.querySelector(".pokedex-subtitulo");

    const formBuscador = document.getElementById("form-buscador");
    const btnLimpiar = document.getElementById("btn-limpiar");
    const btnFavoritos = document.getElementById("btn-favoritos");
    const modalDetalle = document.getElementById("modal-detalle");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal");

    // 1. Abrir / Cerrar la Pokédex al tocarla
    btnToggle.addEventListener("click", () => {
        dispositivo.classList.toggle("abierta");
        const estaAbierta = dispositivo.classList.contains("abierta");

        textoTocar.textContent = estaAbierta ? "CERRAR" : "ABRIR";
        if (subtitulo) {
            subtitulo.textContent = estaAbierta
                ? "Escáner activo: filtrá por nombre, generación, región o tipo"
                : "Tocá la Pokédex para iniciar el escáner";
        }

        if (estaAbierta) {
            document.getElementById("input-nombre").focus();
        }
    });

    // 2. Cargar índice general de Pokémon (1 al 1025)
    cargarIndiceMaestro();

    // 3. Eventos de búsqueda, limpieza y favoritos
    formBuscador.addEventListener("submit", (e) => {
        e.preventDefault();
        ejecutarBusqueda();
    });

    btnLimpiar.addEventListener("click", () => {
        formBuscador.reset();
        document.getElementById("contenedor-pokemones").innerHTML = "";
        document.getElementById("pokedex-wrapper").classList.remove("con-resultados");
        ocultarEstado();
    });

    btnFavoritos.addEventListener("click", mostrarFavoritos);

    // 4. Cerrar modal de evoluciones
    btnCerrarModal.addEventListener("click", () => {
        modalDetalle.classList.add("oculto");
    });

    modalDetalle.addEventListener("click", (e) => {
        if (e.target === modalDetalle) {
            modalDetalle.classList.add("oculto");
        }
    });
});

// =========================================================
// FUNCIONES DE DATOS Y FILTRADO
// =========================================================
async function cargarIndiceMaestro() {
    try {
        const respuesta = await fetch(`${API_URL}/pokemon?limit=1025`);
        if (!respuesta.ok) throw new Error("No se pudo conectar con PokéAPI");

        const datos = await respuesta.json();
        listaMaestraPokemones = datos.results.map((poke) => {
            const partes = poke.url.split("/").filter(Boolean);
            const id = parseInt(partes[partes.length - 1]);
            return {
                id,
                name: poke.name,
                ...obtenerGenYRegion(id)
            };
        });
    } catch (error) {
        mostrarEstado("Error al encender la base de datos PokéAPI. Revisá tu conexión.");
        console.error(error);
    }
}

function obtenerGenYRegion(id) {
    if (id <= 151) return { gen: "1", genTexto: "Gen I", region: "kanto", regionTexto: "Kanto" };
    if (id <= 251) return { gen: "2", genTexto: "Gen II", region: "johto", regionTexto: "Johto" };
    if (id <= 386) return { gen: "3", genTexto: "Gen III", region: "hoenn", regionTexto: "Hoenn" };
    if (id <= 493) return { gen: "4", genTexto: "Gen IV", region: "sinnoh", regionTexto: "Sinnoh" };
    if (id <= 649) return { gen: "5", genTexto: "Gen V", region: "unova", regionTexto: "Teselia" };
    if (id <= 721) return { gen: "6", genTexto: "Gen VI", region: "kalos", regionTexto: "Kalos" };
    if (id <= 809) return { gen: "7", genTexto: "Gen VII", region: "alola", regionTexto: "Alola" };
    if (id <= 905) return { gen: "8", genTexto: "Gen VIII", region: "galar", regionTexto: "Galar" };
    return { gen: "9", genTexto: "Gen IX", region: "paldea", regionTexto: "Paldea" };
}

async function ejecutarBusqueda() {
    const texto = document.getElementById("input-nombre").value.trim().toLowerCase();
    const genSeleccionada = document.getElementById("select-generacion").value;
    const regionSeleccionada = document.getElementById("select-region").value;
    const tipoSeleccionado = document.getElementById("select-tipo").value;

    mostrarEstado("Escaneando datos en la Pokédex...");

    try {
        let candidatos = [...listaMaestraPokemones];

        // Si filtró por tipo, pedimos a la API qué Pokémon tienen ese tipo
        if (tipoSeleccionado !== "todos") {
            const respTipo = await fetch(`${API_URL}/type/${tipoSeleccionado}`);
            if (!respTipo.ok) throw new Error("Error al filtrar por tipo");
            const datosTipo = await respTipo.json();

            const idsDelTipo = new Set(
                datosTipo.pokemon.map((item) => {
                    const partes = item.pokemon.url.split("/").filter(Boolean);
                    return parseInt(partes[partes.length - 1]);
                })
            );

            candidatos = candidatos.filter((p) => idsDelTipo.has(p.id));
        }

        // Filtro por Generación
        if (genSeleccionada !== "todas") {
            candidatos = candidatos.filter((p) => p.gen === genSeleccionada);
        }

        // Filtro por Región
        if (regionSeleccionada !== "todas") {
            candidatos = candidatos.filter((p) => p.region === regionSeleccionada);
        }

        // Filtro por Nombre o Número
        if (texto !== "") {
            candidatos = candidatos.filter(
                (p) => p.name.includes(texto) || String(p.id) === texto
            );
        }

        if (candidatos.length === 0) {
            document.getElementById("contenedor-pokemones").innerHTML = "";
            mostrarEstado("No se encontró ningún Pokémon con esos filtros.");
            return;
        }

        // Limitamos a 24 resultados por búsqueda para que cargue rápido
        const totalEncontrados = candidatos.length;
        const loteMostrar = candidatos.slice(0, 24);

        const detallesPokemones = await Promise.all(
            loteMostrar.map((p) => obtenerDetalleBasico(p.id))
        );

        renderizarTarjetas(detallesPokemones);
        document.getElementById("pokedex-wrapper").classList.add("con-resultados");

        if (totalEncontrados > 24) {
            mostrarEstado(`Mostrando 24 de ${totalEncontrados} Pokémon encontrados. Afina tu búsqueda para ver más.`);
        } else {
            mostrarEstado(`Se encontraron ${totalEncontrados} Pokémon. Tocá una tarjeta para ver su línea evolutiva.`);
        }
    } catch (error) {
        mostrarEstado("Ocurrió un error al consultar la Pokédex.");
        console.error(error);
    }
}

async function obtenerDetalleBasico(id) {
    const resp = await fetch(`${API_URL}/pokemon/${id}`);
    const data = await resp.json();
    const meta = obtenerGenYRegion(data.id);

    return {
        id: data.id,
        name: data.name,
        sprite: data.sprites.other["official-artwork"].front_default || data.sprites.front_default,
        tipos: data.types.map((t) => t.type.name),
        ...meta
    };
}

// =========================================================
// RENDERIZADO DE TARJETAS EN EL DOM
// =========================================================
function renderizarTarjetas(pokemones) {
    const contenedor = document.getElementById("contenedor-pokemones");
    contenedor.innerHTML = "";
    const favoritos = obtenerFavoritos();

    pokemones.forEach((poke) => {
        const esFav = favoritos.some((f) => f.id === poke.id);

        const card = document.createElement("article");
        card.className = "poke-card";

        const tiposHTML = poke.tipos
            .map((tipo) => {
                const info = TIPOS_ES[tipo] || { nombre: tipo, color: "#555" };
                return `<span class="badge-tipo" style="background-color: ${info.color};">${info.nombre}</span>`;
            })
            .join("");

        card.innerHTML = `
            <div class="poke-card-header">
                <span>#${String(poke.id).padStart(4, "0")}</span>
                <button type="button" class="btn-star-card ${esFav ? "activo" : ""}" title="Guardar en favoritos">★</button>
            </div>
            <img src="${poke.sprite}" alt="${poke.name}" loading="lazy">
            <h3>${poke.name}</h3>
            <div class="poke-tipos">${tiposHTML}</div>
            <div class="poke-meta">${poke.genTexto} • Región ${poke.regionTexto}</div>
        `;

        // Evento del botón favorito (sin abrir el modal)
        const btnStar = card.querySelector(".btn-star-card");
        btnStar.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorito(poke);
            btnStar.classList.toggle("activo");
        });

        // Evento al tocar la tarjeta para ver línea evolutiva
        card.addEventListener("click", () => abrirDetalleEvolucion(poke));

        contenedor.appendChild(card);
    });
}

// =========================================================
// MODAL DE LÍNEA EVOLUTIVA Y NIVELES DE EVOLUCIÓN
// =========================================================
async function abrirDetalleEvolucion(poke) {
    const modal = document.getElementById("modal-detalle");
    const infoContenedor = document.getElementById("detalle-pokemon-info");
    const evoContenedor = document.getElementById("contenedor-evoluciones");

    modal.classList.remove("oculto");
    infoContenedor.innerHTML = `
        <div style="text-align: center;">
            <img src="${poke.sprite}" alt="${poke.name}" style="width: 140px; height: 140px; object-fit: contain;">
            <h2 style="font-size: 1.4rem; margin: 10px 0;">#${String(poke.id).padStart(4, "0")} ${poke.name}</h2>
            <p class="poke-meta">${poke.genTexto} • Región: ${poke.regionTexto}</p>
        </div>
    `;
    evoContenedor.innerHTML = `<p style="font-size: 0.7rem; color: #f5d033;">Analizando ADN evolutivo...</p>`;

    try {
        // 1. Consultar especie para obtener URL de cadena evolutiva
        const respEspecie = await fetch(`${API_URL}/pokemon-species/${poke.id}`);
        const datosEspecie = await respEspecie.json();

        // 2. Consultar cadena evolutiva
        const respEvo = await fetch(datosEspecie.evolution_chain.url);
        const datosEvo = await respEvo.json();

        const etapas = recorrerCadenaEvolutiva(datosEvo.chain);
        dibujarCadenaEvolutiva(etapas, evoContenedor);
    } catch (error) {
        evoContenedor.innerHTML = `<p style="font-size: 0.65rem; color: #ff6b6b;">No se pudo cargar la línea evolutiva.</p>`;
        console.error(error);
    }
}

function recorrerCadenaEvolutiva(nodoActual, requisitoPrevio = null, resultado = []) {
    const partesUrl = nodoActual.species.url.split("/").filter(Boolean);
    const idEspecie = partesUrl[partesUrl.length - 1];

    resultado.push({
        id: idEspecie,
        nombre: nodoActual.species.name,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${idEspecie}.png`,
        requisito: requisitoPrevio
    });

    if (nodoActual.evolves_to && nodoActual.evolves_to.length > 0) {
        nodoActual.evolves_to.forEach((siguienteNodo) => {
            const detalle = siguienteNodo.evolution_details[0];
            const textoRequisito = formatearRequisitoEvolucion(detalle);
            recorrerCadenaEvolutiva(siguienteNodo, textoRequisito, resultado);
        });
    }

    return resultado;
}

function formatearRequisitoEvolucion(detalle) {
    if (!detalle) return "Evoluciona";

    if (detalle.min_level) {
        return `Nivel ${detalle.min_level}`;
    }
    if (detalle.item) {
        const nombrePiedra = PIEDRAS_ES[detalle.item.name] || detalle.item.name.replace("-", " ");
        return `Usar ${nombrePiedra}`;
    }
    if (detalle.trigger && detalle.trigger.name === "trade") {
        return detalle.held_item ? `Intercambio (${detalle.held_item.name})` : "Intercambio";
    }
    if (detalle.min_happiness) {
        const momento = detalle.time_of_day === "day" ? " (Día)" : detalle.time_of_day === "night" ? " (Noche)" : "";
        return `Amistad${momento}`;
    }
    if (detalle.known_move_type) {
        return `Mov. tipo ${detalle.known_move_type.name}`;
    }
    return "Condición especial";
}

function dibujarCadenaEvolutiva(etapas, contenedor) {
    contenedor.innerHTML = "";

    if (etapas.length <= 1) {
        contenedor.innerHTML = `<p style="font-size: 0.65rem; color: #ccc;">Este Pokémon no tiene evoluciones.</p>`;
        return;
    }

    etapas.forEach((etapa, indice) => {
        if (indice > 0 && etapa.requisito) {
            const flecha = document.createElement("div");
            flecha.className = "evo-flecha";
            flecha.innerHTML = `
                <span style="font-size: 1.2rem;">➔</span>
                <span>${etapa.requisito}</span>
            `;
            contenedor.appendChild(flecha);
        }

        const caja = document.createElement("div");
        caja.className = "evo-etapa";
        caja.innerHTML = `
            <img src="${etapa.sprite}" alt="${etapa.nombre}">
            <p>#${etapa.id} ${etapa.nombre}</p>
        `;
        contenedor.appendChild(caja);
    });
}

// =========================================================
// FAVORITOS CON LOCALSTORAGE
// =========================================================
function obtenerFavoritos() {
    return JSON.parse(localStorage.getItem("pokedex_favoritos")) || [];
}

function toggleFavorito(poke) {
    let favoritos = obtenerFavoritos();
    const existe = favoritos.some((f) => f.id === poke.id);

    if (existe) {
        favoritos = favoritos.filter((f) => f.id !== poke.id);
    } else {
        favoritos.push(poke);
    }

    localStorage.setItem("pokedex_favoritos", JSON.stringify(favoritos));
}

function mostrarFavoritos() {
    const favoritos = obtenerFavoritos();
    if (favoritos.length === 0) {
        document.getElementById("contenedor-pokemones").innerHTML = "";
        mostrarEstado("Todavía no guardaste ningún Pokémon en favoritos (tocá la ★ en una tarjeta).");
        return;
    }

    document.getElementById("pokedex-wrapper").classList.add("con-resultados");
    renderizarTarjetas(favoritos);
    mostrarEstado(`Mostrando tus ${favoritos.length} Pokémon favoritos guardados.`);
}

// =========================================================
// UTILIDADES DE MENSAJES DE ESTADO
// =========================================================
function mostrarEstado(mensaje) {
    const estado = document.getElementById("mensaje-estado");
    estado.textContent = mensaje;
    estado.classList.remove("oculto");
}

function ocultarEstado() {
    const estado = document.getElementById("mensaje-estado");
    estado.classList.add("oculto");
}