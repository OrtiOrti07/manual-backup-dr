# Copia en la nube

Para cumplir el **"1"** de la regla 3-2-1 hace falta tener una copia fuera de la empresa. Lo más cómodo es subirla a la nube, así no hay que llevarse discos a casa.

## Servicios que se pueden usar

- **Google Drive / OneDrive**: valen para empresas pequeñas con pocos datos.
- **Backblaze B2**: es de los más baratos por TB y se usa mucho para backups.
- **Amazon S3**: el más conocido, con opciones muy baratas para guardar copias antiguas (S3 Glacier).
- **Wasabi**: no cobra por descargar los datos, útil si restauras a menudo.

::: info Copias inmutables
Algunos servicios como S3 o Backblaze tienen una opción llamada **Object Lock**, que hace que las copias no se puedan borrar ni modificar durante un tiempo. Así, aunque un ransomware consiga las contraseñas, no puede cargarse las copias.
:::

## Usar rclone

`rclone` es un programa de línea de comandos que sirve para copiar archivos a más de 70 servicios de nube distintos.

### Instalarlo

```bash
sudo apt install rclone
```

### Configurar la nube

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 20px; align-items: center;">
<div>

![Configuración de rclone](/capturas/rclone-config.png)

</div>
<div>

Ejecutamos `rclone config` y el programa nos va preguntando paso a paso:

1. Pulsamos `n` para crear un remoto nuevo.
2. Le ponemos un nombre, por ejemplo `gdrive`.
3. Elegimos el tipo de almacenamiento (Google Drive).
4. Iniciamos sesión con la cuenta en el navegador.

</div>
</div>

### Cifrar antes de subir

Si hay datos personales hay que cifrarlos antes de que salgan del servidor (por la RGPD). Con rclone se crea otro remoto de tipo `crypt` que va "encima" del de Google Drive:

```bash
rclone config
# n) New remote
# name> gdrive-cifrado
# Storage> crypt
# remote> gdrive:backups
# (y se elige una contraseña)
```

### Subir las copias

```bash
rclone copy /mnt/backup gdrive-cifrado: --progress
```

Para comprobar qué hay subido:

```bash
rclone ls gdrive-cifrado:
```

## Automatizarlo

Añadimos otra línea al crontab para que suba las copias después de hacerlas (a las 03:30, cuando ya ha terminado la copia local):

```bash
30 3 * * * rclone copy /mnt/backup gdrive-cifrado:
```

::: warning Ancho de banda
La primera vez que se suben las copias puede tardar muchísimo si hay muchos datos. Se puede limitar la velocidad con `--bwlimit 2M` para no dejar sin internet a la oficina.
:::
