📘 PORTAFOLIO — Especificación de Actualización v3 (Next.js)

Esta versión reemplaza a v2. Se corrigió con base en tu CV oficial (CV_Angelo_Calvo_Pimentel_AI_Engineer.pdf). Las secciones 5–8 (UX/UI global, técnico, reglas, checklist) no cambian respecto a v2 — solo cambia el contenido (perfil, skills, experiencia, proyectos, certificaciones).

🔄 Qué se corrigió respecto a v2
v2 (mi suposición)	v3 (según tu CV oficial)
"3+ years of frontend development experience" (texto del terminal)	AI Engineer / Fullstack Developer desde Ago 2024 — no reescribir como "3+ años" sin contexto
LangChain, RAG, AI Agents, MCP mostrados como "skills" al mismo nivel que React	El CV los marca explícitamente como "en fortalecimiento" (autodidacta), distintos de lo "aplicado profesionalmente" — se mantiene esa distinción en el portafolio
Java / Spring Boot en el grid general de Skills	El CV dice Node.js y .NET, no Java/Spring Boot — eso viene de tu trabajo reciente en AdelaHR/ms-llanqay, que no está en esta versión del CV. Pendiente tu decisión (ver TO-DO)
Certificaciones: 5 ítems	Se agregan 3: Android y Kotlin (Udemy), Java y BlueJ (Udemy), AWS Certified Cloud Practitioner Essentials (AWS)
Timeline sin fecha exacta de Bizflow	Se agrega: Bizflow — Analista Funcional, Nov 2021 – May 2023
Proyectos en una sola lista	Se divide en "Proyectos de IA" (Vapi, MiaSoft — como en el CV) y "Proyectos Fullstack" (AdelaHR, Gasonet, REDCOL — no aparecen en el CV de AI Engineer porque no son proyectos de IA)
WhatsApp: número sin confirmar	Confirmado por el CV: +51 947 336 081
Skills sin bases de datos	Se agrega categoría Bases de Datos: SQL Server, MySQL, MongoDB
Tools: solo Git/GitHub	Se agrega: Azure DevOps, Jira, Postman
✅ TO-DO previo (actualizado — varios ítems de v2 ya se resolvieron)
 Confirmar número de WhatsApp → confirmado: +51 947 336 081
 Confirmar universidad/fecha de educación → confirmado: UNTELS, 2019–2024
 Decidir sobre Java/Spring Boot: ¿lo muestro solo dentro de la tarjeta del proyecto AdelaHR (como tech específica de ese proyecto), o lo agrego también al grid general de Skills aunque no esté en tu CV? Recomendación: solo en la tarjeta del proyecto, para no generar inconsistencia si un recruiter compara portafolio vs CV.
 Confirmar si mantienes el detalle técnico "Vapi + ElevenLabs + GPT-4" para el proyecto de cobranza, o usas solo "Vapi" como dice el CV textualmente.
 Confirmar si REDCOL–Llanqay y AdelaHR/ms-llanqay son el mismo proyecto (ninguno de los dos aparece en este CV, así que no se puede resolver desde aquí).
 Aprobar la distinción visual "aplicado profesionalmente" vs "en fortalecimiento" para las skills de IA (sección 4, FR-03) — es una recomendación mía para credibilidad ante entrevistas técnicas, no una obligación.
 Nota aparte (no bloquea nada): tu CV dice "Angular (básico)", pero por el trabajo reciente en adelahr-frontend pareciera que tu nivel real ya es mayor — vale la pena actualizarlo también en el CV, no solo en el portafolio.
 Recordatorio: no se permiten commits ni merges automáticos (sección 7)
1. Objetivo de esta actualización

Igual que en v2: reflejar tu posicionamiento actual como AI Engineer & Fullstack Developer, corregir deuda de UX (scroll horizontal, jerarquía de botones) y arreglar el ícono del botón de contacto. La diferencia es que ahora el contenido está verificado contra tu CV oficial, no inferido.

2. Alcance

Sin cambios respecto a v2: Home/Hero, About, Skills, Experience, Projects, Certifications, Contact, Footer.

