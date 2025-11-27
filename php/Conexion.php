<?php
$usuario = "BARBERIA";
$contrasena = "barberia123";
$cadenaConexion = "localhost/XEPDB1"; 

$conn = oci_connect($usuario, $contrasena, $cadenaConexion);

if (!$conn) {
    $e = oci_error();
    die("Error al conectar a Oracle: " . $e['message']);
}
?>
