---
sidebar_position: 1
---

# Guía de Instalación

Esta guía te ayudará a instalar y configurar Docusaurus en tu sistema.

## Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** versión 18.0 o superior
- **npm** o **yarn** como gestor de paquetes
- Un editor de código (recomendamos VS Code)

### Verificar instalación de Node.js

```bash
node --version
npm --version
```

## Instalación

### Paso 1: Clonar el repositorio

```bash
git clone https://github.com/your-org/docu1.git
cd docu1
```

### Paso 2: Instalar dependencias

Usando npm:

```bash
npm install
```

O usando yarn:

```bash
yarn install
```

### Paso 3: Iniciar el servidor de desarrollo

```bash
npm start
```

Esto iniciará un servidor de desarrollo local en `http://localhost:3000`. Los cambios que hagas se reflejarán automáticamente en el navegador.

## Estructura de archivos

Después de la instalación, tu proyecto tendrá esta estructura:

```
docu1/
├── node_modules/          # Dependencias
├── docs/                  # Documentos en Markdown
│   ├── intro.md
│   ├── tutorial/
│   └── guias/
├── src/                   # Código fuente
│   ├── css/              # Estilos personalizados
│   │   └── custom.css
│   ├── components/       # Componentes React
│   └── pages/            # Páginas personalizadas
│       └── index.js      # Página de inicio
├── static/               # Archivos estáticos
│   └── img/              # Imágenes
├── docusaurus.config.js  # Configuración principal
├── sidebars.js           # Configuración de la barra lateral
├── package.json          # Dependencias del proyecto
└── README.md             # Documentación del proyecto
```

## Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia el servidor de desarrollo |
| `npm run build` | Genera el sitio para producción |
| `npm run serve` | Sirve el sitio generado localmente |
| `npm run clear` | Limpia el caché de Docusaurus |
| `npm run deploy` | Despliega el sitio (requiere configuración) |

## Solución de problemas

### Error: Puerto 3000 ocupado

Si el puerto 3000 está ocupado, puedes especificar otro:

```bash
npm start -- --port 3001
```

### Error: Módulos no encontrados

Intenta reinstalar las dependencias:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Caché corrupto

Limpia el caché de Docusaurus:

```bash
npm run clear
```

## Próximos pasos

Una vez instalado, continúa con la [Guía de Configuración](configuracion) para personalizar tu sitio.
