
import { Experience, Education, Testimonial, Skill, SocialLink, Profile, UIStrings, Certification } from './types';

/* ==========================================
   UI STRINGS & TRANSLATIONS
   ========================================== */
export const UI_STRINGS: Record<string, UIStrings> = {
  es: {
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      skills: "Habilidades",
      certifications: "Certificaciones",
      testimonials: "Recomendaciones",
      contact: "Contactar"
    },
    hero: {
      badge: "Abierto a nuevas oportunidades",
      viewWork: "Ver Experiencia"
    },
    about: {
      title: "Sobre mí",
      education: "Educación",
      languages: "Idiomas",
      grade: "Nota",
      readMore: "Leer más",
      readLess: "Leer menos",
      showMore: "Ver más educación",
      showLess: "Ver menos educación"
    },
    experience: {
      title: "Experiencia Profesional",
      download: "Descargar CV"
    },
    skills: {
      title: "Arsenal Técnico",
      categories: {
        frontend: "Frontend Core",
        backend: "Backend & DB",
        tools: "Herramientas & DevOps",
        soft: "Soft Skills"
      }
    },
    certifications: {
      title: "Licencias y Certificaciones",
      issued: "Expedición",
      credential: "ID Credencial",
      showMore: "Ver más certificaciones",
      showLess: "Ver menos certificaciones",
      empty: "No se encontraron certificaciones para esta categoría.",
      filters: {
        all: "Todas",
        angular: "Angular",
        react: "React / Web",
        web: "Desarrollo Web",
        backend: "Backend / SQL",
        language: "Idiomas"
      }
    },
    testimonials: {
      title: "Lo que dicen de mí",
      showMore: "Cargar más recomendaciones",
      readMore: "Leer más",
      readLess: "Leer menos",
      empty: "No hay recomendaciones en esta categoría.",
      filters: {
        all: "Todas",
        manager: "Managers",
        colleague: "Compañeros",
        academic: "Académico"
      }
    },
    contact: {
      title: "¿Preparado para impulsar tu frontend?",
      text: "Actualmente estoy abierto a nuevos retos. Ya sea para una consulta o saludar, ¡haré lo posible por responderte!",
      rights: "Todos los derechos reservados.",
      built: "Construido con React, TypeScript y Tailwind CSS"
    },
    recruiterFilter: {
      title: "Validación de la oferta",
      intro: "Para asegurar que no perdemos el tiempo mutuamente, por favor responde a estas breves preguntas sobre la posición.",
      startButton: "Comenzar validación",
      successMessage: "¡Genial! Parece que encajamos.",
      successButton: "Contactar ahora",
      rejectTitle: "No encajamos",
      rejectButton: "Entendido, gracias",
      yes: "Sí",
      no: "No",
      questions: [] 
    }
  },
  ca: {
    nav: {
      about: "Sobre mi",
      experience: "Experiència",
      skills: "Habilitats",
      certifications: "Certificacions",
      testimonials: "Recomanacions",
      contact: "Contactar"
    },
    hero: {
      badge: "Obert a noves oportunitats",
      viewWork: "Veure Experiència"
    },
    about: {
      title: "Sobre mi",
      education: "Educació",
      languages: "Idiomes",
      grade: "Nota",
      readMore: "Llegir més",
      readLess: "Llegir menys",
      showMore: "Veure més educació",
      showLess: "Veure menys educació"
    },
    experience: {
      title: "Experiència Professional",
      download: "Descarregar CV"
    },
    skills: {
      title: "Arsenal Tècnic",
      categories: {
        frontend: "Frontend Core",
        backend: "Backend & DB",
        tools: "Eines & DevOps",
        soft: "Soft Skills"
      }
    },
    certifications: {
      title: "Llicències i Certificacions",
      issued: "Expedició",
      credential: "ID Credencial",
      showMore: "Veure més certificacions",
      showLess: "Veure menys certificacions",
      empty: "No s'han trobat certificacions per a aquesta categoria.",
      filters: {
        all: "Totes",
        angular: "Angular",
        react: "React / Web",
        web: "Desenvolupament Web",
        backend: "Backend / SQL",
        language: "Idiomes"
      }
    },
    testimonials: {
      title: "El que diuen de mi",
      showMore: "Carregar més recomanacions",
      readMore: "Llegir més",
      readLess: "Llegir menys",
      empty: "No hi ha recomanacions en aquesta categoria.",
      filters: {
        all: "Totes",
        manager: "Managers",
        colleague: "Companys",
        academic: "Acadèmic"
      }
    },
    contact: {
      title: "Preparat per impulsar el teu frontend?",
      text: "Actualment estic obert a nous reptes. Ja sigui per a una consulta o saludar, faré el possible per respondre't!",
      rights: "Tots els drets reservats.",
      built: "Construït amb React, TypeScript i Tailwind CSS"
    },
    recruiterFilter: {
      title: "Validació de l'oferta",
      intro: "Per assegurar que no perdem el temps mútuament, si us plau respon a aquestes breus preguntes sobre la posició.",
      startButton: "Començar validació",
      successMessage: "Genial! Sembla que encaixem.",
      successButton: "Contactar ara",
      rejectTitle: "No encaixem",
      rejectButton: "Entès, gràcies",
      yes: "Sí",
      no: "No",
      questions: []
    }
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      certifications: "Certifications",
      testimonials: "Testimonials",
      contact: "Contact"
    },
    hero: {
      badge: "Open to new opportunities",
      viewWork: "View Experience"
    },
    about: {
      title: "About Me",
      education: "Education",
      languages: "Languages",
      grade: "Grade",
      readMore: "Read more",
      readLess: "Read less",
      showMore: "Show more education",
      showLess: "Show less education"
    },
    experience: {
      title: "Work Experience",
      download: "Download CV"
    },
    skills: {
      title: "Technical Arsenal",
      categories: {
        frontend: "Frontend Core",
        backend: "Backend & DB",
        tools: "Tools & DevOps",
        soft: "Soft Skills"
      }
    },
    certifications: {
      title: "Licenses & Certifications",
      issued: "Issued",
      credential: "Credential ID",
      showMore: "Show more certifications",
      showLess: "Show less certifications",
      empty: "No certifications found for this category.",
      filters: {
        all: "All",
        angular: "Angular",
        react: "React / Web",
        web: "Web Development",
        backend: "Backend / SQL",
        language: "Languages"
      }
    },
    testimonials: {
      title: "What they say about me",
      showMore: "Load more testimonials",
      readMore: "Read more",
      readLess: "Read less",
      empty: "No testimonials in this category.",
      filters: {
        all: "All",
        manager: "Managers",
        colleague: "Colleagues",
        academic: "Academic"
      }
    },
    contact: {
      title: "Ready to boost your frontend?",
      text: "I am currently open to new challenges. Whether for a query or just to say hi, I'll do my best to get back to you!",
      rights: "All rights reserved.",
      built: "Built with React, TypeScript and Tailwind CSS"
    },
    recruiterFilter: {
      title: "Offer Validation",
      intro: "To ensure we don't waste each other's time, please answer these quick questions about the position.",
      startButton: "Start Validation",
      successMessage: "Great! It looks like a match.",
      successButton: "Contact Now",
      rejectTitle: "Not a match",
      rejectButton: "Understood, thanks",
      yes: "Yes",
      no: "No",
      questions: []
    }
  }
};

/* ==========================================
   RECRUITER FILTER QUESTIONS
   ========================================== */
