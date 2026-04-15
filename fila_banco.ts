// --- INTERFACES ---
type EstadoCliente = 'esperando' | 'atendido'; // [cite: 132, 133]

interface ClienteBanco {
    turno: number;
    estado: EstadoCliente;
    horaLlegada: number; // Guardaremos el timestamp (ms)
    horaAtencion?: number;
    horaSalida?: number;
}

// --- ESTADO INICIAL ---
let filaBanco: ClienteBanco[] = [];
let turnoActual = 1; // [cite: 139]

// --- LÓGICA ---
function llegarAlBanco(): void {
    const nuevoCliente: ClienteBanco = {
        turno: turnoActual++, // [cite: 132]
        estado: 'esperando', // [cite: 132]
        horaLlegada: Date.now() // Captura el momento exacto
    };
    filaBanco.push(nuevoCliente);
    console.log(`Llegó cliente. Turno asignado: ${nuevoCliente.turno}`); // [cite: 132]
}

function atenderCliente(tiempoProcesoSimuladoMs: number): void {
    // filter() para obtener los que están esperando y el primer elemento [cite: 140]
    const clientesEsperando = filaBanco.filter(c => c.estado === 'esperando');
    
    if (clientesEsperando.length === 0) {
        console.log("No hay clientes en espera.");
        return;
    }

    const clienteAAtender = clientesEsperando[0]; // FIFO: El primero [cite: 133, 140]
    
    clienteAAtender.estado = 'atendido'; // [cite: 133]
    clienteAAtender.horaAtencion = Date.now();
    
    // Simulamos que pasó un tiempo en ser atendido (sumando ms artificialmente para el ejercicio)
    clienteAAtender.horaSalida = clienteAAtender.horaAtencion + tiempoProcesoSimuladoMs; 
    
    console.log(`Cliente con turno ${clienteAAtender.turno} ha sido atendido.`); // [cite: 133]
}

function estadisticasBanco(): void {
    const enEspera = filaBanco.filter(c => c.estado === 'esperando').length; // [cite: 136]
    const atendidos = filaBanco.filter(c => c.estado === 'atendido'); // [cite: 137]

    let esperaTotal = 0;
    let atencionTotal = 0;

    if (atendidos.length > 0) {
        // reduce() para sacar promedios [cite: 137, 142]
        esperaTotal = atendidos.reduce((acc, c) => acc + (c.horaAtencion! - c.horaLlegada), 0); // [cite: 134]
        atencionTotal = atendidos.reduce((acc, c) => acc + (c.horaSalida! - c.horaAtencion!), 0); // [cite: 135]
    }

    const promEspera = atendidos.length ? (esperaTotal / atendidos.length) : 0;
    const promAtencion = atendidos.length ? (atencionTotal / atendidos.length) : 0;

    console.log("\n--- ESTADÍSTICAS DEL BANCO ---");
    console.log(`Personas en espera: ${enEspera}`); // [cite: 136]
    console.log(`Promedio de espera (ms): ${promEspera.toFixed(2)}`); // [cite: 136]
    console.log(`Tiempo promedio de atención (ms): ${promAtencion.toFixed(2)}`); // [cite: 136]
}

// --- PRUEBAS ---
llegarAlBanco();
llegarAlBanco();
// Simulamos que el primer cliente tardó 5000ms (5 seg) en ser atendido
setTimeout(() => {
    atenderCliente(5000);
    estadisticasBanco();
}, 100);