# Manual de Estrategias de Backup y Disaster Recovery

Web de documentación técnica hecha con [VitePress](https://vitepress.dev) y publicada en GitHub Pages.

**Autor:** Juan Ortega Requena (nº 15)
**Web:** https://ortiorti07.github.io/manual-backup-dr/

## Comandos

```bash
npm install          # instalar dependencias
npm run docs:dev     # servidor de desarrollo en http://localhost:5173/manual-backup-dr/
npm run docs:build   # compilar a docs/.vitepress/dist
npm run docs:preview # previsualizar la compilación
```

## Estructura

```
docs/
├── .vitepress/config.mts   # configuración (nav, sidebar, base)
├── index.md                # portada (layout: home)
├── fundamentos/            # introducción, política 3-2-1, tipos de copia
├── practica/               # copias automáticas, nube, disaster recovery
└── public/capturas/        # imágenes
```
