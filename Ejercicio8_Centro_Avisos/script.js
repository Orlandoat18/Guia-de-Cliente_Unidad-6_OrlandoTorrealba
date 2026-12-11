/**
 * Ejercicio 8 - Centro de avisos
 * Uso de eventos personalizados, varios consumidores y AbortController.
 */

// 1. Obtener los elementos del HTML.
const modulos = document.getElementById("modulos");
const contador = document.getElementById("contador");
const primera = document.getElementById("primera");
const listaAvisos = document.getElementById("avisos");
const lector = document.getElementById("lector");
const botonSilenciar = document.getElementById("silenciar");

// 2. Crear el controlador de eventos.
let controlador = new AbortController();

// 3. Guardar el número de avisos recibidos.
let totalAvisos = 0;

// 4. Registrar los tres consumidores del evento personalizado.
/**
 * Registra los consumidores que reciben los avisos nuevos.
 * @param {AbortSignal} signal Señal para controlar los eventos.
 */
function registrarConsumidores(signal) {

    // Consumidor 1: actualizar el contador de avisos.
    document.addEventListener("aviso:nuevo", function (event) {
        totalAvisos++;
        contador.textContent = totalAvisos;
    }, { signal });

    // Consumidor 2: añadir el aviso al principio de la lista.
    document.addEventListener("aviso:nuevo", function (event) {

        const datos = event.detail;

        const elemento = document.createElement("li");
        elemento.textContent =
            `${datos.tipo}: ${datos.texto} (${datos.hora})`;

        listaAvisos.prepend(elemento);

    }, { signal });

    // Consumidor 3: anunciar el aviso con aria-live.
    document.addEventListener("aviso:nuevo", function (event) {

        lector.textContent =
            `Nuevo aviso: ${event.detail.texto}`;

    }, { signal });

    // Consumidor adicional: mostrar el primer aviso una sola vez.
    document.addEventListener("aviso:nuevo", function () {

        primera.hidden = false;

    }, { signal, once: true });
}

// 5. Registrar los consumidores al iniciar.
registrarConsumidores(controlador.signal);

// 6. Delegación de eventos en los botones de los módulos.
modulos.addEventListener("click", function (event) {

    // Identificar el botón pulsado.
    const boton = event.target.closest("button[data-tipo]");

    if (!boton || !modulos.contains(boton)) {
        return;
    }

    // Crear los datos del aviso.
    const datos = {
        tipo: boton.dataset.tipo,
        texto: boton.dataset.texto,
        hora: new Date().toLocaleTimeString("es-ES")
    };

    // Lanzar el evento personalizado.
    const aviso = new CustomEvent("aviso:nuevo", {
        bubbles: true,
        detail: datos
    });

    modulos.dispatchEvent(aviso);
});

// 7. Silenciar y reactivar los avisos.
botonSilenciar.addEventListener("click", function () {

    // Si hay un controlador activo, cancelar todos sus consumidores.
    if (controlador) {

        controlador.abort();
        controlador = null;

        botonSilenciar.textContent = "Reactivar avisos";

    } else {

        // Crear un controlador nuevo.
        controlador = new AbortController();

        // Volver a registrar los consumidores.
        registrarConsumidores(controlador.signal);

        botonSilenciar.textContent = "Silenciar avisos";
    }
});
