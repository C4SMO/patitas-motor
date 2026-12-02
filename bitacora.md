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
