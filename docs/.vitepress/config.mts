import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Manual de Backup',
  description: 'Manual de Estrategias de Backup y Disaster Recovery - Juan Ortega Requena',
  base: '/manual-backup-dr/',

  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Teoría', link: '/fundamentos/politica-3-2-1' },
      { text: 'Práctica', link: '/practica/copias-automaticas' }
    ],

    sidebar: [
      {
        text: 'Teoría',
        items: [
          { text: 'Política 3-2-1', link: '/fundamentos/politica-3-2-1' }
        ]
      },
      {
        text: 'Práctica',
        items: [
          { text: 'Copias automáticas', link: '/practica/copias-automaticas' },
          { text: 'Copia en la nube', link: '/practica/nube' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/OrtiOrti07/manual-backup-dr' }
    ]
  }
})
