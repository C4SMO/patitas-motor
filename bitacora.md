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

Cada nodo contiene dos propiedades: `dato` y `siguiente`. La primera almacena la información de la atención clínica y la segunda contiene la referencia al próximo nodo.

Para recorrer el historial utilizamos un ciclo `while` que comienza en la cabeza y avanza hasta encontrar `null`.

### Pérdida de un enlace

```text
cabeza
   |
   v
[Nodo 1] ---> null

[Nodo 2] ---> [Nodo 3] ---> null
```

Al asignar `null` a `nodo1.siguiente`, el recorrido solamente muestra la primera atención.

Esto ocurre porque se pierde la conexión con el segundo nodo. Los otros nodos siguen existiendo, pero ya no podemos acceder a ellos desde la cabeza.

### Análisis de complejidad

| Operación | Complejidad |
|---|---|
| Crear un nodo | O(1) |
| Enlazar dos nodos conocidos | O(1) |
| Recorrer todos los nodos | O(n) |
| Calcular el costo total | O(n) |

### Resultados obtenidos

- Atenciones registradas: 3.
- Costo total: $275.000.
- Recorrido sin índices ni arreglos.
- Simulación correcta de pérdida de enlace.
- Ejecución sin errores.

### Aprendizaje

Una lista enlazada depende de las referencias entre sus nodos. Si modificamos incorrectamente una referencia, podemos perder el acceso a una parte de la cadena.

También aprendí a separar la definición de una clase de su utilización mediante `module.exports` y `require`.

---

## MiniReto 2: Lista enlazada

### Objetivo

Construir una lista enlazada que permita agregar elementos al inicio y al final sin necesidad de recorrer todos los nodos.

### Caso 1: Agregar al final de una lista vacía

Antes:

```text
cabeza = null
cola = null
tamanio = 0
```

Después:

```text
cabeza, cola → [A] → null

tamanio = 1
```

La cabeza y la cola apuntan al mismo nodo.

### Caso 2: Agregar al final de una lista con un nodo

Antes:

```text
cabeza, cola → [A] → null
```

Después:

```text
cabeza → [A] → [B] → null
                ↑
               cola

tamanio = 2
```

Se modifica la propiedad `siguiente` de la antigua cola y se actualiza la referencia de la cola.

### Caso 3: Agregar al final de una lista con varios nodos

Antes:

```text
cabeza → [A] → [B] → null
                ↑
               cola
```

Después:

```text
cabeza → [A] → [B] → [C] → null
                      ↑
                     cola

tamanio = 3
```

No es necesario recorrer toda la lista porque tenemos una referencia al último nodo.

### Caso 4: Agregar al inicio de una lista vacía

Antes:

```text
cabeza = null
cola = null
tamanio = 0
```

Después:

```text
cabeza, cola → [A] → null

tamanio = 1
```

Ambas referencias apuntan al nuevo nodo.

### Caso 5: Agregar al inicio de una lista con un nodo

Antes:

```text
cabeza, cola → [A] → null
```

Después:

```text
cabeza → [B] → [A] → null
                ↑
               cola

tamanio = 2
```

El nuevo nodo apunta a la antigua cabeza y después se actualiza la referencia de la cabeza.

### Caso 6: Agregar al inicio de una lista con varios nodos

Antes:

```text
cabeza → [B] → [A] → null
                ↑
               cola
```

Después:

```text
cabeza → [C] → [B] → [A] → null
                      ↑
                     cola

tamanio = 3
```

Se modifica la cabeza, pero la cola permanece igual.

### Funcionamiento de los callbacks

El método `recorrer(callback)` recibe una función como parámetro y la ejecuta por cada dato almacenado en la lista.

Esto permite reutilizar el recorrido para imprimir información, realizar cálculos o convertir los datos en un arreglo.

### Análisis de complejidad

| Método | Complejidad | Explicación |
|---|---|---|
| constructor | O(1) | Inicializa tres propiedades. |
| agregarAlFinal | O(1) | Accede directamente a la cola. |
| agregarAlInicio | O(1) | Accede directamente a la cabeza. |
| recorrer | O(n) | Visita todos los nodos, suponiendo un callback O(1). |
| aArreglo | O(n) | Agrega los datos de cada nodo a un arreglo. |
| estaVacia | O(1) | Consulta el tamaño. |
| obtenerTamanio | O(1) | Devuelve el tamaño almacenado. |

