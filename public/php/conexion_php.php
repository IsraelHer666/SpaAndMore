<?php
// Se declaran las variables para la conexión
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "cafeteria";

// Crear una nueva conexión
$conexion = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conexion->connect_errno) {
    // Se corrigió $mysqli por $conexion para evitar errores de variable indefinida
    printf("Falló la conexión: %s\n", $conexion->connect_error);
    echo "Error: " . $conexion->connect_errno . "\n";
    echo "Error: " . $conexion->connect_error . "\n";
    exit;
} else {
    echo "Conexion success";

    // Se declaran las variables que recuperan la información del formulario
    $name2 = $_POST['nombre']; 
    $email2 = $_POST['email'];
    $telefono2 = $_POST['telefono'];
    $genero = $_POST['genero'];
    $comentarios2 = $_POST['comentarios'];
    $aviso = isset($_POST['switchCheckChecked']) ? 1 : 0; // Guarda 1 si se marcó, 0 si no

    // Sentencia SQL para insertar los datos
    $sql = "INSERT INTO comentarios (nombre_completo, email, telefono, genero, comentarios, aviso_privacidad) 
            VALUES ('$name2', '$email2', '$telefono2', '$genero', '$comentarios2', '$aviso')"; 

    if ($conexion->query($sql) === TRUE) {
        echo "New registro creado";
    } else {
        echo "Error: " . $sql . "<br>" . $conexion->error;
    }

    // Cerrar la conexión
    $conexion->close();
}
?>
