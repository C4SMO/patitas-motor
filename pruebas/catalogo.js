const assert = require("node:assert/strict");
const { catalogo, recorrerCatalogo, buscarServicio, sumarCostos } = require("../src/catalogo");
const nombres = [];
const eventos = [];
assert.equal(recorrerCatalogo(catalogo, s => nombres.push(s.nombre),
    (nivel, mensaje) => eventos.push([nivel, mensaje])), 5);
assert.deepEqual(nombres, ["Vacunación anual", "Control de peso", "Limpieza dental",
    "Esterilización", "Control posquirúrgico"]);
assert.equal(eventos.length, 18);
assert.deepEqual(eventos.at(-1), [0, "sale Patitas = 5"]);
assert.equal(sumarCostos(catalogo), 555000);
assert.equal(buscarServicio(catalogo, "Control posquirúrgico").costo, 0);
assert.equal(buscarServicio(catalogo, "Otro"), null);
const vacio = { nombre: "Vacío", hijos: [] };
assert.equal(recorrerCatalogo(vacio, () => assert.fail()), 0);
assert.equal(sumarCostos(vacio), 0);
console.log("Catálogo recursivo: OK");
