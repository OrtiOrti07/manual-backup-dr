# Introducción

## ¿Qué es un backup?

Un **backup** o copia de seguridad es una copia de los datos que se guarda en otro sitio distinto al original. Sirve para poder recuperar la información si se pierde, se estropea o alguien la borra.

El **Disaster Recovery** (recuperación ante desastres) va un paso más allá: no es solo tener la copia, sino tener un plan para volver a dejar los servicios funcionando lo antes posible después de un problema grave.

## ¿Por qué se pierden los datos?

Las causas más comunes son:

- **Fallos de hardware**: un disco duro que se rompe o una fuente de alimentación que se quema.
- **Errores humanos**: borrar una carpeta sin querer o sobrescribir un archivo.
- **Ransomware**: un virus que cifra todos los archivos y pide un rescate para devolverlos.
- **Desastres físicos**: incendios, inundaciones o robos en la oficina.
- **Fallos de software**: una actualización que sale mal y deja el sistema roto.

::: warning RAID no es backup
Mucha gente piensa que con un RAID ya tiene copia de seguridad, pero no. El RAID protege si se rompe un disco, pero si borras un archivo o entra un ransomware, el cambio se aplica en todos los discos a la vez.
:::

## Conceptos importantes

**RPO (Recovery Point Objective)**: cuántos datos te puedes permitir perder. Si haces una copia cada noche, como mucho pierdes lo de un día, así que el RPO es de 24 horas.

**RTO (Recovery Time Objective)**: cuánto tiempo puede estar el servicio parado hasta que se recupera. Por ejemplo, si el servidor de la empresa tiene que volver a funcionar en menos de 4 horas, el RTO es de 4 horas.

**Retención**: cuánto tiempo se guardan las copias antiguas. Por ejemplo, guardar las copias de los últimos 7 días y borrar las más viejas.

::: tip Regla de oro
Una copia que nunca has probado a restaurar no sirve de mucho. Hay que comprobar de vez en cuando que las copias se pueden recuperar.
:::
