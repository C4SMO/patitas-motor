const { catalogo, recorrerCatalogo, buscarServicio, sumarCostos } = require("./catalogo");
const { cargarDatos } = require("./reporte");

function imprimir(nivel, texto) {
    console.log("  ".repeat(nivel) + texto);
}

console.log("Catálogo | Entradas y retornos de la pila de llamadas");
const cantidad = recorrerCatalogo(catalogo, (servicio, nivel) => {
    imprimir(nivel, "Precio COP " + servicio.costo);
}, imprimir);
console.log("Servicios:", cantidad, "| Suma de precios COP:", sumarCostos(catalogo));
console.log("Búsqueda:", buscarServicio(catalogo, "Esterilización").nombre);

console.log("\nHistorial de Lola | Suma recursiva de costos");
const lista = cargarDatos().historiales.get("Lola");
const total = lista.sumarRecursivo(dato => dato.costo, imprimir);
console.log("Atenciones:", lista.contarRecursivo(), "| Total COP:", total);
console.log("Control de peso:", lista.buscarRecursivo(d => d.motivo === "Control de peso").fecha);
console.log("Recorrido inverso");
lista.recorrerInverso(dato => console.log(dato.fecha, dato.motivo));
