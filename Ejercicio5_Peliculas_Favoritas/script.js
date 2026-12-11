/**
 * Ejercicio 5 - Películas favoritas
 * Gestión de una lista de películas mediante delegación de eventos.
 */

// 1. Obtener los elementos del HTML.
const formulario = document.getElementById("form-peli");
const titulo = document.getElementById("titulo");
const peliculas = document.getElementById("peliculas");
const favoritas = document.getElementById("favoritas");

// 2. Actualizar el contador de películas favoritas.
/**
 * Cuenta las películas favoritas y actualiza el contador.
 */
function actualizarFavoritas() {
    favoritas.textContent = peliculas.querySelectorAll("li.fav").length;
}

// 3. Gestionar las acciones mediante delegación de eventos.
peliculas.addEventListener("click", function (event) {

    // Buscar el botón de acción pulsado.
    const boton = event.target.closest("button[data-accion]");

    // Comprobar que el clic pertenece a un botón de la lista.
    if (!boton || !peliculas.contains(boton)) {
        return;
    }

    // Obtener la película y la acción correspondiente.
    const pelicula = boton.closest("li");
    const accion = boton.dataset.accion;

    // Marcar o desmarcar una película como favorita.
    if (accion === "favorita") {
        const esFavorita = pelicula.classList.toggle("fav");

        boton.setAttribute("aria-pressed", String(esFavorita));

        actualizarFavoritas();
    }

    // Subir la película una posición.
    if (accion === "subir") {
        if (pelicula.previousElementSibling) {
            pelicula.previousElementSibling.before(pelicula);
            boton.focus();
        }
    }

    // Eliminar una película.
    if (accion === "quitar") {
        pelicula.remove();
        actualizarFavoritas();
    }
});

// 4. Añadir películas nuevas mediante el formulario.
formulario.addEventListener("submit", function (event) {

    // Evitar que se recargue la página.
    event.preventDefault();

    // Obtener el título escrito.
    const nombrePelicula = titulo.value.trim();

    // Comprobar que el campo no esté vacío.
    if (nombrePelicula === "") {
        titulo.focus();
        return;
    }

    // Crear el elemento de la película.
    const nuevaPelicula = document.createElement("li");

    // Crear el nombre de la película.
    const nombre = document.createElement("span");
    nombre.textContent = nombrePelicula;

    // Crear el botón de favorita.
    const botonFavorita = document.createElement("button");
    botonFavorita.type = "button";
    botonFavorita.dataset.accion = "favorita";
    botonFavorita.setAttribute("aria-pressed", "false");
    botonFavorita.textContent = "Favorita";

    // Crear el botón para subir.
    const botonSubir = document.createElement("button");
    botonSubir.type = "button";
    botonSubir.dataset.accion = "subir";
    botonSubir.setAttribute("aria-label", `Subir ${nombrePelicula}`);
    botonSubir.textContent = "↑";

    // Crear el botón para quitar.
    const botonQuitar = document.createElement("button");
    botonQuitar.type = "button";
    botonQuitar.dataset.accion = "quitar";
    botonQuitar.setAttribute("aria-label", `Quitar ${nombrePelicula}`);
    botonQuitar.textContent = "✕";

    // Añadir los elementos a la película.
    nuevaPelicula.append(
        nombre,
        botonFavorita,
        botonSubir,
        botonQuitar
    );

    // Añadir la película a la lista.
    peliculas.appendChild(nuevaPelicula);

    // Limpiar el formulario.
    formulario.reset();
    titulo.focus();
});

// 5. Inicializar el contador al cargar el script.
actualizarFavoritas();
