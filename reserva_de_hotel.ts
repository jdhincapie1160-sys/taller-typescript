// --- INTERFACES ---
type TipoHabitacion = 'ECONOMICA' | 'ESTANDAR' | 'SUITE'; // [cite: 77]

interface Reserva {
    id: number;
    cliente: string;
    tipo: TipoHabitacion;
    noches: number;
    precioTotal: number;
    descuentoAplicado: number; // Porcentaje
}

// --- ESTADO INICIAL ---
let reservasHotel: Reserva[] = [];
let reservaId = 1;

const PRECIOS_BASE = {
    ECONOMICA: 80, // [cite: 78]
    ESTANDAR: 150, // [cite: 78]
    SUITE: 300     // [cite: 78]
};

// --- LÓGICA DE NEGOCIO ---
function calcularDescuento(noches: number): number {
    if (noches >= 11) return 0.15; // 15% [cite: 85]
    if (noches >= 6) return 0.10;  // 10% [cite: 84]
    if (noches >= 3) return 0.05;  // 5% [cite: 83]
    return 0;                      // 0% [cite: 82]
}

function crearReserva(cliente: string, tipo: TipoHabitacion, noches: number): void {
    if (noches <= 0) {
        console.error("Error: Las noches deben ser mayor a 0.");
        return;
    }

    const tarifa = PRECIOS_BASE[tipo];
    const descuento = calcularDescuento(noches); // [cite: 86]
    const precioTotal = (tarifa * noches) * (1 - descuento); // [cite: 89]

    const nuevaReserva: Reserva = {
        id: reservaId++,
        cliente,
        tipo,
        noches,
        precioTotal,
        descuentoAplicado: descuento * 100 // Guardar como porcentaje
    };

    reservasHotel.push(nuevaReserva); // [cite: 90]
    console.log(`Reserva exitosa para ${cliente}. Total: $${precioTotal.toFixed(2)} (${nuevaReserva.descuentoAplicado}% desc.)`);
}

function generarReporteHotel(): void {
    console.log("\n--- REPORTE DEL HOTEL ---");
    
    // Usar reduce() para calcular ingresos totales [cite: 97]
    const ingresosTotales = reservasHotel.reduce((acc, r) => acc + r.precioTotal, 0);
    
    // Usar map para transformar datos en algo legible [cite: 92]
    console.log("Detalle de Ocupación:");
    reservasHotel.map(r => 
        `Reserva #${r.id}: ${r.cliente} | ${r.tipo} | ${r.noches} noches | $${r.precioTotal.toFixed(2)}`
    ).forEach(detalle => console.log(detalle));

    // Usar filter para agrupar por tipo de habitación [cite: 96]
    const suites = reservasHotel.filter(r => r.tipo === 'SUITE').length;
    const estandar = reservasHotel.filter(r => r.tipo === 'ESTANDAR').length;
    
    console.log(`\nResumen:`);
    console.log(`Ingresos Totales: $${ingresosTotales.toFixed(2)}`); // [cite: 91]
    console.log(`Suites ocupadas: ${suites}`); // [cite: 91]
    console.log(`Estándar ocupadas: ${estandar}`);
}

// --- PRUEBAS ---
crearReserva("Juan Pérez", "ESTANDAR", 4);
crearReserva("María Gómez", "SUITE", 12);
crearReserva("Carlos Ruiz", "ECONOMICA", 1);
generarReporteHotel();