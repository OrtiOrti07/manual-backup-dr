# Copias automáticas

Para no tener que acordarse de hacer la copia, lo mejor es que se haga sola. Lo he hecho en Ubuntu Server con un script de Bash y `cron`.

## 1. Crear el script

Creamos el archivo:

```bash
sudo nano /usr/local/bin/backup.sh
```

Y le ponemos esto:

```bash
#!/bin/bash
# Script de copia de seguridad

FECHA=$(date +%Y-%m-%d)
DESTINO=/mnt/backup

# Comprimir las carpetas importantes
tar -czf $DESTINO/copia-$FECHA.tar.gz /home /etc /var/www

# Borrar las copias de hace más de 7 días
find $DESTINO -name "copia-*.tar.gz" -mtime +7 -delete

echo "Copia hecha el $FECHA" >> /var/log/backup.log
```

Le damos permisos:

```bash
sudo chmod +x /usr/local/bin/backup.sh
```

## 2. Programarlo con cron

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 20px;">
<div>

![Captura del crontab](/capturas/terminal-backup.png)

</div>
<div>

Abrimos el crontab de root con `sudo crontab -e` y añadimos una línea para que el script se ejecute todos los días a las 2 de la mañana.

Los 5 campos son: minuto, hora, día del mes, mes y día de la semana. El `*` significa "todos".

</div>
</div>

```bash
0 2 * * * /usr/local/bin/backup.sh
```

## 3. Comprobar que funciona

Al día siguiente miramos si se ha creado la copia:

```bash
ls -lh /mnt/backup
cat /var/log/backup.log
```

::: info Restaurar
Para recuperar los archivos solo hay que descomprimir la copia:
`sudo tar -xzf /mnt/backup/copia-2026-11-30.tar.gz -C /restaurar`
:::
