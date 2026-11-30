# Almacenamiento en nube

La copia en la nube es la forma más cómoda de cumplir el **"1"** de la regla 3-2-1: una copia fuera de las instalaciones, sin tener que llevarse discos a casa.

## Proveedores habituales

- **Amazon S3 / S3 Glacier**: estándar de facto, con clases de almacenamiento muy baratas para archivo.
- **Backblaze B2**: compatible con S3 y con un precio por TB muy bajo; muy usado en PYMEs.
- **Wasabi**: sin coste por descarga, interesante si se restaura a menudo.
- **Google Drive / OneDrive**: válidos para entornos pequeños, siempre cifrando antes de subir.

::: info Inmutabilidad (Object Lock)
S3, B2 y Wasabi permiten activar **Object Lock**: durante un periodo fijado, nadie (ni siquiera el administrador ni un ransomware con sus credenciales) puede borrar ni modificar las copias. Es la forma más sencilla de tener la copia inmutable de la regla 3-2-1-1-0.
:::

## Copia a Backblaze B2 con restic

restic habla directamente con B2, así que reutilizamos el mismo esquema de la página anterior:

```bash
export B2_ACCOUNT_ID="000xxxxxxxxxxxx0000000001"
export B2_ACCOUNT_KEY="K000xxxxxxxxxxxxxxxxxxxxxxxxxxx"

# Inicializar el repositorio en el bucket
restic -r b2:empresa-backups:servidor01 --password-file /root/.restic-pass init

# Lanzar la copia
restic -r b2:empresa-backups:servidor01 --password-file /root/.restic-pass \
    backup /etc /var/www /home /var/backups
```

Para automatizarlo, se añade una segunda línea al `crontab` a las 03:30, cuando la copia local ya ha terminado.

## Alternativa: rclone + cifrado

`rclone` sirve para casi cualquier proveedor (más de 70). Con un remoto de tipo `crypt` los ficheros se cifran antes de salir del servidor:

```bash
# Configuración interactiva: crear el remoto "gdrive" y luego "gdrive-cifrado" de tipo crypt
rclone config

# Sincronizar la carpeta de copias locales con el remoto cifrado
rclone sync /mnt/nas/backups gdrive-cifrado:servidor01 --progress
```

::: warning Ancho de banda
La primera subida puede tardar días si hay muchos datos. Limítala en horario laboral con `--bwlimit "08:00,2M 20:00,off"` para no saturar la conexión de la oficina.
:::

## Coste aproximado

Para hacerse una idea, guardar **1 TB** al mes cuesta unos pocos euros en B2 o Wasabi y algo más en S3 Standard. Las clases de archivo (Glacier Deep Archive) son aún más baratas, pero recuperar datos de ellas tarda horas y tiene coste extra, así que no sirven si tu RTO es corto.
