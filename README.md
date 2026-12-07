# Nexo Humano

Demostración corporativa de una página para Kafka Tech, desarrollada con React y Vite.

## Desarrollo local

Usa Node.js 22 LTS (versión exacta en `.nvmrc`).

```sh
npm ci
npm run dev
```

## Cloudflare Pages

Usa `npm run build` como comando de compilación y `dist` como directorio de salida. La compilación genera HTML estático y Cloudflare Pages lee la versión de Node.js desde `.nvmrc`. [Configuración de compilación de Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/).

Para previsualizar el resultado localmente, ejecuta `npm run build` seguido de `npm run preview`.

## Contenido

El archivo `src/content.js` centraliza los textos principales, la propuesta de servicios, la metodología y el número de WhatsApp. Los servicios y los pasos requieren validación de Nexo Humano antes de usar la página como sitio comercial definitivo.

Las fotografías ilustrativas de [fauxels](https://www.pexels.com/@fauxels/) se distribuyen en WebP bajo la [licencia de Pexels](https://www.pexels.com/license/). El logo proviene del material entregado para el proyecto.
