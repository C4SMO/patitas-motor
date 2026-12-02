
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
