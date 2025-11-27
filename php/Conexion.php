<?php
// Configuración de Oracle
$usuario = "BARBERIA";
$contrasena = "barberia123";
$cadenaConexion = "localhost/XEPDB1"; 

// Verificar si la extensión OCI8 está habilitada
if (!extension_loaded('oci8')) {
    die(json_encode([
        "error" => true,
        "mensaje" => "La extensión OCI8 no está instalada. Contacte al administrador."
    ]));
}

// Intentar conexión
$conn = oci_connect($usuario, $contrasena, $cadenaConexion);

if (!$conn) {
    $e = oci_error();
    die(json_encode([
        "error" => true,
        "mensaje" => "Error al conectar a Oracle: " . ($e ? $e['message'] : "Conexión rechazada"),
        "detalles" => "Usuario: $usuario | Base de datos: $cadenaConexion"
    ]));
}

// Configurar charset UTF-8
oci_internal_debug(FALSE);
?>
