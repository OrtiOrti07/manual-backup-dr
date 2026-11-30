# Copia en la nube

Para cumplir el "1" de la regla 3-2-1 hace falta una copia fuera de la empresa. La forma más fácil es subirla a la nube.

## Servicios que se pueden usar

- Google Drive o OneDrive (para cosas pequeñas).
- Backblaze B2 (es bastante barato).
- Amazon S3.

## Usar rclone

`rclone` es un programa que sirve para copiar archivos a casi cualquier nube.

Instalarlo:

```bash
sudo apt install rclone
```

Configurar la nube (te va preguntando paso a paso):

```bash
rclone config
```

Subir las copias:

```bash
rclone copy /mnt/backup gdrive:backups
```

Y se puede añadir al cron para que se suba solo después de la copia:

```bash
30 3 * * * rclone copy /mnt/backup gdrive:backups
```

::: warning Importante
Si hay datos personales hay que cifrarlos antes de subirlos a la nube. Con rclone se puede hacer creando un remoto de tipo `crypt`.
:::
