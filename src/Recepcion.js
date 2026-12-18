const Cola = require("./Cola");
const Pila = require("./Pila");

class Recepcion {
    constructor() {
        this.normales = new Cola();
        this.urgentes = new Cola();
        this.hechas = new Pila();
        this.deshechas = new Pila();
        this.atendidos = [];
    }

    siguiente() {
        return this.urgentes.verFrente() || this.normales.verFrente();
    }

    validarMinuto(minuto) {
        const ultima = this.hechas.verTope();
        if (!Number.isFinite(minuto) || minuto < 0 || (ultima && minuto < ultima.minuto)) {
            throw new RangeError("Los minutos deben ser no negativos y no retroceder");
        }
    }

    registrarTurno(mascota, minuto, urgente = false) {
        this.validarMinuto(minuto);
        const turno = { mascota, llegada: minuto, urgente };
        this.aplicar({ tipo: "llegada", turno, minuto });
        this.deshechas = new Pila();
        return turno;
    }

    atender(minuto) {
        const turno = this.siguiente();
        if (!turno) return null;
        this.validarMinuto(minuto);
        this.aplicar({ tipo: "atención", turno, minuto });
        this.deshechas = new Pila();
        return this.atendidos[this.atendidos.length - 1];
    }

    aplicar(accion) {
        const { turno, minuto, tipo } = accion;
        const cola = turno.urgente ? this.urgentes : this.normales;
        if (tipo === "llegada") {
            cola.encolar(turno);
        } else {
            cola.desencolar();
            this.atendidos.push({ ...turno, inicio: minuto, espera: minuto - turno.llegada });
        }
        this.hechas.apilar(accion);
    }

    deshacer() {
        const accion = this.hechas.desapilar();
        if (!accion) return null;
        const cola = accion.turno.urgente ? this.urgentes : this.normales;
        if (accion.tipo === "llegada") {
            cola.retirarFinal();
        } else {
            this.atendidos.pop();
            cola.devolverAlFrente(accion.turno);
        }
        this.deshechas.apilar(accion);
        return accion;
    }

    rehacer() {
        const accion = this.deshechas.desapilar();
        if (accion) this.aplicar(accion);
        return accion;
    }
}

module.exports = Recepcion;
