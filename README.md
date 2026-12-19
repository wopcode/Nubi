<p align="center">
  <img src="public/brand/logo.png" alt="Nubi" width="360">
</p>

# ☁️ Nubi

**El clima de tu ciudad, claro y bonito.** Nubi muestra el clima actual y el pronóstico de 7 días de cualquier ciudad del mundo.

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Open-Meteo](https://img.shields.io/badge/Datos-Open--Meteo-F59E0B)
![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-22C55E)
![PRs bienvenidos](https://img.shields.io/badge/PRs-bienvenidos-38BDF8)

## ✨ Qué hace

- 🔎 **Buscador de ciudades** con sugerencias mientras escribes.
- 📍 **Mi ubicación**: usa el GPS del navegador (pide permiso).
- 🌡️ **Clima actual**: temperatura, sensación térmica, máxima y mínima.
- 🌤️ **Lo más destacado**: viento, humedad, índice UV, visibilidad, presión y salida/puesta del sol.
- 📅 **Pronóstico de 7 días** con probabilidad de lluvia.
- 🔁 **°C / °F** (también cambia viento y distancia a mph y millas).
- 🌙 **Modo oscuro**, y el fondo cambia según el clima y si es de día o de noche.
- 💾 Recuerda tu ciudad, unidades y tema.
- 📱 Se adapta a celular, tablet y escritorio.

## 🚀 Cómo levantarlo

Requisitos: Node.js 18.17 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000. Para producción: `npm run build` y `npm start`.

No necesita claves ni variables de entorno.

## 🗂️ Estructura

```
src/
  app/            página principal, layout, estilos e íconos
  components/     tarjetas, buscador, controles, íconos del clima
  lib/
    weather.js    consulta a Open-Meteo (clima y búsqueda de ciudades)
    format.js     unidades, fechas y textos
    themes.js     fondos según el clima
public/brand/     logo e ícono de Nubi
```

## 🌐 Datos

Los datos meteorológicos vienen de [Open-Meteo](https://open-meteo.com/), gratis y sin clave
(licencia CC BY 4.0).

## 🤝 Contribuir

¿Quieres ayudar? Lee la [guía para contribuir](CONTRIBUTING.md). Los issues y pull requests son bienvenidos.

## 📄 Licencia

[MIT](LICENSE) © 2026 Eddy Moya