### Resultados de las pruebas

| Prueba | Resultado |
|---|---|
| Agregar al final de una lista vacía | OK |
| Agregar al final con un nodo | OK |
| Agregar al final con varios nodos | OK |
| Agregar al inicio de una lista vacía | OK |
| Agregar al inicio con un nodo | OK |
| Agregar al inicio con varios nodos | OK |
| Recorrido mediante callback | OK |

Todas las pruebas fueron superadas. Se comprobó que las referencias a la cabeza y a la cola, el tamaño y el orden de los nodos son correctos.

### Aprendizaje

Mantener referencias a la cabeza y a la cola permite insertar elementos en tiempo constante, independientemente de la cantidad de nodos existentes.

También aprendí que los callbacks permiten entregar una función como argumento de otra función, facilitando la reutilización del código.

---

## MiniReto 3 — Búsqueda, inserción y eliminación

### Diagramas previos a la implementación

En los tres ejemplos la lista pasa de tres nodos a dos.

| Nodo eliminado | Antes | Después | Referencias que cambian |
|---|---|---|---|
| Cabeza A | cabeza → A → B → C → null | cabeza → B → C → null | La cabeza pasa a B. La cola sigue en C. |
| Intermedio B | cabeza → A → B → C → null | cabeza → A → C → null | A.siguiente pasa a C. Los extremos se conservan. |
| Cola C | cabeza → A → B → C → null | cabeza → A → B → null | B.siguiente pasa a null y la cola pasa a B. |

Si se elimina el único nodo, cabeza y cola quedan en `null` y el tamaño baja a cero.

### Operaciones y complejidad

Cada condición recibe el dato del nodo. Se usa la primera coincidencia desde la cabeza. Los tiempos suponen una condición O(1).

| Método | Mejor caso | Peor caso | Resultado si no hay coincidencia |
|---|---|---|---|
| buscar | O(1) | O(n) | null |
| insertarDespuesDe | O(1) | O(n) | false, sin cambios |
| eliminar | O(1) | O(n) | null, sin cambios |

Buscar devuelve el dato encontrado. Insertar conserva el enlace al resto de la lista, devuelve true y actualiza la cola si corresponde. Eliminar devuelve el dato retirado. Solo una inserción o eliminación exitosa cambia el tamaño. Los tres métodos usan O(1) de espacio auxiliar.

En una lista simplemente enlazada la cola solo conoce su siguiente, que es `null`. Para eliminarla cuando hay varios nodos se necesita el penúltimo nodo. Se recorre desde la cabeza manteniendo las referencias anterior y actual. Cuando actual llega a la cola, anterior pasa a ser la nueva cola y su siguiente queda en `null`. Hallar el anterior cuesta O(n) y cambiar los enlaces cuesta O(1).

### Pruebas con `node pruebas/lista.js`

| Caso | Datos finales | Cabeza | Cola | Tamaño |
|---|---|---|---|---|
| Eliminar en vacío | [] | null | null | 0 |
| Eliminar el único nodo A | [] | null | null | 0 |
| Eliminar A de [A, B, C] | [B, C] | B | C | 2 |
| Eliminar C de [B, C] | [B] | B | B | 1 |
| Eliminar A de [B] | [B] | B | B | 1 |
| Insertar C después de B en [B] | [B, C] | B | C | 2 |

Los seis casos pasaron. Se verificaron el orden, el número real de nodos, los extremos y el enlace final a null. También se comprobó que al insertar y retirar un control entre dos vacunaciones se conserva la segunda y que buscar y eliminar seleccionan la primera coincidencia.

Se utilizó IA para preparar los diagramas, implementar los métodos, escribir y ejecutar las pruebas y documentar los resultados.

---

## MiniReto 4 — Registro clínico v0.1

Cada nombre identifica una lista en un Map. Al registrar una atención se crea la lista si hace falta y se agrega el dato al final. La carga sigue el orden cronológico de la tabla. El reporte suma los costos con `recorrer` y consulta el tamaño almacenado.

### Última vacunación

`buscar` devuelve la primera coincidencia. Para encontrar la vacunación más reciente, se recorre el historial y se agrega cada dato al inicio de una lista temporal. Así se puede aplicar `buscar` desde la atención más nueva sin índices ni cambios en el historial original. Se asume que el motivo de una vacuna contiene la palabra «vacunación». El proceso usa O(n) de tiempo y O(n) de espacio adicional por historial con n atenciones.

