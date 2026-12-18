const RegistroClinico = require("./RegistroClinico");

function cargarDatos() {
    const registro = new RegistroClinico();
    const datos = [
        ["Lola", "02/02", "Vacunación anual", "Dra. Ríos", 85000],
        ["Lola", "15/03", "Control de peso", "Dr. Gómez", 40000],
        ["Lola", "20/05", "Limpieza dental", "Dra. Ríos", 150000],
        ["Toby", "10/01", "Consulta por cojera", "Dr. Gómez", 60000],
        ["Toby", "12/01", "Radiografía de pata", "Dr. Gómez", 120000],
        ["Toby", "05/04", "Vacunación anual", "Dra. Ríos", 85000],
        ["Mía", "18/02", "Esterilización", "Dra. Ríos", 280000],
        ["Mía", "25/02", "Control posquirúrgico", "Dra. Ríos", 0]
    ];

    for (const [mascota, fecha, motivo, veterinario, costo] of datos) {
        registro.registrarAtencion(mascota, { fecha, motivo, veterinario, costo });
    }
    return registro;
}

function pesos(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

function generarReporte(registro) {
    const especies = new Map([["Lola", "gata"], ["Toby", "perro"], ["Mía", "gata"]]);
    const lineas = ["PATITAS v0.1 | Historiales clínicos"];

    for (const [mascota, historial] of registro.historiales) {
        const especie = especies.get(mascota);
        lineas.push("", especie ? mascota + " (" + especie + ")" : mascota);
        let total = 0;
        historial.recorrer(atencion => {
            const { fecha, motivo, veterinario, costo } = atencion;
            lineas.push([fecha, motivo, veterinario, pesos(costo)].join(" | "));
            total += costo;
        });

        const vacuna = registro.ultimaVacunacion(mascota);
        lineas.push("Atenciones: " + historial.obtenerTamanio() + " | Total: " + pesos(total));
        lineas.push("Última vacunación: " + (vacuna ? vacuna.fecha : "sin registro"));
    }
    return lineas.join("\n");
}

if (require.main === module) {
    console.log(generarReporte(cargarDatos()));
}

module.exports = { cargarDatos, generarReporte };
