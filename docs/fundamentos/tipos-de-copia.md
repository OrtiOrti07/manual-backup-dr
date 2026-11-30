# Tipos de copia

No todas las copias son iguales. Elegir bien el tipo afecta al espacio que ocupan, al tiempo que tardan en hacerse y, sobre todo, al tiempo que tardas en restaurar.

## Completa (full)

Copia **todos** los datos seleccionados cada vez. Es la más sencilla de restaurar (un único conjunto), pero también la que más espacio y tiempo consume.

## Incremental

Copia solo lo que ha cambiado **desde la última copia, sea del tipo que sea**. Es muy rápida y ocupa poco, pero para restaurar necesitas la última completa más **todas** las incrementales posteriores.

## Diferencial

Copia lo que ha cambiado **desde la última copia completa**. Cada día ocupa un poco más que el anterior, pero para restaurar solo necesitas la completa y la última diferencial.

::: tip ¿Cuál elijo?
Un esquema muy habitual es **completa semanal (domingo) + incrementales diarias**. Herramientas modernas como `restic` o `borg` usan deduplicación: cada copia se comporta como completa a la hora de restaurar, pero solo se guardan los bloques nuevos.
:::

## Snapshots

Un *snapshot* es una foto del sistema de ficheros en un instante (ZFS, Btrfs, LVM, VMware, Proxmox). Son casi instantáneos, pero viven en el mismo almacenamiento que los datos originales, así que **por sí solos no cumplen la regla 3-2-1**. Se usan como complemento, por ejemplo para tener puntos de restauración cada hora.

Ejemplo de snapshot con LVM antes de una actualización delicada:

```bash
# Crear un snapshot de 5 GB del volumen de datos
sudo lvcreate --size 5G --snapshot --name datos_snap /dev/vg0/datos

# Si algo sale mal, volver al estado anterior
sudo lvconvert --merge /dev/vg0/datos_snap
```
