/**
 * Ejercicio 1 - Marcador de baloncesto
 * Gestión de eventos para actualizar el marcador.
 */

// 1. Obtener los elementos del HTML.
const puntosLocal = document.getElementById("puntosLocal");
const puntosVisitante = document.getElementById("puntosVisitante");

const botonLocal = document.getElementById("sumarLocal");
const botonVisitante = document.getElementById("sumarVisitante");
const botonReiniciar = document.getElementById("reiniciar");

// 2. Inicializar los puntos de los equipos.
let marcadorLocal = 0;
let marcadorVisitante = 0;

/**
 * Actualiza los puntos mostrados en pantalla.
 */
function actualizarMarcador() {
    puntosLocal.textContent = marcadorLocal;
    puntosVisitante.textContent = marcadorVisitante;
}

// 3. Escuchar el evento de clic del equipo local.
botonLocal.addEventListener("click", function () {
    marcadorLocal++;
    actualizarMarcador();
});

// 4. Escuchar el evento de clic del equipo visitante.
botonVisitante.addEventListener("click", function () {
    marcadorVisitante++;
    actualizarMarcador();
});

// 5. Escuchar el evento para reiniciar el marcador.
botonReiniciar.addEventListener("click", function () {
    marcadorLocal = 0;
    marcadorVisitante = 0;
    actualizarMarcador();
});