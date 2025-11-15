---
sidebar_position: 1
---

# Primera Página

Esta es tu primera página de tutorial. Aquí aprenderás los conceptos básicos de cómo crear contenido en Docusaurus.

## Escribiendo en Markdown

Docusaurus utiliza **Markdown** para crear contenido. Markdown es un lenguaje de marcado ligero que es fácil de leer y escribir.

### Elementos básicos

#### Encabezados

```markdown
# H1
## H2
### H3
```

#### Énfasis

- **Texto en negrita** usando `**texto**`
- *Texto en cursiva* usando `*texto*`
- ~~Texto tachado~~ usando `~~texto~~`

#### Listas

Lista sin orden:
- Elemento 1
- Elemento 2
- Elemento 3

Lista ordenada:
1. Primer paso
2. Segundo paso
3. Tercer paso

#### Código

Código en línea: `const variable = 'valor';`

Bloque de código:

```javascript
function saludar(nombre) {
  console.log(`Hola, ${nombre}!`);
}

saludar('Mundo');
```

#### Enlaces e imágenes

- [Enlace a Google](https://google.com)
- ![Texto alternativo](ruta/a/imagen.png)

## Admoniciones

Docusaurus soporta admoniciones especiales:

:::note Nota
Este es un contenido informativo.
:::

:::tip Consejo
Este es un consejo útil.
:::

:::info Información
Información adicional importante.
:::

:::caution Precaución
Ten cuidado con esto.
:::

:::danger Peligro
Esto es peligroso.
:::

## Próximo paso

Continúa a la [Segunda Página](segunda-pagina) para aprender más.
