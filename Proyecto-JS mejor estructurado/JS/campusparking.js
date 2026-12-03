import { obtenerDatosVehiculoPorPlaca, calcularTotalCobro } from './tarifas.js';
import { 
    obtenerVehiculos, 
    guardarVehiculo, 
    actualizarVehiculosActivos, 
    obtenerPagosPendientes, 
    guardarListaPagos 
} from './storage.js';

document.addEventListener("DOMContentLoaded", () => {
    const placaInput = document.getElementById("placa");
    const propietarioInput = document.getElementById("propietario");
    const btnRegistrar = document.getElementById("btn-registrar");
    const countSpan = document.getElementById("count");
    
    const listaVehiculos = document.getElementById("lista-vehiculos");
    const listaPagosPendientes = document.getElementById("lista-pagos-pendientes");
    
    const CAPACIDAD_MAXIMA = 45;

    actualizarVistas();

    btnRegistrar.addEventListener("click", () => {
        const placa = placaInput.value.trim().toUpperCase();
        const propietario = propietarioInput.value.trim();

        if (placa === "" || propietario === "") {
            alert("Por favor, rellene todos los campos.");
            return;
        }

        const infoVehiculo = obtenerDatosVehiculoPorPlaca(placa);
        const tiempoEntradaRaw = Date.now(); 

        const nuevoVehiculo = {
            placa: placa,
            propietario: propietario,
            entradaRaw: tiempoEntradaRaw,
            tipo: infoVehiculo.tipo,
            tarifa: infoVehiculo.tarifaPorHora 
        };

        if (guardarVehiculo(nuevoVehiculo)) {
            document.getElementById("form-registro").reset();
            actualizarVistas(); 
        }
    });

    function registrarPagoPendiente(vehiculoALiquidar) {
        const listaPagos = obtenerPagosPendientes();
        const tiempoSalidaRaw = Date.now();
        
        const diferenciaMilisegundos = tiempoSalidaRaw - vehiculoALiquidar.entradaRaw;
        const calculo = calcularTotalCobro(vehiculoALiquidar.tarifa, diferenciaMilisegundos);

        const registroPago = {
            id: tiempoSalidaRaw, 
            placa: vehiculoALiquidar.placa,
            propietario: vehiculoALiquidar.propietario,
            entradaRaw: vehiculoALiquidar.entradaRaw,
            salidaRaw: tiempoSalidaRaw,
            tiempoEstadia: calculo.minutosACobrar, 
            total: calculo.total,  
            estado: "Pendiente"
        };

        listaPagos.push(registroPago);
        guardarListaPagos(listaPagos);
    }

    function formatearHora(timestamp) {
        return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function actualizarVistas() {
        const activos = obtenerVehiculos();
        const pendientes = obtenerPagosPendientes();
        let totalRecaudado = 0;

        listaVehiculos.innerHTML = "";
        activos.forEach((vehiculo) => {
            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${vehiculo.placa} <small style="color: #888;">(${vehiculo.tipo || 'P'})</small></td>
                <td>${vehiculo.propietario}</td>
                <td>${formatearHora(vehiculo.entradaRaw)}</td>
                <td>
                    <button class="btn-eliminar" data-placa="${vehiculo.placa}">Dar Salida</button>
                </td>
            `;
            listaVehiculos.appendChild(fila);
        });

        listaPagosPendientes.innerHTML = "";
        pendientes.forEach((pago) => {
            const fila = document.createElement("tr");
            const esPagado = pago.estado === "Pagado";
            const colorEstado = esPagado ? "#2ecc71" : "#ff4a4a"; 
            
            if (esPagado) {
                totalRecaudado += parseFloat(pago.total);
            }

            const botonAccion = esPagado 
                ? `<span>✓ Completado</span>` 
                : `<button class="btn-cobrar" style="background-color: #2ecc71; color: white; border: none; padding: 4px 8px; cursor: pointer;" data-id="${pago.id}">Cobrar</button>`;

            fila.innerHTML = `
                <td><strong>${pago.placa}</strong></td>
                <td>${pago.propietario}</td>
                <td>${formatearHora(pago.entradaRaw)}</td>
                <td>${formatearHora(pago.salidaRaw)}</td>
                <td>${pago.tiempoEstadia} min</td>
                <td><strong>Q ${pago.total}</strong></td>
                <td><span class="status-badge" style="color: ${colorEstado}; font-weight: bold;">${pago.estado}</span></td>
                <td>${botonAccion}</td>
            `;
            listaPagosPendientes.appendChild(fila);
        });

        if (pendientes.length > 0) {
            const filaTotal = document.createElement("tr");
            filaTotal.style.backgroundColor = "rgba(46, 204, 113, 0.15)"; 
            filaTotal.style.fontWeight = "bold";
            
            filaTotal.innerHTML = `
                <td colspan="5" style="text-align: right; padding-right: 15px;">TOTAL RECAUDADO:</td>
                <td style="color: #2ecc71; font-size: 1.1em;">Q ${totalRecaudado.toFixed(2)}</td>
                <td colspan="2"></td>
            `;
            listaPagosPendientes.appendChild(filaTotal);
        }

        countSpan.textContent = CAPACIDAD_MAXIMA - activos.length;
    }

    
    document.body.addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('btn-eliminar')) {
            const placa = e.target.getAttribute('data-placa');
            let listaActivos = obtenerVehiculos();
            const vehiculoSaliendo = listaActivos.find(v => v.placa === placa);

            if (vehiculoSaliendo) {
                registrarPagoPendiente(vehiculoSaliendo);
                listaActivos = listaActivos.filter(v => v.placa !== placa);
                actualizarVehiculosActivos(listaActivos);
                actualizarVistas();
            }
        }

        // Evento para Cobrar Historial
        if (e.target && e.target.classList.contains('btn-cobrar')) {
            const idTransaccion = parseInt(e.target.getAttribute('data-id'));
            let listaPendientes = obtenerPagosPendientes();
            const registro = listaPendientes.find(pago => pago.id === idTransaccion);
            
            if (registro) {
                registro.estado = "Pagado";
                guardarListaPagos(listaPendientes);
                actualizarVistas();
            }
        }
    });
});
