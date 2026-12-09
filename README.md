# EstudiaPue 🐱⚡

> **Plataforma web PWA estilo Duolingo para dominar Inteligencia Artificial · Unidad III (LLMs, LangChain y Agentes)**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Kiara1616/estudiapue)

**EstudiaPue** convierte los laboratorios Colab de la Unidad III de Inteligencia Artificial en una experiencia de estudio gamificada, rápida y 100% offline-ready, inspirada en Duolingo y construida con **HTML5, CSS3 y JavaScript ES6 modular (cero build tools, despliegue instantáneo en Vercel)**.

---

## ✨ Características principales

* **🗺️ Ruta de Aprendizaje estilo Duolingo:** Mapa sinuoso dividido en 4 Unidades (Lab 1, Lab 2, Lab 3 y Lab 5) con nodos por sección, anillos de progreso, estrellas de maestría (`0–3 ★`) y **Reto Final (`👑 Boss Node`)** por laboratorio.
* **🧩 5 Mecánicas Interactivas de Estudio:**
  1. **Selección Múltiple (`mcq`)** con bloques de código Python/LCEL resaltados.
  2. **Verdadero / Falso (`tf`)** enfocado en trampas conceptuales de examen.
  3. **Completa el Código (`fill`)** con banco de fichas clicables estilo Duolingo y evaluación tolerante a tildes/mayúsculas.
  4. **Ordena el Pipeline (`order`)** para ensamblar cadenas LCEL y ciclos ReAct paso a paso.
  5. **Empareja Conceptos (`match`)** en dos columnas táctiles.
* **📚 6 Modos de Estudio:**
  * **📚 Arquitectura Multi-Curso (`Mis Cursos`):** Cambia entre distintos cursos desde el menú **Cursos** o el selector rápido. Cada curso tiene su propia ruta, laboratorios/unidades, simulacro, errores, flashcards y guía rápida. Agrega nuevos cursos al instante importando un archivo JSON (con plantilla descargable) o registrando un módulo en `js/data/index.js`.
  * **✍️ Modo Examen Escrito de Teoría (Sin fichas):** Diseñado para exámenes universitarios 100% escritos de completar conceptos teóricos (sin bloques de código). Incluye **69 preguntas de teoría pura** con tolerancia de tildes, mayúsculas, signos finales y sinónimos, más **83 preguntas de completar código** como filtro opcional en Simulacro y Modo Rápido.
  * **Ruta Gamificada (1 a 1):** Drawer inferior estilo Duolingo, mascota gatito reactiva **MichiPue**, pistas (`H`), saltar (`S`), atajos de teclado (`1–4`, `Enter`, `Esc`), combos (`x1.5`, `x2`) y modo opcional **Reto 5 ❤️ vs Práctica ∞**.
  * **Modo Rápido (Todas a la vez):** Feed vertical con filtros por laboratorio, dificultad, tipo de pregunta y buscador, con corrección instantánea en cada tarjeta.
  * **Simulacro Cronometrado de Examen:** Configurable (`15 / 25 / 40` preguntas y tiempo), grilla navegadora con banderas `🚩`, reporte de aprobación (`>= 70%`), desglose por laboratorio y revisión completa de respuestas.
  * **Repasar Errores (Repetición Espaciada):** Cuaderno inteligente de fallos; responder correctamente 2 veces gradúa y domina la pregunta.
  * **Flashcards 3D:** Tarjetas interactivas con giro en perspectiva (`Espacio` / clic), código resaltado y autoevaluación (`Lo sé` / `Repasar luego`).
  * **Guía Rápida & Glosario (Cheat-Sheet):** Fichas buscables con patrones Python/LCEL copiables en 1 clic y advertencias de *"⚠️ Trampa de examen"*.
* **🏆 Gamificación Real y Persistencia Local:** XP, 5 rangos de progreso, racha diaria, meta diaria configurable, 8 logros desbloqueables, efectos de sonido sintetizados con **Web Audio API**, tema **Claro / Oscuro**, historial de intentos y **exportación/importación JSON** (progreso y packs de nuevos cursos/unidades).
* **📱 PWA Instalable y Offline:** `manifest.json` con accesos directos funcionales (`/?mode=exam`, `/?mode=mistakes`, `/?mode=flashcards`), Service Worker con aviso de actualización y configuración lista para **Vercel**.

