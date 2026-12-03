export function obtenerDatosVehiculoPorPlaca(placa) {
    const primeraLetra = placa.trim().charAt(0).toUpperCase();
    let tipo = "Desconocido";
    let tarifaPorHora = 20; 
    if (primeraLetra !== 'M' && primeraLetra !== 'P' && primeraLetra !== 'C' ){
        alert ("tipo de vehiculo no coincide")
        return
    }
    switch (primeraLetra) {
        case 'M':
            tipo = "Motocicleta";
            tarifaPorHora = 15; 
            break;
        case 'P':
            tipo = "Particular";
            tarifaPorHora = 20; 
            break;
        case 'C':
            tipo = "Comercial";
            tarifaPorHora = 40; 
            break;
        default:
            tipo = "Particular"; 
            tarifaPorHora = 20;
            break;
    }
    return { tipo, tarifaPorHora };
}


export function calcularTotalCobro(tarifaPorHora, diferenciaMilisegundos) {

    const minutosTotales = Math.ceil(diferenciaMilisegundos / (1000 * 60));
    const minutosACobrar = minutosTotales > 0 ? minutosTotales : 1;


    const totalCobro = (tarifaPorHora / 60) * minutosACobrar;

    return {
        minutosACobrar,
        total: totalCobro.toFixed(2)
    };
}