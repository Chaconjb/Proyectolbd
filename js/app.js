// Cargar datos al iniciar la página

document.addEventListener("DOMContentLoaded", function() {
    // Si estamos en la página de clientes, cargamos la lista
    if(document.getElementById("tablaClientes")) {
        mostrarClientes();
    }
    // Cargar empleados
    if(document.getElementById("tablaEmpleados")) {
        mostrarEmpleados();
    }
    // Cargar servicios
    if(document.getElementById("tablaServicios")) {
        mostrarServicios();
    }
    // Cargar citas
    if(document.getElementById("tablaCitas")) {
        mostrarCitas();
    }
});

function guardarCliente() {
    const nombre = document.getElementById("c_nombre").value;
    const apellido = ""; // El formulario no tiene campo de apellido, lo dejamos vacío
    const telefono = document.getElementById("c_tel").value;
    const correo = document.getElementById("c_correo").value;

    const datos = { 
        nombre: nombre, 
        apellido: apellido,
        telefono: telefono, 
        correo: correo 
    };

    // Petición POST para guardar datos
    fetch('php/api_clientes.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje); 
        if(data.mensaje.includes("Exito")) {
            document.getElementById("c_nombre").value = "";
            document.getElementById("c_tel").value = "";
            document.getElementById("c_correo").value = "";
            mostrarClientes(); 
        }
    })
    .catch(error => console.error('Error de conexión:', error));
    
    // Evita el envío tradicional del formulario
    return false; 
}

function mostrarClientes() {
    const tabla = document.getElementById("tablaClientes");
    tabla.innerHTML = '<tr><td colspan="4">Cargando datos...</td></tr>';
    
    // Petición GET para obtener la lista
    fetch('php/api_clientes.php')
    .then(response => response.json())
    .then(data => {
        tabla.innerHTML = "";
        
        if (data.length === 0) {
             tabla.innerHTML = '<tr><td colspan="4">No hay clientes registrados.</td></tr>';
             return;
        }

        data.forEach(c => {
            tabla.innerHTML += `
                <tr>
                    <td>${c.ID_CLIENTE}</td>
                    <td>${c.NOMBRE} ${c.APELLIDO || ''}</td>
                    <td>${c.TELEFONO}</td>
                    <td>${c.CORREO}</td>
                </tr>
            `;
        });
    })
    .catch(error => {
        tabla.innerHTML = '<tr><td colspan="4">Error al conectar con la base de datos. Verifique PHP/Oracle.</td></tr>';
        console.error('Error cargando clientes:', error);
    });
}

// =======================================================
// FUNCIONES CONECTADAS A ORACLE/PHP - COMPLETADAS
// =======================================================
// Todas las funciones están conectadas a su respectiva API
// de BackEnd usando fetch() y Stored Procedures en Oracle.


function guardarEmpleado() {
    const nombre = document.getElementById("e_nombre").value;
    const rol = document.getElementById("e_rol").value;
    const telefono = document.getElementById("e_tel").value;

    const datos = { 
        nombre: nombre, 
        rol: rol,
        telefono: telefono
    };

    // Petición POST para guardar datos
    fetch('php/api_empleados.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje); 
        if(data.mensaje.includes("Exito")) {
            document.getElementById("e_nombre").value = "";
            document.getElementById("e_rol").value = "";
            document.getElementById("e_tel").value = "";
            mostrarEmpleados(); 
        }
    })
    .catch(error => console.error('Error de conexión:', error));
    
    return false; 
}

function mostrarEmpleados() {
    const tabla = document.getElementById("tablaEmpleados");
    tabla.innerHTML = '<tr><td colspan="4">Cargando datos...</td></tr>';
    
    // Petición GET para obtener la lista
    fetch('php/api_empleados.php')
    .then(response => response.json())
    .then(data => {
        tabla.innerHTML = "";
        
        if (data.length === 0) {
             tabla.innerHTML = '<tr><td colspan="4">No hay empleados registrados.</td></tr>';
             return;
        }

        data.forEach(e => {
            tabla.innerHTML += `
                <tr>
                    <td>${e.ID_EMPLEADO}</td>
                    <td>${e.NOMBRE}</td>
                    <td>${e.ROL}</td>
                    <td>${e.TELEFONO}</td>
                </tr>
            `;
        });
    })
    .catch(error => {
        tabla.innerHTML = '<tr><td colspan="4">Error al conectar con la base de datos. Verifique PHP/Oracle.</td></tr>';
        console.error('Error cargando empleados:', error);
    });
}

