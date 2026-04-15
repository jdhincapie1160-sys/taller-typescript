// --- INTERFACES ---
interface Pelicula {
    id: number;
    titulo: string; // [cite: 154]
    horarios: string[]; // [cite: 154]
}

type TipoBoleta = 'Adulto' | 'Estudiante' | 'Niño'; // [cite: 157, 158, 159]

interface Venta {
    peliculaId: number;
    horario: string;
    cantidad: number;
    totalPagado: number;
}

// --- ESTADO INICIAL ---
const CAPACIDAD_SALA = 100; // [cite: 155]
const PRECIOS_CINE: Record<TipoBoleta, number> = {
    'Adulto': 10, // [cite: 157]
    'Estudiante': 7, // [cite: 158]
    'Niño': 5 // [cite: 159]
};

const peliculasDisponibles: Pelicula[] = [ // [cite: 153]
    { id: 1, titulo: "Matrix 5", horarios: ["14:00", "18:00", "21:00"] },
    { id: 2, titulo: "Interestelar (Re-estreno)", horarios: ["15:00", "20:00"] },
    { id: 3, titulo: "Toy Story 6", horarios: ["10:00", "13:00", "16:00"] }
];

let registroVentas: Venta[] = [];

// --- LÓGICA ---
function venderBoletas(idPelicula: number, horario: string, tipo: TipoBoleta, cantidad: number): void { // [cite: 161]
    // 1. Validar película [cite: 162]
    const pelicula = peliculasDisponibles.find(p => p.id === idPelicula); // [cite: 170]
    if (!pelicula) return console.error("Error: Película no encontrada.");

    // 2. Validar horario [cite: 163]
    if (!pelicula.horarios.includes(horario)) return console.error("Error: Horario no disponible para esta película."); // [cite: 171]

    // 3. Contar boletas vendidas para ese horario específico [cite: 164, 172]
    const ventasHorario = registroVentas.filter(v => v.peliculaId === idPelicula && v.horario === horario);
    const boletasVendidas = ventasHorario.reduce((acc, v) => acc + v.cantidad, 0);

    // 4. Validar asientos [cite: 165]
    if ((boletasVendidas + cantidad) > CAPACIDAD_SALA) return console.error(`Error: Solo quedan ${CAPACIDAD_SALA - boletasVendidas} asientos disponibles.`);

    // 5. Calcular y registrar [cite: 166, 167]
    const total = PRECIOS_CINE[tipo] * cantidad;
    registroVentas.push({ peliculaId: idPelicula, horario, cantidad, totalPagado: total }); // [cite: 167]
    
    console.log(`Venta exitosa: ${cantidad} boletas para ${pelicula.titulo} a las ${horario}. Total: $${total}`);
}

function reportesCine(): void {
    // Ingresos totales [cite: 168]
    const ingresosTotales = registroVentas.reduce((acc, v) => acc + v.totalPagado, 0);
    console.log("\n--- REPORTES DE CINE ---");
    console.log(`Ingresos Totales: $${ingresosTotales}`); // [cite: 168]

    // Ocupación por película y películas populares (>70%) [cite: 168]
    peliculasDisponibles.forEach(pelicula => {
        const ventasPelicula = registroVentas.filter(v => v.peliculaId === pelicula.id);
        const totalBoletas = ventasPelicula.reduce((acc, v) => acc + v.cantidad, 0);
        
        // Capacidad total de la película (salas de 100 * cantidad de horarios)
        const capacidadTotalPelicula = CAPACIDAD_SALA * pelicula.horarios.length;
        const ocupacionPorcentaje = (totalBoletas / capacidadTotalPelicula) * 100; // [cite: 174]

        console.log(`- ${pelicula.titulo}: Ocupación ${ocupacionPorcentaje.toFixed(1)}% (${totalBoletas} vendidas)`);

        if (ocupacionPorcentaje >= 70) { // [cite: 168, 175]
            console.log(`  🌟 ¡Película Popular!`);
        }
    });
}

// --- PRUEBAS ---
venderBoletas(1, "18:00", 'Adulto', 2);
venderBoletas(1, "18:00", 'Estudiante', 5);
// Forzamos una película a ser popular (vender más de 140 de 200 posibles en total para la peli 2)
venderBoletas(2, "15:00", 'Adulto', 90); 
venderBoletas(2, "20:00", 'Adulto', 60);
reportesCine();