# 🎄 Merry Calendar — Calendario de Adviento Navideño

Aplicación web interactiva de **Calendario de Adviento de 24 días** construida con **React + Vite + Tailwind CSS**, lista para crecer en funcionalidades y desplegarse automáticamente en **GitHub Pages**.

## ✨ Características principales

- **Estética navideña retro-moderna:** Fondo verde bosque (`#1A4332`) con destellos dorados, tarjetas alternadas en 6 paletas festivas, patrones geométricos SVG y 18 ilustraciones navideñas personalizadas.
- **Interactividad enriquecida:**
  - ❄️ **Nevada opcional** y **confeti festivo** en Canvas al abrir cada regalo.
  - 🔔 **Efectos de sonido navideños** sintetizados con Web Audio API (activables/silenciables desde la barra).
  - 🎯 **Retos y datos curiosos diarios** en cada casilla para ganar `+3 Puntos` extra.
  - ❤️ **Favoritos y cartera de premios** (`Premios Diarios`) con copiado rápido de códigos.
  - 🔍 **Filtros de vista** (`Todos`, `Disponibles`, `Abiertos`, `Bloqueados`).
- **Modo Demo + Persistencia:** Guarda días abiertos, favoritos, retos completados, sesión y preferencias en `localStorage`, e incluye un selector de día simulado para probar cualquier fecha al instante.

## 📂 Estructura del proyecto

```text
├── .github/workflows/deploy.yml   # Despliegue automático a GitHub Pages
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── adventDays.js          # Datos de los 24 días, códigos, curiosidades y retos
    ├── utils/
    │   └── soundEffects.js        # Sonidos festivos con Web Audio API
    └── components/
        ├── AdventTile.jsx         # Casilla interactiva de cada día
        ├── BackgroundEffects.jsx  # Destellos, nevada y confeti en Canvas
        ├── DemoControls.jsx       # Modo Demo, selector de día y filtros
        ├── HeroProgress.jsx       # Título y barra de progreso dorada
        ├── Modals.jsx             # Premios Diarios, Cómo Jugar e Iniciar Sesión
        ├── Navbar.jsx             # Barra superior con controles y puntos
        ├── PatternArt.jsx         # Patrones e ilustraciones SVG
        └── RewardToast.jsx        # Panel flotante de recompensa y reto diario
```

## 🚀 Desarrollo local

```bash
npm install
npm run dev
```

Para generar la compilación de producción:

```bash
npm run build
```

## 🌐 Subir a GitHub y publicar en GitHub Pages

1. Crea un repositorio vacío en [github.com/new](https://github.com/new) (por ejemplo, `merry-calendar`).
2. Conecta tu repositorio local y sube la rama `main`:

```bash
git remote add origin https://github.com/TU-USUARIO/merry-calendar.git
git push -u origin main
```

3. En GitHub, entra a **Settings → Pages → Source** y selecciona **GitHub Actions**. En pocos segundos tu calendario quedará publicado online.
