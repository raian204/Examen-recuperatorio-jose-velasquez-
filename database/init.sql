CREATE DATABASE IF NOT EXISTS bd_ventas;
USE bd_ventas;

CREATE TABLE roles(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    estado VARCHAR(20) NOT NULL
);

CREATE TABLE usuarios(
    id INT AUTO_INCREMENT PRIMARY KEY,
    rol_id INT NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apePaterno VARCHAR(100) NOT NULL,
    apeMaterno VARCHAR(100) NOT NULL,
    user VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    estado VARCHAR(20) NOT NULL,
    FOREIGN KEY (rol_id) REFERENCES roles(id)
);

INSERT INTO roles(nombre,estado) VALUES
('Administrador','Activo'),
('Vendedor','Activo'),
('Supervisor','Activo');

INSERT INTO usuarios(
rol_id,
nombre,
apePaterno,
apeMaterno,
user,
password,
estado
)

VALUES
(
1,
'Jose',
'Velasquez',
'Torres',
'jose',
'123456',
'Activo'
);