---

## 📖 Cobertura Curricular — IA Unidad III

| Unidad | Laboratorio Colab | Contenido Principal | Banco incluido |
| :--- | :--- | :--- | :--- |
| **Lab 1** | `1_Introducción_al_Prompting.ipynb` | Groq/OpenAI SDK (`chat.completions` vs `completions`), `ChatOpenAI`, `stream`/`batch`, iteración, cadenas multilínea, Prompt Injection y `ChatPromptTemplate` | 76 preguntas (18 teoría + 20 código escritas) · 12 flashcards · 6 guías |
| **Lab 2** | `2_Cadenas_de_LangChain.ipynb` | Runnables, LCEL (`\|`), `input_schema`, `StrOutputParser`, `RunnableLambda`, normalización con `contractions`, cadenas en serie y `RunnableParallel` | 76 preguntas (18 teoría + 20 código escritas) · 12 flashcards · 6 guías |
| **Lab 3** | `3_Mensajes,_Prompts_y_Chatbots_CoT.ipynb` | `HumanMessage`/`AIMessage`, `FewShotChatMessagePromptTemplate`, mensajes `system`, `.partial()`, alucinaciones, `placeholder`, `Chatbot`/`ChatbotWithRole` y Gradio | 76 preguntas (17 teoría + 21 código escritas) · 12 flashcards · 6 guías |
| **Lab 5** | `5_herramientas_y_agentes.ipynb` | `@tool`, esquemas Pydantic (`args_schema`), `bind_tools`, `tool_calls`, Wikipedia API, `create_agent` (LangGraph ReAct), `system_prompt` (zero-shot CoT), agentes en LCEL y Open-Meteo/CAMS | 76 preguntas (16 teoría + 22 código escritas) · 12 flashcards · 6 guías |

**Total incluido en IA Unidad III:** **304 preguntas** (**69 de completar pura teoría** + **83 de completar código** + **152 interactivas**), **48 flashcards 3D** y **24 fichas de guía rápida**.

---

## 📚 Cómo agregar nuevos cursos

1. **Sin tocar código (desde la app):** Entra a **📚 Cursos** → haz clic en **📥 Descargar plantilla de Curso JSON**, edita tus unidades/preguntas y súbelo con **📤 Importar Curso JSON**.
2. **En el repositorio (permanente para Vercel):** Crea tus módulos de unidades en `js/data/` (siguiendo la estructura de `lab1.js`) y agrega una entrada más en el arreglo `BUILT_IN_COURSES` dentro de `js/data/index.js`. Al hacer `git push`, Vercel actualiza la app automáticamente.

---

## 🚀 Despliegue en Vercel

### Opción 1: 1 clic desde Vercel
Haz clic en el botón superior **Deploy with Vercel** o importa el repositorio `Kiara1616/estudiapue` directamente en [vercel.com/new](https://vercel.com/new):
* **Framework Preset:** `Other` (sitio estático sin build step)
* **Build Command:** *(vacío)*
* **Output Directory:** `.`

### Opción 2: Ejecutar localmente
Como no requiere `node_modules` ni compilación, basta con cualquier servidor estático:
```bash
python -m http.server 8080
```
Luego abre `http://localhost:8080` en tu navegador.

---

## 🏗️ Estructura del Proyecto

```text
estudiapue/
├── index.html
├── manifest.json
├── service-worker.js
├── vercel.json
├── css/
│   └── styles.css
├── icons/
│   ├── favicon.svg
│   └── icon-48.png ... icon-512.png
└── js/
    ├── app.js
    ├── storage.js
    ├── sound.js
    ├── highlighter.js
    └── data/
        ├── index.js
        ├── lab1.js
        ├── lab2.js
        ├── lab3.js
        └── lab5.js
```

---

Hecho con 💚 para dominar Inteligencia Artificial · Unidad III.
