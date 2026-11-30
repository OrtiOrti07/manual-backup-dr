# Plan de Disaster Recovery

Tener copias es la mitad del trabajo. La otra mitad es saber **qué hacer, quién lo hace y en qué orden** el día que todo se cae. Eso es el Plan de Recuperación ante Desastres (DRP).

## Partes de un DRP

1. **Inventario de servicios** ordenados por criticidad (correo, ERP, web, ficheros…).
2. **RPO y RTO** para cada servicio, acordados con la dirección.
3. **Responsables** y cadena de contacto (teléfonos, no solo correo: puede que el correo esté caído).
4. **Procedimientos de restauración** paso a paso.
5. **Calendario de pruebas** y registro de resultados.

| Servicio | Criticidad | RPO | RTO |
|----------|-----------|-----|-----|
| ERP / base de datos | Alta | 1 h | 4 h |
| Servidor de ficheros | Media | 24 h | 8 h |
| Web corporativa | Baja | 24 h | 24 h |

## Procedimiento de restauración con restic

```bash
# 1. Ver las instantáneas disponibles
restic -r /mnt/nas/backups --password-file /root/.restic-pass snapshots

# 2. Restaurar la última copia en un directorio temporal
restic -r /mnt/nas/backups --password-file /root/.restic-pass \
    restore latest --target /restore

# 3. Restaurar solo un fichero concreto
restic -r /mnt/nas/backups --password-file /root/.restic-pass \
    restore latest --target /restore --include /var/www/html/index.php

# 4. Recuperar la base de datos
mysql < /restore/var/backups/mariadb.sql
```

::: tip Restaura siempre en otro sitio primero
Restaura en `/restore` o en una máquina de pruebas y comprueba los datos **antes** de sobrescribir producción. Así evitas empeorar la situación si la copia elegida no era la buena.
:::

## Escenario: ataque de ransomware

1. **Aislar**: desconectar de la red los equipos afectados (no apagarlos, puede hacer falta para el análisis).
2. **Evaluar**: identificar desde cuándo hay datos cifrados para elegir una copia anterior a la infección.
3. **Reconstruir**: reinstalar los sistemas desde cero, no limpiarlos.
4. **Restaurar** desde la copia inmutable u offline.
5. **Cambiar credenciales** y revisar cómo entró el atacante antes de reconectar.

::: danger No pagues el rescate como plan
Pagar no garantiza recuperar los datos y financia nuevos ataques. Un buen plan 3-2-1 con copia inmutable convierte el ransomware en un mal día, no en el cierre de la empresa.
:::

## Pruebas del plan

- **Mensual**: restaurar ficheros sueltos al azar y comprobar que se abren.
- **Trimestral**: restaurar un servidor completo en una VM aislada y medir el tiempo real (¿cumple el RTO?).
- **Anual**: simulacro completo con todo el equipo implicado.

Después de cada prueba se anota el resultado y se corrige el procedimiento. Un DRP que no se actualiza se queda viejo en cuanto cambia la infraestructura.
