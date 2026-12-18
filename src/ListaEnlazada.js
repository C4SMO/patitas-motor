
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

