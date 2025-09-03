import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '3d7'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', 'f5a'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '118'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', 'aa2'),
            routes: [
              {
                path: '/docs/category/catálogos',
                component: ComponentCreator('/docs/category/catálogos', '602'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/conexión',
                component: ComponentCreator('/docs/category/conexión', '58e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/entidades',
                component: ComponentCreator('/docs/category/entidades', '785'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/integración',
                component: ComponentCreator('/docs/category/integración', '71c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/integraciones',
                component: ComponentCreator('/docs/category/integraciones', '4f9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/procesos',
                component: ComponentCreator('/docs/category/procesos', 'f8c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/propiedades',
                component: ComponentCreator('/docs/category/propiedades', '950'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/sincronizaciones',
                component: ComponentCreator('/docs/category/sincronizaciones', '3b8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Catálogos/',
                component: ComponentCreator('/docs/Integración/Catálogos/', '7b4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Conexión/Adaptadores/',
                component: ComponentCreator('/docs/Integración/Conexión/Adaptadores/', '54f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Conexión/Conexiones/',
                component: ComponentCreator('/docs/Integración/Conexión/Conexiones/', 'c7a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Conexión/Repositorios/',
                component: ComponentCreator('/docs/Integración/Conexión/Repositorios/', 'bd4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Conexión/Servidores/',
                component: ComponentCreator('/docs/Integración/Conexión/Servidores/', '0f2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Entidades/',
                component: ComponentCreator('/docs/Integración/Entidades/', '998'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Integraciones/integracion',
                component: ComponentCreator('/docs/Integración/Integraciones/integracion', '386'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Procesos/',
                component: ComponentCreator('/docs/Integración/Procesos/', '156'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Procesos/Proceso-carga',
                component: ComponentCreator('/docs/Integración/Procesos/Proceso-carga', 'c30'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Procesos/Proceso-extracción',
                component: ComponentCreator('/docs/Integración/Procesos/Proceso-extracción', '2ec'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Procesos/Proceso-transformación',
                component: ComponentCreator('/docs/Integración/Procesos/Proceso-transformación', 'a41'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Propiedades/',
                component: ComponentCreator('/docs/Integración/Propiedades/', 'c01'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Integración/Sincronizaciones/Sincronización',
                component: ComponentCreator('/docs/Integración/Sincronizaciones/Sincronización', '806'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '61d'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
