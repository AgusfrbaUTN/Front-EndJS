// =========================================================
// ASISTENTE INTERACTIVO: CHARMANDER GUÍA (POKEAPI)
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Si estamos en Contacto.html, Charmander no aparece
    const rutaActual = window.location.pathname.toLowerCase();
    if (rutaActual.includes("contacto")) {
        return;
    }

    // Sprites oficiales desde PokeAPI (#4 Charmander)
    const SPRITE_DORMIDO = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png";
    const SPRITE_DESPIERTO = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/4.gif";

    // Textos explicativos de cada sección
    const TEXTOS_SECCIONES = {
        inicio: "¡Char! 📰 En la página principal (Inicio) vas a encontrar todas las noticias más importantes y bizarras de este 2026 sobre Pokémon y Nintendo Switch 2.",
        pokedex: "¡Char! 📱 En la Pokédex podés buscar cada Pokémon y ver su línea evolutiva completa... ¡pero no te olvides de hacer clic en ella para que se abra el escáner!",
        roms: "¡Char! 🕹️ En la sección de ROMs vas a encontrar cada juego clásico de Pokémon junto con su año de lanzamiento.",
        openings: "¡Char! 🎵 En Openings vas a poder repasar todas las músicas que acompañaron al anime de Pokémon desde sus comienzos hasta el presente."
    };

    // Saludo inicial inteligente según la página en la que estés parado
    function obtenerSaludoInicial() {
        if (rutaActual.includes("pokedex")) {
            return "¡Char! 👀 Estás en la Pokédex. ¡No te olvides de hacer clic sobre la Pokédex roja para abrirla! Elegí una opción abajo si querés saber más de la web:";
        }
        if (rutaActual.includes("roms")) {
            return "¡Char! 🕹️ Estás en ROMs, donde tenés cada juego y su año de lanzamiento. Tocá los botones para ver qué hay en las demás secciones:";
        }
        if (rutaActual.includes("canciones")) {
            return "¡Char! 🎶 Estás en Openings, con todas las músicas del anime hasta hoy. Tocá los botones si querés explorar otras secciones:";
        }
        return "¡Char! 🔥 ¡Bienvenido a Guía Pokémon! Tocá cada botón para ver qué hay en la página, o escribinos si encontraste algún error:";
    }

    // 2. Crear e inyectar el widget en el HTML
    const widget = document.createElement("div");
    widget.className = "charmander-widget";
    widget.id = "charmander-widget";

    widget.innerHTML = `
        <div class="charmander-globo oculto" id="charmander-globo" role="dialog" aria-label="Guía Charmander">
            <div class="charmander-globo-header">
                <span>🔥 CHARMANDER GUÍA</span>
                <button type="button" class="btn-cerrar-char" id="btn-cerrar-char" title="Volver a dormir">X</button>
            </div>

            <p class="charmander-texto" id="charmander-texto">${obtenerSaludoInicial()}</p>

            <div class="charmander-tabs" id="charmander-tabs">
                <button type="button" class="btn-char-tab" data-seccion="inicio">Inicio</button>
                <button type="button" class="btn-char-tab" data-seccion="pokedex">Pokédex</button>
                <button type="button" class="btn-char-tab" data-seccion="roms">ROMs</button>
                <button type="button" class="btn-char-tab" data-seccion="openings">Openings</button>
            </div>

            <div class="charmander-acciones-extra">
                <a href="Contacto.html" class="btn-char-link btn-char-contacto">📩 Contacto / Reportar error</a>
                <a href="https://www.instagram.com/la_logia_de_brandon/" target="_blank" rel="noopener noreferrer" class="btn-char-link btn-char-ig">📸 IG: @La_Logia_De_Brandon</a>
            </div>
        </div>

        <button type="button" class="charmander-btn" id="charmander-btn" title="¡Tocame para despertarme!">
            <div class="charmander-zzz" id="charmander-zzz">
                <span>z</span><span>Z</span><span>z</span>
            </div>
            <img src="${SPRITE_DORMIDO}" alt="Charmander durmiendo" id="charmander-img">
            <span class="charmander-cartel" id="charmander-cartel">Zzz...</span>
        </button>
    `;

    document.body.appendChild(widget);

    // 3. Referencias a los elementos
    const btnCharmander = document.getElementById("charmander-btn");
    const imgCharmander = document.getElementById("charmander-img");
    const globo = document.getElementById("charmander-globo");
    const btnCerrar = document.getElementById("btn-cerrar-char");
    const textoGlobo = document.getElementById("charmander-texto");
    const tabsContenedor = document.getElementById("charmander-tabs");
    const cartelEstado = document.getElementById("charmander-cartel");

    let estaDespierto = false;

    function despertarCharmander() {
        estaDespierto = true;
        widget.classList.add("despierto");
        globo.classList.remove("oculto");
        imgCharmander.src = SPRITE_DESPIERTO;
        imgCharmander.onerror = () => { imgCharmander.src = SPRITE_DORMIDO; };
        cartelEstado.textContent = "¡Char!";
        textoGlobo.textContent = obtenerSaludoInicial();
        limpiarTabsActivas();
    }

    function dormirCharmander() {
        estaDespierto = false;
        widget.classList.remove("despierto");
        globo.classList.add("oculto");
        imgCharmander.src = SPRITE_DORMIDO;
        cartelEstado.textContent = "Zzz...";
        limpiarTabsActivas();
    }

    function limpiarTabsActivas() {
        document.querySelectorAll(".btn-char-tab").forEach((b) => b.classList.remove("activo"));
    }

    // 4. Eventos de clic
    btnCharmander.addEventListener("click", () => {
        if (estaDespierto) {
            dormirCharmander();
        } else {
            despertarCharmander();
        }
    });

    btnCerrar.addEventListener("click", (e) => {
        e.stopPropagation();
        dormirCharmander();
    });

    tabsContenedor.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-char-tab")) {
            const clave = e.target.getAttribute("data-seccion");
            if (TEXTOS_SECCIONES[clave]) {
                limpiarTabsActivas();
                e.target.classList.add("activo");
                textoGlobo.textContent = TEXTOS_SECCIONES[clave];
            }
        }
    });
});