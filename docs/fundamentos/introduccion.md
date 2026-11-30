# Introducción

Una **copia de seguridad** (backup) es un duplicado de los datos guardado aparte del original, que permite recuperarlos si se pierden, se corrompen o se cifran. El **Disaster Recovery** (DR) va un paso más allá: es el conjunto de procedimientos para que el servicio entero vuelva a funcionar después de un desastre, no solo los ficheros.

## ¿Por qué se pierden los datos?

Las causas más habituales en una empresa son:

- **Fallo de hardware**: discos que mueren, controladoras RAID que fallan, fuentes que se queman.
- **Error humano**: un `rm -rf` en el directorio equivocado o una tabla borrada sin querer.
- **Ransomware**: malware que cifra los datos y, si puede, también las copias accesibles en red.
- **Desastres físicos**: incendio, inundación o robo en el CPD.
- **Corrupción lógica**: una actualización fallida o un bug que deja la base de datos inconsistente.

::: warning RAID no es un backup
Un RAID 1 o RAID 5 protege frente a la avería de un disco, pero si borras un fichero o te entra un ransomware, el cambio se replica al instante en todos los discos. **El RAID da disponibilidad, no copias de seguridad.**
:::

## Conceptos clave

**RPO (Recovery Point Objective)**: cuántos datos puedes permitirte perder, medido en tiempo. Si haces una copia cada noche, tu RPO es de 24 horas.

**RTO (Recovery Time Objective)**: cuánto tiempo puede estar el servicio caído hasta que se restaura. Depende de la velocidad del soporte, del tamaño de los datos y de lo bien documentado que esté el proceso.

**Retención**: cuánto tiempo se guardan las copias antiguas (por ejemplo, 7 diarias, 4 semanales y 12 mensuales).

::: tip Regla de oro
Una copia que nunca se ha restaurado **no es una copia, es una esperanza**. Prueba la restauración de forma periódica.
:::

En las siguientes páginas veremos la [política 3-2-1](./politica-3-2-1), los [tipos de copia](./tipos-de-copia) y cómo llevarlo todo a la práctica.
