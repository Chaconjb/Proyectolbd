# Guía de Solución de Problemas - Conexión Oracle

## Error: "Error al conectar con la base de datos. Verifique PHP/Oracle."

### Causas Posibles y Soluciones

---

## **1. Verificar que Oracle está corriendo**

### Windows:
```powershell
# Abrir Servicios (Services)
services.msc

# Buscar servicios con "Oracle" en el nombre
# Deben estar en estado "Running"
# Ejemplo: OracleServiceXEPDB1, OracleListener
```

Si no están corriendo:
- Click derecho → Start

**En PowerShell como Administrador:**
```powershell
Get-Service | Where-Object {$_.DisplayName -like "*Oracle*"} | Select-Object DisplayName, Status
```

---

## **2. Verificar Extensión OCI8 en PHP**

### Ver si OCI8 está instalada:

1. **Crear archivo `info.php`** en la carpeta del proyecto:
```php
<?php phpinfo(); ?>
```

2. **Acceder en navegador:**
```
http://localhost:8000/info.php
```

3. **Buscar en la página:** `oci` o `Oracle`
   - ✅ Si aparece sección "OCI8" → Está instalada
   - ❌ Si NO aparece → Necesita instalarse

### Instalar OCI8 en Windows (XAMPP/PHP):

1. **Descargar Oracle Instant Client:**
   - https://www.oracle.com/database/technologies/instant-client/winx64-64.html
   - Versión: 21c o 19c

2. **Extraer en carpeta segura:**
   - Ejemplo: `C:\Oracle\instantclient_21_12`

3. **Agregar a PATH de Windows:**
   ```powershell
   $env:Path += ";C:\Oracle\instantclient_21_12"
   [Environment]::SetEnvironmentVariable("Path", $env:Path, [EnvironmentVariableTarget]::User)
   ```

4. **Editar `php.ini`:**
   - Encontrar: `php.ini` (en XAMPP: `C:\xampp\php\php.ini`)
   - Buscar líneas con `oci8`:
   ```ini
   extension=oci8_20_vs16
   ; O si estás usando PHP 7.4:
   extension=oci8_19_vs16
   ```
   - Descomenta (quita el `;`) la línea apropiada

5. **Reiniciar Apache:**
   ```powershell
   # Si usas XAMPP desde terminal
   C:\xampp\apache_start.bat
   ```

---

## **3. Verificar Credenciales Oracle**

En `Conexion.php`, verifica:

```php
$usuario = "BARBERIA";           // ¿Existe este usuario en Oracle?
$contrasena = "barberia123";     // ¿Es la contraseña correcta?
$cadenaConexion = "localhost/XEPDB1"; // ¿Es el SID correcto?
```

### Ver usuarios y bases en Oracle:

```sql
-- Conectar como SYSDBA en SQL*Plus o SQL Developer
SELECT username FROM dba_users WHERE username = 'BARBERIA';

-- Ver instancia actual
SELECT name FROM v$database;
```

---

## **4. Prueba de Diagnóstico Rápida**

### Accede a este archivo en tu navegador:
```
http://localhost:8000/php/test_conexion.php
```

Esto te mostrará:
- ✅ Versión PHP
- ✅ Si OCI8 está instalada
- ✅ Intento de conexión a Oracle
- ❌ Mensajes de error específicos

---

## **5. Usando XAMPP (Si es tu caso)**

### Verificar que Apache está corriendo:
```powershell
C:\xampp\xampp_control.exe
# Click en "Start" para Apache
```

### Acceder al proyecto:
```
http://localhost/Proyectolbd/servicios.html
```

No:
```
http://localhost:8000/servicios.html
```

---

## **6. Si Oracle NO está instalado**

### Opción A: Instalar Oracle XE (Express Edition - Gratis)
- https://www.oracle.com/database/technologies/xe-downloads.html

### Opción B: Usar MySQL/MariaDB en lugar de Oracle
- Más fácil de instalar
- Requeriría cambiar `Conexion.php` para usar `mysqli`

---

## **7. Solución Alternativa Rápida: Datos Mock**

Si no quieres instalar Oracle ahora, puedo modificar el JS para que use datos de ejemplo en lugar de conectarse a BD.

---

## **¿Cuál es tu situación?**

Elige una:
1. ✅ Oracle está instalado y corriendo
2. ❌ Oracle no está instalado
3. 🔍 No sé si Oracle está instalado
4. 🔄 Estoy usando XAMPP/Apache

Cuéntame y te ayudo con los pasos específicos.
