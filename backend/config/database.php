<?php

$host = "db";
$user = "root";
$password = "root";
$database = "bd_ventas";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

$conn->set_charset("utf8");