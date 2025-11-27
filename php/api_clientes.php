<?php
// Asegúrate de que la conexión sea correcta (localhost/XEPDB1)
require_once 'Conexion.php'; 

// Definir que la respuesta será JSON
header('Content-Type: application/json');

$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo == 'GET') {
    // 1. LÓGICA PARA LISTAR CLIENTES
    $curs = oci_new_cursor($conn);
    $stid = oci_parse($conn, "BEGIN PKG_GESTION_CLIENTES.SP_LISTAR_CLIENTES(:cursor); END;");
    
    // Bind del cursor de salida
    oci_bind_by_name($stid, ":cursor", $curs, -1, OCI_B_CURSOR);
    
    // Ejecutar el SP y luego el cursor
    oci_execute($stid);
    oci_execute($curs); 

    $clientes = array();
    while (($row = oci_fetch_assoc($curs)) != false) {
        $clientes[] = $row;
    }
    
    echo json_encode($clientes);
    
    oci_free_statement($stid);
    oci_free_statement($curs);

} elseif ($metodo == 'POST') {
    // 2. LÓGICA PARA REGISTRAR UN NUEVO CLIENTE
    $input = json_decode(file_get_contents('php://input'), true);
    
    $nombre = $input['nombre'];
    $telefono = $input['telefono'];
    $correo = $input['correo'];
    $resultado = ""; // Variable de salida del SP

    // Llamada al SP que está en el paquete e incluye validación REGEX
    $sql = "BEGIN PKG_GESTION_CLIENTES.SP_REGISTRAR_CLIENTE(:p_nom, :p_tel, :p_cor, :p_res); END;";
    $stid = oci_parse($conn, $sql);

    oci_bind_by_name($stid, ":p_nom", $nombre);
    oci_bind_by_name($stid, ":p_tel", $telefono);
    oci_bind_by_name($stid, ":p_cor", $correo);
    oci_bind_by_name($stid, ":p_res", $resultado, 200); // 200 es el tamaño máximo del mensaje de salida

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