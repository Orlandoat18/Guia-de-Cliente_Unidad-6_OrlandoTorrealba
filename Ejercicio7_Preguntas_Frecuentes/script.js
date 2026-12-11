/**
 * Ejercicio 7 - Preguntas frecuentes en acordeón
 * Gestión de preguntas mediante delegación y teclado.
 */

// 1. Obtener los elementos del HTML.
const faq = document.getElementById("faq");
const soloUna = document.getElementById("solo-una");

// 2. Obtener todos los botones de preguntas.
const botones = faq.querySelectorAll(".faq-boton");

// 3. Función para abrir o cerrar una pregunta.
/**
 * Cambia el estado de una pregunta y muestra u oculta su respuesta.
 */
function cambiarPregunta(boton, abrir) {

    // Obtener el panel relacionado con el botón.
    const idPanel = boton.getAttribute("aria-controls");
    const panel = document.getElementById(idPanel);

    // Actualizar el estado de la pregunta.
    boton.setAttribute("aria-expanded", String(abrir));

    // Mostrar u ocultar el panel.
    panel.hidden = !abrir;
}

// 4. Delegación de eventos para controlar los clics.
faq.addEventListener("click", function (event) {

    // Comprobar si se ha pulsado un botón de pregunta.
    const boton = event.target.closest(".faq-boton");

    if (!boton || !faq.contains(boton)) {
        return;
    }

    // Comprobar si la pregunta ya está abierta.
    const estaAbierta = boton.getAttribute("aria-expanded") === "true";

    // Si está abierta, cerrarla.
    if (estaAbierta) {
        cambiarPregunta(boton, false);
        return;
    }

    // Si solo se permite una abierta, cerrar las demás.
    if (soloUna.checked) {
        botones.forEach(function (otroBoton) {
            cambiarPregunta(otroBoton, false);
        });
    }

    // Abrir la pregunta seleccionada.
    cambiarPregunta(boton, true);
});

// 5. Navegación con las teclas del teclado.
faq.addEventListener("keydown", function (event) {

    // Comprobar si el foco está en un botón de pregunta.
    const botonActual = event.target.closest(".faq-boton");

    if (!botonActual) {
        return;
    }

    // Convertir los botones en un array.
    const listaBotones = Array.from(botones);

    // Obtener la posición del botón actual.
    const indice = listaBotones.indexOf(botonActual);

    let nuevoIndice = indice;

    // Flecha abajo: siguiente pregunta.
    if (event.key === "ArrowDown") {
        nuevoIndice = (indice + 1) % listaBotones.length;
    }

    // Flecha arriba: pregunta anterior.
    else if (event.key === "ArrowUp") {
        nuevoIndice = (indice - 1 + listaBotones.length) % listaBotones.length;
    }

    // Inicio: primera pregunta.
    else if (event.key === "Home") {
        nuevoIndice = 0;
    }

    // Fin: última pregunta.
    else if (event.key === "End") {
        nuevoIndice = listaBotones.length - 1;
    }

    // Si se ha pulsado una tecla de navegación, mover el foco.
    else {
        return;
    }

    // Evitar el comportamiento predeterminado.
    event.preventDefault();

    // Enfocar la pregunta correspondiente.
    listaBotones[nuevoIndice].focus();
});
