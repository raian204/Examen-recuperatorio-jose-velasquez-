<?php

require_once "../config/database.php";

$sql = "SELECT * FROM roles";

$result = $conn->query($sql);

$roles = [];

while ($fila = $result->fetch_assoc()) {
    $roles[] = $fila;
}

echo json_encode($roles);