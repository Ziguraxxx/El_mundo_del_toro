# P03 · Frontend Evolution — El mundo del toro de lidia

Aplicación web interactiva desarrollada en HTML5, CSS3 y JavaScript vanilla sobre ganaderías bravas y plazas de toros, combinando un catálogo dinámico superior con secciones históricas, tabla de encastes, plazas y vídeos en la parte inferior.

## Estructura del proyecto

- `index.html`: Portada principal del sitio.
- `pages/ganaderias.html`: Catálogo interactivo (`#zona-interactiva`), bloques de historia de ganaderías y plazas, tabla de encastes y sección de vídeos destacados.
- `pages/contacto.html`: Página de contacto.
- `css/styles.css`: Estilos generales, diseño en Flexbox, media queries y tema oscuro (`body.modo-nocturno`).
- `js/app.js`: Datos del catálogo (`catalogoTaurino`), generación dinámica del DOM, búsqueda y filtros, colección persistente y modo nocturno.
- `img/`, `videos/` y `pages/feed.xml`: Recursos gráficos, vídeos locales y feed XML.

## Funcionalidades implementadas

- **F01 · Contenido dinámico:** Renderizado de tarjetas desde `catalogoTaurino` diferenciando `encaste` en las ganaderías y `estiloPlaza` en las plazas de toros.
- **F02 · Búsqueda y filtros:** Filtrado en tiempo real por texto y por categoría (`Todas`, `Ganadería`, `Plaza`), mostrando un aviso cuando no hay coincidencias.
- **F03 · Colección interactiva:** Gestión de *Mi Cartel / Colección* con contador, botones para añadir/quitar o vaciar y persistencia mediante `localStorage`.
- **F04 · Personalización:** Alternancia entre modo claro y modo nocturno (`body.modo-nocturno`) con persistencia en `localStorage` y ajustes de contraste en encabezados, tabla, botones y buscador.