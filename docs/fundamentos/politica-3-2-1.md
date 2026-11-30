# Política 3-2-1

La regla **3-2-1** es el estándar más extendido para diseñar una estrategia de copias de seguridad. Es fácil de recordar y cubre la mayoría de escenarios de pérdida de datos.

## La regla, número a número

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 2rem; align-items: center;">
<div>

![Esquema de la política 3-2-1](/capturas/esquema-3-2-1.png)

</div>
<div>

### 3 copias de los datos

Los datos de producción más **dos copias** adicionales. Si una copia falla, aún queda otra.

### 2 soportes diferentes

Por ejemplo, un NAS en la red local y un disco externo o cinta LTO. Así un fallo propio de un tipo de soporte (un lote de discos defectuoso, un firmware con bug) no se lleva todas las copias.

### 1 copia fuera de las instalaciones

Una copia *offsite*: en la nube, en otra sede o en un disco que se lleva a casa. Protege frente a incendios, robos o inundaciones en el edificio.

</div>
</div>

::: info Evolución: 3-2-1-1-0
Hoy muchas empresas amplían la regla a **3-2-1-1-0**: además de lo anterior, **1** copia inmutable u *offline* (que el ransomware no pueda tocar) y **0** errores al verificar la restauración.
:::

## Ejemplo aplicado a una PYME

| Copia | Soporte | Ubicación | Frecuencia |
|-------|---------|-----------|------------|
| Producción | SSD del servidor | Oficina | — |
| Copia 1 | NAS Synology (RAID 1) | Oficina | Diaria, 02:00 |
| Copia 2 | Bucket Backblaze B2 cifrado | Nube (offsite) | Diaria, 03:30 |

Con este esquema se cumplen los tres puntos: hay 3 copias, en 2 soportes distintos (disco local y almacenamiento de objetos) y 1 está fuera de la oficina.

## Errores frecuentes

- Guardar el disco "externo" siempre conectado al servidor: un ransomware lo cifrará igual.
- Usar la misma contraseña para el servidor y para el repositorio de copias.
- Copiar a la nube **sin cifrar** datos personales (problema con el RGPD).
- No vigilar si el trabajo programado falla: la copia lleva semanas sin hacerse y nadie se entera.

::: warning Ojo con la sincronización
Herramientas como Dropbox o OneDrive **sincronizan**, no versionan de forma fiable: si un fichero se cifra o se borra en el origen, el cambio llega también a la nube. Para que cuente como copia necesitas versionado o snapshots con retención.
:::
