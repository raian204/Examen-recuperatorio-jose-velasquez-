#!/bin/bash

BACKUP_DIR="/home/jose/ExamenFinal/backups"

mkdir -p "$BACKUP_DIR"

FECHA=$(date +"%Y%m%d_%H%M%S")

ARCHIVO="$BACKUP_DIR/backup_$FECHA.sql"

echo "======================================"
echo "Iniciando respaldo de la base de datos..."
echo "======================================"

sudo docker exec mariadb_db mariadb-dump \
-u root \
-proot \
bd_ventas > "$ARCHIVO"

if [ $? -eq 0 ]; then

    echo ""
    echo "======================================"
    echo "Backup realizado correctamente"
    echo "Archivo generado:"
    echo "$ARCHIVO"
    echo "======================================"

else

    echo ""
    echo "Error al realizar el backup."
    rm -f "$ARCHIVO"

fi