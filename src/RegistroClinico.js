const ListaEnlazada = require("./ListaEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        this.historiales.get(mascota).agregarAlFinal(atencion);
    }

    ultimaVacunacion(mascota) {
        const historial = this.historiales.get(mascota);
        if (!historial) return null;

        // buscar devuelve la primera coincidencia. Consultamos desde la más reciente.
        const recientes = new ListaEnlazada();
        historial.recorrer(atencion => recientes.agregarAlInicio(atencion));
        return recientes.buscar(atencion =>
            atencion.motivo.toLowerCase().includes("vacunación")
        );
    }
}

module.exports = RegistroClinico;
