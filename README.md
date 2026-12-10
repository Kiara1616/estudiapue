# EstudiaPue 🐱⚡

> **Plataforma web PWA estilo Duolingo Multi-Curso para dominar tus exámenes universitarios**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Kiara1616/estudiapue)

**EstudiaPue** evoluciona la experiencia de estudio de `examen-so` integrando **todos sus cursos existentes** junto con **Inteligencia Artificial · Unidad III** en una plataforma moderna, responsive para celular (`0px` overflow) y 100% offline-ready, construida con **HTML5, CSS3 y JavaScript ES6 modular (cero build tools, despliegue instantáneo en Vercel)**.

---

## 📚 5 Cursos Incluidos (**908 preguntas · 128 flashcards 3D · 36 guías rápidas**)

| Curso | Contenido Principal | Banco incluido |
| :--- | :--- | :--- |
| **🤖 Inteligencia Artificial · Unidad III** | 4 Labs Colab: Prompting & OpenAI/Groq SDK, Cadenas LCEL (`RunnableLambda`/`RunnableParallel`), Mensajes/Few-Shot/Chatbots/Gradio y Herramientas/Agentes ReAct (`create_agent`) | **304 preguntas** (69 teoría + 83 código escritas + 152 interactivas) · 48 flashcards · 24 guías |
| **🖥️ Sistemas Operativos** | DRBD, Docker, Samba, NFS, DNS/BIND9, Keepalived y VRRP *(migrado al 100% con todas sus tolerancias de respuesta)* | **200 preguntas** (100 opción múltiple + 100 completar) · 20 flashcards · 4 guías |
| **🧰 Sistemas Operativos 2 · U3** | Proxy/Squid, Firewall, FTP/VSFTPD/SFTP, Web, Postfix/Dovecot y Bases de Datos *(migrado al 100% con justificaciones)* | **200 preguntas** (100 opción múltiple + 100 completar) · 20 flashcards · 3 guías |
| **🇵🇪 Desafíos del Perú** | Economía, Sector Privado, Delitos contra la Administración, Estado, Constitución, SBS y AFP | **104 preguntas** de opción múltiple · 20 flashcards · 3 guías |
| **📜 Desafíos del Perú · U3** | Defensa del Consumidor, INDECOPI, SBS, OSIPTEL, Convenios Bilaterales y TLC | **100 preguntas** de opción múltiple · 20 flashcards · 2 guías |

---

## ✨ Características principales

* **📚 Pantalla inicial "Mis Cursos":** Entrada limpia y centrada para elegir tu materia o importar cursos nuevos en JSON sin tocar código.
* **🗺️ Ruta de Aprendizaje estilo Duolingo:** Unidades y nodos con progreso, estrellas de maestría (`0–3 ★`), Reto Final (`👑 Boss Node`) y mascota gatito reactiva **MichiPue**.
* **🧩 5 Mecánicas Interactivas:** Selección múltiple, Verdadero/Falso, Completar escrito (Teoría y Código con tolerancia de tildes/mayúsculas y banco opcional de fichas), Ordenar pipeline y Emparejar conceptos.
* **✍️ Modo Examen Escrito Estricto (Sin fichas):** Especializado para exámenes escritos de completar teoría/comandos desde cero, con botón opcional de fichas de ayuda.
* **🎮 6 Modos de Estudio:** Ruta Gamificada (1 a 1), Modo Rápido (todas a la vez con filtros), Simulacro Cronometrado (Solo Escrito Teoría / Código / Mixto), Repasar Errores (graduación tras 2 aciertos), Flashcards 3D y Guía Rápida.
* **🏆 Gamificación & UX:** XP, 5 rangos, racha diaria, meta diaria, 8 logros, modo **Reto 5 ❤️ vs Práctica ∞**, sonido Web Audio API, tema Claro/Oscuro, atajos de teclado y 100% responsive móvil (`360px`+).
* **📱 PWA Instalable y Offline:** `manifest.json`, Service Worker con aviso de actualización y configuración limpia en `vercel.json`.

---

## ➕ Cómo agregar nuevos cursos

1. **Sin tocar código (desde la app):** En **Mis Cursos** → **📥 Descargar plantilla de Curso JSON** → edita tus preguntas → **📤 Importar Curso JSON**.
2. **En el repositorio (permanente para Vercel):** Crea tu módulo en `js/data/<curso>.js` y regístralo en `BUILT_IN_COURSES` dentro de `js/data/index.js`.

---

## 🚀 Ejecutar localmente

```bash
python -m http.server 8080
```

Luego abre `http://localhost:8080` en tu navegador.
