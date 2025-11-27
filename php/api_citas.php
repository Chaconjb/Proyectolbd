<?php
// Asegúrate de que la conexión sea correcta (localhost/XEPDB1)
require_once 'Conexion.php'; 

// Definir que la respuesta será JSON
header('Content-Type: application/json');

$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo == 'GET') {
    // 1. LÓGICA PARA LISTAR CITAS
    $curs = oci_new_cursor($conn);
    $stid = oci_parse($conn, "BEGIN PKG_GESTION_CITAS.SP_LISTAR_CITAS(:cursor); END;");
    
    // Bind del cursor de salida
    oci_bind_by_name($stid, ":cursor", $curs, -1, OCI_B_CURSOR);
    
    // Ejecutar el SP y luego el cursor
    oci_execute($stid);
    oci_execute($curs); 

    $citas = array();
    while (($row = oci_fetch_assoc($curs)) != false) {
        $citas[] = $row;
    }
    
    echo json_encode($citas);
    
    oci_free_statement($stid);
    oci_free_statement($curs);

} elseif ($metodo == 'POST') {
    // 2. LÓGICA PARA REGISTRAR UNA NUEVA CITA
    $input = json_decode(file_get_contents('php://input'), true);
    
    $id_cliente = $input['id_cliente'];
    $id_empleado = $input['id_empleado'];
    $id_servicio = $input['id_servicio'];
    $fecha_cita = $input['fecha_cita'];
    $resultado = ""; // Variable de salida del SP

    // Llamada al SP que está en el paquete
    $sql = "BEGIN PKG_GESTION_CITAS.SP_REGISTRAR_CITA(:p_cli, :p_emp, :p_serv, :p_fecha, :p_res); END;";
    $stid = oci_parse($conn, $sql);

    oci_bind_by_name($stid, ":p_cli", $id_cliente);
    oci_bind_by_name($stid, ":p_emp", $id_empleado);
    oci_bind_by_name($stid, ":p_serv", $id_servicio);
    oci_bind_by_name($stid, ":p_fecha", $fecha_cita);
    oci_bind_by_name($stid, ":p_res", $resultado, 200);

    if (oci_execute($stid)) {
        echo json_encode(["mensaje" => $resultado]);
    } else {
        $e = oci_error($stid);
        echo json_encode(["mensaje" => "Error en BD: " . $e['message']]);
    }
    
    oci_free_statement($stid);
}

oci_close($conn);
?>
