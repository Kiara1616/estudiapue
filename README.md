<div align="center">

<img src="icons/mascot-fox.png" alt="Zorro EstudiaPue" width="132" />

# EstudiaPue 🦊⚡

**Plataforma web PWA gamificada multi-curso para dominar tus exámenes universitarios.**

[![Demo en vivo](https://img.shields.io/badge/Demo_en_vivo-estudiapue.vercel.app-ff5a36?style=for-the-badge&logo=vercel&logoColor=white)](https://estudiapue.vercel.app)
[![Cursos](https://img.shields.io/badge/Cursos-5_incluidos-10b981?style=for-the-badge)](https://estudiapue.vercel.app)
[![Preguntas](https://img.shields.io/badge/Banco-948_preguntas-3b82f6?style=for-the-badge)](https://estudiapue.vercel.app)
[![Stack](https://img.shields.io/badge/Zero_Build-HTML5%20%7C%20CSS3%20%7C%20ES6-f59e0b?style=for-the-badge)](https://github.com/Kiara1616/estudiapue)
[![PWA](https://img.shields.io/badge/PWA-Offline_Ready-8b5cf6?style=for-the-badge)](https://estudiapue.vercel.app)

[🌐 Abrir aplicación](https://estudiapue.vercel.app) · [📚 Cursos incluidos](#-cursos-incluidos-948-preguntas) · [✨ Características](#-características-principales) · [➕ Agregar cursos](#-cómo-agregar-nuevos-cursos) · [🚀 Ejecutar en local](#-ejecutar-localmente)

</div>

---

## 🎯 ¿Qué es EstudiaPue?

**EstudiaPue** es una aplicación web progresiva (**PWA**) de estudio gamificado inspirada en las mejores plataformas interactivas modernas (estética limpia sobre cuadrícula, foco total en el aprendizaje y mascota 3D reactiva). Está diseñada para preparar **exámenes universitarios reales** — tanto de opción múltiple como **exámenes escritos de teoría para completar desde cero** — funcionando 100% en el navegador, sin dependencias ni procesos de compilación y con soporte offline completo.

---

## 📚 Cursos incluidos (**948 preguntas · 128 flashcards 3D · 36 guías rápidas**)

| Curso | Temario principal | Banco incluido |
| :--- | :--- | :--- |
| **🤖 Inteligencia Artificial · Unidad III** | 4 Labs Colab: Fundamentos de Prompting & Groq/OpenAI SDK, Cadenas LCEL (`RunnableLambda`, `RunnableParallel`, `StrOutputParser`), Mensajes/Few-Shot/Chatbots/Gradio y Herramientas & Agentes ReAct (`create_agent`) | **304 preguntas** (`69` escritas de teoría pura · `83` de código · `152` interactivas) · 48 flashcards · 24 guías |
| **🖥️ Sistemas Operativos** | DRBD, Docker, Samba, NFS, DNS/BIND9, Keepalived y VRRP *(con tolerancias inteligentes de respuesta)* | **200 preguntas** (`100` opción múltiple + `100` escritas para completar) · 20 flashcards · 4 guías |
| **🧰 Sistemas Operativos 2 · U3** | Proxy/Squid, Firewall, FTP/VSFTPD/SFTP, Servidores Web, Postfix/Dovecot y Bases de Datos | **200 preguntas** (`100` opción múltiple + `100` escritas para completar) · 20 flashcards · 3 guías |
| **🇵🇪 Desafíos del Perú** | Economía, Sector Privado, Delitos contra la Administración, Estado, Constitución, SBS y AFP | **124 preguntas** (`104` opción múltiple + `20` escritas de teoría) · 20 flashcards · 3 guías |
| **📜 Desafíos del Perú · U3** | Defensa del Consumidor, INDECOPI, SBS, OSIPTEL, Convenios Bilaterales y TLC | **120 preguntas** (`100` opción múltiple + `20` escritas de teoría) · 20 flashcards · 2 guías |

---

## ✨ Características principales

### 🦊 Interfaz limpia, moderna y 100% responsive
* **Diseño ligero sobre cuadrícula:** Estética aireada con acento coral, modo **Claro / Oscuro** y cero desbordamiento horizontal en celulares (`360px`+).
* **Selector rápido de cursos (`▾`):** Cambia de materia en 1 clic desde la barra lateral (o cabecera móvil) **sin perder la sección donde estás** (Ruta, Simulacro, Errores o Perfil).
* **Mascota 3D reactiva:** El zorro de EstudiaPue reacciona a tu desempeño en cada respuesta (`happy`, `excited`, `thinking`, `oops`) sin superponerse al texto.

### 🧩 5 mecánicas interactivas + Modo Examen Escrito
* **✍️ Examen Escrito Estricto (Teoría sin fichas):** Pensado para exámenes reales donde debes escribir el concepto exacto de memoria, con tolerancia a tildes/mayúsculas y botón opcional para revelar fichas de ayuda.
* **5 tipos de preguntas:** Selección múltiple, Verdadero/Falso, Completar escrito (Teoría y Código), Ordenar pasos/pipelines y Emparejar conceptos.

### 🎮 6 modos de estudio
1. **🏠 Ruta de Aprendizaje:** Mapa serpentino por unidades/labs con selector desplegable de unidad, estrellas de maestría (`0–3 ★`) y Reto Final (`👑 Boss Node`).
2. **📝 Simulacro Cronometrado:** Tarjetas preconfiguradas (Solo Escrito Teoría, Código, Mixto o Personalizado) con reporte final detallado y revisión de fallos.
3. **⚡ Modo Rápido:** Todas las preguntas filtrables por unidad, dificultad o tipo para repaso ágil.
4. **🩹 Cola de Errores:** Repetición espaciada donde cada fallo se gradúa al acertarlo **2 veces seguidas**.
5. **🃏 Flashcards 3D & 📖 Guía Rápida:** Tarjetas reversibles y hojas de trucos / trampas de examen accesibles desde cualquier vista.
6. **👤 Perfil analítico:** Tarjetas de **Rango Actual** y **Récord**, KPIs de preguntas/racha/simulacros, **racha semanal (`DOM–SÁB`)**, **gráfico SVG de desempeño**, **mapa de calor de actividad de 3 meses (14 semanas)**, logros y respaldo/importación en JSON.

### 📱 PWA Offline-Ready y experiencia cuidada
* **Instalable en móvil y escritorio** (`manifest.json` + `service-worker.js` con aviso de actualización).
* **Modo Reto (`5 ❤️`) vs Práctica (`∞`)**, efectos de sonido sintéticos con **Web Audio API**, atajos de teclado (`1–4`, `Enter`, `H`, `S`, `Esc`) y persistencia local independiente por curso.

---

## 🏗️ Arquitectura del proyecto

Proyecto **Zero-Build** (sin bundlers ni dependencias externas en runtime):

```text
estudiapue/
├── index.html              # Shell SPA responsivo (rail izquierdo, arena central, rail derecho, barra móvil)
├── manifest.json           # Metadatos PWA instalable
├── service-worker.js       # Caché offline y estrategia de actualización
├── vercel.json             # Configuración de despliegue estático en Vercel
├── css/
│   └── styles.css          # Sistema de diseño, temas claro/oscuro, animaciones y responsive móvil
├── icons/
│   ├── mascot-fox.png      # Mascota 3D principal
│   ├── mascot-fox-face.png # Rostro recortado para logotipo
│   ├── favicon-fox.png     # Favicon transparente de pestaña
│   └── icon-*.png          # Íconos PWA (48px a 512px)
└── js/
    ├── app.js              # Controlador SPA, vistas, motor de sesiones y mecánicas interactivas
    ├── storage.js          # Persistencia localStorage, rachas, actividad de 3 meses y respaldo JSON
    ├── sound.js            # Motor de efectos sonoros con Web Audio API
    ├── highlighter.js      # Resaltado de sintaxis para fragmentos de código Python/LangChain
    └── data/
        ├── index.js        # Registro multi-curso (BUILT_IN_COURSES) y utilidades de consulta
        ├── lab1.js … lab5.js # Banco completo de Inteligencia Artificial · Unidad III
        ├── so.js / so_u3.js  # Sistemas Operativos y Sistemas Operativos 2 · U3
        └── ds.js / ds3.js    # Desafíos del Perú y Desafíos del Perú · U3
```

---

## ➕ Cómo agregar nuevos cursos

### Opción 1 — Desde la app (sin tocar código)
1. Abre **Mis Cursos** (desde el desplegable de curso → *Ver todos / Importar JSON*).
2. Descarga la **Plantilla de Curso JSON**, completa tus unidades y preguntas.
3. Súbela con **Importar Curso JSON** y quedará guardada en tu navegador.

### Opción 2 — Permanente en el repositorio
1. Crea un módulo ES6 en `js/data/<tu-curso>.js` exportando las unidades, preguntas, flashcards y guías.
2. Regístralo en `BUILT_IN_COURSES` dentro de `js/data/index.js`.
3. Haz push a `main` y Vercel lo publicará automáticamente.

---

## 🚀 Ejecutar localmente

No requiere `npm install` ni compilación. Solo sirve la carpeta con cualquier servidor HTTP estático:

```bash
git clone https://github.com/Kiara1616/estudiapue.git
cd estudiapue
python -m http.server 8080
```

Luego abre **http://localhost:8080** en tu navegador.

---

## ☁️ Despliegue

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Kiara1616/estudiapue)

Desplegado automáticamente en producción en **[estudiapue.vercel.app](https://estudiapue.vercel.app)**.
