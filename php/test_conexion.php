<?php
/**
 * Script de prueba de conexión a Oracle
 * Accede a: http://localhost:8000/php/test_conexion.php
 */

header('Content-Type: application/json; charset=utf-8');

$diagnostico = [];

// 1. Verificar PHP versión
$diagnostico['php_version'] = phpversion();

// 2. Verificar extensión OCI8
$diagnostico['oci8_instalada'] = extension_loaded('oci8') ? 'SÍ ✅' : 'NO ❌';

// 3. Listar extensiones disponibles
$extensiones = get_loaded_extensions();
$diagnostico['extensiones_oracle'] = array_filter($extensiones, function($ext) {
    return stripos($ext, 'oci') !== false || stripos($ext, 'oracle') !== false;
});

// 4. Intentar conexión a Oracle
$diagnostico['credenciales'] = [
    'usuario' => 'BARBERIA',
    'base_datos' => 'localhost/XEPDB1'
];

if (extension_loaded('oci8')) {
    $usuario = "BARBERIA";
    $contrasena = "barberia123";
    $cadenaConexion = "localhost/XEPDB1";
    
    $conn = @oci_connect($usuario, $contrasena, $cadenaConexion);
    
    if ($conn) {
        $diagnostico['conexion_oracle'] = 'EXITOSA ✅';
        oci_close($conn);
    } else {
        $e = oci_error();
        $diagnostico['conexion_oracle'] = 'FALLIDA ❌';
        $diagnostico['error_detalle'] = $e ? $e['message'] : 'Error desconocido';
    }
} else {
    $diagnostico['conexion_oracle'] = 'NO SE PUEDE PROBAR (OCI8 no instalada)';
}

// 5. Información de servidor
$diagnostico['servidor_web'] = [
    'php_sapi' => php_sapi_name(),
    'os' => php_uname('s'),
    'directorio_actual' => __DIR__
];

echo json_encode($diagnostico, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
?>
