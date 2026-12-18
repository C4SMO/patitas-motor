
const Nodo = require("./Nodo");

class ListaEnlazada {

    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    // Agregar al final - O(1)
    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }

        this.tamanio++;
    }

    // Agregar al inicio - O(1)
    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }

        this.tamanio++;
    }

    // Primera coincidencia - O(n)
    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    // Localizar el nodo cuesta O(n) y enlazar cuesta O(1)
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;

                if (actual === this.cola) {
                    this.cola = nuevo;
                }
                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }

    // Eliminar la primera coincidencia - O(n)
    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }

                if (actual === this.cola) {
                    this.cola = anterior;
                }
                this.tamanio--;
                return actual.dato;
            }
            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }

    // Recorrer la lista - O(n)
    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    contarRecursivo(nodo = this.cabeza) {
        if (nodo === null) return 0;
        return 1 + this.contarRecursivo(nodo.siguiente);
    }

    buscarRecursivo(condicion, nodo = this.cabeza) {
        if (nodo === null) return null;
        if (condicion(nodo.dato)) return nodo.dato;
        return this.buscarRecursivo(condicion, nodo.siguiente);
    }

    recorrerInverso(callback, nodo = this.cabeza) {
        if (nodo === null) return;
        this.recorrerInverso(callback, nodo.siguiente);
        callback(nodo.dato);
    }

    sumarRecursivo(valor, traza = () => {}, nodo = this.cabeza, nivel = 0) {
        if (nodo === null) {
            traza(nivel, "base null = 0");
            return 0;
        }
        const actual = valor(nodo.dato);
        traza(nivel, "entra " + actual);
        const resto = this.sumarRecursivo(valor, traza, nodo.siguiente, nivel + 1);
        const total = actual + resto;
        traza(nivel, "sale " + actual + " + " + resto + " = " + total);
        return total;
    }

    // Convertir a arreglo - O(n)
    aArreglo() {
        const resultado = [];

        this.recorrer(dato => {
            resultado.push(dato);
        });

        return resultado;
    }

    // Verificar si está vacía - O(1)
    estaVacia() {
        return this.tamanio === 0;
    }

    // Obtener tamaño - O(1)
    obtenerTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;

