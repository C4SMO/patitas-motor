
const Cola = require("../src/Cola");
const assert = require("node:assert/strict");

const cola = new Cola();

const turnos = [
    {
        mascota: "Lola",
        tutor: "Laura",
        horaLlegada: "08:00",
        motivo: "Vacunación"
    },
    {
        mascota: "Toby",
        tutor: "Carlos",
        horaLlegada: "08:05",
        motivo: "Consulta general"
    },
    {
        mascota: "Mía",
        tutor: "Ana",
        horaLlegada: "08:10",
        motivo: "Control de peso"
    },
    {
        mascota: "Max",
        tutor: "Daniel",
        horaLlegada: "08:15",
        motivo: "Revisión"
    },
    {
        mascota: "Luna",
        tutor: "María",
        horaLlegada: "08:20",
        motivo: "Limpieza dental"
    }
];

// Prueba de cola vacía
assert.equal(cola.estaVacia(), true);
assert.equal(cola.desencolar(), null);
assert.equal(cola.verFrente(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.tamanio(), 0);

console.log("Cola vacía: OK");

// Encolar los cinco turnos
console.log("\n=== LLEGADAS ===");

let cantidad = 0;

for (const turno of turnos) {
    cola.encolar(turno);
    cantidad++;

    assert.equal(cola.tamanio(), cantidad);
    assert.equal(cola.verFrente(), turnos[0]);
    assert.equal(cola.final.dato, turno);
    assert.equal(cola.final.siguiente, null);

    if (cantidad === 1) {
        assert.equal(cola.frente, cola.final);
    }

    console.log("Llegó: " + turno.mascota);
}

console.log("\nTurnos pendientes: " + cola.tamanio());

// Consultar sin retirar
console.log("Siguiente: " + cola.verFrente().mascota);

assert.equal(cola.verFrente(), turnos[0]);
assert.equal(cola.tamanio(), 5);

// Verificar orden FIFO
console.log("\n=== ATENCIONES ===");

for (const esperado of turnos) {
    const atendido = cola.desencolar();
    cantidad--;

    assert.equal(atendido, esperado);
    assert.equal(cola.tamanio(), cantidad);

    if (cantidad > 0) {
        assert.equal(
            cola.verFrente(),
            turnos[turnos.length - cantidad]
        );

        assert.equal(cola.final.dato, turnos[4]);
    }

    console.log("Atendido: " + atendido.mascota);
}

// Comprobar estado final
assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.desencolar(), null);
assert.equal(cola.verFrente(), null);

console.log("\nEstado final: OK");

// Verificar que la cola puede reutilizarse
cola.encolar(turnos[0]);

assert.equal(cola.frente, cola.final);
assert.equal(cola.desencolar(), turnos[0]);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

console.log("Reutilización: OK");

console.log("\nTodas las pruebas fueron superadas.");
