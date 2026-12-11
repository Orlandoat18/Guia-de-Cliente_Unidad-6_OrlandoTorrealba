/**
 * Ejercicio 3 - El recorrido en un menú
 * Practicar la captura, el burbujeo y la propagación de eventos.
 */

// 1. Obtener los elementos del HTML.
const capturar = document.getElementById("capturar");
const parar = document.getElementById("parar");
const limpiar = document.getElementById("limpiar");
const registro = document.getElementById("registro");

// 2. Obtener los elementos que participan en el recorrido.
const elementos = ["enlace", "item", "lista", "menu"];

/**
 * Añade al registro información sobre el evento recibido.
 * @param {Event} event - Evento de clic.
 */
function anotarEvento(event) {
    const linea = document.createElement("li");

    // Identificar la fase por la que pasa el evento.
    let fase = "Desconocida";

    if (event.eventPhase === 1) {
        fase = "Captura";
    } else if (event.eventPhase === 2) {
        fase = "Objetivo";
    } else if (event.eventPhase === 3) {
        fase = "Burbujeo";
    }

    // Mostrar el elemento actual, el origen y la fase.
    linea.textContent =
        `currentTarget: ${event.currentTarget.id} | ` +
        `target: ${event.target.id} | ` +
        `Fase: ${fase} (${event.eventPhase})`;

    registro.appendChild(linea);
}

// 3. Registrar los eventos de clic en burbujeo.
elementos.forEach(function (id) {
    const elemento = document.getElementById(id);

    elemento.addEventListener("click", function (event) {

        // Evitar que el enlace navegue a otra página.
        if (id === "enlace") {
            event.preventDefault();
        }

        // Anotar el recorrido del evento.
        anotarEvento(event);

        // Detener la propagación si la casilla está marcada.
        if (id === "item" && parar.checked) {
            event.stopPropagation();

            const linea = document.createElement("li");
            linea.textContent = "Propagación detenida en item";
            registro.appendChild(linea);
        }
    });
});

// 4. Registrar el evento de captura en menu.
document.getElementById("menu").addEventListener(
    "click",
    function (event) {

        // Anotar solo cuando la casilla de captura está marcada.
        if (capturar.checked) {
            anotarEvento(event);
        }
    },
    { capture: true }
);

// 5. Limpiar el registro de eventos.
limpiar.addEventListener("click", function () {
    registro.textContent = "";
});