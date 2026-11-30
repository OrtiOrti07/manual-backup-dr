# Copias automáticas

Si las copias dependen de que alguien se acuerde, tarde o temprano se olvidan. Lo mejor es automatizarlas. En esta guía lo hago en **Ubuntu Server** con un script de Bash y `cron`.

## 1. Preparar la carpeta de destino

Suponemos que el NAS o el disco de copias está montado en `/mnt/backup`. Si no existe la carpeta, la creamos:

```bash
sudo mkdir -p /mnt/backup
```

## 2. Crear el script

Creamos el archivo del script:

```bash
sudo nano /usr/local/bin/backup.sh
```

Y le ponemos este contenido:

```bash
#!/bin/bash
# Script de copia de seguridad diaria

FECHA=$(date +%Y-%m-%d)
DESTINO=/mnt/backup
LOG=/var/log/backup.log

echo "[$(date '+%H:%M:%S')] Empieza la copia del $FECHA" >> $LOG

# 1. Copia de la base de datos
mysqldump --all-databases > /tmp/basedatos.sql

# 2. Comprimir las carpetas importantes
tar -czf $DESTINO/copia-$FECHA.tar.gz /home /etc /var/www /tmp/basedatos.sql

# 3. Borrar las copias de hace más de 7 días
find $DESTINO -name "copia-*.tar.gz" -mtime +7 -delete

echo "[$(date '+%H:%M:%S')] Copia terminada" >> $LOG
```

Lo que hace el script:

1. Saca una copia de la base de datos con `mysqldump`, porque copiar los archivos de MySQL directamente mientras está funcionando puede dar problemas.
2. Comprime en un `.tar.gz` las carpetas de usuarios, configuración y la web.
3. Borra las copias con más de 7 días para que no se llene el disco (esto es la **retención**).
4. Va apuntando todo en un log.

Le damos permisos de ejecución y lo probamos a mano:

```bash
sudo chmod +x /usr/local/bin/backup.sh
sudo /usr/local/bin/backup.sh
```

## 3. Programarlo con cron

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 20px; align-items: center;">
<div>

![Captura del crontab](/capturas/terminal-backup.png)

</div>
<div>

`cron` es el programador de tareas de Linux. Abrimos el crontab de root con:

`sudo crontab -e`

Y añadimos una línea para que el script se ejecute todos los días a las 2 de la mañana, que es cuando nadie está trabajando.

Los 5 campos son: **minuto, hora, día del mes, mes y día de la semana**. El `*` significa "todos".

</div>
</div>

```bash
# minuto hora dia mes dia_semana comando
0 2 * * * /usr/local/bin/backup.sh
```

Otros ejemplos de horarios:

```bash
0 2 * * 0     # solo los domingos a las 02:00
30 23 * * 1-5 # de lunes a viernes a las 23:30
0 */6 * * *   # cada 6 horas
```

## 4. Comprobar que funciona

Al día siguiente miramos si se ha creado la copia y qué pone en el log:

```bash
ls -lh /mnt/backup
cat /var/log/backup.log
```

## 5. Restaurar una copia

Para recuperar los archivos, se descomprime la copia en una carpeta aparte (nunca encima de lo que hay, por si acaso):

```bash
sudo mkdir /restaurar
sudo tar -xzf /mnt/backup/copia-2026-11-30.tar.gz -C /restaurar
```

Y si hay que recuperar la base de datos:

```bash
mysql < /restaurar/tmp/basedatos.sql
```

::: warning Cuidado
Antes de sobrescribir nada en el servidor, comprueba que los archivos restaurados están bien. Si restauras una copia mala encima de los datos buenos, lo empeoras.
:::
