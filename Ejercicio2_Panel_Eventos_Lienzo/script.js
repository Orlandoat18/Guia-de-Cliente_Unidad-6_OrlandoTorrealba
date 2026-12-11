/**
 * Ejercicio 2 - Panel de eventos del lienzo
 * Gestión de eventos del ratón, teclado y formulario.
 */

// 1. Obtener los elementos del HTML.
const lienzo = document.getElementById("lienzo");
const tipo = document.getElementById("tipo");
const ventana = document.getElementById("ventana");
const lienzoPos = document.getElementById("lienzo-pos");
const tecla = document.getElementById("tecla");
const formulario = document.getElementById("buscar");
const mensaje = document.getElementById("mensaje");

// 2. Detectar el movimiento del ratón sobre el lienzo.
lienzo.addEventListener("mousemove", function (event) {
    tipo.textContent = event.type;

    ventana.textContent =
        `X: ${event.clientX}, Y: ${event.clientY}`;

    lienzoPos.textContent =
        `X: ${event.offsetX}, Y: ${event.offsetY}`;
});

// 3. Alternar el resaltado con doble clic.
lienzo.addEventListener("dblclick", function () {
    lienzo.classList.toggle("resaltado");
    tipo.textContent = "dblclick";
});

// 4. Detectar Alt + clic.
lienzo.addEventListener("click", function (event) {
    if (event.altKey) {
        tipo.textContent = "Alt + clic";
    }
});

// 5. Detectar las teclas pulsadas en el documento.
document.addEventListener("keydown", function (event) {

    // Evitar actuar cuando se escribe en un campo de texto.
    if (event.target.tagName === "INPUT") {
        return;
    }

    // Limpiar el panel al pulsar Escape.
    if (event.key === "Escape") {
        tipo.textContent = "—";
        ventana.textContent = "—";
        lienzoPos.textContent = "—";
        tecla.textContent = "—";
        mensaje.textContent = "";
        return;
    }

    // Mostrar información de la tecla.
    tecla.textContent =
        `key: ${event.key} / code: ${event.code}`;
});

// 6. Evitar que el formulario recargue la página.
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const texto = formulario.elements.q.value.trim();

    mensaje.textContent = `Buscarías: ${texto}`;
});