function guardarServicio() {
    const nombre = document.getElementById("s_nombre").value;
    const precio = document.getElementById("s_precio").value;

    const datos = { 
        nombre: nombre, 
        precio: precio
    };

    // Petición POST para guardar datos
    fetch('php/api_servicios.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje); 
        if(data.mensaje.includes("Exito")) {
            document.getElementById("s_nombre").value = "";
            document.getElementById("s_precio").value = "";
            mostrarServicios(); 
        }
    })
    .catch(error => console.error('Error de conexión:', error));
    
    return false; 
}

function mostrarServicios() {
    const tabla = document.getElementById("tablaServicios");
    tabla.innerHTML = '<tr><td colspan="3">Cargando datos...</td></tr>';
    
    // Petición GET para obtener la lista
    fetch('php/api_servicios.php')
    .then(response => response.json())
    .then(data => {
        tabla.innerHTML = "";
        
        if (data.length === 0) {
             tabla.innerHTML = '<tr><td colspan="3">No hay servicios registrados.</td></tr>';
             return;
        }

        data.forEach(s => {
            tabla.innerHTML += `
                <tr>
                    <td>${s.ID_SERVICIO}</td>
                    <td>${s.NOMBRE}</td>
                    <td>${s.PRECIO}</td>
                </tr>
            `;
        });
    })
    .catch(error => {
        tabla.innerHTML = '<tr><td colspan="3">Error al conectar con la base de datos. Verifique PHP/Oracle.</td></tr>';
        console.error('Error cargando servicios:', error);
    });
}

function guardarCita() {
    const id_cliente = document.getElementById("ct_cliente").value;
    const id_servicio = document.getElementById("ct_servicio").value;
    const id_empleado = document.getElementById("ct_empleado").value;
    const fecha = document.getElementById("ct_fecha").value;

    const datos = { 
        id_cliente: id_cliente, 
        id_servicio: id_servicio,
        id_empleado: id_empleado,
        fecha_cita: fecha
    };

    // Petición POST para guardar datos
    fetch('php/api_citas.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje); 
        if(data.mensaje.includes("Exito")) {
            document.getElementById("ct_cliente").value = "";
            document.getElementById("ct_servicio").value = "";
            document.getElementById("ct_empleado").value = "";
            document.getElementById("ct_fecha").value = "";
            mostrarCitas(); 
        }
    })
    .catch(error => console.error('Error de conexión:', error));
    
    return false; 
}

function mostrarCitas() {
    const tabla = document.getElementById("tablaCitas");
    tabla.innerHTML = '<tr><td colspan="6">Cargando datos...</td></tr>';
    
    // Petición GET para obtener la lista
    fetch('php/api_citas.php')
    .then(response => response.json())
    .then(data => {
        tabla.innerHTML = "";
        
        if (data.length === 0) {
             tabla.innerHTML = '<tr><td colspan="6">No hay citas registradas.</td></tr>';
             return;
        }

        data.forEach(c => {
            tabla.innerHTML += `
                <tr>
                    <td>${c.ID_CITA}</td>
                    <td>${c.ID_CLIENTE}</td>
                    <td>${c.ID_SERVICIO}</td>
                    <td>${c.ID_EMPLEADO}</td>
                    <td>${c.FECHA_CITA}</td>
                    <td>${c.ESTADO}</td>
                </tr>
            `;
        });
    })
    .catch(error => {
        tabla.innerHTML = '<tr><td colspan="6">Error al conectar con la base de datos. Verifique PHP/Oracle.</td></tr>';
        console.error('Error cargando citas:', error);
    });
}