3. Perfil actualizado (contenido base, verificado con CV)

Nombre: Angelo Calvo Pimentel Título CV: AI Engineer | Generative AI | Fullstack Developer Rol actual: AI Engineer / Fullstack Developer — Moventi (Ago 2024 – Actualidad) Formación: Bachiller en Ingeniería de Sistemas — Universidad Nacional Tecnológica de Lima Sur (2019–2024) Ubicación: Lima, Perú Contacto: angelo.20jcp@gmail.com · (+51) 947 336 081 · github.com/AngeloJampier · linkedin.com/in/angelojampierre

Headline sugerido (Hero):

"AI Engineer & Fullstack Developer — integrando IA Generativa en productos financieros de alta transaccionalidad."

Sub-copy sugerido (Hero):

"Diseño flujos Data → Model → API → Application y construyo soluciones escalables en React y React Native. Actualmente fortaleciendo LangChain, RAG y AI Agents para especializarme como Generative AI Engineer."

Bio sugerida (About) — adaptada casi textual de tu resumen profesional:

"AI Engineer / Fullstack Developer con más de 1 año de experiencia integrando modelos de Inteligencia Artificial Generativa (LLMs) en aplicaciones web y móviles mediante APIs, dentro de entornos financieros de alta transaccionalidad. Diseño flujos de integración Data → Model → API → Application y desarrollo soluciones escalables en React y React Native, con foco en automatización de procesos y eficiencia operativa. Actualmente fortaleciendo conocimientos en Python, LangChain, arquitecturas RAG, AI Agents y servicios cloud (AWS), con el objetivo de especializarme como Generative AI Engineer en entornos bancarios, fintech y tecnológicos."

Nota: esta bio usa lenguaje casi idéntico al de tu CV a propósito — así un recruiter que lea ambos documentos ve un mensaje consistente.

4. Requerimientos funcionales por sección (FR)
FR-01 — Hero
Reemplazar headline y sub-copy actuales por los de la sección 3.
Corregir/eliminar la línea de "3+ years of frontend development experience" en cualquier lugar donde aparezca — no coincide con el CV. Ver FR-02 para la línea equivalente en el terminal de About.
Mantener botones Get In Touch / Resume y jerarquía visual de la sección 5.4 (sin cambios).
FR-02 — About
Actualizar bio con el texto de la sección 3.
En el bloque de terminal, corregir:
$ uptime → en vez de "3+ years of frontend development experience", usar algo verificable: "AI Engineer desde 2024 · +1 año integrando IA Generativa en producción"
$ ls ~/skills/ → actualizar para reflejar categorías reales (ver FR-03)
Opcional: agregar una línea de "intereses" al final de About, tomada del CV: "IA aplicada a productos digitales · Arquitectura de software (Clean Architecture, SOLID) · Automatización de procesos · Cloud Computing."
FR-03 — Skills (reestructurado según CV)
Categoría	Contenido
Frontend	React, React Native, Angular (básico), JavaScript / TypeScript, Tailwind CSS
Backend	Node.js, .NET (básico–intermedio), APIs REST / Microservicios
Bases de Datos (nueva)	SQL Server, MySQL, MongoDB
IA — Aplicado profesionalmente	LLM Integration (vía API), AI API Integration, diseño de flujos Data→Model→API→Application, Cloud AI Services (AWS/Azure — nivel básico)
IA — En fortalecimiento	Python, LangChain, CrewAI, Arquitecturas RAG, AI Agents, MCP, Vector Databases, Embeddings, Prompt Engineering
QA / Testing	Cypress, Selenium, pruebas funcionales (entornos QAS)
Herramientas y Metodologías	Git, Azure DevOps, Jira, Postman, Scrum

Recomendación de UX (opcional, no obligatoria): diferenciar visualmente los badges de "Aplicado profesionalmente" (relleno sólido) de los de "En fortalecimiento" (outline o borde punteado). Esto es honesto y además juega a tu favor en entrevistas técnicas: si te preguntan por RAG, el portafolio ya está comunicando "estoy fortaleciendo esto", no "lo domino en producción" — evita el tipo de gap que se notó en la entrevista de SEIDOR.

