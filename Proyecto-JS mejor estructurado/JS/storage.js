// --- VEHÍCULOS ACTIVOS ---
export function obtenerVehiculos() {
    const vehiculosLocalStorage = localStorage.getItem("parqueo_vehiculos");
    return vehiculosLocalStorage ? JSON.parse(vehiculosLocalStorage) : [];
}

export function guardarVehiculo(vehiculo) {
    const lista = obtenerVehiculos();
    const existe = lista.some(v => v.placa === vehiculo.placa);
    if (existe) {
        alert("Este vehículo ya se encuentra registrado en el parqueo.");
        return false; // Retornamos falso si ya existe para detener el flujo
    }
    lista.push(vehiculo);
    localStorage.setItem("parqueo_vehiculos", JSON.stringify(lista));
    return true;
}

export function actualizarVehiculosActivos(nuevaLista) {
    localStorage.setItem("parqueo_vehiculos", JSON.stringify(nuevaLista));
}

// --- PAGOS PENDIENTES ---
export function obtenerPagosPendientes() {
    const pagosLocalStorage = localStorage.getItem("pagos_pendientes");
    return pagosLocalStorage ? JSON.parse(pagosLocalStorage) : [];
}

export function guardarListaPagos(nuevaLista) {
    localStorage.setItem("pagos_pendientes", JSON.stringify(nuevaLista));
}