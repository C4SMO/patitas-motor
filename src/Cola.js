
const Nodo = require("./Nodo");

class Cola {

    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    // Encolar - O(1)
    encolar(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevo;
            this.final = nuevo;
        } else {
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }

        this.cantidad++;
    }

    // Desencolar - O(1)
    desencolar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.frente.dato;

        this.frente = this.frente.siguiente;
        this.cantidad--;

        if (this.estaVacia()) {
            this.final = null;
        }

        return dato;
    }

    // Operaciones inversas para deshacer una atención o una llegada.
    devolverAlFrente(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.frente;
        this.frente = nuevo;
        if (this.estaVacia()) this.final = nuevo;
        this.cantidad++;
    }

    retirarFinal() {
        if (this.cantidad <= 1) return this.desencolar();
        let anterior = this.frente;
        while (anterior.siguiente !== this.final) {
            anterior = anterior.siguiente;
        }
        const dato = this.final.dato;
        anterior.siguiente = null;
        this.final = anterior;
        this.cantidad--;
        return dato;
    }

    // Consultar el primer elemento - O(1)
    verFrente() {
        if (this.estaVacia()) {
            return null;
        }

        return this.frente.dato;
    }

    // Comprobar si está vacía - O(1)
    estaVacia() {
        return this.cantidad === 0;
    }

    // Consultar tamaño - O(1)
    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
