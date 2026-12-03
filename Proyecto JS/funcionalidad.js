let vehiculos = [];
const CAPACIDAD_MAXIMA = 45;const dom = {
    formRegistro: document.getElementById('form-registro'),
    formEdicion: document.getElementById('form-edicion'),
    listaVehiculos: document.getElementById('lista-vehiculos'),
    contadorEspacios: document.getElementById('count'),
    // Botones
    btnRegistrar: document.getElementById('btn-registrar'),
    btnActualizar: document.getElementById('btn-actualizar'),
    btnLogout: document.getElementById('btn-logout')
};
const registrarVehiculo = () => {
    const placa = document.getElementById('placa').value;
    const propietario = document.getElementById('propietario').value;

    if (!placa || !propietario) return alert("Completa todos los campos");

    const nuevoVehiculo = {
        placa: placa.toUpperCase(),
        propietario: propietario,
        horaEntrada: new Date().toLocaleTimeString()
    };
    vehiculos.push(nuevoVehiculo);
    actualizarInterfaz();
    dom.formRegistro.reset();
};const actualizarVehiculo = () => {
    const placaBusqueda = document.getElementById('edit-placa-busqueda').value.toUpperCase();
    const nuevoNombre = document.getElementById('edit-nombre').value;

    const indice = vehiculos.findIndex(v => v.placa === placaBusqueda);

    if (indice !== -1) {
        vehiculos[indice].propietario = nuevoNombre || vehiculos[indice].propietario;
        actualizarInterfaz();
        dom.formEdicion.reset();
        alert("Registro actualizado con éxito");
    } else {
        alert("Placa no encontrada");
    }
};
const eliminarVehiculo = (placa) => {
    vehiculos = vehiculos.filter(v => v.placa !== placa);
    actualizarInterfaz();const actualizarInterfaz = () => {
    // Actualizar Tabla
    dom.listaVehiculos.innerHTML = '';
    vehiculos.forEach(v => {
        const row = `
            <tr>
                <td>${v.placa}</td>
                <td>${v.propietario}</td>
                <td>${v.horaEntrada}</td>
                <td>
                    <button onclick="eliminarVehiculo('${v.placa}')" class="btn-delete">Salida</button>
                </td>
            </tr>
        `;
        dom.listaVehiculos.innerHTML += row;
    });    const disponibles = CAPACIDAD_MAXIMA - vehiculos.length;
    dom.contadorEspacios.textContent = disponibles;
};dom.btnRegistrar.addEventListener('click', registrarVehiculo);

dom.btnActualizar.addEventListener('click', actualizarVehiculo);

dom.btnLogout.addEventListener('click', () => {
    if(confirm("¿Deseas cerrar sesión?")) {
        window.location.href = 'login.html';
    }
})}