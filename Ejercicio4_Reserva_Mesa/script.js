/**
 * Ejercicio 4 - Reserva de mesa
 * Gestión de eventos para controlar una reserva.
 */

// 1. Obtener los elementos del formulario.
const formulario = document.getElementById("form-reserva");
const nombre = document.getElementById("nombre");
const personas = document.getElementById("personas");
const comentario = document.getElementById("comentario");
const contador = document.getElementById("contador");
const infoMesa = document.getElementById("info-mesa");
const reservas = document.getElementById("reservas");

// 2. Actualizar el contador de caracteres del nombre.
/**
 * Muestra los caracteres escritos y aplica el límite visual.
 */
function actualizarContador() {
    const cantidad = nombre.value.length;

    contador.textContent = cantidad;

    if (cantidad >= 35) {
        contador.classList.add("limite");
    } else {
        contador.classList.remove("limite");
    }
}

// 3. Actualizar la información del número de comensales.
/**
 * Muestra el número de personas de la reserva.
 */
function actualizarMesa() {
    infoMesa.textContent = `Mesa para ${personas.value}`;
}

// 4. Escuchar los cambios en el nombre.
nombre.addEventListener("input", actualizarContador);

// 5. Escuchar los cambios en el selector de comensales.
personas.addEventListener("change", actualizarMesa);

// 6. Borrar los comentarios al pulsar Escape.
comentario.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        comentario.value = "";
    }
});

// 7. Resaltar el grupo del campo que recibe el foco.
formulario.addEventListener("focusin", function (event) {
    const grupo = event.target.closest(".grupo");

    if (grupo) {
        grupo.classList.add("activo");
    }
});

// 8. Quitar el resaltado cuando el campo pierde el foco.
formulario.addEventListener("focusout", function (event) {
    const grupo = event.target.closest(".grupo");

    if (grupo) {
        grupo.classList.remove("activo");
    }
});

// 9. Gestionar el envío del formulario.
formulario.addEventListener("submit", function (event) {

    // Evitar que el formulario recargue la página.
    event.preventDefault();

    // Comprobar que el nombre no esté vacío.
    const nombreReserva = nombre.value.trim();

    if (nombreReserva === "") {
        nombre.focus();
        return;
    }

    // Obtener los datos de la reserva.
    const numeroPersonas = personas.value;
    const comentarioReserva = comentario.value.trim();

    // Crear un elemento para mostrar la reserva.
    const nuevaReserva = document.createElement("li");

    nuevaReserva.textContent =
        `[${numeroPersonas} pers.] ${nombreReserva} — ${comentarioReserva}`;

    // Añadir la reserva a la lista.
    reservas.appendChild(nuevaReserva);

    // Reiniciar el formulario.
    formulario.reset();

    // Actualizar los elementos después del reinicio.
    actualizarContador();
    actualizarMesa();
});
