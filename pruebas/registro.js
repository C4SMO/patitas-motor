const assert = require("node:assert/strict");
const { cargarDatos, generarReporte } = require("../src/reporte");
const ListaEnlazada = require("../src/ListaEnlazada");

const registro = cargarDatos();
const reporte = generarReporte(registro);
assert.equal(registro.historiales.size, 3);

function verificar(mascota, fechas, total, vacuna) {
    const lista = registro.historiales.get(mascota);
    assert.ok(lista instanceof ListaEnlazada);
    assert.equal(lista.obtenerTamanio(), fechas.length);
    assert.deepEqual(lista.aArreglo().map(dato => dato.fecha), fechas);
    const bloque = reporte.split("\n\n").find(texto => texto.startsWith(mascota + " ("));
    assert.ok(bloque.endsWith("Atenciones: " + fechas.length + " | Total: " + total +
        "\nÚltima vacunación: " + vacuna));
}

verificar("Lola", ["02/02", "15/03", "20/05"], "$275.000", "02/02");
verificar("Toby", ["10/01", "12/01", "05/04"], "$265.000", "05/04");
verificar("Mía", ["18/02", "25/02"], "$280.000", "sin registro");
assert.ok(reporte.includes("25/02 | Control posquirúrgico | Dra. Ríos | $0"));
assert.equal(registro.ultimaVacunacion("Desconocida"), null);

const refuerzo = { fecha: "12/06", motivo: "Vacunación de refuerzo", veterinario: "Dra. Ríos", costo: 40000 };
registro.registrarAtencion("Lola", refuerzo);
registro.registrarAtencion("Lola", { fecha: "20/06", motivo: "Control", veterinario: "Dr. Gómez", costo: 0 });
const lista = registro.historiales.get("Lola");
const antes = lista.aArreglo();
assert.equal(registro.ultimaVacunacion("Lola"), refuerzo);
assert.ok(generarReporte(registro).includes("Última vacunación: 12/06"));
assert.deepEqual(lista.aArreglo(), antes);
assert.equal(registro.historiales.get("Toby").obtenerTamanio(), 3);
console.log("Registro clínico, totales y última vacunación: OK");