### Lista simplemente enlazada y arreglo de JavaScript

Se compara una lista con cabeza y cola con un arreglo denso de n datos. Se supone que evaluar la condición cuesta O(1). La tabla indica el peor caso salvo donde se señala el costo amortizado.

| Operación | Lista enlazada | Arreglo | Motivo |
|---|---|---|---|
| Agregar al final | O(1) | O(1) amortizado | La lista usa la cola. Un push que requiera ampliar el almacenamiento puede costar O(n). |
| Agregar al inicio | O(1) | O(n) | Cambiar la cabeza es constante. Unshift desplaza los elementos. |
| Acceder a la atención número k | O(k), hasta O(n) | O(1) | Desde la cabeza se siguen k − 1 enlaces. En el arreglo se accede por posición. |
| Buscar por condición | O(n) | O(n) | Puede ser necesario revisar todos los datos. |
| Eliminar la primera atención | O(1) | O(n) | La lista avanza la cabeza. Shift desplaza los elementos restantes en el modelo de arreglo denso. |

Si se elimina la primera coincidencia de una condición arbitraria, encontrarla puede costar O(n) en ambas estructuras.

### Resultados del reporte y las pruebas

| Mascota | Atenciones | Total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | sin registro |

Al ejecutar `node pruebas/registro.js` se verificaron el orden de fechas, los totales y el control de costo cero. En una prueba independiente de los datos del reporte se agregó a Lola un refuerzo del 12/06 y un control del 20/06. La búsqueda devolvió el refuerzo y preservó el orden del historial.

Se utilizó IA para implementar el registro y el reporte, preparar y ejecutar pruebas y documentar la comparación.

---

## MiniReto 5: Cola FIFO

### Objetivo

Implementar una cola basada en nodos para gestionar los turnos de la clínica veterinaria Patitas, respetando el orden de llegada de las mascotas.

### Estado inicial

```text
frente = null
final = null
cantidad = 0
```

### Encolar a Lola

```text
frente, final → [Lola] → null

cantidad = 1
```

El frente y el final apuntan al mismo nodo.

### Encolar a Toby

```text
frente → [Lola] → [Toby] → null
                    ↑
                   final

cantidad = 2
```

Se conecta el nuevo nodo con el último nodo existente y se actualiza la referencia `final`.

### Encolar a Mía

```text
frente → [Lola] → [Toby] → [Mía] → null
                             ↑
                            final

cantidad = 3
```

La referencia `frente` permanece igual y la referencia `final` apunta al nuevo nodo.

### Desencolar

Sale Lola porque fue la primera en llegar.

```text
frente → [Toby] → [Mía] → null
                    ↑
                   final

cantidad = 2
```

La referencia `frente` pasa al siguiente nodo. No es necesario recorrer la cola ni mover los demás elementos.

### Principio FIFO

FIFO significa First In, First Out, es decir, primero en entrar, primero en salir.

Esto permite respetar el orden de llegada de las mascotas y organizar los turnos de la recepción.

### Métodos implementados

| Método | Función |
|---|---|
| encolar | Agrega un elemento al final. |
| desencolar | Retira y devuelve el primer elemento. |
| verFrente | Consulta el primer elemento sin retirarlo. |
| estaVacia | Comprueba si existen elementos. |
| tamanio | Devuelve la cantidad de elementos. |

### Casos borde

- Desencolar una cola vacía devuelve `null`.
- Consultar el frente de una cola vacía devuelve `null`.
- Al insertar el primer nodo, frente y final apuntan al mismo objeto.
- Al retirar el último nodo, frente y final quedan en `null`.
- La cola puede reutilizarse después de quedar vacía.

### Resultados de las pruebas

| Prueba | Resultado |
|---|---|
| Cola vacía | OK |
| Inserción de cinco turnos | OK |
| Consulta del frente sin retirar elementos | OK |
| Orden FIFO | OK |
| Estado final de la cola | OK |
| Reutilización de la cola | OK |

Orden de llegada:

```text
Lola → Toby → Mía → Max → Luna
```

Orden de atención:

```text
Lola → Toby → Mía → Max → Luna
```