const RECRUITER_QUESTIONS_ES = [
  { id: 'salary', text: '¿El rango salarial supera los 72k € anuales?', requiredAnswer: true, failMessage: 'Gracias por el interés, pero actualmente no considero ofertas por debajo de ese rango salarial.' },
  { id: 'stack', text: '¿El puesto es principalmente para Frontend (React, Next.js o Angular)?', requiredAnswer: true, failMessage: 'Mi foco y pasión es el desarrollo Frontend. No busco roles Fullstack puros o Backend.' },
  { id: 'contract', text: '¿Es un contrato indefinido en España?', requiredAnswer: true, failMessage: 'Busco estabilidad con contrato indefinido en España.' },
  { id: 'language', text: '¿El idioma principal del equipo es el español?', requiredAnswer: true, failMessage: 'Prefiero entornos donde el idioma principal de comunicación sea el español.' },
  { id: 'location', text: '¿Es 100% remoto o híbrido dentro de la provincia de Barcelona?', requiredAnswer: true, failMessage: 'Solo valoro opciones 100% remotas o híbridas si la oficina está en Barcelona provincia.' },
  { id: 'vibes', text: '¿Hay un buen ambiente de trabajo?', requiredAnswer: true, failMessage: 'El ambiente y la cultura de equipo son fundamentales para mí.' },
];

const RECRUITER_QUESTIONS_CA = [
  { id: 'salary', text: 'El rang salarial supera els 72k € anuals?', requiredAnswer: true, failMessage: 'Gràcies per l\'interès, però actualment no considero ofertes per sota d\'aquest rang salarial.' },
  { id: 'stack', text: 'El lloc és principalment per a Frontend (React, Next.js o Angular)?', requiredAnswer: true, failMessage: 'El meu focus i passió és el desenvolupament Frontend. No busco rols Fullstack purs o Backend.' },
  { id: 'contract', text: 'És un contracte indefinit a Espanya?', requiredAnswer: true, failMessage: 'Busco estabilitat amb contracte indefinit a Espanya.' },
  { id: 'language', text: 'L\'idioma principal de l\'equip és espanyol o català?', requiredAnswer: true, failMessage: 'Prefereixo entorns on l\'idioma principal de comunicació sigui local.' },
  { id: 'location', text: 'És 100% remot o híbrid dins de la província de Barcelona?', requiredAnswer: true, failMessage: 'Només valoro opcions 100% remotes o híbrides si l\'oficina està a Barcelona província.' },
  { id: 'vibes', text: 'Hi ha un bon ambient de treball?', requiredAnswer: true, failMessage: 'L\'ambient i la cultura d\'equip són fonamentals per a mi.' },
];

const RECRUITER_QUESTIONS_EN = [
  { id: 'salary', text: 'Does the salary range exceed €72k/year?', requiredAnswer: true, failMessage: 'Thanks for the interest, but I am currently not considering offers below that salary range.' },
  { id: 'stack', text: 'Is the role primarily Frontend (React, Next.js, or Angular)?', requiredAnswer: true, failMessage: 'My focus and passion is Frontend development. I am not looking for pure Fullstack or Backend roles.' },
  { id: 'contract', text: 'Is it a permanent contract in Spain?', requiredAnswer: true, failMessage: 'I am looking for stability with a permanent contract in Spain.' },
  { id: 'language', text: 'Is Spanish the main language of the team?', requiredAnswer: true, failMessage: 'I prefer environments where the main communication language is Spanish.' },
  { id: 'location', text: 'Is it 100% remote or hybrid within Barcelona province?', requiredAnswer: true, failMessage: 'I only consider 100% remote options or hybrid if the office is within Barcelona province.' },
  { id: 'vibes', text: 'Is there a good work environment?', requiredAnswer: true, failMessage: 'Team culture and environment are fundamental to me.' },
];

UI_STRINGS.es.recruiterFilter.questions = RECRUITER_QUESTIONS_ES;
UI_STRINGS.ca.recruiterFilter.questions = RECRUITER_QUESTIONS_CA;
UI_STRINGS.en.recruiterFilter.questions = RECRUITER_QUESTIONS_EN;

/* ==========================================
   PROFILE DATA
   ========================================== */
export const PROFILE: Profile = {
  name: "Jonatan Martín Garcia",
  title: {
    es: "Senior Frontend Engineer",
    ca: "Senior Frontend Engineer",
    en: "Senior Frontend Engineer"
  },
  headline: {
    es: "Senior Frontend Engineer | Angular Expert | Next.js Developer | Mentor | Technical Reference",
    ca: "Senior Frontend Engineer | Angular Expert | Next.js Developer | Mentor | Technical Reference",
    en: "Senior Frontend Engineer | Angular Expert | Next.js Developer | Mentor | Technical Reference"
  },
  location: "Esplugues de Llobregat, Barcelona",
  email: "nazangarcia@gmail.com",
  summary: {
    es: "Soy Jonatan Martín Garcia, un Desarrollador Frontend Senior especializado en React / NextJS, Angular y Capacitor, apasionado por crear soluciones web innovadoras y eficientes. Mi enfoque se centra en la implementación de tecnologías avanzadas para desarrollar interfaces de usuario intuitivas y experiencias de usuario excepcionales. A lo largo de mi carrera, he tenido el privilegio de liderar y contribuir a proyectos significativos, destacándome en el desarrollo de sistemas eCommerce y aplicaciones internas para importantes compañías de seguros. Estas experiencias han reforzado mi habilidad para entregar soluciones que no solo cumplen, sino que superan las expectativas del cliente. Comprometido con el crecimiento profesional y la excelencia técnica, he completado varias certificaciones y cursos en áreas clave como Angular, ReactiveX - RxJs, y SQL. Estas formaciones me permiten mantenerme al día con las últimas tendencias y tecnologías en el desarrollo web.",
    ca: "Sóc Jonatan Martín Garcia, un Desenvolupador Frontend Sènior especialitzat en React / NextJS, Angular i Capacitor, apassionat per crear solucions web innovadores i eficients. El meu enfocament es centra en la implementació de tecnologies avançades per desenvolupar interfícies d'usuari intuïtives i experiències d'usuari excepcionals. Al llarg de la meva carrera, he tingut el privilegi de liderar i contribuir a projectes significatius, destacant-me en el desenvolupament de sistemes eCommerce i aplicacions internes per a importants companyies d'assegurances. Aquestes experiències han reforçat la meva habilitat per lliurar solucions que no només compleixen, sinó que superen les expectatives del client.",
    en: "I am Jonatan Martín Garcia, a Senior Frontend Engineer specialized in React / NextJS, Angular and Capacitor, passionate about creating innovative and efficient web solutions. My focus is on the implementation of advanced technologies to develop intuitive user interfaces and exceptional user experiences. Throughout my career, I have had the privilege of leading and contributing to significant projects, standing out in the development of eCommerce systems and internal applications for major insurance companies."
  },
  languages: [
    { 
      name: { es: "Español", ca: "Espanyol", en: "Spanish" }, 
      level: { es: "Nativo", ca: "Natiu", en: "Native" },
      proficiency: 100
    },
    { 
      name: { es: "Catalán", ca: "Català", en: "Catalan" }, 
      level: { es: "Nativo", ca: "Natiu", en: "Native" },
      proficiency: 100
    },
    { 
      name: { es: "Inglés", ca: "Anglès", en: "English" }, 
      level: { es: "Competencia profesional", ca: "Competència professional", en: "Professional Working" },
      proficiency: 80
    }
  ]
};

export const SOCIALS: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/jonatan-martin-garcia",
    icon: "linkedin"
  },
  {
    name: "Email",
    url: "mailto:nazangarcia@gmail.com",
    icon: "mail"
  }
];

/* ==========================================
   EXPERIENCE DATA
   ========================================== */
