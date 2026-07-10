#!/bin/bash

BACKUP_DIR="/home/jose/ExamenFinal/backups"

echo "======================================"
echo "Archivos disponibles:"
echo "======================================"

ls "$BACKUP_DIR"

echo ""
read -p "Ingrese el nombre del backup: " ARCHIVO

if [ ! -f "$BACKUP_DIR/$ARCHIVO" ]; then
    echo ""
    echo "Error: El archivo no existe."
    exit 1
fi

echo ""
echo "Restaurando base de datos..."

cat "$BACKUP_DIR/$ARCHIVO" | sudo docker exec -i mariadb_db mariadb -u root -proot bd_ventas

if [ $? -eq 0 ]; then

    echo ""
    echo "======================================"
    echo "Base de datos restaurada correctamente."
    echo "======================================"

else

    echo ""
    echo "Error al restaurar la base de datos."

fi