Todas las pruebas fueron superadas. Se comprobó que las mascotas fueron atendidas en el mismo orden en el que llegaron.

### Análisis de complejidad

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Encolar / push | O(1) | O(1) amortizado |
| Desencolar / shift | O(1) | O(n) |
| Ver frente | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |
| Verificar si está vacía | O(1) | O(1) |
| Insertar n elementos | O(n) | O(n) amortizado |
| Retirar todos los elementos | O(n) | O(n²) |

La cola enlazada permite retirar el primer nodo modificando la referencia `frente`. No necesita recorrer ni desplazar los demás elementos.

En un arreglo, `shift()` puede requerir el desplazamiento de los elementos restantes. Al repetir esta operación muchas veces, el trabajo aumenta de manera cuadrática en el modelo convencional.

Por otro lado, `push()` tiene una complejidad O(1) amortizada porque, aunque normalmente agrega elementos en tiempo constante, ocasionalmente puede necesitar ampliar el espacio de almacenamiento.

### Medición de rendimiento

Fecha: 1 de diciembre de 2026.

Entorno de pruebas:

- Sistema operativo: Fedora KDE.
- Entorno de ejecución: Node.js.
- Cantidad de turnos: 100.000.
- Herramienta de medición: `console.time` y `console.timeEnd`.

Se utilizaron los mismos 100.000 turnos para ambas estructuras.

| Operación | Tiempo obtenido |
|---|---:|
| Cola - Encolar | 6,798 ms |
| Cola - Desencolar | 1,544 ms |
| Array - Push | 3,332 ms |
| Array - Shift | 868,113 ms |
| Total cola enlazada | 8,342 ms |
| Total arreglo | 871,445 ms |

### Análisis de resultados

El arreglo fue aproximadamente 2,04 veces más rápido al insertar elementos.

Sin embargo, al retirar los elementos, la cola enlazada fue aproximadamente 562 veces más rápida.

Esto sucede porque la cola modifica directamente la referencia al siguiente nodo, mientras que `shift()` puede requerir el desplazamiento de los elementos restantes.

En esta medición se obtuvieron los siguientes resultados:

- La cola enlazada fue aproximadamente 104 veces más rápida en el proceso completo.
- El tiempo total se redujo aproximadamente un 99,04 %.
- La mayor diferencia de rendimiento se presentó durante la extracción de los elementos.

Los tiempos corresponden a una ejecución experimental y pueden variar según el hardware, las optimizaciones del motor de JavaScript y las condiciones del sistema.

### Conclusión

La cola enlazada es apropiada para gestionar los turnos de Patitas, debido a que las operaciones de entrada y salida tienen complejidad O(1).

No todas las estructuras de datos tienen el mismo rendimiento. Su utilidad depende de las operaciones que necesite realizar el sistema.

### Aprendizaje

Aprendí a implementar una cola desde cero reutilizando la clase Nodo y aplicando el principio FIFO.

También comprendí que Big O no representa directamente el tiempo de ejecución, sino cómo crece el trabajo de un algoritmo cuando aumenta la cantidad de datos.

Las pruebas de rendimiento permitieron observar de manera práctica la diferencia entre una operación de tiempo constante y una operación de tiempo lineal.

---

## MiniReto 6 — Pila de acciones

Cada operación reciente queda en el tope. Si se apilan llegada y atención en ese orden, primero se desapila atención y luego llegada. Apilar, desapilar, consultar el tope y consultar el tamaño cuestan O(1). Con n acciones se usan O(n) nodos. La pila vacía devuelve null al consultar o retirar.

## MiniReto 7 — Recepción

Se mantienen dos colas FIFO. Se toma el frente de urgencias y, si está vacío, el frente normal. Una urgencia no interrumpe una atención iniciada. Una secuencia continua de urgencias puede retrasar los turnos normales.

Cada acción guarda tipo, turno y minuto. Deshacer una atención retira su fila del reporte y devuelve el turno al frente de su cola. Deshacer una llegada retira el último nodo de su cola. Rehacer reaplica la acción con el minuto original. Una nueva acción descarta la pila de rehacer.

| Acción | Urgentes | Normales | Atendidos |
|---|---|---|---|
| Llegan Lola, Toby y luego Mía urgente | Mía | Lola, Toby | — |
| Atender | — | Lola, Toby | Mía |
| Deshacer | Mía | Lola, Toby | — |
| Rehacer | — | Lola, Toby | Mía |