export const EXPERIENCE: Experience[] = [
  {
    id: "gft",
    company: "GFT Technologies",
    logoUrl: "https://logo.clearbit.com/gft.com",
    role: {
      es: "Desarrollador Frontend Senior",
      ca: "Desenvolupador Frontend Sènior",
      en: "Senior Frontend Developer"
    },
    period: {
      es: "Nov 2022 - Actualidad",
      ca: "Nov 2022 - Actualitat",
      en: "Nov 2022 - Present"
    },
    location: "Sant Cugat del Vallès",
    description: {
      es: "Desarrollo y análisis de evolutivos y refactorizaciones de aplicaciones internas Angular. L3 -> L4.",
      ca: "Desenvolupament i anàlisi d'evolutius i refactoritzacions d'aplicacions internes Angular. L3 -> L4.",
      en: "Development and analysis of evolutionary maintenance and refactoring of internal Angular applications. L3 -> L4."
    },
    projects: [
      {
        id: "mango",
        name: "MANGO",
        role: {
          es: "Senior Software Engineer (Externo)",
          ca: "Senior Software Engineer (Extern)",
          en: "Senior Software Engineer (External)"
        },
        period: {
          es: "Nov 2022 - Actualidad",
          ca: "Nov 2022 - Actualitat",
          en: "Nov 2022 - Present"
        },
        description: {
          es: "Asignado en Software Engineering. Data and Advanced Analytics Portals. Nexus & Backoffice: Franchisees Store. Core and Apps projects and libraries (tickets portal, client management, security access control). Cross libraries (auth, translations, ux/ui).",
          ca: "Assignat a Software Engineering. Data and Advanced Analytics Portals. Nexus & Backoffice: Franchisees Store. Core and Apps projects and libraries (tickets portal, client management, security access control). Cross libraries (auth, translations, ux/ui).",
          en: "Assigned to Software Engineering. Data and Advanced Analytics Portals. Nexus & Backoffice: Franchisees Store. Core and Apps projects and libraries (tickets portal, client management, security access control). Cross libraries (auth, translations, ux/ui)."
        },
        technologies: ["Angular", "RxJS", "NGRX", "TypeScript", "Jest", "Cypress"]
      }
    ],
    technologies: ["Angular", "RxJS", "NGRX", "TypeScript", "Jest", "Cypress"]
  },
  {
    id: "babel",
    company: "Babel",
    logoUrl: "https://logo.clearbit.com/babel.es",
    role: {
      es: "Desarrollador de Software Senior (Angular / Ionic)",
      ca: "Desenvolupador de Software Sènior (Angular / Ionic)",
      en: "Senior Software Developer (Angular / Ionic)"
    },
    period: {
      es: "Ago 2021 - Nov 2022",
      ca: "Ago 2021 - Nov 2022",
      en: "Aug 2021 - Nov 2022"
    },
    location: "Barcelona",
    description: {
      es: "Senior developer (Angular / Ionic) en Babel Sistemas de Información (L2 -> L3). Desarrollo de aplicaciones híbridas y web.",
      ca: "Senior developer (Angular / Ionic) a Babel Sistemas de Información (L2 -> L3). Desenvolupament d'aplicacions híbrides i web.",
      en: "Senior developer (Angular / Ionic) at Babel Sistemas de Información (L2 -> L3). Hybrid and web application development."
    },
    projects: [
      {
        id: "reale",
        name: "Reale Seguros",
        role: {
          es: "Arquitecto y desarrollador senior Angular",
          ca: "Arquitecte i desenvolupador sènior Angular",
          en: "Architect and Senior Angular Developer"
        },
        period: {
          es: "Ago 2022 - Oct 2022",
          ca: "Ago 2022 - Oct 2022",
          en: "Aug 2022 - Oct 2022"
        },
        description: {
          es: "Desarrollo de eCommerce con tarificador de coche y moto para Reale Seguros.",
          ca: "Desenvolupament d'eCommerce amb tarificador de cotxe i moto per a Reale Seguros.",
          en: "Development of eCommerce with car and motorcycle tariff calculator for Reale Seguros."
        },
        technologies: ["Angular", "RxJS", "Azure DevOps"]
      },
      {
        id: "dkv",
        name: "Grupo DKV",
        role: {
          es: "Desarrollador senior Angular",
          ca: "Desenvolupador sènior Angular",
          en: "Senior Angular Developer"
        },
        period: {
          es: "Ene 2022 - Oct 2022",
          ca: "Gen 2022 - Oct 2022",
          en: "Jan 2022 - Oct 2022"
        },
        description: {
          es: "Soporte, mantenimiento y evolutivos de aplicaciones internas con microfronts y eCommerces (tarificadores).",
          ca: "Suport, manteniment i evolutius d'aplicacions internes amb microfronts i eCommerces (tarificadors).",
          en: "Support, maintenance and evolution of internal applications with microfrontends and eCommerces."
        },
        technologies: ["Angular", "AngularJS", "Microfrontends"]
      },
      {
        id: "senior-telecom",
        name: "Senior Telecom (Health Care Start-up)",
        role: {
          es: "Arquitecto y desarrollador senior Angular",
          ca: "Arquitecte i desenvolupador sènior Angular",
          en: "Architect and Senior Angular Developer"
        },
        period: {
          es: "Nov 2021 - Jul 2022",
          ca: "Nov 2021 - Jul 2022",
          en: "Nov 2021 - Jul 2022"
        },
        description: {
          es: "Desarrollo de aplicación web de teleasistencia y eCommerce interno.",
          ca: "Desenvolupament d'aplicació web de teleassistència i eCommerce intern.",
          en: "Development of telecare web application and internal eCommerce."
        },
        technologies: ["Angular", "WebSockets", "RxJS"]
      },
      {
        id: "omie",
        name: "OMI - Polo Español (OMIE)",
        role: {
          es: "Arquitecto y desarrollador Ionic/Angular",
          ca: "Arquitecte i desenvolupador Ionic/Angular",
          en: "Architect and Ionic/Angular Developer"
        },
        period: {
          es: "Ago 2021 - Dic 2021",
          ca: "Ago 2021 - Des 2021",
          en: "Aug 2021 - Dec 2021"
        },
        description: {
          es: "App para agentes de mercado eléctrico y gas. Gráficos de precios (Highcharts), alertas push.",
          ca: "App per a agents de mercat elèctric i gas. Gràfics de preus (Highcharts), alertes push.",
          en: "App for electric and gas market agents. Price charts (Highcharts), push alerts."
        },
        technologies: ["Ionic", "Angular", "Highcharts", "Azure"]
      }
    ],
    technologies: ["Angular", "Ionic", "TypeScript", "RxJS"]
  },
  {
    id: "averlance",
    company: "Averlance",
    logoUrl: "https://logo.clearbit.com/averlance.com",
    role: {
      es: "Desarrollador de Software / Fullstack",
      ca: "Desenvolupador de Software / Fullstack",
      en: "Software Developer / Fullstack"
    },
    period: {
      es: "Ene 2019 - Ago 2021",
      ca: "Gen 2019 - Ago 2021",
      en: "Jan 2019 - Aug 2021"
    },
    location: "Barcelona",
    description: {
      es: "Desarrollador de software y desarrollador web (L1 -> L2). Tutor y formador de alumnos.",
      ca: "Desenvolupador de software i desenvolupador web (L1 -> L2). Tutor i formador d'alumnes.",
      en: "Software developer and web developer (L1 -> L2). Tutor and trainer of students."
    },
    projects: [
      {
        id: "revlon",
        name: "Revlon Professional",
        role: {
          es: "Arquitecto y desarrollador fullstack",
          ca: "Arquitecte i desenvolupador fullstack",
          en: "Architect and Fullstack Developer"
        },
        period: {
          es: "Nov 2019 - Ago 2021",
          ca: "Nov 2019 - Ago 2021",
          en: "Nov 2019 - Aug 2021"
        },
        description: {
          es: "Arquitectura y desarrollo fullstack. Proyectos internos (SalonLab, Calendario dinámico) y Revlon Pro Shop.",
          ca: "Arquitectura i desenvolupament fullstack. Projectes interns (SalonLab, Calendari dinàmic) i Revlon Pro Shop.",
          en: "Fullstack architecture and development. Internal projects (SalonLab, Dynamic Calendar) and Revlon Pro Shop."
        },
        technologies: ["Angular", ".NET", "SQL", "Java EE"]
      },
      {
        id: "pickio",
        name: "PickIO for Smartvending",
        role: {
          es: "Desarrollador Fullstack",
          ca: "Desenvolupador Fullstack",
          en: "Fullstack Developer"
        },
        period: {
          es: "Jul 2020 - Ago 2021",
          ca: "Jul 2020 - Ago 2021",
          en: "Jul 2020 - Aug 2021"
        },
        description: {
           es: "Nevera de vending inteligente. Backend Java Servlets, Front Angular y Apps híbridas Ionic.",
           ca: "Nevera de vending intel·ligent. Backend Java Servlets, Front Angular i Apps híbrides Ionic.",
           en: "Smart vending fridge. Backend Java Servlets, Front Angular and Hybrid Ionic Apps."
        }
      },
      {
        id: "ml-vision",
        name: "Vision Artificial / Machine Learning Client App",
        role: {
          es: "Desarrollador Front-End",
          ca: "Desenvolupador Front-End",
          en: "Front-End Developer"
        },
        period: {
          es: "Oct 2019 - Nov 2019",
          ca: "Oct 2019 - Nov 2019",
          en: "Oct 2019 - Nov 2019"
        },
        description: {
           es: "Desarrollo de aplicaciones web para representar e interactuar con aplicaciones de inteligencia artificial (Sectores hostelería, alimentación y sanidad).",
           ca: "Desenvolupament d'aplicacions web per representar i interactuar amb aplicacions d'intel·ligència artificial (Sectors hostaleria, alimentació i sanitat).",
           en: "Development of web applications to represent and interact with artificial intelligence applications (Hospitality, food and health sectors)."
        },
        technologies: ["TypeScript", "Front-End"]
      },
      {
        id: "internal-apps",
        name: "Internal Apps & Avertime",
        role: {
          es: "Desarrollador Fullstack",
          ca: "Desenvolupador Fullstack",
          en: "Fullstack Developer"
        },
        period: {
          es: "Ene 2019 - Nov 2019",
          ca: "Gen 2019 - Nov 2019",
          en: "Jan 2019 - Nov 2019"
        },
        description: {
           es: "Desarrollo de Avertime (registro horario) y otras aplicaciones internas. Soporte y evolutivos a otros proyectos.",
           ca: "Desenvolupament d'Avertime (registre horari) i altres aplicacions internes. Suport i evolutius a altres projectes.",
           en: "Development of Avertime (time tracking) and other internal applications. Support and evolutionary maintenance for other projects."
        },
        technologies: ["Java EE", "Angular Material", "MySQL"]
      }
    ],
    technologies: ["Fullstack", "Mentoring", "Angular", "Java", "Ionic"]
  },
  {
    id: "public-admin",
    company: "Ajuntament de L'Hospitalet / SEMIC",
    role: {
      es: "Técnico Informático",
      ca: "Tècnic Informàtic",
      en: "IT Technician"
    },
    period: {
      es: "Nov 2016 - Jul 2018",
      ca: "Nov 2016 - Jul 2018",
      en: "Nov 2016 - Jul 2018"
    },
    location: "L'Hospitalet de Llobregat",
    description: {
      es: "Experiencia en la administración pública proporcionando soporte técnico a usuarios y mantenimiento de sistemas.",
      ca: "Experiència en l'administració pública proporcionant suport tècnic a usuaris i manteniment de sistemes.",
      en: "Experience in public administration providing technical support to users and system maintenance."
    },
    projects: [
      {
        id: "semic-suplencia",
        name: "SEMIC (Suplencia)",
        role: {
          es: "Técnico informático (Suplencia)",
          ca: "Tècnic informàtic (Suplència)",
          en: "IT Technician (Substitution)"
        },
        period: {
          es: "Jun 2018 - Jul 2018",
          ca: "Jun 2018 - Jul 2018",
          en: "Jun 2018 - Jul 2018"
        },
        description: {
          es: "Suplencia temporal asignado en Ajuntament de L'Hospitalet. Mantenimiento de hardware y resolución de incidencias.",
          ca: "Suplència temporal assignat a l'Ajuntament de L'Hospitalet. Manteniment de hardware i resolució d'incidències.",
          en: "Temporary substitution assigned to L'Hospitalet City Council. Hardware maintenance and incident resolution."
        }
      },
      {
        id: "ajuntament-practicas",
        name: "Ajuntament de L'Hospitalet (Prácticas)",
        role: {
          es: "Técnico informático (Prácticas)",
          ca: "Tècnic informàtic (Pràctiques)",
          en: "IT Technician (Internship)"
        },
        period: {
          es: "Nov 2016 - Jun 2017",
          ca: "Nov 2016 - Jun 2017",
          en: "Nov 2016 - Jun 2017"
        },
        description: {
          es: "Técnico informático en las dependencias del Ayuntamiento junto al equipo de externos de SEMIC.",
          ca: "Tècnic informàtic a les dependències de l'Ajuntament juntament amb l'equip d'externs de SEMIC.",
          en: "IT technician at the City Council premises alongside the SEMIC external team."
        }
      }
    ],
    technologies: ["Linux", "Windows", "Hardware", "Networking", "Support"]
  }
];

