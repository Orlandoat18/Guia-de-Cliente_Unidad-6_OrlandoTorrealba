/**
 * Ejercicio 6 - Autoguardado de apuntes
 * Guarda automáticamente el texto cuando el usuario deja de escribir.
 */

// 1. Obtener los elementos del HTML.
const apuntes = document.getElementById("apuntes");
const guardarYa = document.getElementById("guardar-ya");
const nInput = document.getElementById("n-input");
const nGuardados = document.getElementById("n-guardados");
const estado = document.getElementById("estado");

// 2. Crear las variables de control.
let pulsaciones = 0;
let guardados = 0;
let textoGuardado = "";
let temporizador = null;

// 3. Función para guardar los apuntes.
/**
 * Guarda el texto si ha cambiado desde el último guardado.
 */
function guardar() {

    // Comprobar si el texto ha cambiado.
    if (apuntes.value === textoGuardado) {
        estado.textContent = "Sin cambios pendientes";
        return;
    }

    // Actualizar el texto guardado y el contador.
    textoGuardado = apuntes.value;
    guardados++;

    nGuardados.textContent = guardados;

    // Mostrar la hora del guardado.
    const hora = new Date().toLocaleTimeString("es-ES");
    estado.textContent = `Guardado a las ${hora}`;
}

// 4. Detectar cada pulsación en el textarea.
apuntes.addEventListener("input", function () {

    // Incrementar el contador de pulsaciones.
    pulsaciones++;
    nInput.textContent = pulsaciones;

    // Mostrar que hay cambios pendientes.
    estado.textContent = "Cambios sin guardar…";

    // Cancelar el temporizador anterior.
    clearTimeout(temporizador);

    // Programar el guardado 800 ms después.
    temporizador = setTimeout(guardar, 800);
});

// 5. Guardar inmediatamente al pulsar el botón.
guardarYa.addEventListener("click", function () {

    // Cancelar el temporizador pendiente.
    clearTimeout(temporizador);

    // Ejecutar el guardado ahora.
    guardar();
});