Registrar y atender cuestan O(1) amortizado. Deshacer una llegada cuesta O(n) para localizar al penúltimo nodo. Deshacer una atención y rehacer cuestan O(1) amortizado. El historial de acciones ocupa O(n).

## MiniReto 8 — Reporte de espera v0.2

Simulación de ejemplo con un puesto de atención. La espera es el minuto de inicio menos el minuto de llegada. El reloj parte de cero. Los tiempos se eligieron para probar la prioridad y no representan datos reales.

| Mascota | Turno | Llegada | Inicio | Espera en minutos |
|---|---|---:|---:|---:|
| Mía | Urgente | 3 | 4 | 1 |
| Max | Urgente | 5 | 10 | 5 |
| Lola | Normal | 0 | 15 | 15 |
| Toby | Normal | 2 | 20 | 18 |
| Luna | Normal | 6 | 25 | 19 |

Se deshizo y se rehízo la atención de Max. Aparece una sola vez. Las cinco esperas suman 58 minutos. El promedio general es 11,6 minutos, el de urgencias es 3 y el de turnos normales es 17,33 aproximadamente. La espera máxima es 19. Construir el reporte requiere O(n) tiempo y O(n) espacio para las filas.

## Día 3 — Recursión v1.0

### Catálogo de servicios

El catálogo de ejemplo agrupa cinco servicios de la tabla clínica. Cada categoría contiene hijos. El caso base es un servicio sin hijos definidos, incluso si cuesta cero. Una categoría vacía devuelve cero servicios. El recorrido en profundidad visita las hojas de izquierda a derecha y devuelve el número de servicios. La búsqueda termina en la primera coincidencia. La suma incluye cada precio una vez.

Para n nodos y altura h, las tres operaciones toman O(n) tiempo en el peor caso y O(h) espacio de pila, con trabajo constante por visita y sin contar la impresión. La sangría aumenta con cada llamada anidada. El retorno de Cirugía aporta dos hojas al subtotal de Procedimientos.

### Lista enlazada

Al llegar a null, contar y sumar devuelven cero, buscar devuelve null y el recorrido inverso termina. Cada llamada recibe el siguiente nodo. En el retorno se suma el valor pendiente o se ejecuta el callback del recorrido inverso. Buscar puede terminar antes. Las cuatro operaciones cuestan O(n) tiempo y O(n) pila en el peor caso con callbacks constantes. La lista conserva sus enlaces. Para listas muy largas conviene usar los métodos iterativos porque la profundidad de la pila es limitada.

### Trazas obtenidas con node src/recursion.js

La suma de Lola baja tres niveles hasta null y vuelve con los subtotales 150000, 190000 y 275000. La traza del catálogo devuelve cantidades de servicios, no precios.

```text
Catálogo | Entradas y retornos de la pila de llamadas
entra Patitas
  entra Prevención
    entra Vacunación anual
    Precio COP 85000
    sale Vacunación anual = 1
    entra Control de peso
    Precio COP 40000
    sale Control de peso = 1
  sale Prevención = 2
  entra Procedimientos
    entra Limpieza dental
    Precio COP 150000
    sale Limpieza dental = 1
    entra Cirugía
      entra Esterilización
      Precio COP 280000
      sale Esterilización = 1
      entra Control posquirúrgico
      Precio COP 0
      sale Control posquirúrgico = 1
    sale Cirugía = 2
  sale Procedimientos = 3
sale Patitas = 5
Servicios: 5 | Suma de precios COP: 555000
Búsqueda: Esterilización

Historial de Lola | Suma recursiva de costos
entra 85000
  entra 40000
    entra 150000
      base null = 0
    sale 150000 + 0 = 150000
  sale 40000 + 150000 = 190000
sale 85000 + 190000 = 275000
Atenciones: 3 | Total COP: 275000
Control de peso: 15/03
Recorrido inverso
20/05 Limpieza dental
15/03 Control de peso
02/02 Vacunación anual
```

### Apoyo de IA

Se usó IA para desarrollar y comprobar la simulación, los ejemplos recursivos, las trazas y la documentación de los días 2 y 3. Los horarios y el catálogo se eligieron como ejemplos a partir del resumen semanal.
