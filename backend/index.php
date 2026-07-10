<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

header("Content-Type: application/json");

$url = $_GET['url'] ?? '';

switch ($url) {

    case 'roles':
        require 'roles.php';
        break;

    case 'usuarios':
        require 'usuarios.php';
        break;

    default:
        http_response_code(404);
        echo json_encode([
            "mensaje" => "Ruta no encontrada"
        ]);
        break;
}