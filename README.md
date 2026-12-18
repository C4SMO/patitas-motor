# Patitas Motor v1.0

Semana 2 de Algoritmia 2 · [Repositorio en GitHub](https://github.com/C4SMO/patitas-motor)

Desde la carpeta que contiene `package.json`, usa `npm start` para ejecutar los tres días en orden o `npm test` para correr las pruebas. No hace falta instalar dependencias.

| Día | Ejecución individual | Resultado |
|---|---|---|
| 1 · v0.1 | `node src/reporte.js` | Historiales, totales y vacunas |
| 2 · v0.2 | `node src/simulacion.js` | Turnos, deshacer y rehacer, esperas por prioridad |
| 3 · v1.0 | `node src/recursion.js` | Catálogo, operaciones sobre la lista y trazas |

La [bitácora](bitacora.md) incluye los diagramas, la comparación con arreglos, las complejidades, los resultados y el uso de IA.

## Día 1 · Historiales v0.1

Motor en JavaScript para consultar las atenciones veterinarias de Lola, Toby y Mía. Cada mascota tiene una lista independiente. El reporte muestra las atenciones en orden de registro, el costo total y la fecha de la última vacunación.

### Ejecución

Se necesita Node.js con soporte para CommonJS y node:assert/strict. Se probó con Node.js 24. No se requieren paquetes externos. Desde la raíz del proyecto, ejecuta el reporte con el siguiente comando.

```bash
node src/reporte.js
```

| Mascota | Atenciones | Total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | sin registro |

El control de Mía cuesta $0 y cuenta como una atención. Los datos son de ejemplo y se cargan en memoria en cada ejecución.

### Estructuras

- `Nodo` guarda un dato y el enlace al siguiente nodo.
- `ListaEnlazada` mantiene cabeza, cola y tamaño. Permite recorrer, buscar, insertar y eliminar atenciones.
- `RegistroClinico` usa un Map con el nombre como clave y una ListaEnlazada como valor. Se asumen nombres únicos y atenciones cargadas de la más antigua a la más reciente. Las fechas se muestran en formato día/mes. El motor no ordena fechas automáticamente.
- `Cola` gestiona turnos por orden de llegada en el ejercicio de recepción del MiniReto 5.

### Pruebas

```bash
npm test
```

Para revisar únicamente el registro clínico, ejecuta `node pruebas/registro.js`. La medición de rendimiento de la cola se ejecuta por separado con `node pruebas/rendimientoCola.js`. Consulta los diagramas y las complejidades en [bitacora.md](bitacora.md).

## Día 2 · Recepción v0.2

Ejecuta `node src/simulacion.js` para ver las dos colas FIFO, la prioridad de urgencias, las dos pilas de deshacer y rehacer y el reporte de espera en minutos. Los horarios son de ejemplo.

La espera se mide desde la llegada hasta el inicio de la atención. Las urgencias tienen prioridad y dentro de cada cola se conserva el orden de llegada. En la simulación se atienden cinco mascotas con un promedio de 11,6 minutos. Deshacer y rehacer el turno de Max conserva su tiempo original.

## Día 3 · Recursión v1.0

El catálogo de ejemplo contiene categorías y servicios. El recorrido en profundidad cuenta cinco servicios y la suma de sus precios da $555.000. La lista de Lola se usa para contar, buscar, sumar y recorrer en orden inverso. Cada nivel de sangría en la traza representa una llamada anidada. La suma de la lista devuelve $275.000.