/* ==========================================
   EDUCATION DATA
   ========================================== */
export const EDUCATION: Education[] = [
  {
    id: "daw",
    institution: "IES Provençana",
    degree: {
      es: "CFGS - Desarrollo de aplicaciones web",
      ca: "CFGS - Desenvolupament d'aplicacions web",
      en: "Higher Education - Web Application Development"
    },
    period: "2017 - 2020",
    grade: "9.18",
    awards: {
      es: "Mejor expediente académico",
      ca: "Millor expedient acadèmic",
      en: "Best Academic Record"
    }
  },
  {
    id: "dam",
    institution: "IES Provençana",
    degree: {
      es: "CFGS - Desarrollo de aplicaciones multiplataforma",
      ca: "CFGS - Desenvolupament d'aplicacions multiplataforma",
      en: "Higher Education - Cross-platform Application Development"
    },
    period: "2017 - 2019",
    grade: "8.92",
    awards: {
      es: "Mejor expediente académico",
      ca: "Millor expedient acadèmic",
      en: "Best Academic Record"
    }
  },
  {
    id: "smx",
    institution: "IES Provençana",
    degree: {
      es: "CFGM - Sistemas microinformáticos y redes",
      ca: "CFGM - Sistemes microinformàtics i xarxes",
      en: "Vocational Training - Microcomputer Systems and Networks"
    },
    period: "2015 - 2017",
    grade: "8.92",
    awards: {
      es: "Mejor expediente académico",
      ca: "Millor expedient acadèmic",
      en: "Best Academic Record"
    }
  }
];

/* ==========================================
   CERTIFICATIONS DATA
   ========================================== */
