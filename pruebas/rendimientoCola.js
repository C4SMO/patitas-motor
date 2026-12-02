
const Cola = require("../src/Cola");
const assert = require("node:assert/strict");

const N = 100000;

const cola = new Cola();
const arreglo = [];

// Generar los mismos datos para ambas estructuras
const turnos = Array.from({ length: N }, (_, i) => ({
    mascota: "Mascota " + (i + 1),
    tutor: "Tutor " + (i + 1),
    horaLlegada: "08:00",
    motivo: "Consulta general"
}));

console.log("Cantidad de turnos: " + N);

// COLA BASADA EN NODOS

console.log("\n=== COLA ENLAZADA ===");

console.time("Cola - Encolar");

for (const turno of turnos) {
    cola.encolar(turno);
}

console.timeEnd("Cola - Encolar");

console.time("Cola - Desencolar");

for (let i = 0; i < N; i++) {
    cola.desencolar();
}

console.timeEnd("Cola - Desencolar");

assert.equal(cola.tamanio(), 0);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

// ARREGLO

console.log("\n=== ARREGLO ===");

console.time("Array - Push");

for (const turno of turnos) {
    arreglo.push(turno);
}

console.timeEnd("Array - Push");

console.time("Array - Shift");

for (let i = 0; i < N; i++) {
    arreglo.shift();
}

console.timeEnd("Array - Shift");

assert.equal(arreglo.length, 0);

console.log("\nMedición finalizada.");
