# Política 3-2-1

La regla **3-2-1** es la forma más típica de organizar las copias de seguridad en una empresa. Es fácil de recordar y protege contra casi todos los problemas.

## La regla

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 20px; align-items: center;">
<div>

![Esquema 3-2-1](/capturas/esquema-3-2-1.png)

</div>
<div>

### 3 copias de los datos
Los datos originales más 2 copias. Si una copia falla, todavía queda otra.

### 2 soportes distintos
Por ejemplo, un NAS y un disco duro externo, o un NAS y la nube. Así, si un tipo de soporte falla, no se pierde todo.

### 1 copia fuera de la empresa
Una copia en otro sitio, normalmente en la nube. Si hay un incendio o un robo en la oficina, los datos siguen a salvo.

</div>
</div>

::: info Versión moderna: 3-2-1-1-0
Ahora muchas empresas usan una versión ampliada: además de lo anterior, **1** copia que no se pueda modificar (inmutable o desconectada) para protegerse del ransomware, y **0** errores al comprobar que las copias se restauran bien.
:::

## Ejemplo en una empresa pequeña

| Copia | Dónde | Soporte | Cuándo |
|-------|-------|---------|--------|
| Original | Servidor de la oficina | Disco SSD | — |
| Copia 1 | NAS de la oficina | Discos en RAID 1 | Cada noche a las 02:00 |
| Copia 2 | Google Drive | Nube | Cada noche a las 03:30 |

Con esto se cumple la regla: hay 3 copias, en 2 soportes distintos (NAS y nube) y 1 está fuera de la oficina.

## Tipos de copia

**Completa**: se copian todos los datos cada vez. Es la más fácil de restaurar pero tarda mucho y ocupa mucho espacio.

**Incremental**: solo se copia lo que ha cambiado desde la última copia (sea del tipo que sea). Es la más rápida, pero para restaurar necesitas la última completa y todas las incrementales que vienen detrás.

**Diferencial**: se copia lo que ha cambiado desde la última copia completa. Ocupa un poco más cada día, pero para restaurar solo necesitas la completa y la última diferencial.

::: tip ¿Cuál se usa normalmente?
Una combinación muy típica es hacer una **copia completa el domingo** y **copias incrementales el resto de días**.
:::

## Errores típicos

- Dejar el disco externo siempre enchufado al servidor (si entra un ransomware, también lo cifra).
- No comprobar nunca si las copias se están haciendo bien.
- Subir datos personales a la nube sin cifrar.
- Usar la misma contraseña para el servidor y para las copias.
