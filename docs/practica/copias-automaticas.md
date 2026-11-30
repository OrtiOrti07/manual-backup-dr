# Copias automáticas

Una copia que depende de que alguien se acuerde de hacerla acabará fallando. En esta página montamos un sistema automático en un servidor **Ubuntu Server** con `restic` y `cron`.

## 1. Instalar restic

```bash
sudo apt update
sudo apt install -y restic
restic version
```

## 2. Inicializar el repositorio local (NAS)

Suponemos que el NAS está montado por NFS en `/mnt/nas`:

```bash
# Contraseña del repositorio en un fichero protegido
echo 'UnaClaveMuyLarga-y-Segura' | sudo tee /root/.restic-pass
sudo chmod 600 /root/.restic-pass

# Crear el repositorio
sudo restic -r /mnt/nas/backups init --password-file /root/.restic-pass
```

::: danger No pierdas la contraseña
Restic cifra todo el repositorio. **Sin la contraseña es imposible recuperar los datos.** Guárdala también en un gestor de contraseñas o en un sobre en la caja fuerte.
:::

## 3. Script de copia

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 2rem; align-items: center;">
<div>

![Ejecución del script de backup en la terminal](/capturas/terminal-backup.png)

</div>
<div>

El script `/usr/local/bin/backup.sh` hace tres cosas:

1. **Vuelca la base de datos** MariaDB a un `.sql`, porque copiar los ficheros de la BD en caliente puede dejarla inconsistente.
2. **Lanza la copia** de `/etc`, `/var/www` y `/home` con restic. Al ser deduplicada, solo sube los bloques nuevos.
3. **Aplica la retención**: guarda 7 diarias, 4 semanales y 12 mensuales y borra el resto con `forget --prune`.

Todo queda registrado en `/var/log/backup.log` para poder revisar qué ha pasado cada noche.

</div>
</div>

```bash
#!/bin/bash
# /usr/local/bin/backup.sh - Copia diaria con restic
set -euo pipefail

REPO="/mnt/nas/backups"
PASS="/root/.restic-pass"
LOG="/var/log/backup.log"
FECHA=$(date '+%Y-%m-%d %H:%M:%S')

echo "[$FECHA] Inicio de la copia" >> "$LOG"

# 1. Volcado de la base de datos
mysqldump --all-databases --single-transaction > /var/backups/mariadb.sql

# 2. Copia de seguridad
restic -r "$REPO" --password-file "$PASS" backup \
    /etc /var/www /home /var/backups \
    --exclude-caches >> "$LOG" 2>&1

# 3. Política de retención
restic -r "$REPO" --password-file "$PASS" forget \
    --keep-daily 7 --keep-weekly 4 --keep-monthly 12 --prune >> "$LOG" 2>&1

echo "[$(date '+%Y-%m-%d %H:%M:%S')] Copia finalizada OK" >> "$LOG"
```

Le damos permisos de ejecución:

```bash
sudo chmod 700 /usr/local/bin/backup.sh
```

## 4. Programarlo con cron

```bash
sudo crontab -e
```

Y añadimos la línea:

```bash
# Todos los días a las 02:00
0 2 * * * /usr/local/bin/backup.sh
```

::: tip Comprueba que se ejecuta
Revisa el log al día siguiente con `tail -n 30 /var/log/backup.log` y lista las instantáneas con `restic -r /mnt/nas/backups snapshots`.
:::

## 5. Verificar la integridad

Una vez a la semana conviene comprobar que el repositorio no tiene errores:

```bash
sudo restic -r /mnt/nas/backups --password-file /root/.restic-pass check --read-data-subset=10%
```
