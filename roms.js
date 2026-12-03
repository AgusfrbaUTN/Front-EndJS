document.addEventListener("DOMContentLoaded", function () {
    const urlDescargaGeneral = "https://r-roms.github.io/Populars/pokemon";

    // Catálogo ordenado desde el más antiguo (1996) al más actual
    const listaJuegos = [
        //  (1996 - 2004)
        {
            id: 1,
            nombreCorto: "Pokémon Rojo",
            nombreCompleto: "Pokémon Edición Roja",
            anio: 1996,
            consola: "Game Boy",
            claseColor: "cartucho--rojo",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 2,
            nombreCorto: "Pokémon Azul",
            nombreCompleto: "Pokémon Edición Azul",
            anio: 1996,
            consola: "Game Boy",
            claseColor: "cartucho--azul",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 3,
            nombreCorto: "Pokémon Amarillo",
            nombreCompleto: "Pokémon Edición Amarilla: Especial Pikachu",
            anio: 1998,
            consola: "Game Boy",
            claseColor: "cartucho--amarillo",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 4,
            nombreCorto: "Pokémon Oro",
            nombreCompleto: "Pokémon Edición Oro",
            anio: 1999,
            consola: "Game Boy Color",
            claseColor: "cartucho--oro",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 5,
            nombreCorto: "Pokémon Plata",
            nombreCompleto: "Pokémon Edición Plata",
            anio: 1999,
            consola: "Game Boy Color",
            claseColor: "cartucho--plata",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 6,
            nombreCorto: "Pokémon Cristal",
            nombreCompleto: "Pokémon Edición Cristal",
            anio: 2000,
            consola: "Game Boy Color",
            claseColor: "cartucho--azul",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/245.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 7,
            nombreCorto: "Pokémon Rubí",
            nombreCompleto: "Pokémon Edición Rubí",
            anio: 2002,
            consola: "Game Boy Advance",
            claseColor: "cartucho--rojo",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/383.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 8,
            nombreCorto: "Pokémon Zafiro",
            nombreCompleto: "Pokémon Edición Zafiro",
            anio: 2002,
            consola: "Game Boy Advance",
            claseColor: "cartucho--azul",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/382.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 9,
            nombreCorto: "Pokémon Rojo Fuego",
            nombreCompleto: "Pokémon Edición Rojo Fuego",
            anio: 2004,
            consola: "Game Boy Advance",
            claseColor: "cartucho--rojo",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
            linkDescarga: urlDescargaGeneral
        },

        // PÁGINA 2: GBA / Nintendo DS (2004 - 2010)
        {
            id: 10,
            nombreCorto: "Pokémon Verde Hoja",
            nombreCompleto: "Pokémon Edición Verde Hoja",
            anio: 2004,
            consola: "Game Boy Advance",
            claseColor: "cartucho--esmeralda",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 11,
            nombreCorto: "Pokémon Esmeralda",
            nombreCompleto: "Pokémon Edición Esmeralda",
            anio: 2004,
            consola: "Game Boy Advance",
            claseColor: "cartucho--esmeralda",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 12,
            nombreCorto: "Pokémon Diamante",
            nombreCompleto: "Pokémon Edición Diamante",
            anio: 2006,
            consola: "Nintendo DS",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/483.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 13,
            nombreCorto: "Pokémon Perla",
            nombreCompleto: "Pokémon Edición Perla",
            anio: 2006,
            consola: "Nintendo DS",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/484.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 14,
            nombreCorto: "Pokémon Platino",
            nombreCompleto: "Pokémon Edición Platino",
            anio: 2008,
            consola: "Nintendo DS",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/487.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 15,
            nombreCorto: "HeartGold",
            nombreCompleto: "Pokémon Edición Oro HeartGold",
            anio: 2009,
            consola: "Nintendo DS",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 16,
            nombreCorto: "SoulSilver",
            nombreCompleto: "Pokémon Edición Plata SoulSilver",
            anio: 2009,
            consola: "Nintendo DS",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 17,
            nombreCorto: "Pokémon Negro",
            nombreCompleto: "Pokémon Edición Negra",
            anio: 2010,
            consola: "Nintendo DS",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/643.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 18,
            nombreCorto: "Pokémon Blanco",
            nombreCompleto: "Pokémon Edición Blanca",
            anio: 2010,
            consola: "Nintendo DS",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/644.png",
            linkDescarga: urlDescargaGeneral
        },

        // PÁGINA 3: DS / Nintendo 3DS / Nintendo Switch (2012 - Actualidad)
        {
            id: 19,
            nombreCorto: "Pokémon Negro 2",
            nombreCompleto: "Pokémon Edición Negra 2",
            anio: 2012,
            consola: "Nintendo DS",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/646.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 20,
            nombreCorto: "Pokémon X",
            nombreCompleto: "Pokémon X",
            anio: 2013,
            consola: "Nintendo 3DS",
            claseColor: "cartucho--plata",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 21,
            nombreCorto: "Pokémon Y",
            nombreCompleto: "Pokémon Y",
            anio: 2013,
            consola: "Nintendo 3DS",
            claseColor: "cartucho--plata",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 22,
            nombreCorto: "Rubí Omega",
            nombreCompleto: "Pokémon Rubí Omega",
            anio: 2014,
            consola: "Nintendo 3DS",
            claseColor: "cartucho--plata",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/383.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 23,
            nombreCorto: "Pokémon Sol",
            nombreCompleto: "Pokémon Sol",
            anio: 2016,
            consola: "Nintendo 3DS",
            claseColor: "cartucho--plata",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/791.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 24,
            nombreCorto: "Ultrasol",
            nombreCompleto: "Pokémon Ultrasol",
            anio: 2017,
            consola: "Nintendo 3DS",
            claseColor: "cartucho--plata",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/800.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 25,
            nombreCorto: "Pokémon Espada",
            nombreCompleto: "Pokémon Espada",
            anio: 2019,
            consola: "Nintendo Switch",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/888.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 26,
            nombreCorto: "Leyendas: Arceus",
            nombreCompleto: "Leyendas Pokémon: Arceus",
            anio: 2022,
            consola: "Nintendo Switch",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/493.png",
            linkDescarga: urlDescargaGeneral
        },
        {
            id: 27,
            nombreCorto: "Pokémon Escarlata",
            nombreCompleto: "Pokémon Escarlata",
            anio: 2022,
            consola: "Nintendo Switch",
            claseColor: "cartucho--ds",
            imagen: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png",
            linkDescarga: urlDescargaGeneral
        }
    ];

    // 3 filas x 3 columnas
    const juegosPorPagina = 9;
    let paginaActual = 1;

    const grilla = document.getElementById("grilla-cartuchos");
    const paginacion = document.getElementById("paginacion");
    const detalleNombre = document.getElementById("detalle-nombre");
    const detalleAnio = document.getElementById("detalle-anio");
    const detalleLink = document.getElementById("detalle-link");

    // Función para dibujar los 9 cartuchos de la página elegida
    function mostrarPagina(numeroPagina) {
        paginaActual = numeroPagina;
        grilla.innerHTML = "";

        const inicio = (paginaActual - 1) * juegosPorPagina;
        const fin = inicio + juegosPorPagina;
        const juegosPagina = listaJuegos.slice(inicio, fin);

        for (let i = 0; i < juegosPagina.length; i++) {
            const juego = juegosPagina[i];

            const cartucho = document.createElement("article");
            cartucho.className = "cartucho " + juego.claseColor;

            cartucho.innerHTML = `
                <div class="cartucho-agarre"></div>
                <div class="cartucho-etiqueta">
                    <img src="${juego.imagen}" alt="Carátula de ${juego.nombreCompleto}">
                    <h3 class="cartucho-titulo">${juego.nombreCorto}</h3>
                    <span class="cartucho-consola">${juego.consola}</span>
                </div>
                <div class="cartucho-base"></div>
            `;

            // Evento click para mostrar la info debajo
            cartucho.addEventListener("click", function () {
                seleccionarJuego(juego, cartucho);
            });

            grilla.appendChild(cartucho);
        }

        actualizarBotonesPaginacion();
    }

    // Función que actualiza el panel inferior al tocar un cartucho
    function seleccionarJuego(juego, elementoCartucho) {
        const todosLosCartuchos = document.querySelectorAll(".cartucho");
        todosLosCartuchos.forEach(function (item) {
            item.classList.remove("seleccionado");
        });

        elementoCartucho.classList.add("seleccionado");

        detalleNombre.textContent = juego.nombreCompleto;
        detalleAnio.textContent = "Año de lanzamiento: " + juego.anio + " | Consola: " + juego.consola;
        detalleLink.href = juego.linkDescarga;
        detalleLink.textContent = "Descargar ROM de " + juego.nombreCorto + " para PC";
        detalleLink.classList.remove("oculto");

        // Guardamos la selección en sessionStorage
        sessionStorage.setItem("ultimoJuegoSeleccionado", JSON.stringify(juego));
    }

    // Función para crear los botones numéricos de abajo (1, 2, 3...)
    function crearPaginacion() {
        paginacion.innerHTML = "";
        const totalPaginas = Math.ceil(listaJuegos.length / juegosPorPagina);

        for (let i = 1; i <= totalPaginas; i++) {
            const boton = document.createElement("button");
            boton.textContent = i;
            boton.className = "btn-pagina";

            boton.addEventListener("click", function () {
                mostrarPagina(i);
            });

            paginacion.appendChild(boton);
        }
    }

    function actualizarBotonesPaginacion() {
        const botones = document.querySelectorAll(".btn-pagina");
        for (let i = 0; i < botones.length; i++) {
            if (i + 1 === paginaActual) {
                botones[i].classList.add("activo");
            } else {
                botones[i].classList.remove("activo");
            }
        }
    }

    // Inicializamos la página
    crearPaginacion();
    mostrarPagina(1);
});