export const CERTIFICATIONS: Certification[] = [
  { id: "cert-1", name: "REDUX en Angular con NGRX: Desde las bases hasta la práctica", issuer: "Udemy", date: "Apr 2024", category: "angular" },
  { id: "cert-2", name: "React: De cero a experto ( Hooks y MERN )", issuer: "Udemy", date: "Apr 2024", category: "react" },
  { id: "cert-3", name: "Angular: Aplicaciones en tiempo real con sockets y rest", issuer: "Udemy", date: "Sep 2023", category: "angular" },
  { id: "cert-4", name: "ReactiveX - RxJs: De cero hasta los detalles", issuer: "Udemy", date: "Apr 2023", category: "angular" },
  { id: "cert-5", name: "Angular avanzado", issuer: "LinkedIn", date: "Mar 2023", category: "angular" },
  { id: "cert-6", name: "Angular avanzado: Trabajo con API", issuer: "LinkedIn", date: "Mar 2023", category: "angular" },
  { id: "cert-7", name: "Angular Avanzado: Lleva tus bases al siguiente nivel - MEAN", issuer: "Udemy", date: "Jan 2023", category: "angular" },
  { id: "cert-8", name: "Angular con DevOps, TDD, Pruebas Unitarias, Pipelines, Azure", issuer: "Udemy", date: "Nov 2022", category: "angular" },
  { id: "cert-9", name: "Angular: De cero a experto", issuer: "Udemy", date: "Nov 2022", category: "angular" },
  { id: "cert-10", name: "Curso de SQL", issuer: "Mimo", date: "Mar 2022", category: "backend" },
  { id: "cert-11", name: "Curso de desarrollo web", issuer: "Mimo", date: "Mar 2022", category: "web" },
  { id: "cert-12", name: "Curso de diseño web responsive", issuer: "Sololearn", date: "Feb 2022", category: "web" },
  { id: "cert-13", name: "Curso de fundamentos de desarrollo web", issuer: "Sololearn", date: "Feb 2022", category: "web" },
  { id: "cert-14", name: "Curso de jQuery", issuer: "Sololearn", date: "Feb 2022", category: "web" },
  { id: "cert-15", name: "EF SET English Certificate: B2 UPPER INTERMEDIATE", issuer: "EF SET", date: "Feb 2022", category: "language" },
  { id: "cert-16", name: "Curso de Angular + NestJS", issuer: "Sololearn", date: "Jan 2022", category: "angular" },
  { id: "cert-17", name: "Curso de Javascript", issuer: "Sololearn", date: "Jan 2022", category: "web" },
  { id: "cert-18", name: "Curso de Java", issuer: "Sololearn", date: "Sep 2018", category: "backend" },
  { id: "cert-19", name: "Curso de CSS", issuer: "Sololearn", date: "Dec 2017", category: "web" },
  { id: "cert-20", name: "Curso de HTML", issuer: "Sololearn", date: "Dec 2017", category: "web" },
  { id: "cert-21", name: "Curso de SQL", issuer: "Sololearn", date: "Dec 2017", category: "backend" },
  { id: "cert-22", name: "Curso de React", issuer: "GFT", date: "2023", category: "react" }
];

/* ==========================================
   SKILLS DATA
   ========================================== */
export const SKILLS: Skill[] = [
  { name: "Angular", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "HTML5 & CSS3", category: "frontend" },
  { name: "SASS / SCSS", category: "frontend" },
  { name: "RxJS", category: "frontend" },
  { name: "NGRX", category: "frontend" },
  { name: "Redux", category: "frontend" },
  { name: "Jest", category: "frontend" },
  { name: "Cypress", category: "frontend" },
  { name: "Ionic", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Bootstrap", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Java / JEE", category: "backend" },
  { name: "SQL (MySQL/MariaDB)", category: "backend" },
  { name: "PHP (Laravel)", category: "backend" },
  { name: "Git / GitLab", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "Jenkins", category: "tools" },
  { name: "JIRA", category: "tools" },
  { name: "Scrum / Agile", category: "tools" },
  { name: "Liderazgo Técnico", category: "soft" },
  { name: "Mentoring", category: "soft" },
  { name: "Trabajo en equipo", category: "soft" },
  { name: "Resolución de problemas", category: "soft" },
];