Como ahora son 7 categorías en vez de 3, el grid actual (3 columnas) necesita ajustarse — sugerido: 3 columnas en desktop / 1 en mobile, con las categorías de IA agrupadas visualmente (por ejemplo, un bloque "Inteligencia Artificial" que internamente separa "aplicado" de "en fortalecimiento").

FR-04 — Experience / Learning Journey (fechas verificadas)
Ago 2024 – Actualidad — AI Engineer / Fullstack Developer, Moventi "Desarrollo e integración de soluciones de IA Generativa mediante consumo de APIs de modelos LLM, orientadas a automatización de procesos en un entorno financiero de alta transaccionalidad. Diseño de flujos Data→Model→API→Application, integración de IA en apps React/React Native, consumo de APIs REST/microservicios con SQL y MongoDB, automatización de pruebas (Cypress, Selenium)."
Nov 2021 – May 2023 — Analista Funcional, Bizflow (nueva entrada, faltaba en v2) "Levantamiento y documentación de requerimientos funcionales, desarrollo con JavaScript y SQL, diseño de reportes y dashboards automatizados, coordinación con equipos de desarrollo/QA/soporte e interacción directa con clientes."
2019 – 2024 — Bachiller en Ingeniería de Sistemas, UNTELS
2023 — Desarrollo Frontend con React, CoderHouse

Nota: hay un espacio entre May 2023 (fin Bizflow) y Ago 2024 (inicio Moventi) que el CV no explica — no hace falta llenarlo en el portafolio, es normal no detallar cada mes.

FR-05 — Projects (dividido en dos sub-secciones, igual que el CV)

Proyectos de IA

Vapi — Agente de Voz IA para Cobranzas (Moventi, cliente Finanty) "Implementación de un agente de voz basado en IA (Vapi) para automatizar llamadas de cobranza y recordatorio de pago. Diseño del flujo conversacional para gestionar el proceso de cobro de forma automatizada, reduciendo la intervención manual del equipo de cobranzas." → Badge "Proyecto privado" (sin repo/demo). (Pendiente: confirmar si agregas el detalle técnico Vapi+ElevenLabs+GPT-4 o dejas el texto tal cual el CV)
MiaSoft — Asistente de IA para Gestión Documental (iniciativa interna, Moventi) "Desarrollo de un asistente de IA para la carga y organización automática de documentación de proyectos, con generación automática de resúmenes diarios para Project Managers." → Badge "Proyecto privado".

Proyectos Fullstack

AdelaHR / ms-llanqay — Plataforma HR: frontend Angular + backend Java/Spring Boot (microservicios). (Tech no incluida en el CV — mostrar aquí, dentro de la tarjeta, no en el grid general de Skills — ver TO-DO)
Gasonet — Backoffice (mantener si sigue vigente)
REDCOL — Llanqay (confirmar si es duplicado de #3)
FR-06 — Certifications (lista completa según CV)
CoderHouse — React JS
CoderHouse — JavaScript
Udemy — MongoDB
Udemy — Android y Kotlin (nueva)
Udemy — Java y BlueJ (nueva)
Scrum Fundamentals Certified (SFC™)
IBM Automation Intermediate – Instana (Credly)
AWS Certified Cloud Practitioner Essentials — AWS (nueva, destacar con badge/tag "Cloud" ya que respalda tu claim de AWS)
FR-07 — Contacto

Sin cambios respecto a v2: ícono de correo en el botón "Send Message" (EmailJS) + botón de WhatsApp con el número ya confirmado: https://wa.me/51947336081?text=Hola%20Angelo,%20vi%20tu%20portafolio...

FR-08 — Footer

Sin cambios respecto a v2.

5–8. UX/UI global, requerimientos técnicos, reglas de desarrollo, checklist final

Sin cambios respecto a v2 — mantener tal cual: paleta de color (5.2), tipografía (5.3), jerarquía de botones (5.4), navegación responsive (5.5), elemento de firma visual tipo terminal (5.6), accesibilidad (5.7), stack técnico (sección 6), reglas de commits/ramas (sección 7) y checklist de entrega (sección 8).