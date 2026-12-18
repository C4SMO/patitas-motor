# Patitas Motor v0.2

Motor en JavaScript para consultar las atenciones veterinarias de Lola, Toby y Mía. Cada mascota tiene una lista independiente. El reporte muestra las atenciones en orden de registro, el costo total y la fecha de la última vacunación.

## Ejecución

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

## Estructuras

- `Nodo` guarda un dato y el enlace al siguiente nodo.
- `ListaEnlazada` mantiene cabeza, cola y tamaño. Permite recorrer, buscar, insertar y eliminar atenciones.
- `RegistroClinico` usa un Map con el nombre como clave y una ListaEnlazada como valor. Se asumen nombres únicos y atenciones cargadas de la más antigua a la más reciente. Las fechas se muestran en formato día/mes. El motor no ordena fechas automáticamente.
- `Cola` gestiona turnos por orden de llegada en el ejercicio de recepción del MiniReto 5.

## Pruebas

```bash
npm test
```

Para revisar únicamente el registro clínico, ejecuta `node pruebas/registro.js`. La medición de rendimiento de la cola se ejecuta por separado con `node pruebas/rendimientoCola.js`. Consulta los diagramas y las complejidades en [bitacora.md](bitacora.md).

## Día 2 · Recepción v0.2

Ejecuta `node src/simulacion.js` para ver las dos colas FIFO, la prioridad de urgencias, las dos pilas de deshacer y rehacer y el reporte de espera en minutos. Los horarios son de ejemplo.
