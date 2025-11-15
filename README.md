# docu1

Sitio de documentación creado con [Docusaurus](https://docusaurus.io/).

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm start
```

Este comando inicia un servidor de desarrollo local y abre una ventana del navegador. La mayoría de los cambios se reflejan en vivo sin tener que reiniciar el servidor.

## Construcción

```bash
npm run build
```

Este comando genera contenido estático en el directorio `build` y puede ser servido usando cualquier servicio de hosting de contenido estático.

## Estructura del proyecto

```
docu1/
├── docs/                   # Documentos en Markdown
│   ├── intro.md           # Página de introducción
│   ├── tutorial/          # Sección de tutorial
│   │   ├── primera-pagina.md
│   │   └── segunda-pagina.md
│   └── guias/             # Sección de guías
│       ├── instalacion.md
│       └── configuracion.md
├── src/
│   ├── css/               # Estilos personalizados
│   │   └── custom.css
│   ├── pages/             # Páginas de React personalizadas
│   │   ├── index.js       # Página de inicio
│   │   └── index.module.css
│   └── components/        # Componentes React personalizados
├── static/                # Archivos estáticos
│   └── img/               # Imágenes
├── docusaurus.config.js   # Configuración del sitio
├── sidebars.js            # Configuración de la barra lateral
├── package.json           # Dependencias
└── README.md              # Este archivo
```

## Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia el servidor de desarrollo en `http://localhost:3000` |
| `npm run build` | Construye el sitio para producción en el directorio `build` |
| `npm run serve` | Sirve el sitio construido localmente |
| `npm run clear` | Limpia el caché de Docusaurus |
| `npm run deploy` | Despliega el sitio (requiere configuración adicional) |

## Personalización

### Cambiar el título y tagline

Edita `docusaurus.config.js`:

```javascript
const config = {
  title: 'Tu Título Aquí',
  tagline: 'Tu tagline aquí',
  // ...
};
```

### Agregar nuevas páginas de documentación

1. Crea un nuevo archivo `.md` en el directorio `docs/`
2. Agrega frontmatter al inicio del archivo:

```markdown
---
sidebar_position: 1
---

# Título de tu página

Contenido aquí...
```

3. La página aparecerá automáticamente en la barra lateral

### Personalizar estilos

Edita `src/css/custom.css` para cambiar colores y estilos:

```css
:root {
  --ifm-color-primary: #tu-color;
  /* ... */
}
```

### Agregar imágenes

1. Coloca las imágenes en `static/img/`
2. Referéncialas en Markdown:

```markdown
![Descripción](/img/tu-imagen.png)
```

## Despliegue

### GitHub Pages

1. Configura en `docusaurus.config.js`:

```javascript
organizationName: 'tu-usuario-github',
projectName: 'tu-repo',
```

2. Despliega:

```bash
npm run deploy
```

### Netlify

1. Conecta tu repositorio en Netlify
2. Configuración de construcción:
   - Build command: `npm run build`
   - Publish directory: `build`

### Vercel

1. Importa tu repositorio en Vercel
2. Vercel detectará automáticamente Docusaurus y se configurará correctamente

## Recursos adicionales

- [Documentación de Docusaurus](https://docusaurus.io/docs)
- [Guía de Markdown](https://www.markdownguide.org/)
- [MDX Documentation](https://mdxjs.com/)

## Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](LICENSE).
