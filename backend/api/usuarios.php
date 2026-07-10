<?php

require_once "../config/database.php";

$metodo = $_SERVER['REQUEST_METHOD'];

switch ($metodo) {

    case "GET":

        $sql = "SELECT
                    usuarios.id,
                    usuarios.rol_id,
                    roles.nombre AS rol,
                    usuarios.nombre,
                    usuarios.apePaterno,
                    usuarios.apeMaterno,
                    usuarios.user,
                    usuarios.estado
                FROM usuarios
                INNER JOIN roles
                ON usuarios.rol_id = roles.id";

        $resultado = $conn->query($sql);

        $datos = [];

        while ($fila = $resultado->fetch_assoc()) {
            $datos[] = $fila;
        }

        echo json_encode($datos);

        break;


    case "POST":

        $data = json_decode(file_get_contents("php://input"), true);

        $stmt = $conn->prepare("INSERT INTO usuarios
        (rol_id,nombre,apePaterno,apeMaterno,user,password,estado)
        VALUES (?,?,?,?,?,?,?)");

        $stmt->bind_param(
            "issssss",
            $data["rol_id"],
            $data["nombre"],
            $data["apePaterno"],
            $data["apeMaterno"],
            $data["user"],
            $data["password"],
            $data["estado"]
        );

        $stmt->execute();

        echo json_encode([
            "mensaje" => "Usuario registrado correctamente"
        ]);

        break;


    case "PUT":

        parse_str($_SERVER['QUERY_STRING'], $query);

        $id = $query["id"] ?? 0;

        $data = json_decode(file_get_contents("php://input"), true);

        if (!empty($data["password"])) {

            $stmt = $conn->prepare("UPDATE usuarios SET
                rol_id=?,
                nombre=?,
                apePaterno=?,
                apeMaterno=?,
                user=?,
                password=?,
                estado=?
                WHERE id=?");

            $stmt->bind_param(
                "issssssi",
                $data["rol_id"],
                $data["nombre"],
                $data["apePaterno"],
                $data["apeMaterno"],
                $data["user"],
                $data["password"],
                $data["estado"],
                $id
            );

        } else {

            $stmt = $conn->prepare("UPDATE usuarios SET
                rol_id=?,
                nombre=?,
                apePaterno=?,
                apeMaterno=?,
                user=?,
                estado=?
                WHERE id=?");

            $stmt->bind_param(
                "isssssi",
                $data["rol_id"],
                $data["nombre"],
                $data["apePaterno"],
                $data["apeMaterno"],
                $data["user"],
                $data["estado"],
                $id
            );

        }

        $stmt->execute();

        echo json_encode([
            "mensaje" => "Usuario actualizado correctamente"
        ]);

        break;


    case "DELETE":

        parse_str($_SERVER['QUERY_STRING'], $query);

        $id = $query["id"] ?? 0;

        $stmt = $conn->prepare("DELETE FROM usuarios WHERE id=?");

        $stmt->bind_param("i", $id);

        $stmt->execute();

        echo json_encode([
            "mensaje" => "Usuario eliminado correctamente"
        ]);

        break;


    default:

        http_response_code(405);

        echo json_encode([
            "mensaje" => "Método no permitido"
        ]);

        break;
}