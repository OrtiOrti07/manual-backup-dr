---
layout: home

hero:
  name: "Manual de Backup"
  text: "y Disaster Recovery"
  tagline: Estrategias para hacer copias de seguridad bien hechas, automatizarlas y recuperar los datos si pasa algo
  image:
    src: /capturas/esquema-3-2-1.png
    alt: Regla 3-2-1
  actions:
    - theme: brand
      text: Empezar
      link: /fundamentos/introduccion
    - theme: alt
      text: Copias automáticas
      link: /practica/copias-automaticas

features:
  - icon: 📚
    title: Conceptos básicos
    details: Qué es un backup, qué es el Disaster Recovery y qué significan RPO y RTO.
    link: /fundamentos/introduccion
  - icon: 🗂️
    title: Política 3-2-1
    details: La regla más usada para organizar las copias y los tipos de copia que existen.
    link: /fundamentos/politica-3-2-1
  - icon: ⏱️
    title: Copias automáticas
    details: Un script en Bash programado con cron para que las copias se hagan solas cada noche.
    link: /practica/copias-automaticas
  - icon: ☁️
    title: Copia en la nube
    details: Subir una copia cifrada fuera de la empresa con rclone.
    link: /practica/nube
---
