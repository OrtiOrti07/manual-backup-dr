---
layout: home

hero:
  name: "Backup & Disaster Recovery"
  text: "Que perder datos no sea una opción"
  tagline: Manual de estrategias de copia de seguridad, política 3-2-1, automatización y almacenamiento en nube.
  image:
    src: /capturas/esquema-3-2-1.png
    alt: Esquema de la política 3-2-1
  actions:
    - theme: brand
      text: Empezar por la política 3-2-1
      link: /fundamentos/politica-3-2-1
    - theme: alt
      text: Automatizar copias
      link: /practica/copias-automaticas
    - theme: alt
      text: Plan de Disaster Recovery
      link: /practica/disaster-recovery

features:
  - icon: 🗂️
    title: Política 3-2-1
    details: Tres copias de los datos, en dos soportes distintos y una de ellas fuera de las instalaciones.
    link: /fundamentos/politica-3-2-1
  - icon: ⏱️
    title: Copias automáticas
    details: Scripts con rsync, tar y restic programados con cron para que nadie dependa de acordarse.
    link: /practica/copias-automaticas
  - icon: ☁️
    title: Almacenamiento en nube
    details: Copia externa cifrada con rclone y restic hacia S3, Backblaze B2 o Google Drive.
    link: /practica/nube
  - icon: 🚨
    title: Disaster Recovery
    details: RPO, RTO, procedimientos de restauración y pruebas periódicas del plan.
    link: /practica/disaster-recovery
---
