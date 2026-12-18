// Precios de ejemplo en pesos colombianos. Solo las hojas son servicios.
const catalogo = {
    nombre: "Patitas",
    hijos: [
        { nombre: "Prevención", hijos: [
            { nombre: "Vacunación anual", costo: 85000 },
            { nombre: "Control de peso", costo: 40000 }
        ] },
        { nombre: "Procedimientos", hijos: [
            { nombre: "Limpieza dental", costo: 150000 },
            { nombre: "Cirugía", hijos: [
                { nombre: "Esterilización", costo: 280000 },
                { nombre: "Control posquirúrgico", costo: 0 }
            ] }
        ] }
    ]
};

function recorrerCatalogo(nodo, visitar, traza = () => {}, nivel = 0) {
    traza(nivel, "entra " + nodo.nombre);
    let cantidad = 0;
    if (nodo.hijos) {
        for (const hijo of nodo.hijos) {
            cantidad += recorrerCatalogo(hijo, visitar, traza, nivel + 1);
        }
    } else {
        visitar(nodo, nivel);
        cantidad = 1;
    }
    traza(nivel, "sale " + nodo.nombre + " = " + cantidad);
    return cantidad;
}

function buscarServicio(nodo, nombre) {
    if (!nodo.hijos) return nodo.nombre === nombre ? nodo : null;
    for (const hijo of nodo.hijos) {
        const encontrado = buscarServicio(hijo, nombre);
        if (encontrado) return encontrado;
    }
    return null;
}

function sumarCostos(nodo) {
    if (!nodo.hijos) return nodo.costo;
    let total = 0;
    for (const hijo of nodo.hijos) total += sumarCostos(hijo);
    return total;
}

module.exports = { catalogo, recorrerCatalogo, buscarServicio, sumarCostos };