/* ==========================================
   TESTIMONIALS DATA
   ========================================== */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Sergio Perales",
    role: "Software Engineer Java/Kotlin",
    company: "MANGO",
    category: "colleague",
    text: { es: "Un gran profesional y compañero, apasionado de su trabajo.", ca: "Un gran professional i company, apassionat de la seva feina.", en: "A great professional and colleague, passionate about his work." },
    date: "03/27/25",
    status: "VISIBLE"
  },
  {
    id: "t2",
    name: "Diego Queralt",
    role: "Programador Backend",
    company: "PageGroup",
    category: "colleague",
    text: { es: "Es un gran compañero y un gran desarrollador, esta siempre dispuesto a ayudar en lo que haga falta. Aporta grandes ideas y otro punto de vista lo cual siempre ayuda a resolver problemas.", ca: "És un gran company i un gran desenvolupador, està sempre disposat a ajudar en el que calgui. Aporta grans idees i un altre punt de vista el qual sempre ajuda a resoldre problemes.", en: "He is a great colleague and a great developer, always willing to help with whatever is needed. He brings great ideas and another point of view which always helps to solve problems." },
    date: "03/05/25",
    status: "VISIBLE"
  },
  {
    id: "t3",
    name: "Sergi Aguilar Ruiz",
    role: "Senior Backend Engineer",
    company: "Kerno",
    category: "colleague",
    text: { es: "Jonatan is a highly skilled Senior Frontend Engineer who consistently exceeds expectations. He ensures that his team meets deadlines and maintains the highest quality standards...", ca: "Jonatan is a highly skilled Senior Frontend Engineer who consistently exceeds expectations...", en: "Jonatan is a highly skilled Senior Frontend Engineer who consistently exceeds expectations. He ensures that his team meets deadlines and maintains the highest quality standards in every line of code deployed to production. If you need an exceptional frontend engineer, Jonatan is the ideal choice." },
    date: "03/01/25",
    status: "VISIBLE"
  },
  {
    id: "t4",
    name: "Ernest Taravilla i Roca",
    role: "Desarrollador de front-end",
    company: "Zurich Insurance",
    category: "colleague",
    text: { es: "Jonatan es un desarrollador único capaz de transformar un grupo en un equipo, incluso en una familia. Es un gran mentor siempre dispuesto a ayudar...", ca: "Jonatan és un desenvolupador únic capaç de transformar un grup en un equip...", en: "Jonatan is a unique developer capable of transforming a group into a team, even a family. He is a great mentor always willing to help his colleagues and continue evolving with them. I would definitely work with him again and one day he will be a great tech lead. A great reference wherever he goes." },
    date: "03/01/25",
    status: "VISIBLE"
  },
  {
    id: "t5",
    name: "Marta Castillo Amate",
    role: "Product designer",
    company: "MANGO",
    category: "colleague",
    text: { es: "Jonatan es uno de los mejores fronts con los que he trabajado. Es un profesional cuidadoso, proactivo y resolutivo...", ca: "Jonatan és un dels millors fronts amb els que he treballat...", en: "Jonatan is one of the best front-end developers I have worked with. He is a careful, proactive and decisive professional, always willing to improve the product and make it as useful as possible for the user. He often brings ideas that improve the design proposal and is always willing to iterate." },
    date: "03/01/25",
    status: "VISIBLE"
  },
  {
    id: "t6",
    name: "Iván Muñoz Martínez",
    role: "PM Office & PM Atlassian en MANGO",
    company: "SII Concatel",
    category: "colleague",
    text: { es: "Tengo el placer de trabajar con Jonatan y puedo decir que es un desarrollador altamente talentoso y muy comprometido con el equipo...", ca: "Tinc el plaer de treballar amb Jonatan...", en: "I have the pleasure of working with Jonatan and I can say that he is a highly talented developer and very committed to the team. His ability to solve problems and his collaborative approach make him a great asset to any team." },
    date: "02/28/25",
    status: "VISIBLE"
  },
  {
    id: "t7",
    name: "Juan Antonio Soto Tamayo",
    role: "Senior Software Engineering",
    company: "MANGO",
    category: "colleague",
    text: { es: "Grande Jonatan. Un profesional comprometido 100% en cada proyecto donde estás, donde siempre aportas conocimientos y experiencia.", ca: "Gran Jonatan. Un professional compromès 100%...", en: "Great Jonatan. A professional 100% committed to every project you are in, where you always contribute knowledge and experience." },
    date: "02/28/25",
    status: "VISIBLE"
  },
  {
    id: "t8",
    name: "David Garcia",
    role: "Senior Developer",
    company: "Apiumhub",
    category: "colleague",
    text: { es: "Jonatan es un profesional excepcional y un referente en el desarrollo frontend. Su pasión por la tecnología, su afán de mejora continua...", ca: "Jonatan és un professional excepcional...", en: "Jonatan is an exceptional professional and a reference in frontend development. His passion for technology, his desire for continuous improvement and his ability to always be at the forefront make his contribution to any team invaluable. Having Jonatan on a team is a guarantee of quality, efficiency and growth." },
    date: "02/27/25",
    status: "VISIBLE"
  },
  {
    id: "t9",
    name: "Oriol Portell Pareras",
    role: "Senior DevOps Engineer",
    company: "Allianz Technology",
    category: "colleague",
    text: { es: "Jonatan es un apasionado de la tecnología y en concreto del desarrollo frontend, siempre esta a la ultima y siempre esta buscando como llegar al siguiente step. A nivel personal me parece una persona maravillosa y muy trabajadora.", ca: "Jonatan és un apassionat de la tecnologia...", en: "Jonatan is passionate about technology and specifically frontend development, he is always up to date and always looking for how to reach the next step. On a personal level, he seems to me a wonderful and very hard-working person." },
    date: "02/27/25",
    status: "VISIBLE"
  },
  {
    id: "t10",
    name: "Gustavo A. Sandín Carral",
    role: "Software developer Angular specialist",
    company: "PageGroup",
    category: "colleague",
    text: { es: "Jonatan es un gran desarrollador y una mejor persona. Siempre que puede, te ayuda a resolver cualquier problema relacionado con el desarrollo...", ca: "Jonatan és un gran desenvolupador...", en: "Jonatan is a great developer and a better person. Whenever he can, he helps you solve any development-related problem, and even offers his approach so you have another perspective on the problem. Having Jonatan on the team is a guarantee of success." },
    date: "02/27/25",
    status: "VISIBLE"
  },
  {
    id: "t11",
    name: "Gorka Garcia",
    role: "Professional Software Engineer",
    company: "MANGO",
    category: "colleague",
    text: { es: "Jonatan es un trabajador nato con un conocimiento extremadamente alto sobre programación tanto a alto como a bajo nivel. Siempre puedes contar con el para trabajar...", ca: "Jonatan és un treballador nat...", en: "Jonatan is a born worker with extremely high knowledge of programming at both high and low levels. You can always count on him to work and it is impossible not to learn from a mind whose trajectory can only go further." },
    date: "02/26/25",
    status: "VISIBLE"
  },
  {
    id: "t12",
    name: "Martin Schinca Dominguez",
    role: "Analista y desarrollador ETL",
    company: "MANGO",
    category: "colleague",
    text: { es: "Jonatan es un técnico excelente. Su dedicación, atención a los detalles y conocimiento técnico aportan valor a los proyectos. Gracias Jonatan !!", ca: "Jonatan és un tècnic excel·lent...", en: "Jonatan is an excellent technician. His dedication, attention to detail and technical knowledge add value to projects. Thanks Jonatan !!" },
    date: "02/26/25",
    status: "VISIBLE"
  },
  {
    id: "t13",
    name: "Abel Deltell",
    role: "Senior Backend Engineer",
    company: "Hiberus",
    category: "colleague",
    text: { es: "Es un gran compañero y amigo. Trabajar con el te asegura que el frontend va a estar con la mejor calidad y funcionando correctamente. Si hay alguna mejora, siempre esta dispuesto a revisarla para aplicarla.", ca: "És un gran company i amic...", en: "He is a great colleague and friend. Working with him ensures that the frontend will be of the best quality and working correctly. If there is any improvement, he is always willing to review it to apply it." },
    date: "02/26/25",
    status: "VISIBLE"
  },
  {
    id: "t14",
    name: "Alberto Guerra",
    role: "Analista programador",
    company: "MANGO",
    category: "colleague",
    text: { es: "Gran profesional. Siempre dispuesto a ayudar. Es rápido y eficaz resolviendo los temas que van surgiendo.", ca: "Gran professional. Sempre disposat a ajudar...", en: "Great professional. Always willing to help. He is quick and effective resolving issues that arise." },
    date: "02/26/25",
    status: "VISIBLE"
  },
  {
    id: "t15",
    name: "Aroa Lopez",
    role: "QA Senior Developer",
    company: "alvatross",
    category: "colleague",
    text: { es: "Tuve el placer de trabajar con Jonatan en un proyecto y la experiencia fue muy enriquecedora. Como QA he de decir que ha sido de los compañeros más exquisitos e impecables...", ca: "Vaig tenir el plaer de treballar amb Jonatan...", en: "I had the pleasure of working with Jonatan on a project and the experience was very enriching. As QA I have to say that he has been one of the most exquisite and impeccable colleagues, following a good methodology and inserting good practices within the team." },
    date: "11/16/23",
    status: "VISIBLE"
  },
  {
    id: "t16",
    name: "Jose Manuel Delgado Trueba",
    role: "Software Engineer - Front",
    company: "Babel",
    category: "colleague",
    text: { es: "Jonatan es un individuo excepcional dentro del ámbito laboral. Su actitud proactiva y positiva le permite enfrentar retos con optimismo y determinación...", ca: "Jonatan és un individu excepcional...", en: "Jonatan is an exceptional individual in the workplace. His proactive and positive attitude allows him to face challenges with optimism and determination. From a technical point of view, Jonatan not only possesses vast knowledge, but also has the ability to adapt to new situations and technologies quickly." },
    date: "10/09/23",
    status: "VISIBLE"
  },
  {
    id: "t17",
    name: "Joel Faura M.",
    role: "Full-stack Developer",
    company: "TACTIC",
    category: "classmate",
    text: { es: "Estudié con él un año en el grado superior. Es un buen compañero ya que siempre que puede, ayuda. También era muy aplicado a la hora de aprender nuevas cosas...", ca: "Vaig estudiar amb ell...", en: "I studied with him for a year in the higher degree. He is a good companion since whenever he can, he helps. He was also very diligent when it came to learning new things and very willful, constant and persistent." },
    date: "10/08/23",
    status: "VISIBLE"
  },
  {
    id: "t18",
    name: "Marian Fuente",
    role: "Profesora",
    company: "Institut Provençana",
    category: "teacher",
    text: { es: "Jonathan era un estudiante modelo. No se conformaba con realizar los retos propuestos, sino que mejoraba las soluciones. Tenaz y concienzudo, se le auguraba ya el futuro prometedor...", ca: "Jonathan era un estudiant model...", en: "Jonathan was a model student. He was not satisfied with carrying out the proposed challenges, but improved the solutions. Tenacious and conscientious, a promising future was already predicted for him." },
    date: "10/05/23",
    status: "VISIBLE"
  },
  {
    id: "t19",
    name: "Raúl Ortega Andrés",
    role: "Customer Care Contact Centers Systems",
    company: "Senior Telecom",
    category: "manager",
    text: { es: "Jonathan es una persona con un alto grado de implicación y una marcada proactividad. Su alto grado de compromiso, organización y calidad hacen que sus desarrollos se adapten a las necesidades...", ca: "Jonathan és una persona...", en: "Jonathan is a person with a high degree of involvement and marked proactivity. His high degree of commitment, organization and quality make his developments adapt to the needs and more than meet the set objectives." },
    date: "11/12/22",
    status: "VISIBLE"
  },
  {
    id: "t20",
    name: "Carmen Belón Laurín",
    role: "Senior Manager",
    company: "BABEL",
    category: "manager",
    text: { es: "He tenido la suerte de contar con Jonatan en mis proyectos y ha sido una gran satisfacción. Es un gran profesional con una gran capacidad de entendimiento de las necesidades del Cliente...", ca: "He tingut la sort de comptar amb Jonatan...", en: "I have been lucky to have Jonatan in my projects and it has been a great satisfaction. He is a great professional with a great capacity to understand the Client's needs, execution in very optimal times and high quality of the work he carries out." },
    date: "11/04/22",
    status: "VISIBLE"
  },
  {
    id: "t21",
    name: "Angel Martin Bartolome",
    role: "Security Technical Architect",
    company: "Optimissa",
    category: "colleague",
    text: { es: "Trabajar con Jonatan ha sido un gran placer. Desde el momento 1 que se incorporó al equipo demostró un gran compromiso, autonomía y responsabilidad. Es muy resolutivo, fomenta las buenas prácticas... if (developerList.includes('Jonatan')) successfulResult = true", ca: "Treballar amb Jonatan...", en: "Working with Jonatan has been a great pleasure. From moment 1 he joined the team he showed great commitment, autonomy and responsibility. He is very decisive, encourages good practices... if (developerList.includes('Jonatan')) successfulResult = true" },
    date: "11/03/22",
    status: "VISIBLE"
  },
  {
    id: "t22",
    name: "Ángel Carrasco Villaverde",
    role: "Arquitecto Microsoft",
    company: "BABEL",
    category: "manager",
    text: { es: "Después de trabajar con Jonatan solo puedo tener palabras buenas. Destaca por muchas cosas: profesionalidad, proactividad, gran capacidad técnica, ganas de seguir formándose...", ca: "Després de treballar amb Jonatan...", en: "After working with Jonatan I can only have good words. He stands out for many things: professionalism, proactivity, great technical capacity, desire to continue training and learning both in Front technologies and others, commitment..." },
    date: "10/28/22",
    status: "VISIBLE"
  },
  {
    id: "t23",
    name: "Daniel Casas Espinosa",
    role: "Desarrollador de Front-End Angular",
    company: "Ingenia",
    category: "colleague",
    text: { es: "He tenido el placer de trabajar con Jonatan y puedo asegurar que tanto en el ámbito profesional como en el personal es un gran compañero de trabajo. Es una persona de la que he aprendido muchas cosas...", ca: "He tingut el plaer de treballar amb Jonatan...", en: "I have had the pleasure of working with Jonatan and I can assure you that both professionally and personally he is a great coworker. He is a person from whom I have learned many things, among them, to be methodical and organized, to have the ability to detect possible future problems and propose a suitable solution." },
    date: "10/12/22",
    status: "VISIBLE"
  },
  {
    id: "t24",
    name: "Sixto Siliuto Rueda",
    role: "Analyst for market monitoring",
    company: "OMI - Polo Español (OMIE)",
    category: "manager",
    text: { es: "Trabajar con Jonatan es una muy buena experiencia", ca: "Treballar amb Jonatan és una molt bona experiència", en: "Working with Jonatan is a very good experience" },
    date: "10/11/22",
    status: "VISIBLE"
  },
  {
    id: "t25",
    name: "Nano Molina",
    role: "UX Designer",
    company: "BABEL",
    category: "colleague",
    text: { es: "Jonatan es uno de los mejores front con los que he tenido el gusto de trabajar. Su tremenda capacidad técnica o su atención al detalle, solo son superadas por su calidad humana...", ca: "Jonatan és un dels millors front...", en: "Jonatan is one of the best front-end developers I have had the pleasure of working with. His tremendous technical capacity or his attention to detail are only surpassed by his human quality. We have gone through good times and others with more pressure and he has always been there with a solution." },
    date: "10/11/22",
    status: "VISIBLE"
  },
  {
    id: "t26",
    name: "Christian Renovell Miralles",
    role: "Programador sénior",
    company: "Plexus Tech",
    category: "colleague",
    text: { es: "la verdad que fue un placer trabajar con Jonatan, tuve la oportunidad de aprender mucho gracias su buena disponibilidad a la hora de ayudar y compartir sus conocimientos.", ca: "la veritat que va ser un plaer...", en: "The truth is that it was a pleasure working with Jonatan, I had the opportunity to learn a lot thanks to his good availability when it came to helping and sharing his knowledge." },
    date: "10/11/22",
    status: "VISIBLE"
  },
  {
    id: "t27",
    name: "Sergio García",
    role: "IT Project Manager",
    company: "knowmad mood",
    category: "manager",
    text: { es: "Jonatan formó parte del equipo de desarrollo de front-end, de uno de los proyectos que he liderado, y guardo un magnífico recuerdo de él, tanto a nivel profesional como personal...", ca: "Jonatan va formar part de l'equip...", en: "Jonatan was part of the front-end development team of one of the projects I have led, and I have magnificent memories of him, both professionally and personally. His good work, his commitment, his loyalty and his desire to learn are noteworthy." },
    date: "10/11/22",
    status: "VISIBLE"
  },
  {
    id: "t28",
    name: "Osvaldo Ocampo",
    role: "Design - HTML Layout Designer",
    company: "Babel",
    category: "colleague",
    text: { es: "Tuve la oportunidad de coincidir y trabajar con Jonatan, en mi último proyecto como parte de Babel. Pero he de destacar que cuenta con mucho talento y conocimiento...", ca: "Vaig tenir l'oportunitat de coincidir...", en: "I had the opportunity to coincide and work with Jonatan in my last project as part of Babel. But I must highlight that he has a lot of talent and knowledge, in addition to being a professional in his work and always having the best attitude." },
    date: "10/11/22",
    status: "VISIBLE"
  },
  {
    id: "t29",
    name: "Eusebiu Emanuel Mihaila",
    role: "Maquetador web FrontEnd",
    company: "Babel",
    category: "colleague",
    text: { es: "He tenido el placer de colaborar con Jonatan en varios proyectos y es un profesional que se lo curra muchísimo, tiene los conocimientos necesarios...", ca: "He tingut el plaer de col·laborar...", en: "I have had the pleasure of collaborating with Jonatan on several projects and he is a professional who works very hard, has the necessary knowledge to manage great in any circumstance, lends support to the team and is always attentive to details." },
    date: "10/11/22",
    status: "VISIBLE"
  },
  {
    id: "t30",
    name: "Julio Velasco García",
    role: "Area de Sistemas",
    company: "Senior Telecomunicaciones",
    category: "manager",
    text: { es: "Es uno de los desarrolladores frontend más dinámicos que he tenido oportunidad de conocer. Es dinámico, agradable al trato y sabe abstraer al cliente de las dificultades técnicas...", ca: "És un dels desenvolupadors frontend...", en: "He is one of the most dynamic frontend developers I have had the opportunity to meet. He is dynamic, pleasant to deal with and knows how to abstract the client from the technical difficulties that may be encountered. Many project managers would like to know how to do it like that." },
    date: "10/11/22",
    status: "VISIBLE"
  },
  {
    id: "t31",
    name: "Fabio Martino",
    role: "Senior Frontend Developer",
    company: "BABEL",
    category: "colleague",
    text: { es: "He tenido la suerte de trabajar con Jonatan y no sólo es un gran profesional, capaz de gestionar la presión como pocas personas he conocido...", ca: "He tingut la sort de treballar...", en: "I have been lucky to work with Jonatan and not only is he a great professional, capable of managing pressure like few people I have known, decisive and showing impeccable quality in all projects carried out but he is also a great person." },
    date: "10/11/22",
    status: "VISIBLE"
  },
  {
    id: "t32",
    name: "Diego Garulo Mosteo",
    role: "IT Project Manager",
    company: "DXC Technology",
    category: "manager",
    text: { es: "He trabajado con Jonathan donde realizaba aplicaciones Angular y siempre ha sido muy bien profesional y respondiendo rápida y efectivamente. Destacar su proactividad y buen hacer.", ca: "He treballat amb Jonathan...", en: "I have worked with Jonathan where he made Angular applications and he has always been very professional and responding quickly and effectively. Highlight his proactivity and good work." },
    date: "10/11/22",
    status: "VISIBLE"
  },
  {
    id: "t33",
    name: "Gastón Gómez Mateo",
    role: "Programador informático",
    company: "Averlance",
    category: "colleague",
    text: { es: "Había escuchado que Jonatan Martín era de los mejores alumnos que había pasado por DAM y DAW en el Instituto Provençana... Tuve la suerte de ser su alumno de prácticas en Averlance SL. Fue un gran mentor...", ca: "Havia escoltat que Jonatan Martín...", en: "I had heard that Jonatan Martín was one of the best students who had passed through DAM and DAW at the Provençana Institute... I was lucky enough to be his intern student at Averlance SL. He was a great mentor and it shows that he masters programming." },
    date: "07/30/21",
    status: "VISIBLE"
  },
  {
    id: "t34",
    name: "Kevin Gómez",
    role: "Cloud Infrastructure",
    company: "GLS Spain",
    category: "classmate",
    text: { es: "Estudié con Jonatan en el grado medio de Informática, es un compañero muy aplicado, inquieto por adquirir nuevos conocimientos y dispuesto ayudar a los demás.", ca: "Vaig estudiar amb Jonatan...", en: "I studied with Jonatan in the middle degree of Computing, he is a very applied colleague, restless to acquire new knowledge and willing to help others." },
    date: "05/16/21",
    status: "VISIBLE"
  },
  {
    id: "t35",
    name: "Alejandro Moreno García",
    role: "Programador de videojuegos",
    company: "ViOD Games",
    category: "classmate",
    text: { es: "Jonathan era un buen compañero, sabía desenvolverse con soltura sin importar el rol que acuñara durante los proyectos en los que tuve el placer de estar con él.", ca: "Jonathan era un bon company...", en: "Jonathan was a good companion, he knew how to handle himself with ease regardless of the role he coined during the projects in which I had the pleasure of being with him." },
    date: "07/24/20",
    status: "VISIBLE"
  },
  {
    id: "t36",
    name: "Mercedes Castellón Fuentes",
    role: "Professora d'Informàtica",
    company: "Institut Provençana",
    category: "teacher",
    text: { es: "He tenido a Jonatan de alumno tanto en el CFGS de DAM como en el CFGS de DAW, es un alumno brillante, muy trabajador. No sólo se limita a lo explicado en clase...", ca: "He tingut a Jonatan d'alumne...", en: "I have had Jonatan as a student in both the DAM and DAW CFGS, he is a brilliant student, very hard-working. He does not just limit himself to what is explained in class, but investigates on his own and questions what is explained when something does not quite add up." },
    date: "07/07/20",
    status: "VISIBLE"
  },
  {
    id: "t37",
    name: "Jose Moreno",
    role: "Professor",
    company: "Institut Provençana",
    category: "teacher",
    text: { es: "Jonatan es un programador responsable y eficiente, capaz de analizar, proyectar y desarrollar proyectos de envergadura con eficacia y profesionalidad.", ca: "Jonatan és un programador responsable...", en: "Jonatan is a responsible and efficient programmer, capable of analyzing, projecting and developing large-scale projects with efficiency and professionalism." },
    date: "07/06/20",
    status: "VISIBLE"
  },
  {
    id: "t38",
    name: "Amrit Nijjer Singh",
    role: "Senior IT Support Specialist",
    company: "Scopely",
    category: "classmate",
    text: { es: "Es una persona muy ambiciosa y con muchas ganas de superarse día a día. Gran compañero, siempre ayudando a los demás. Un placer por haber compartido clases contigo.", ca: "És una persona molt ambiciosa...", en: "He is a very ambitious person with a great desire to improve day by day. Great companion, always helping others. A pleasure to have shared classes with you." },
    date: "07/02/20",
    status: "VISIBLE"
  },
  {
    id: "t39",
    name: "Sergi García Ibáñez",
    role: "Team Lead",
    company: "Worldsensing",
    category: "classmate",
    text: { es: "Jonatan fue mi compañero de clase durante 2 años, donde fue un compañero ejemplar siempre estaba ayudando a todos y resolviendo todas nuestras las dudas...", ca: "Jonatan va ser el meu company...", en: "Jonatan was my classmate for 2 years, where he was an exemplary companion always helping everyone and solving all our doubts that arose almost like another teacher." },
    date: "07/01/20",
    status: "VISIBLE"
  },
  {
    id: "t40",
    name: "Marc Sala Ogou",
    role: "Junior Full Stack Developer",
    company: "Kresco",
    category: "classmate",
    text: { es: "Una persona con ideas muy innovadoras, con muchas ganas de aprender y un gran programador. Como compañero siempre que puede te echa una mano...", ca: "Una persona amb idees molt innovadores...", en: "A person with very innovative ideas, eager to learn and a great programmer. As a companion whenever he can he lends you a hand and explains what you need very clearly." },
    date: "06/30/20",
    status: "VISIBLE"
  },
  {
    id: "t41",
    name: "Nieves Casanova",
    role: "Professora",
    company: "Generalitat",
    category: "teacher",
    text: { es: "Excelente persona y excelente alumno. Tiene una gran capacidad de superación y una enorme inquietud por aprender siempre más.", ca: "Excel·lent persona i excel·lent alumne...", en: "Excellent person and excellent student. He has a great capacity for improvement and a huge concern to always learn more." },
    date: "06/20/20",
    status: "VISIBLE"
  },
  {
    id: "t42",
    name: "Alan Morte Piferrer",
    role: "Associate Professor",
    company: "UAB",
    category: "teacher",
    text: { es: "Tuve la suerte de coincidir con Jonatan cuando le di clases en el instituto, y puedo decir que a parte de destacar en la parte técnica, también lo hacía como persona...", ca: "Vaig tenir la sort de coincidir...", en: "I was lucky to coincide with Jonatan when I taught him at the institute, and I can say that apart from standing out in the technical part, he also did so as a person; great worker, responsible and supportive of his classmates." },
    date: "06/19/20",
    status: "VISIBLE"
  }
];
