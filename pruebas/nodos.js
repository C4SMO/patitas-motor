const Nodo = require("../src/Nodo");

// Primera atención
const nodo1 = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// Segunda atención
const nodo2 = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

// Tercera atención
const nodo3 = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// Enlazamos los nodos
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

// Referencia al primer nodo
const cabeza = nodo1;

// Recorrido del historial
console.log("=== HISTORIAL CLÍNICO DE LOLA ===");

let actual = cabeza;

while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}

// Calcular el costo total
let total = 0;
actual = cabeza;

while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}

console.log("Costo total: $" + total.toLocaleString("es-CO"));

// Simulación de un enlace perdido
console.log("\n=== ENLACE PERDIDO ===");

nodo1.siguiente = null;
actual = cabeza;

while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}

// Restauramos el enlace
nodo1.siguiente = nodo2;