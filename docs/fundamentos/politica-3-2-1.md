# Política 3-2-1

Antes de nada, ¿qué es un backup? Pues una copia de los datos que se guarda en otro sitio para poder recuperarlos si pasa algo: se rompe un disco, alguien borra algo sin querer o entra un virus tipo ransomware.

Y el **Disaster Recovery** es el plan para volver a tener todo funcionando después de un problema gordo.

## La regla 3-2-1

Es la forma más típica de organizar las copias:

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 20px;">
<div>

![Esquema 3-2-1](/capturas/esquema-3-2-1.png)

</div>
<div>

- **3 copias** de los datos (los originales y 2 copias más).
- **2 soportes distintos**, por ejemplo un NAS y un disco duro externo.
- **1 copia fuera** de la empresa, por ejemplo en la nube.

Así, si se rompe un disco tienes otra copia, y si pasa algo en el edificio (un incendio o un robo) todavía queda la copia de fuera.

</div>
</div>

::: warning Ojo
Un RAID **no es** una copia de seguridad. Si borras un archivo se borra en todos los discos a la vez.
:::

## Ejemplo

En una empresa pequeña se podría hacer así:

- Los datos en el servidor.
- Una copia cada noche en un NAS.
- Otra copia en la nube (Google Drive, Backblaze...).

## Tipos de copia

- **Completa**: copia todo. Tarda más y ocupa más.
- **Incremental**: solo copia lo que ha cambiado desde la última copia. Es rápida pero para restaurar necesitas todas.
- **Diferencial**: copia lo que ha cambiado desde la última completa.

::: tip Consejo
Hay que probar de vez en cuando a restaurar una copia, porque si no, no sabes si funciona.
:::
