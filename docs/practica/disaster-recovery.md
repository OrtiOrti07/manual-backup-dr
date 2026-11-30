# Plan de Disaster Recovery

Tener copias está muy bien, pero el día que pasa algo hay que saber **qué hacer, en qué orden y quién lo hace**. Para eso está el plan de recuperación ante desastres (DRP).

## Qué tiene que tener el plan

1. **Lista de servicios** ordenados por importancia (correo, base de datos, web, archivos...).
2. **RPO y RTO** de cada servicio.
3. **Responsables**: quién se encarga de cada cosa y cómo contactarle (mejor por teléfono, porque el correo puede estar caído).
4. **Pasos para restaurar** cada servicio, bien explicados.
5. **Cuándo se prueba** el plan.

## Ejemplo de prioridades

| Servicio | Importancia | RPO | RTO |
|----------|-------------|-----|-----|
| Base de datos | Alta | 24 h | 4 h |
| Servidor de archivos | Media | 24 h | 8 h |
| Página web | Baja | 24 h | 24 h |

## Qué hacer si entra un ransomware

1. **Desconectar** de la red los equipos afectados para que no se extienda.
2. **Averiguar** desde cuándo están infectados, para elegir una copia de antes.
3. **Reinstalar** los equipos desde cero en vez de intentar limpiarlos.
4. **Restaurar** los datos desde la copia de la nube o la copia desconectada.
5. **Cambiar todas las contraseñas** antes de volver a conectar nada.

::: danger No pagar el rescate
Pagar no garantiza que te devuelvan los datos y además financia a los atacantes. Con una buena política 3-2-1 no hace falta.
:::

## Probar el plan

- **Cada mes**: restaurar algún archivo suelto y comprobar que se abre bien.
- **Cada tres meses**: restaurar un servidor entero en una máquina virtual y medir cuánto se tarda (para ver si se cumple el RTO).
- **Cada año**: hacer un simulacro completo.

::: tip
Después de cada prueba hay que apuntar los resultados y corregir lo que haya fallado en el plan.
:::
