import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Tipos de idioma
export type Language = 'en' | 'es';

// Traducciones
const translations = {
  en: {
    // Navbar
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',

    // Hero
    hi: "Hi, I'm",
    frontendDeveloper: 'Frontend Developer specializing in',
    react: 'React',
    reactNative: 'React Native',
    aiIntegration: 'and AI integration',
    passionateDeveloper: 'Passionate about creating modern interfaces, efficient API consumption, and performance optimization. Experience with AI integration and test automation using Cypress and Selenium.',
    getInTouch: 'Get In Touch',
    resume: 'Resume',
    connectWithMe: 'Connect with Me',

    // About
    aboutMe: 'About Me',
    passionateAbout: 'Passionate about technology, open-source software, and continuous learning',
    helloWorld: 'Hello, World! 🌍',
    aboutDescription1: "I'm Angelo, a passionate Frontend Developer with experience in React, React Native, and modern web technologies. My journey in tech began with a curiosity for creating beautiful user interfaces and has evolved into a dedication to building efficient, scalable applications.",
    aboutDescription2: "With over 3 years of experience in frontend development, I've specialized in creating modern interfaces, optimizing performance, and integrating AI features into user-friendly applications.",
    whatDrivesMe: 'What Drives Me 🚀',
    drives: [
      'Creating modern, responsive user interfaces with React and React Native',
      'Optimizing application performance and user experience',
      'Integrating AI features and automation testing with Cypress',
      'Building efficient APIs and managing application state'
    ],
    developmentPhilosophy: 'Build interfaces that users love, code that developers admire.',

    // Skills
    skillsTechnologies: 'Skills & Technologies',
    comprehensiveToolkit: 'A comprehensive toolkit built through hands-on experience and continuous learning',
    programmingLanguages: 'Frontend Technologies',
    stylingUi: 'Styling & UI',
    toolsTesting: 'Tools & Testing',
    learningJourney: 'Learning Journey',

    // Projects
    featuredProjects: 'Featured Projects',
    projectShowcase: 'A showcase of my work in frontend development, mobile apps, and AI integration projects',
    viewGithubProfile: 'View GitHub Profile',
    exploreMoreProjects: 'Explore More Projects',
    moreProjectsDescription: 'Check out my GitHub profile for more projects, contributions, and code samples. I\'m always working on something new!',

    // Experience
    professionalExperience: 'Professional Experience',
    workExperience: 'Work Experience',
    education: 'Education',
    certifications: 'Certifications',

    // Contact
    contactMe: 'Contact Me',
    getInTouchDescription: 'Let\'s work together! Feel free to reach out for opportunities or just to say hello.',
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    sendMessage: 'Send Message',
    sending: 'Sending...',
    messageSent: 'Message sent successfully!',
    messageError: 'Failed to send message. Please try again.',
    location: 'Location',
    phone: 'Phone',

    // Footer
    copyright: 'All rights reserved.',

    // Language
    language: 'Language',
    english: 'English',
    spanish: 'Español'
  },
  es: {
    // Navbar
    home: 'Inicio',
    about: 'Sobre mí',
    skills: 'Habilidades',
    projects: 'Proyectos',
    experience: 'Experiencia',
    contact: 'Contacto',

    // Hero
    hi: "Hola, soy",
    frontendDeveloper: 'Desarrollador Frontend especializado en',
    react: 'React',
    reactNative: 'React Native',
    aiIntegration: 'e integración de IA',
    passionateDeveloper: 'Apasionado por crear interfaces modernas, consumo eficiente de APIs y optimización de rendimiento. Experiencia con integración de IA y automatización de pruebas usando Cypress y Selenium.',
    getInTouch: 'Ponte en Contacto',
    resume: 'Currículum',
    connectWithMe: 'Conecta Conmigo',

    // About
    aboutMe: 'Sobre Mí',
    passionateAbout: 'Apasionado por la tecnología, el software de código abierto y el aprendizaje continuo',
    helloWorld: '¡Hola Mundo! 🌍',
    aboutDescription1: "Soy Angelo, un apasionado Desarrollador Frontend con experiencia en React, React Native y tecnologías web modernas. Mi viaje en tecnología comenzó con la curiosidad por crear interfaces hermosas y ha evolucionado hacia una dedicación para construir aplicaciones eficientes y escalables.",
    aboutDescription2: "Con más de 3 años de experiencia en desarrollo frontend, me he especializado en crear interfaces modernas, optimizar el rendimiento e integrar características de IA en aplicaciones fáciles de usar.",
    whatDrivesMe: 'Lo Que Me Impulsa 🚀',
    drives: [
      'Crear interfaces de usuario modernas y responsivas con React y React Native',
      'Optimizar el rendimiento y la experiencia del usuario',
      'Integrar características de IA y pruebas de automatización con Cypress',
      'Construir APIs eficientes y gestionar el estado de aplicaciones'
    ],
    developmentPhilosophy: 'Construye interfaces que los usuarios amen, código que los desarrolladores admiren.',

    // Skills
    skillsTechnologies: 'Habilidades y Tecnologías',
    comprehensiveToolkit: 'Un conjunto completo de herramientas construido a través de experiencia práctica y aprendizaje continuo',
    programmingLanguages: 'Tecnologías Frontend',
    stylingUi: 'Estilos y UI',
    toolsTesting: 'Herramientas y Testing',
    learningJourney: 'Trayectoria de Aprendizaje',

    // Projects
    featuredProjects: 'Proyectos Destacados',
    projectShowcase: 'Una muestra de mi trabajo en desarrollo frontend, aplicaciones móviles y proyectos de integración de IA',
    viewGithubProfile: 'Ver Perfil de GitHub',
    exploreMoreProjects: 'Explorar Más Proyectos',
    moreProjectsDescription: '¡Revisa mi perfil de GitHub para más proyectos, contribuciones y muestras de código. Siempre estoy trabajando en algo nuevo!',

    // Experience
    professionalExperience: 'Professional Experience',
    workExperience: 'Work Experience',
    education: 'Education',
    certifications: 'Certifications',

    // Experience Details - Moventi
    moventiTitle: 'Desarrollador / Ingeniero IA – Moventi',
    moventiPeriod: 'Ago 2024 – Actualidad',
    moventiResp1: 'Desarrollo de componentes escalables utilizando React y Hooks',
    moventiResp2: 'Construcción de interfaces móviles con React Native integradas con módulos Java',
    moventiResp3: 'Implementación de IA en funcionalidades clave para automatizar procesos',
    moventiResp4: 'Consumo de microservicios y APIs, optimizando el rendimiento del frontend',
    moventiResp5: 'Integración con bases de datos SQL y MongoDB',
    moventiResp6: 'Validación automatizada mediante Cypress y Selenium',

    // Experience Details - Bizflow
    bizflowTitle: 'Analista Funcional – Bizflow',
    bizflowPeriod: 'Nov 2021 – May 2023',
    bizflowResp1: 'Desarrollo de funcionalidades con JavaScript y SQL',
    bizflowResp2: 'Creación de reportes automatizados y dashboards',
    bizflowResp3: 'Coordinación funcional con equipos de desarrollo y soporte',
    bizflowResp4: 'Documentación técnica y levantamiento de información con el cliente',

    // Education
    systemsEngineering: 'Bachelor of Systems Engineering',
    untels: 'National University of Technology Lima South - UNTELS',
    frontendReactCoderhouse: 'Frontend Development with React',
    coderhouse: 'CoderHouse',
    intermediateEnglish: 'Intermediate English',
    untelsInstitution: 'National University of Technology Lima South - UNTELS',
    online: 'Online',

    // Certifications
    reactJsCoderhouse: 'React JS – CoderHouse',
    javascriptCoderhouse: 'JavaScript – CoderHouse',
    mongodbUdemy: 'MongoDB – Udemy',
    scrumCertified: 'Scrum Fundamentals Certified (SFC™)',
    ibmInstana: 'IBM automation intermediate instana – Credly',

    // Contact
    contactMe: 'Contáctame',
    getInTouchDescription: '¡Trabajemos juntos! No dudes en contactarme para oportunidades o simplemente para saludar.',
    name: 'Nombre',
    email: 'Correo electrónico',
    subject: 'Asunto',
    message: 'Mensaje',
    sendMessage: 'Enviar Mensaje',
    sending: 'Enviando...',
    messageSent: '¡Mensaje enviado exitosamente!',
    messageError: 'Error al enviar mensaje. Por favor, inténtalo de nuevo.',
    location: 'Ubicación',
    phone: 'Teléfono',

    // Footer
    copyright: 'Todos los derechos reservados.',

    // Language
    language: 'Idioma',
    english: 'Inglés',
    spanish: 'Español'
  }
};

// Contexto
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string | string[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Hook personalizado
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    // Provide default values during SSR or before provider is mounted
    return {
      language: 'en' as Language,
      setLanguage: (() => {}) as (lang: Language | ((prev: Language) => Language)) => void,
      t: (key: string) => key, // Return key as fallback
    };
  }
  return context;
};

// Provider
interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  // Cargar idioma desde localStorage al montar
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'es')) {
      setLanguageState(savedLanguage);
    }
  }, []);

  // Guardar idioma en localStorage cuando cambie
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  // Función de traducción
  const t = (key: string): string | string[] => {
    const value = translations[language][key as keyof typeof translations.en];
    if (value === undefined) return key;
    // Si es un array, retornarlo como está; si es string, retornarlo
    return Array.isArray(value) ? value : String(value);
  };

  const value = {
    language,
    setLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
