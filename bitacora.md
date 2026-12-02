# Bitácora – Patitas Motor

## MiniReto 1: Nodos y referencias

### Objetivo

Comprender cómo funcionan los nodos y cómo podemos enlazarlos para representar el historial clínico de una mascota.

### Diagrama inicial

```text
cabeza
   |
   v
[Nodo 1] ---> [Nodo 2] ---> [Nodo 3] ---> null
Vacunación    Control      Limpieza
              de peso      dental
```

### Funcionamiento

Cada nodo contiene dos propiedades: dato y siguiente. La primera almacena la información de la atención clínica y la segunda contiene la referencia al próximo nodo.

Para recorrer el historial utilizamos un ciclo while que comienza en la cabeza y avanza hasta encontrar null.

### Pérdida de un enlace

```text
cabeza
   |
   v
[Nodo 1] ---> null

[Nodo 2] ---> [Nodo 3] ---> null
```

Al asignar null a nodo1.siguiente, el recorrido solamente muestra la primera atención.

Esto ocurre porque se pierde la conexión con el segundo nodo. Los otros nodos siguen existiendo, pero ya no podemos acceder a ellos desde la cabeza.

### Resultados esperados

- Atenciones registradas: 3.
- Costo total: $275.000.
- Recorrido sin índices ni arreglos.
- Simulación de pérdida de enlace.

### Aprendizaje

Una lista enlazada depende de las referencias entre sus nodos. Si modificamos incorrectamente una referencia, podemos perder el acceso a una parte de la cadena.

## MiniReto 2: Lista enlazada

### Caso 1: Agregar al final de una lista vacía

Antes:

    cabeza = null
    cola = null
    tamanio = 0

Después:

    cabeza → [A] → null
    cola   → [A]
    tamanio = 1

La cabeza y la cola apuntan al mismo nodo.

### Caso 2: Agregar al final de una lista con un nodo

Antes:

    cabeza, cola → [A] → null

Después:

    cabeza → [A] → [B] → null
                    ↑
                   cola

Se modifica el siguiente de la antigua cola y se actualiza la cola.

### Caso 3: Agregar al final de una lista con varios nodos

Antes:

    cabeza → [A] → [B] → null
                    ↑
                   cola

Después:

    cabeza → [A] → [B] → [C] → null
                            ↑
                           cola

No es necesario recorrer toda la lista porque tenemos una referencia al último nodo.

### Caso 4: Agregar al inicio de una lista vacía

Antes:

    cabeza = null
    cola = null

Después:

    cabeza, cola → [A] → null

Ambas referencias apuntan al nuevo nodo.

### Caso 5: Agregar al inicio de una lista con un nodo

Antes:

    cabeza, cola → [A] → null

Después:

    cabeza → [B] → [A] → null
                    ↑
                   cola

El nuevo nodo apunta a la antigua cabeza.

### Caso 6: Agregar al inicio de una lista con varios nodos

Antes:

    cabeza → [B] → [A] → null

Después:

    cabeza → [C] → [B] → [A] → null
                            ↑
                           cola

Se modifica la cabeza, pero la cola permanece igual.

### Análisis de complejidad

| Método | Complejidad | Explicación |
|---|---|---|
| constructor | O(1) | Inicializa tres propiedades. |
| agregarAlFinal | O(1) | Accede directamente a la cola. |
| agregarAlInicio | O(1) | Accede directamente a la cabeza. |
| recorrer | O(n) | Visita todos los nodos. |
| aArreglo | O(n) | Copia los datos de cada nodo. |
| estaVacia | O(1) | Consulta el tamaño. |
| obtenerTamanio | O(1) | Devuelve el tamaño almacenado. |

### Aprendizaje

Mantener referencias a la cabeza y a la cola permite insertar elementos en tiempo constante, independientemente de la cantidad de nodos existentes.