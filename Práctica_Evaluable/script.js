
/*
 * Proyecto final UT6 - Tablero de tareas.
 * Gestiona la creación, movimiento, eliminación y filtrado de tareas.
 * Utiliza delegación de eventos, CustomEvent y accesibilidad.
 */

// Esperamos a que el HTML esté disponible antes de iniciar la aplicación.
document.addEventListener("DOMContentLoaded", init);

/**
 * Inicializa el tablero y registra todos los eventos necesarios.
 */
function init() {
    // Obtenemos los elementos principales del HTML.
    const formulario = document.querySelector("#formulario-tarea");
    const nuevaTarea = document.querySelector("#nueva-tarea");
    const filtro = document.querySelector("#filtrar");
    const tablero = document.querySelector("#tablero");
    const error = document.querySelector("#error");
    const dialogo = document.querySelector("#dialogo-ayuda");
    const botonAyuda = document.querySelector("#abrir-ayuda");
    const activarAtajos = document.querySelector("#activar-atajos");
    const anuncios = document.querySelector("#anuncios");

    // Guardamos las tareas en un array de objetos.
    let tareas = [
        { id: 1, texto: "Leer la UT6", columna: "hecha" },
        { id: 2, texto: "Hacer los ejercicios 1-4", columna: "curso" },
        { id: 3, texto: "Entregar la práctica", columna: "pendiente" }
    ];

    // Controlamos el identificador de las nuevas tareas.
    let siguienteId = 4;

    // Guardamos el temporizador utilizado para el antirrebote.
    let temporizadorFiltro;

    /**
     * Dibuja las tareas en sus respectivas columnas.
     * Se utiliza textContent para evitar insertar HTML con texto del usuario.
     */
    function render() {
        // Obtenemos el texto del filtro en minúsculas.
        const textoFiltro = filtro.value.trim().toLowerCase();

        // Limpiamos las tres listas antes de volver a dibujarlas.
        document.querySelector("#lista-pendiente").replaceChildren();
        document.querySelector("#lista-curso").replaceChildren();
        document.querySelector("#lista-hecha").replaceChildren();

        // Recorremos el array para mostrar las tareas correspondientes.
        tareas.forEach(tarea => {
            // Si no coincide con el filtro, no mostramos la tarjeta.
            if (!tarea.texto.toLowerCase().includes(textoFiltro)) {
                return;
            }

            // Creamos el contenedor de la tarjeta.
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("tarjeta");
            tarjeta.dataset.id = tarea.id;

            // Creamos el texto de la tarea.
            const texto = document.createElement("p");
            texto.textContent = tarea.texto;

            // Creamos el botón para mover la tarea a la izquierda.
            const botonAnterior = document.createElement("button");
            botonAnterior.type = "button";
            botonAnterior.dataset.accion = "anterior";
            botonAnterior.dataset.id = tarea.id;
            botonAnterior.textContent = "←";
            botonAnterior.setAttribute("aria-label", `Mover a la izquierda: ${tarea.texto}`);

            // Creamos el botón para mover la tarea a la derecha.
            const botonSiguiente = document.createElement("button");
            botonSiguiente.type = "button";
            botonSiguiente.dataset.accion = "siguiente";
            botonSiguiente.dataset.id = tarea.id;
            botonSiguiente.textContent = "→";
            botonSiguiente.setAttribute("aria-label", `Mover a la derecha: ${tarea.texto}`);

            // Creamos el botón para eliminar la tarea.
            const botonEliminar = document.createElement("button");
            botonEliminar.type = "button";
            botonEliminar.dataset.accion = "eliminar";
            botonEliminar.dataset.id = tarea.id;
            botonEliminar.textContent = "Eliminar";
            botonEliminar.setAttribute("aria-label", `Eliminar tarea: ${tarea.texto}`);

            // Deshabilitamos los botones cuando no tiene sentido mover la tarea.
            botonAnterior.disabled = tarea.columna === "pendiente";
            botonSiguiente.disabled = tarea.columna === "hecha";

            // Añadimos los elementos a la tarjeta.
            tarjeta.append(texto, botonAnterior, botonSiguiente, botonEliminar);

            // Elegimos la lista según la columna de la tarea.
            const lista = document.querySelector(`#lista-${tarea.columna}`);

            // Insertamos la tarjeta en su columna.
            lista.appendChild(tarjeta);
        });
    }

    /**
     * Notifica que el tablero ha cambiado mediante un evento personalizado.
     * @param {string} mensaje - Descripción del cambio realizado.
     */
    function notificarCambio(mensaje) {
        // Lanzamos el evento para que otros elementos puedan reaccionar.
        tablero.dispatchEvent(
            new CustomEvent("tablero:cambia", {
                bubbles: true,
                detail: { mensaje: mensaje }
            })
        );
    }

    /**
     * Actualiza los contadores y anuncia los cambios del tablero.
     * @param {CustomEvent} evento - Evento personalizado recibido.
     */
    function actualizarResumen(evento) {
        // Calculamos cuántas tareas hay en cada columna.
        const pendientes = tareas.filter(t => t.columna === "pendiente").length;
        const enCurso = tareas.filter(t => t.columna === "curso").length;
        const hechas = tareas.filter(t => t.columna === "hecha").length;

        // Actualizamos los contadores del HTML.
        document.querySelector("#contador-pendiente").textContent = pendientes;
        document.querySelector("#contador-curso").textContent = enCurso;
        document.querySelector("#contador-hecha").textContent = hechas;

        // Comunicamos el cambio a las tecnologías de asistencia.
        anuncios.textContent = `${evento.detail.mensaje}. Pendientes: ${pendientes}. En curso: ${enCurso}. Hechas: ${hechas}.`;
    }

    /**
     * Añade una nueva tarea al array.
     * @param {string} texto - Descripción de la tarea.
     */
    function agregarTarea(texto) {
        // Creamos el objeto de la nueva tarea.
        const tarea = {
            id: siguienteId,
            texto: texto,
            columna: "pendiente"
        };

        // Incrementamos el identificador para la siguiente tarea.
        siguienteId++;

        // Añadimos la tarea al estado.
        tareas.push(tarea);

        // Actualizamos el tablero y notificamos el cambio.
        render();
        notificarCambio("Se ha añadido una tarea");
    }

    /**
     * Mueve una tarea entre las columnas del tablero.
     * @param {number} id - Identificador de la tarea.
     * @param {number} direccion - Dirección del movimiento: -1 o 1.
     */
    function moverTarea(id, direccion) {
        // Buscamos la tarea correspondiente.
        const tarea = tareas.find(t => t.id === id);

        // Comprobamos que la tarea exista.
        if (!tarea) {
            return;
        }

        // Definimos el orden de las columnas.
        const columnas = ["pendiente", "curso", "hecha"];

        // Calculamos la posición actual de la tarea.
        const posicionActual = columnas.indexOf(tarea.columna);

        // Calculamos la nueva posición.
        const nuevaPosicion = posicionActual + direccion;

        // Evitamos movimientos fuera de las tres columnas.
        if (nuevaPosicion < 0 || nuevaPosicion >= columnas.length) {
            return;
        }

        // Actualizamos la columna de la tarea.
        tarea.columna = columnas[nuevaPosicion];

        // Dibujamos el tablero y anunciamos el cambio.
        render();
        notificarCambio("Se ha movido una tarea");
    }

    /**
     * Elimina una tarea del array.
     * @param {number} id - Identificador de la tarea.
     */
    function eliminarTarea(id) {
        // Guardamos la cantidad de tareas antes de eliminar.
        const cantidadAnterior = tareas.length;

        // Creamos un nuevo array sin la tarea seleccionada.
        tareas = tareas.filter(t => t.id !== id);

        // Comprobamos que realmente se haya eliminado una tarea.
        if (tareas.length !== cantidadAnterior) {
            render();
            notificarCambio("Se ha eliminado una tarea");
        }
    }

    /**
     * Comprueba si el usuario está escribiendo en un campo.
     * @param {HTMLElement} elemento - Elemento que tiene el foco.
     * @returns {boolean} True si es un campo de entrada.
     */
    function estaEscribiendo(elemento) {
        // Evitamos activar atajos mientras se escribe.
        return elemento.matches("input, textarea, select") ||
            elemento.isContentEditable;
    }

    // R1: gestionamos el envío del formulario de nuevas tareas.
    formulario.addEventListener("submit", evento => {
        // Evitamos que el formulario recargue la página.
        evento.preventDefault();

        // Obtenemos el texto introducido por el usuario.
        const texto = nuevaTarea.value.trim();

        // Validamos que el campo no esté vacío.
        if (texto === "") {
            error.textContent = "Escribe una descripción para la tarea.";
            nuevaTarea.focus();
            return;
        }

        // Limpiamos el mensaje de error.
        error.textContent = "";

        // Añadimos la nueva tarea.
        agregarTarea(texto);

        // Limpiamos el campo y devolvemos el foco.
        formulario.reset();
        nuevaTarea.focus();
    });

    // R2: utilizamos un único manejador de clic para todo el tablero.
    tablero.addEventListener("click", evento => {
        // Buscamos el botón pulsado o uno de sus elementos interiores.
        const boton = evento.target.closest("button[data-accion]");

        // Si el clic no procede de un botón de acción, no hacemos nada.
        if (!boton || !tablero.contains(boton) || boton.disabled) {
            return;
        }

        // Obtenemos la acción y el identificador de la tarea.
        const accion = boton.dataset.accion;
        const id = Number(boton.dataset.id);

        // Ejecutamos la acción correspondiente.
        if (accion === "anterior") {
            moverTarea(id, -1);
        } else if (accion === "siguiente") {
            moverTarea(id, 1);
        } else if (accion === "eliminar") {
            eliminarTarea(id);
        }
    });

    // R4: aplicamos un antirrebote de 300 milisegundos al filtro.
    filtro.addEventListener("input", () => {
        // Cancelamos el temporizador anterior.
        clearTimeout(temporizadorFiltro);

        // Esperamos antes de volver a dibujar el tablero.
        temporizadorFiltro = setTimeout(() => {
            render();
        }, 300);
    });

    // R5: permitimos abrir la ayuda desde el botón.
    botonAyuda.addEventListener("click", () => {
        // Abrimos el diálogo si todavía está cerrado.
        if (!dialogo.open) {
            dialogo.showModal();
        }
    });

    // R5: gestionamos los atajos de teclado.
    document.addEventListener("keydown", evento => {
        // Comprobamos si los atajos están activados.
        if (!activarAtajos.checked) {
            return;
        }

        // No ejecutamos atajos mientras se escribe en un campo.
        if (estaEscribiendo(evento.target)) {
            return;
        }

        // Evitamos interferir con combinaciones de teclas del navegador.
        if (evento.ctrlKey || evento.altKey || evento.metaKey) {
            return;
        }

        // Atajo N: enfoca el campo de nueva tarea.
        if (evento.key.toLowerCase() === "n") {
            evento.preventDefault();
            nuevaTarea.focus();
        }

        // Atajo /: enfoca el campo de filtro.
        if (evento.key === "/") {
            evento.preventDefault();
            filtro.focus();
        }

        // Atajo ?: abre la ventana de ayuda.
        if (evento.key === "?" && !dialogo.open) {
            evento.preventDefault();
            dialogo.showModal();
        }
    });

    // R6: escuchamos los cambios del tablero.
    tablero.addEventListener("tablero:cambia", actualizarResumen);

    // Dibujamos el estado inicial del tablero.
    render();

    // Inicializamos los contadores y los anuncios.
    notificarCambio("Tablero preparado");
}

// Fin del archivo script.js.
