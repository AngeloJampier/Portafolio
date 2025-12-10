# PORTAFOLIO — Master Prompt (React + Vite + TypeScript)

> Archivo maestro para el proyecto **portafolio**.  
> Incluye TODO lo necesario para generar el proyecto completo desde Cursor.  
> Basado en el CV de **Angelo Calvo Pimentel**, Lima – Perú.  
> Email: angelo.20jcp@gmail.com  
> GitHub: AngeloJampier  
> LinkedIn: angelojampierre  

---

# 🚀 TO-DO OBLIGATORIO (validar antes de ejecutar cualquier implementación)

Marcar los ítems aprobados antes de comenzar.

- [ ] Usar plantilla inicial: React + Vite + TypeScript (recomendado)
- [ ] Confirmar link de Figma o solicitar diseño base generado por IA
- [ ] Confirmar colores (HEX) y tipografía (Google Fonts)
- [ ] Confirmar lista final de proyectos a incluir
- [ ] Confirmar deploy target: Vercel / GitHub Pages
- [ ] Confirmar si se permiten commits automáticos (**por defecto NO**)
- [ ] Confirmar si Tailwind será la librería principal de estilos
- [ ] Confirmar avatar o foto profesional a usar

Cuando todo esté marcado, inicia el proceso de generación.

---

# 📦 Instalación del proyecto (comandos exactos)

