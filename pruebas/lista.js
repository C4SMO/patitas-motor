
const ListaEnlazada = require("../src/ListaEnlazada");
const assert = require("node:assert/strict");

// Función para verificar el estado de la lista
function verificar(lista, esperado) {
    assert.deepEqual(lista.aArreglo(), esperado);

    assert.equal(lista.obtenerTamanio(), esperado.length);
    assert.equal(lista.tamanio, esperado.length);
    assert.equal(lista.estaVacia(), esperado.length === 0);

    if (esperado.length === 0) {
        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);
    } else {
        assert.deepEqual(lista.cabeza.dato, esperado[0]);

        assert.deepEqual(
            lista.cola.dato,
            esperado[esperado.length - 1]
        );

        assert.equal(lista.cola.siguiente, null);

        if (esperado.length === 1) {
            assert.equal(lista.cabeza, lista.cola);
        }
    }

    // Verificar cantidad real de nodos y referencia a la cola
    let cantidad = 0;
    let actual = lista.cabeza;
    let ultimo = null;

    while (actual !== null) {
        cantidad++;
        ultimo = actual;
        actual = actual.siguiente;
    }

    assert.equal(cantidad, lista.tamanio);
    assert.equal(ultimo, lista.cola);
}

// PRUEBAS DE INSERCIÓN AL FINAL

const listaFinal = new ListaEnlazada();

verificar(listaFinal, []);

// Caso 1: Lista vacía
listaFinal.agregarAlFinal("A");
verificar(listaFinal, ["A"]);
console.log("Caso 1: OK");

// Caso 2: Lista con un nodo
listaFinal.agregarAlFinal("B");
verificar(listaFinal, ["A", "B"]);
console.log("Caso 2: OK");

// Caso 3: Lista con varios nodos
listaFinal.agregarAlFinal("C");
verificar(listaFinal, ["A", "B", "C"]);
console.log("Caso 3: OK");


// PRUEBAS DE INSERCIÓN AL INICIO

const listaInicio = new ListaEnlazada();

verificar(listaInicio, []);

// Caso 4: Lista vacía
listaInicio.agregarAlInicio("A");
verificar(listaInicio, ["A"]);
console.log("Caso 4: OK");

// Caso 5: Lista con un nodo
listaInicio.agregarAlInicio("B");
verificar(listaInicio, ["B", "A"]);
console.log("Caso 5: OK");

// Caso 6: Lista con varios nodos
listaInicio.agregarAlInicio("C");
verificar(listaInicio, ["C", "B", "A"]);
console.log("Caso 6: OK");


// PRUEBA ADICIONAL: CALLBACK

let recorrido = "";

listaFinal.recorrer(dato => {
    recorrido += dato;
});

assert.equal(recorrido, "ABC");

console.log("Callback: OK");
// MiniReto 3 - Seis casos borde
const historial = new ListaEnlazada();
const esA = dato => dato === "A";
const esC = dato => dato === "C";

assert.equal(historial.eliminar(esA), null);
verificar(historial, []);
console.log("Eliminar en lista vacía: OK");

historial.agregarAlFinal("A");
verificar(historial, ["A"]);
assert.equal(historial.eliminar(esA), "A");
verificar(historial, []);
console.log("Eliminar el único nodo: OK");

historial.agregarAlFinal("A");
historial.agregarAlFinal("B");
historial.agregarAlFinal("C");
const nodoB = historial.cabeza.siguiente;
assert.equal(historial.eliminar(esA), "A");
verificar(historial, ["B", "C"]);
assert.equal(historial.cabeza, nodoB);
console.log("Eliminar la cabeza: OK");

assert.equal(historial.eliminar(esC), "C");
verificar(historial, ["B"]);
assert.equal(historial.cola, nodoB);
assert.equal(historial.cola.siguiente, null);
console.log("Eliminar la cola: OK");

assert.equal(historial.eliminar(esA), null);
verificar(historial, ["B"]);
assert.equal(historial.cabeza, nodoB);
console.log("Eliminar un dato inexistente: OK");

assert.equal(historial.insertarDespuesDe(dato => dato === "B", "C"), true);
verificar(historial, ["B", "C"]);
assert.equal(nodoB.siguiente, historial.cola);
console.log("Insertar después de la cola: OK");

// Dos registros coinciden. Solo se debe modificar el primero.
const atenciones = new ListaEnlazada();
const primera = { fecha: "02/02", motivo: "Vacunación" };
const segunda = { fecha: "20/05", motivo: "Vacunación" };
const control = { fecha: "15/03", motivo: "Control" };
const esVacuna = dato => dato.motivo === "Vacunación";
const esControl = dato => dato.motivo === "Control";

assert.equal(atenciones.buscar(esVacuna), null);
assert.equal(atenciones.insertarDespuesDe(esVacuna, control), false);
verificar(atenciones, []);
atenciones.agregarAlFinal(primera);
atenciones.agregarAlFinal(segunda);
const ultima = atenciones.cola;
assert.equal(atenciones.buscar(esVacuna), primera);
assert.equal(atenciones.buscar(esControl), null);
assert.equal(atenciones.insertarDespuesDe(esControl, control), false);
verificar(atenciones, [primera, segunda]);
assert.equal(atenciones.insertarDespuesDe(esVacuna, control), true);
verificar(atenciones, [primera, control, segunda]);
assert.equal(atenciones.cola, ultima);
assert.equal(atenciones.eliminar(esControl), control);
verificar(atenciones, [primera, segunda]);
assert.equal(atenciones.cola, ultima);
assert.equal(atenciones.eliminar(esVacuna), primera);
verificar(atenciones, [segunda]);
assert.equal(atenciones.buscar(esVacuna), segunda);
console.log("Búsqueda, inserción intermedia, eliminación y duplicados: OK");
console.log("\nTodas las pruebas fueron superadas.");
