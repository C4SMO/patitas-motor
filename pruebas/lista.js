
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
console.log("\nTodas las pruebas fueron superadas.");
