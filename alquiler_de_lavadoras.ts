// --- INTERFACES ---
interface Lavadora {
    id: number;
    modelo: string;
    disponible: boolean;
}

interface Alquiler {
    id: number;
    idLavadora: number;
    horas: number;
    precioTotal: number;
}

// --- ESTADO INICIAL ---
let inventarioLavadoras: Lavadora[] = [
    { id: 1, modelo: "LG Pro 1", disponible: true },
    { id: 2, modelo: "Samsung Eco", disponible: true },
    { id: 3, modelo: "Whirlpool X", disponible: true }
];
let alquileres: Alquiler[] = [];
let alquilerId = 1;
const PRECIO_HORA = 2; // [cite: 107]

// --- LÓGICA ---
function calcularDescuentoLavadora(horas: number): number {
    if (horas >= 9) return 0.30; // [cite: 111]
    if (horas >= 5) return 0.20; // [cite: 110]
    if (horas >= 3) return 0.10; // [cite: 109]
    return 0; // [cite: 108]
}

function alquilarLavadora(horas: number): void {
    // filter() para encontrar la primera disponible [cite: 120]
    const lavadorasDisponibles = inventarioLavadoras.filter(l => l.disponible);
    
    if (lavadorasDisponibles.length === 0) {
        console.error("No hay lavadoras disponibles en este momento.");
        return;
    }

    const lavadoraAsignada = lavadorasDisponibles[0];
    lavadoraAsignada.disponible = false; // Marcar NO disponible [cite: 114]

    const descuento = calcularDescuentoLavadora(horas); // [cite: 115]
    const total = (PRECIO_HORA * horas) * (1 - descuento); // [cite: 115]

    const nuevoAlquiler: Alquiler = {
        id: alquilerId++,
        idLavadora: lavadoraAsignada.id,
        horas,
        precioTotal: total
    };

    alquileres.push(nuevoAlquiler); // [cite: 116]
    console.log(`Lavadora #${lavadoraAsignada.id} alquilada por ${horas}h. Total: $${total.toFixed(2)}`); // [cite: 113]
}

function devolverLavadora(idLavadora: number): void {
    const lavadora = inventarioLavadoras.find(l => l.id === idLavadora);
    if (lavadora && !lavadora.disponible) {
        lavadora.disponible = true; // Marcar disponible de nuevo [cite: 117]
        console.log(`Lavadora #${idLavadora} devuelta y lista para usar.`);
    }
}

function reporteLavadoras(): void {
    const recaudado = alquileres.reduce((acc, alq) => acc + alq.precioTotal, 0); // [cite: 121]
    const disponibles = inventarioLavadoras.filter(l => l.disponible).length; // [cite: 118]

    console.log("\n--- REPORTE LAVADORAS ---");
    console.log(`Dinero recaudado: $${recaudado.toFixed(2)}`); // [cite: 118]
    console.log(`Lavadoras disponibles actualmente: ${disponibles}`); // [cite: 118]
}

// --- PRUEBAS ---
alquilarLavadora(4);
alquilarLavadora(10);
alquilarLavadora(2);
alquilarLavadora(5); // Fallará, solo hay 3
devolverLavadora(1);
reporteLavadoras();