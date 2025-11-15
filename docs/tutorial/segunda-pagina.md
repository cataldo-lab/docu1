---
sidebar_position: 2
---

# Segunda Página

En esta segunda página del tutorial, exploraremos características más avanzadas de Docusaurus.

## Componentes de React

Docusaurus te permite usar componentes de React en tus archivos Markdown gracias a **MDX**.

### Ejemplo de componente

Puedes importar y usar componentes personalizados:

```jsx
import MiComponente from '@site/src/components/MiComponente';

<MiComponente />
```

## Pestañas

Puedes crear pestañas para mostrar contenido alternativo:

```mdx
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="js" label="JavaScript">
    ```js
    console.log('Hola desde JavaScript');
    ```
  </TabItem>
  <TabItem value="py" label="Python">
    ```py
    print('Hola desde Python')
    ```
  </TabItem>
  <TabItem value="java" label="Java">
    ```java
    System.out.println("Hola desde Java");
    ```
  </TabItem>
</Tabs>
```

## Tablas

Puedes crear tablas usando la sintaxis de Markdown:

| Característica | Descripción | Estado |
|----------------|-------------|--------|
| Markdown | Soporte completo de Markdown | ✅ |
| React | Componentes de React | ✅ |
| Temas | Tema claro y oscuro | ✅ |
| i18n | Internacionalización | ✅ |

## Contenido interactivo

### Resaltado de código

```javascript {2,4-6}
function ejemplo() {
  // Esta línea está resaltada
  const a = 1;
  // Estas tres líneas
  // también están
  // resaltadas
  return a;
}
```

### Bloques de código con título

```javascript title="mi-archivo.js"
function calcular(x, y) {
  return x + y;
}
```

## Referencias cruzadas

Puedes hacer referencia a otras páginas:

- Volver a [Primera Página](primera-pagina)
- Ir a [Introducción](../intro)
- Ver [Guía de Instalación](../guias/instalacion)

## Recursos adicionales

Para más información, consulta:

- [Documentación oficial de Docusaurus](https://docusaurus.io)
- [Guía de Markdown](https://www.markdownguide.org)
- [MDX](https://mdxjs.com)

## Siguiente paso

Ahora que conoces lo básico, puedes explorar las [Guías](../guias/instalacion).
