const Recepcion = require("./Recepcion");

function simular() {
    const r = new Recepcion();
    r.registrarTurno("Lola", 0);
    r.registrarTurno("Toby", 2);
    r.registrarTurno("Mía", 3, true);
    r.atender(4);
    r.registrarTurno("Max", 5, true);
    r.registrarTurno("Luna", 6);
    r.atender(10);
    const pasos = ["Atendido: " + r.atendidos[1].mascota];
    pasos.push("Deshacer: vuelve " + r.deshacer().turno.mascota);
    pasos.push("Rehacer: se atiende a " + r.rehacer().turno.mascota);
    r.atender(15);
    r.atender(20);
    r.atender(25);
    return { pasos, atendidos: r.atendidos };
}

function resumen(filas) {
    let suma = 0;
    let maxima = 0;
    for (const fila of filas) {
        suma += fila.espera;
        maxima = Math.max(maxima, fila.espera);
    }
    return { cantidad: filas.length, promedio: filas.length ? suma / filas.length : 0, maxima };
}

if (require.main === module) {
    const { pasos, atendidos } = simular();
    console.log("Recepción v0.2 | Minutos desde la apertura");
    console.log(pasos.join("\n"));
    console.table(atendidos);
    console.table({
        General: resumen(atendidos),
        Urgentes: resumen(atendidos.filter(t => t.urgente)),
        Normales: resumen(atendidos.filter(t => !t.urgente))
    });
}
module.exports = { simular, resumen };