```bash
npm create vite@latest portafolio -- --template react-ts
cd portafolio
npm install

npm install react-router-dom framer-motion react-icons axios clsx
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

npm install -D eslint prettier eslint-config-prettier vitest @testing-library/react @types/react-router-dom
npm run dev
Notas rápidas (qué usaremos y por qué)

Base: React con Vite (plantilla react-ts recomendada para profesionalizar el portfolio).

Estilos: TailwindCSS para velocidad + posibilidad de CSS modules si lo prefieres.

Animaciones: Framer Motion (suaves, profesionales).

Componentes UI: shadcn/ui o componentes propios (ligeros).

Forms / Contacto: EmailJS o un endpoint de Netlify/Vercel para enviar mensajes.

Routing: React Router (para páginas internas si las necesitas).

CI / Deploy: Vercel (recomendado) o GitHub Pages.

Testing (opcional): Vitest + Testing Library.

Nota: TypeScript se recomienda para mostrar una postura profesional; si quieres puro JS indícalo en el TO-DO.

Datos extraídos de tu CV (para rellenar secciones automáticamente)

Nombre: Angelo Calvo Pimentel

Localidad: Lima, Perú

Email: angelo.20jcp@gmail.com

Tel: (+51) 947 336 081

LinkedIn: angelojampierre

GitHub: AngeloJampier

Perfil breve sugerido (copy inicial):

Desarrollador Frontend especializado en React y React Native. Experiencia en creación de interfaces modernas, optimización de rendimiento y consumo eficiente de APIs. Familiar con IA aplicada a producto y automatización de pruebas (Cypress, Selenium).

Habilidades clave (usar como skills):

React (Hooks, Context API)

React Native

JavaScript / TypeScript

HTML5, CSS3, Tailwind, Material UI

APIs REST, Axios

Git, Docker (básico)

Cypress / Selenium

IA: Integración de componentes de IA

Certificaciones / links a mostrar:

CoderHouse (React JS, JavaScript)

Udemy (MongoDB)

Scrum (SFC™)

Credly - Instana

Archivos relevantes (estructura recomendada mínima para portafolio React)

/portafolio
├─ public/
│  └─ favicon.ico
├─ src/
│  ├─ assets/            # imágenes, logos, screenshots de proyectos
│  ├─ components/
│  │  ├─ Header.tsx
│  │  ├─ Footer.tsx
│  │  ├─ ProjectCard.tsx
│  │  ├─ SkillBadge.tsx
│  │  └─ ContactForm.tsx
│  ├─ pages/
│  │  ├─ Home.tsx
│  │  ├─ About.tsx
│  │  └─ Projects.tsx
│  ├─ data/
│  │  └─ projects.ts    # metadata de proyectos (nombre, repo, demo, tech, screenshot)
│  ├─ hooks/
│  │  └─ useTheme.ts
│  ├─ styles/
│  │  └─ globals.css
│  ├─ utils/
│  │  └─ formatters.ts
│  ├─ App.tsx
│  └─ main.tsx
├─ package.json
├─ tsconfig.json (si TypeScript)
└─ tailwind.config.js


Tasks (cada tarea incluye subtarea UX/UI para pedir recursos)



1.0 Configuración base del proyecto

 1.1 Crear proyecto con Vite:

npm create vite@latest portafolio --template react-ts (recomendado) o --template react

 1.2 Inicializar Git y rama principal main

 1.3 Instalar dependencias mínimas:

npm install react-router-dom tailwindcss postcss autoprefixer framer-motion react-icons

 1.4 Configurar Tailwind

 1.5 Configurar ESLint + Prettier (opcional)

 1.6 Preparar scripts dev, build, preview

 Subtarea UX/UI: Solicitar Figma (pantalla Home y header), logo en SVG, paleta de colores (HEX), tipografía (Google Fonts o archivos), medidas de espaciado preferidas.

 2.0 Estructura y Layout principal

 2.1 Crear Header, Footer, ScreenWrapper

 2.2 Implementar layout responsive (mobile-first)

 2.3 Crear tema claro/oscuro (toggle)

 Subtarea UX/UI: Pedir componentes de header (links, orden), diseño del hero (texto + imagen) y comportamiento responsive.

3.0 Home / Hero

 3.1 Hero con título, subtítulo, CTA (Ver proyectos / Contacto)

 3.2 Foto o ilustración (avatar) y micro-bio con enlace a CV PDF

 3.3 Animación de entrada (Framer Motion)

 Subtarea UX/UI: Pedir imagen/avatar (formato preferido), copy de hero (titular + sub), redacción corta (1-2 líneas), link al CV en PDF.

4.0 Sobre mí (About)

 4.1 Sección con experiencia resumida, educación, certificaciones

 4.2 Timeline de experiencia (Moventi, Bizflow, educación)

 Subtarea UX/UI: pedir iconos/ilustraciones, versión corta y larga del CV, fotos de certificaciones o enlaces verificados.

5.0 Proyectos (Projects)

 5.1 Componente ProjectCard con:

nombre, descripción corta, tech stack, tags, repo link, demo link, screenshot

 5.2 Página Projects con filtros por tech (React, React Native, IA, Cypress)

 5.3 Modal / detalle del proyecto con imágenes y retos/soluciones

 Subtarea UX/UI: pedir capturas de cada proyecto (png/webp), descripción técnica para cada proyecto (qué hiciste, stack, retos), repo links y demo URLs.

6.0 Skills / Tecnologías

 6.1 Grid de skills con logos/porcentaje (opcional)

 6.2 Badges para mostrar niveles (React, TS, Tailwind, Cypress)

 Subtarea UX/UI: pedir iconos/branding para tecnologías (SVG), y prioridad de skills que quieres destacar.

7.0 Experiencia detallada / CV descargable

 7.1 Componente ExperienceItem con rol, empresa, periodo, responsabilidades

 7.2 Botón para descargar CV (PDF)

 Subtarea UX/UI: pedir versión final del CV en PDF y la imagen de cada empresa (logo).

8.0 Contacto / Formulario

 8.1 Formulario con nombre, email, asunto, mensaje

 8.2 Integración con EmailJS o endpoint (Netlify/Vercel)

 8.3 Mensaje de confirmación y validaciones

 Subtarea UX/UI: pedir texto para mensajes (success / error), diseño del formulario y prioridades (qué campos son obligatorios).

9.0 Footer y redes

 9.1 Enlaces a LinkedIn, GitHub, email, teléfono (opcional)

 9.2 Copyright y versión del sitio

 Subtarea UX/UI: pedir íconos para redes y orden de prioridad.

10.0 Accesibilidad y SEO básico

 10.1 Metatags (Open Graph, Twitter card)

 10.2 Roles ARIA y contraste mínimo WCAG AA

 10.3 Sitemap y robots (si aplica)

 Subtarea UX/UI: pedir texto para meta description y preview image (OG image).

11.0 Performance y optimizaciones

 11.1 Lazy load de imágenes (next-gen / webp)

 11.2 Optimización de screenshots (servir versiones pequeñas)

 11.3 Minimizar dependencias (tree-shaking)

 Subtarea UX/UI: pedir versiones optimizadas de las imágenes o permiso para optimizarlas.

12.0 Testing y QA (opcional)

 12.1 Tests unitarios de componentes críticos (Vitest)

 12.2 Lint + Prettier check en CI

 12.3 Revisión manual en navegadores (Chrome, Safari, Firefox)

 Subtarea UX/UI: pedir lista de resoluciones/targets prioritarios y dispositivos a probar.

13.0 Deploy y CI/CD

 13.1 Configurar deploy en Vercel (o GitHub Pages)

 13.2 Configurar preview deploys por PR

 13.3 Badge de build en README

 Subtarea UX/UI: pedir dominio (custom) si lo usarás y copy para la sección "live demo".

14.0 Documentación (READMEs)

 14.1 README principal con comando de instalación y deploy

 14.2 Contribución (en caso de colaboraciones)

 14.3 CHANGELOG mínima

 Subtarea UX/UI: confirmar qué información quieres pública en el README (email, teléfono, CV link).

Cronograma sugerido (mínimo viable)

Día 1: Configuración base + layout + Hero (1.0, 2.0, 3.0)

Día 2: About + Projects básicos + ProjectCard (4.0, 5.0 parcial)

Día 3: Skills + Experience + Contact + Footer (6.0, 7.0, 8.0, 9.0)

Día 4: SEO, performance, testing básico y deploy (10.0, 11.0, 12.0, 13.0)

Día 5: Ajustes finales, documentación y revisión (14.0)

Ajusta tiempos según tu disponibilidad. Este cronograma asume 1-2 días por bloque en tiempo full.

Reglas de Desarrollo (obligatorias)

Regla 1 — Commits:
NUNCA ejecutar commits automáticos ni merge a main sin tu autorización explícita. Todo commit debe ser aprobado por ti.
Formato de petición de autorización: indicar branch, lista de cambios y commit message — yo esperaré tu OK explícito.

Regla 2 — TO-DO pre-implementación:
Antes de cualquier implementación aparecerá el TO-DO (arriba) que debes aprobar.

Regla 3 — PRs y previews:
Cada feature mayor debe ir en una rama feature/* y abrir PR; el deploy de preview estará disponible para QA (si configuras Vercel).

Regla 4 — Seguridad de datos:
No incluir credenciales ni tokens en el repo. Usar .env.local y variables en CI.

Regla 5 — Estándar de calidad:
Pasar ESLint + Prettier antes de merge (si se activa CI). Opcional: tests mínimos para componentes críticos.

Checklist de entrega final (cuando completes el MVP)

 Portafolio desplegado en Vercel / GitHub Pages

 README con instrucciones y links a demos

 CV descargable visible desde About

 3 proyectos con screenshot + descripción técnica

 Version móvil optimizada

 Tests y Lint pasados en CI (si se configuró)

 Aprobación final del dueño (tú) para merge a main

 Plantillas útiles (ejemplo para projects.ts)


 # 📘 ESPECIFICACIÓN FUNCIONAL — PORTAFOLIO (React.js)

Documento oficial de requerimientos para generar y mantener el proyecto **portafolio** en React + Vite.

Este documento sirve como referencia única para el desarrollo dentro de Cursor.

---

# 1. OBJETIVO DEL PROYECTO
Crear un portafolio web moderno, responsivo y profesional que muestre:

- Identidad personal de Angelo Calvo Pimentel
- Habilidades técnicas
- Experiencia profesional
- Proyectos desarrollados (GitHub / demos)
- Certificaciones
- Información de contacto

El portafolio debe ser rápido, limpio, minimalista, optimizado para SEO y fácil de mantener.

---

# 2. ALCANCE DEL PROYECTO

## 2.1 Secciones principales
El portafolio tendrá estas páginas:

1. **Home (Hero principal)**
2. **Sobre mí**
3. **Proyectos**
4. **Habilidades**
5. **Experiencia**
6. **Certificaciones**
7. **Contacto**
8. **Footer**

---

# 3. REQUERIMIENTOS FUNCIONALES (FR)

## FR-01 — Home / Hero
- Mostrar nombre completo.
- Mostrar titular profesional (Frontend Developer).
- Mostrar breve resumen profesional.
- Botón para ver proyectos.
- Animación suave (Framer Motion).
- Versión responsiva.

**UX requerido:**  
Link Figma / colores / tipografía / avatar.

---

## FR-02 — Sobre mí
- Descripción sobre tu perfil profesional.
- Información basada en tu CV.
- Timeline básico con:
  - Moventi (Developer / IA Engineer)
  - Bizflow (Analista Funcional)
  - Educación UNTELS

**UX requerido:**  
Layout, iconografía y estilo de timeline.

---

## FR-03 — Sección de Proyectos
Cada proyecto debe contener:

- Nombre
- Descripción corta
- Tecnologías usadas
- Link al repositorio GitHub
- Link demo (si existe)
- Screenshot
- Rol desempeñado
- Resumen técnico

**UX requerido:**  
Diseño de cards, tamaño de imágenes, grid.

---

## FR-04 — Sección de Habilidades
- Mostrar habilidades técnicas con badges:
  - React, React Native
  - JavaScript, TypeScript
  - Tailwind, Material UI
  - Cypress, Selenium
  - SQL, MongoDB
  - Java / Spring Boot (opcional)

**UX requerido:**  
Estilo de badges o icons.

---

## FR-05 — Experiencia profesional
- Mostrar experiencias del CV con:
  - Puesto
  - Empresa
  - Periodo
  - Responsabilidades

**UX requerido:**  
Formato de lista o timeline.

---

## FR-06 — Certificaciones
Debe incluir:

- CoderHouse React
- CoderHouse JavaScript
- MongoDB Udemy
- Scrum SFC™
- IBM Instana (Credly)

Cada certificación debe mostrar:

- Logo (opcional)
- Nombre del curso
- Link al certificado

**UX requerido:**  
Estilo: tarjetas o lista con logos.

---

## FR-07 — Formulario de contacto
Campos:

- Nombre
- Email
- Mensaje
- Botón enviar

Funcionalidad:

- Mostrar mensaje de éxito.
- Validaciones mínimas.
- Puede funcionar con EmailJS o endpoint simple.

**UX requerido:**  
Estilo y ubicación.

---

## FR-08 — Footer
Debe incluir:

- © Año actual
- Nombre completo
- Enlaces:
  - LinkedIn
  - GitHub
  - Email

**UX requerido:**  
Estilo minimalista.

---

# 4. REQUERIMIENTOS TÉCNICOS (TR)



## TR-02 — Estructura general
El proyecto debe utilizar organización por:

- components/
- pages/
- data/
- hooks/
- styles/
- utils/

## TR-03 — Performance y optimización
- Imágenes en formato WebP
- Lazy loading en imágenes pesadas
- SEO básico: meta-tags, OG tags
- Accesibilidad WCAG AA mínima

## TR-04 — Responsividad
Debe funcionar correctamente en:

- Móvil (principal)
- Tablet
- Desktop

## TR-05 — Compatibilidad
- Chrome
- Firefox
- Edge
- Safari (opcional)

---

# 5. REQUERIMIENTOS DE CONTENIDO (CR)

## CR-01 — Datos personales (extraídos del CV)
- Nombre: Angelo Calvo Pimentel
- Localidad: Lima — Perú
- Email: angelo.20jcp@gmail.com
- Teléfono: (+51) 947 336 081
- LinkedIn: angelojampierre
- GitHub: AngeloJampier

## CR-02 — Perfil profesional
Debe incluir:

> Desarrollador Frontend con experiencia en React, React Native, integración de IA y automatización. Experiencia en la creación de interfaces modernas, consumo eficiente de APIs y optimización de performance.

## CR-03 — Información de proyectos
El portafolio debe incluir mínimo:

1. **Gasonet — Backoffice**
2. **REDCOL — Llanqay**
3. **AdelaHR — Demo Integración**

---

# 6. REQUERIMIENTOS UX/UI (UXR)

Cada módulo debe solicitar:

- Enlace Figma
- Colores principales y secundarios
- Tipografía (Google Fonts)
- Spacing rules
- Componentes: Buttons, grids, cards
- Imágenes optimizadas

---

# 7. REQUERIMIENTOS DE DESPLIEGUE (DR)

## DR-01 — Hosting recomendado
- Vercel (prioridad)
- GitHub Pages (alternativa)

## DR-02 — Commits y CI/CD
- Nunca auto-commitear.
- Todo commit debe ser autorizado por Angelo.
- Branches: `feature/*`
- PRs opcionales.

**Formato de autorización de commit:**