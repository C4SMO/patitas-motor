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


## MiniReto 5: Cola FIFO

### Objetivo

Implementar una cola basada en nodos para gestionar los turnos de la clínica veterinaria Patitas.

### Estado inicial

    frente = null
    final = null
    cantidad = 0

### Encolar a Lola

    frente, final → [Lola] → null

    cantidad = 1

El frente y el final apuntan al mismo nodo.

### Encolar a Toby

    frente → [Lola] → [Toby] → null
                        ↑
                       final

    cantidad = 2

### Encolar a Mía

    frente → [Lola] → [Toby] → [Mía] → null
                                 ↑
                                final

    cantidad = 3

### Desencolar

Sale Lola porque fue la primera en llegar.

    frente → [Toby] → [Mía] → null
                        ↑
                       final

    cantidad = 2

La referencia frente pasa al siguiente nodo. No es necesario recorrer la cola ni mover los demás elementos.

### Principio FIFO

El primer elemento que entra es el primero que sale. Esto permite respetar el orden de llegada de las mascotas.

### Análisis de complejidad

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Encolar / push | O(1) | O(1) amortizado |
| Desencolar / shift | O(1) | O(n) |
| Ver frente | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |
| Verificar si está vacía | O(1) | O(1) |
| Retirar todos los elementos | O(n) | O(n²) |

### Medición de rendimiento

Se utilizaron 100.000 turnos iguales para ambas estructuras y console.time para medir el tiempo de ejecución.

| Operación | Tiempo obtenido |
|---|---|
| Cola - Encolar | Pendiente |
| Cola - Desencolar | Pendiente |
| Array - Push | Pendiente |
| Array - Shift | Pendiente |

### Explicación

La cola enlazada permite retirar el primer nodo modificando la referencia frente. No necesita recorrer ni desplazar los demás elementos.

En un arreglo, shift puede requerir el desplazamiento de los elementos restantes. Al repetir esta operación muchas veces, el trabajo aumenta de manera cuadrática en el modelo convencional.

### Casos borde

- Desencolar una cola vacía devuelve null.
- Al insertar el primer nodo, frente y final apuntan al mismo objeto.
- Al retirar el último nodo, frente y final quedan en null.
- La cola puede reutilizarse después de quedar vacía.

### Aprendizaje

Las estructuras de datos deben seleccionarse de acuerdo con las operaciones que necesita realizar el sistema. Una cola enlazada es apropiada para gestionar turnos siguiendo el principio FIFO.

### Medición de rendimiento

Se realizaron pruebas con 100.000 turnos utilizando una cola enlazada y un arreglo tradicional en Node.js sobre Fedora KDE.

| Operación | Tiempo obtenido |
|---|---:|
| Cola - Encolar | 6,798 ms |
| Cola - Desencolar | 1,544 ms |
| Array - Push | 3,332 ms |
| Array - Shift | 868,113 ms |
| Total cola enlazada | 8,342 ms |
| Total arreglo | 871,445 ms |

### Análisis de resultados

El arreglo fue más rápido al insertar elementos. Sin embargo, al retirar los elementos, la cola enlazada fue aproximadamente 562 veces más rápida.

Esto sucede porque la cola modifica directamente la referencia al siguiente nodo, mientras que shift puede requerir el desplazamiento de los elementos restantes.

En esta medición, la cola enlazada redujo el tiempo total de ejecución en aproximadamente un 99,04 %.

### Conclusión

La cola enlazada es más conveniente para gestionar los turnos de Patitas, debido a que las operaciones de entrada y salida tienen complejidad O(1).

Los tiempos corresponden a una ejecución experimental y pueden variar según el hardware, el motor de JavaScript y las condiciones del sistema.