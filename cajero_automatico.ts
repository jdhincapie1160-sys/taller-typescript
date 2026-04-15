// 1. Interfaces
interface Transaccion {
    id: number; // Un identificador único [cite: 55]
    tipo: 'DEPOSITO' | 'RETIRO' | 'CONSULTA'; // Tipo de operación [cite: 56]
    monto: number; // El monto involucrado [cite: 57]
    fecha: Date; // La fecha y hora [cite: 58]
    saldoResultante: number; // El saldo resultante después de la operación [cite: 59]
}

interface CuentaBancaria {
    titular: string; // Nombre del titular [cite: 61]
    saldoActual: number; // Saldo actual [cite: 62]
    transacciones: Transaccion[]; // Un array de todas las transacciones [cite: 63]
}

// 2. Inicialización del estado
let miCuenta: CuentaBancaria = {
    titular: "Estudiante de Ingeniería",
    saldoActual: 0,
    transacciones: []
};

let contadorId = 1; // Para asignar IDs únicos a las transacciones [cite: 65]

// 3. Operaciones del Cajero

// Operación 1: CONSULTAR SALDO [cite: 37]
function consultarSaldo(cuenta: CuentaBancaria): void {
    console.log(`Saldo actual de ${cuenta.titular}: $${cuenta.saldoActual}`); // Mostrar el saldo actual [cite: 38]
    // NO modifica el saldo ni crea transacción [cite: 39]
}

// Operación 2: DEPOSITAR DINERO [cite: 40]
function depositarDinero(cuenta: CuentaBancaria, monto: number): void {
    if (monto <= 0) { // Validar que el monto sea positivo [cite: 43]
        console.error("Error: El monto a depositar debe ser mayor a 0.");
        return;
    }
    
    cuenta.saldoActual += monto; // Aumentar el saldo [cite: 41]
    
    const nuevaTransaccion: Transaccion = {
        id: contadorId++,
        tipo: 'DEPOSITO',
        monto: monto,
        fecha: new Date(),
        saldoResultante: cuenta.saldoActual
    };
    
    cuenta.transacciones.push(nuevaTransaccion); // Registrar la transacción [cite: 42]
    console.log(`Depósito exitoso. Nuevo saldo: $${cuenta.saldoActual}`);
}

// Operación 3: RETIRAR DINERO [cite: 44]
function retirarDinero(cuenta: CuentaBancaria, monto: number): void {
    if (monto > cuenta.saldoActual) { // RECHAZAR si hay fondos insuficientes [cite: 47]
        console.error("Error: Fondos insuficientes para realizar este retiro."); // Manejo de retiro mayor al saldo [cite: 69]
        return;
    }

    cuenta.saldoActual -= monto; // Disminuir el saldo [cite: 45]
    
    const nuevaTransaccion: Transaccion = {
        id: contadorId++,
        tipo: 'RETIRO',
        monto: monto,
        fecha: new Date(),
        saldoResultante: cuenta.saldoActual
    };
    
    cuenta.transacciones.push(nuevaTransaccion); // Registrar la transacción [cite: 46]
    console.log(`Retiro exitoso. Nuevo saldo: $${cuenta.saldoActual}`);
}

// Operación 4: ESTADO DE CUENTA [cite: 48]
function generarEstadoDeCuenta(cuenta: CuentaBancaria): void {
    console.log(`\n--- ESTADO DE CUENTA: ${cuenta.titular} ---`);
    
    // Usar map para formatear cada transacción [cite: 51, 67]
    const historialFormateado = cuenta.transacciones.map(t => {
        return `[${t.fecha.toLocaleString()}] ID: ${t.id} | ${t.tipo} | Monto: $${t.monto} | Saldo Posterior: $${t.saldoResultante}`; // Mostrar el saldo resultante después de cada transacción [cite: 50]
    });
    
    // Mostrar TODAS las transacciones [cite: 49]
    historialFormateado.forEach(t => console.log(t));

    // Usar filter() para separar depósitos y retiros [cite: 68]
    const depositos = cuenta.transacciones.filter(t => t.tipo === 'DEPOSITO');
    const retiros = cuenta.transacciones.filter(t => t.tipo === 'RETIRO');

    // Usar reduce() para calcular totales [cite: 27]
    const totalDepositado = depositos.reduce((acc, t) => acc + t.monto, 0); // Calcular estadísticas: total depositado [cite: 51]
    const totalRetirado = retiros.reduce((acc, t) => acc + t.monto, 0); // Calcular estadísticas: total retirado [cite: 51]

    console.log(`\n--- RESUMEN ---`);
    console.log(`Total Depositado: $${totalDepositado}`);
    console.log(`Total Retirado: $${totalRetirado}`);
    console.log(`Saldo Final: $${cuenta.saldoActual}`);
}

// --- PRUEBAS DEL SISTEMA ---
depositarDinero(miCuenta, 500);
depositarDinero(miCuenta, 1500);
retirarDinero(miCuenta, 300);
retirarDinero(miCuenta, 5000); // Esto debe fallar por fondos insuficientes
consultarSaldo(miCuenta);
generarEstadoDeCuenta(miCuenta);