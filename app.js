/**
 * ajgarciarias.dev — Interactive Core Application
 * Terminal Assistant, i18n, Torchlight, Filter, Lightbox & Blog Reader
 */

(function () {
  'use strict';

  // ==========================================================================
  // Internationalization (i18n) Data
  // ==========================================================================
  const I18N = {
    en: {
      nav: {
        home: 'home',
        projects: 'projects',
        blog: 'blog',
        about: 'about',
        active: 'active',
        activeTitle: 'active projects',
        study: 'study IPO',
        studyDesc: 'HCI tests and review',
        f1Desc: 'F1 league and live auctions',
        cleverDesc: 'Workouts and meals',
        contact: 'contact'
      },
      hero: {
        status: 'AVAILABLE · open to roles & engineering challenges',
        greeting: "hi, I'm",
        role: 'AI Engineer · Full-Stack Developer · Computer Engineering | Spain ↔ Remote',
        bio: 'I build and ship <em>production software end-to-end</em> — LLM-powered applications, distributed systems, and real-time platforms. Transitioning from Data Engineering into AI Engineering with a focus on local-first architectures, proprietary models, and human-centric AI.',
        getInTouch: 'get in touch',
        viewProjects: 'ls projects/',
        downloadCv: 'Curriculum Vitae'
      },
      terminal: {
        title: '~/ask-me.sh',
        status: 'ready',
        welcome: 'connected to ajgarciarias.dev — ask anything about Toni, projects, or stack.',
        placeholder: 'ask anything about Toni…',
        send: 'send ↵',
        chips: [
          'what is your stack?',
          'tell me about F1-BUGAMBRA',
          'tell me about SmartFruitClassifier',
          'tell me about GRAPHQLDESK',
          'tell me about DIVINANDO',
          'are you available for hire?'
        ]
      },
      projects: {
        eyebrow: 'FEATURED WORK',
        title: 'Selected projects',
        path: '~/projects/all',
        count: '9 projects configured',
        filterAll: 'All',
        filterAi: '🤖 Full AI · AI-Orchestrated',
        filterHandmade: '🛠️ Hand-Coded · From Scratch',
        filterDone: 'Production [Done]',
        filterProgress: 'In Progress',
        badgeAi: '🤖 Full AI',
        badgeHandmade: '🛠️ Hand-Coded · From Scratch',
        statusDone: 'Production · Done',
        statusClosed: 'Closed · Completed',
        statusSpace: 'Production · Live Space',
        statusTfg: 'In Progress · TFG',
        statusLab: 'In Progress · Live Lab',
        viewLive: '↗ Live Demo',
        viewSource: '↗ Source Code',
        viewLab: '↗ Enter Study Lab',
        viewGenerator: '🎲 Question Generator',
        viewUsability: '↗ Usability Study',
        viewRepo: '↗ Repository',
        watchAuction: '▶ Live Auction Video',
        watchVideo: '▶ Watch Video',
        previewGallery: '🖼️ Screenshots',
        f1: {
          tag: 'Formula 1 & Real-time Platform',
          title: 'F1-BUGAMBRA',
          meta: '2025 · Full-Stack & AI',
          desc: 'Formula 1 championship management platform with live telemetry, TV streaming page, season driver archives, and an end-to-end virtual economy system featuring a real-time multiplayer driver auction powered by Firestore.',
          f1: 'Real-time live auction room synced through Firestore listeners, with budget constraints.',
          f2: 'Audit-first design: race results stored as immutable revisions to recompute season standings.',
          f3: 'Installable PWA, plus a server-side Gemini API integration that generates race-winner images.'
        },
        smartfruit: {
          tag: 'Computer Vision · Transfer Learning',
          title: 'SmartFruitClassifier',
          meta: '2025 · EfficientNet-B0 & Hugging Face',
          desc: 'Fruit image classifier (5 classes) built with Transfer Learning on a frozen EfficientNet-B0 backbone and random-search hyperparameter tuning, reaching 92.9% test accuracy versus 63.2% for the previous custom CNN. Deployed on Hugging Face Spaces.',
          f1: 'Random-search tuning of dense units, dropout, learning rate, L2 and label smoothing, with early stopping and learning-rate scheduling.',
          f2: 'Evaluated on a held-out test set with confusion matrices and per-class precision and recall.',
          f3: 'Live interactive web application deployed on Hugging Face Spaces with instant image inference.'
        },
        ipo: {
          tag: 'HCI / IPO · Active Recall',
          title: 'IPO Study Lab',
          meta: '2026–27 · Educational Platform',
          desc: 'Interactive active-recall laboratory for Human-Computer Interaction (Interacción Persona-Ordenador). Features tiered practice tests, reasoned error feedback, metacognitive certainty ratings, and a real-world usability teardown of F1-BUGAMBRA.',
          f1: 'Multi-chapter question banks (Topics 1, 2, 3) with conceptual contrast and cognitive error analysis.',
          f2: 'Full usability report with before/after redesigns of F1-BUGAMBRA based on HCI principles.',
          f3: 'Local score tracking and spaced repetition review.',
          viewAudit: '↗ Usability Audit'
        },
        clevertracker: {
          title: 'CleverTracker',
          badge: 'In Progress · Live',
          meta: '2026 · Node.js, SQLite & Firebase',
          desc: 'Web app to log workouts and meals in one place: routines, rest timer, calories and macros, body weight and progress charts.',
          f1: 'Google sign-in with Firebase Authentication and a separate database for each account.',
          f2: 'Exercise library in Spanish with steps, videos and the muscle each exercise works.',
          f3: 'Food search and barcode scanning with Open Food Facts data.'
        },
        divinando: {
          tag: 'FP Final Degree Project · Core Engineering',
          badge: 'FP Final Project · Done',
          title: 'DIVINANDO',
          meta: '2022 · Kotlin, Android & Firebase',
          desc: 'Coded from scratch as a vocational capstone project (FP Final Degree Project in DAM): a word-guessing Android app with user accounts and rankings.',
          f1: 'Coded entirely from scratch without AI-generation shortcuts, establishing solid software engineering foundations.',
          f2: 'Android app in Kotlin with Firebase Authentication (email, Google and Facebook), Cloud Firestore and Storage, plus Python validation modules embedded via Chaquopy.',
          f3: 'Capstone app featuring user authentication, competitive rankings, and word-guessing mechanics.'
        },
        graphqldesk: {
          tag: 'Enterprise Workspace · Hot-Desking',
          badge: 'Enterprise · Done',
          title: 'GRAPHQLDESK · Enterprise Desk Sharing',
          meta: '2022 · GraphQL, Next.js, TypeORM & Python OpenCV',
          desc: 'Corporate interactive workstation reservation and floor-plan management platform (DeskShare). Combines automated computer-vision blueprint seat detection (OpenCV + WebSockets) with a GraphQL + TypeORM + MySQL backend and an interactive schematic SVG map in Next.js (anonymized demo layout).',
          f1: 'Automated seat coordinate extraction from architectural blueprints using Python OpenCV blob detection streamed over WebSockets.',
          f2: 'Interactive multi-zone schematic SVG floor plans with real-time seat status (available, reserved, partial shift, user-owned, blocked) and time-slot conflict validation.',
          f3: 'Admin drag-box multi-selection mode to bulk-block/unblock workstations and inspect reservations via GraphQL & TypeORM.'
        },
        motor: {
          badge: 'In Progress · Active',
          title: 'motor-agentico',
          meta: '2026 · Python, LangGraph, FastAPI & LiteLLM',
          desc: 'Code agent with human-in-the-loop review: unified LiteLLM gateway, LangGraph state orchestrator (FastAPI), and multi-project CLI for safe automated development.',
          f1: 'Human-in-the-loop code review workflow with LangGraph state orchestration.',
          f2: 'Unified LiteLLM gateway supporting multiple LLM providers behind a FastAPI backend.',
          f3: 'Multi-project CLI for automated coding tasks with explicit approval gates.'
        },
        foodex: {
          title: 'Foodex · TFG',
          meta: '2026 · Python & Software Engineering',
          desc: 'Final Degree Project (Trabajo Fin de Grado) in Computer Engineering, Software Engineering specialty. Built with clean modular architecture and iterative milestones.',
          f1: 'Modular Python architecture designed under Software Engineering best practices.',
          f2: 'Active development with iterative milestones and automated testing.',
          f3: 'Focused on clean domain modeling and maintainable service boundaries.'
        },
        i18nipo: {
          title: 'Permissions Registry',
          meta: '2026 · JavaFX & Maven (i18n)',
          desc: 'Desktop app to manage permission records with an ID, user, and access description, in Spanish, English, and Portuguese.',
          f1: 'Create, search, update, and remove permission records.',
          f2: 'JavaFX desktop interface with Spanish, English, and Portuguese language switching.',
          f3: 'Records are persisted in a TSV file; language text and images are loaded from external files.'
        }
      },
      blog: {
        eyebrow: 'FIELD NOTES',
        title: 'cat ~/notes',
        path: '~/notes · 5 case studies',
        subpath: 'Engineering teardowns',
        entriesCount: '5 case studies',
        pageSubtitle: 'Technical case studies and architecture notes across my projects — real-time concurrency, transfer learning for computer vision, and core engineering foundations.',
        searchPlaceholder: 'grep notes…',
        filterAll: 'all 3',
        filterRealtime: 'Realtime',
        filterVision: 'Computer Vision',
        filterCore: 'Core & AI',
        readPost: 'read case study →',
        minRead: 'min read',
        featuredTag: '★ FEATURED · ENGINEERING DEEP DIVE',
        kickerBio: '#TRANSFER-LEARNING · COMPUTER VISION',
        kickerCore: '#CORE-ENGINEERING · AI ORCHESTRATION',
        archiveBtn: 'ls ~/notes/all →',
        backHome: '← /home'
      },
      about: {
        eyebrow: 'ABOUT ME',
        title: 'Engineering Philosophy',
        path: '~/about/background',
        p1: 'I am a Computer Engineering student moving decisively into AI engineering — building intelligent agents, LLM-powered systems, and production web applications. Previously working in Data Engineering, I bring strong foundations in database design, data pipelines, and system reliability to modern generative AI applications.',
        p2: 'My work is guided by three engineering principles:',
        pr1Title: 'Human First AI',
        pr1Desc: 'AI should empower and clarify human judgment, not replace it with an opaque black box. Algorithms must remain explainable and aligned with the user.',
        pr2Title: 'Local-First & Data Sovereignty',
        pr2Desc: 'Whenever viable, compute should happen close to the user without unnecessary cloud rents, recurring API fees, or privacy compromises.',
        pr3Title: 'Production Craftsmanship',
        pr3Desc: 'From database schemas and network concurrency down to typography and micro-interactions, software is incomplete until it is resilient, performant, and delightful to use.',
        toolboxTitle: 'Technical Toolbox'
      },
      contact: {
        eyebrow: 'GET IN TOUCH',
        title: "Let's build something.",
        path: '~/contact',
        replyTime: '● replies in < 24h',
        locationLabel: 'location',
        locationVal: 'Spain · CET (GMT+1)',
        statusLabel: 'status',
        statusVal: 'accepting opportunities · 2026',
        focusLabel: 'focus',
        focusVal: 'AI Engineering & Full-Stack Systems',
        githubLabel: 'github',
        linkedinLabel: 'linkedin',
        cvLabel: 'cv / resume',
        cvDownload: 'Curriculum.pdf (Download)',
        formName: 'NAME',
        formEmail: 'EMAIL',
        formMessage: 'MESSAGE',
        formPlaceholder: 'What are you building or looking for?',
        formSend: 'send message',
        formNote: 'protected · direct delivery to ajgarciarias@gmail.com'
      },
      footer: {
        copy: '© 2026 Antonio José García Arias',
        note: '· built with precision, Blue Cyan theme, deployed on GitHub Pages'
      }
    },

    es: {
      nav: {
        home: 'inicio',
        projects: 'proyectos',
        blog: 'blog',
        about: 'sobre mí',
        active: 'activos',
        activeTitle: 'desarrollos activos',
        study: 'estudio IPO',
        studyDesc: 'Tests y repaso de IPO',
        f1Desc: 'Liga de F1 y subastas en directo',
        cleverDesc: 'Entrenos y comidas',
        contact: 'contacto'
      },
      hero: {
        status: 'DISPONIBLE · abierto a roles y desafíos técnicos',
        greeting: 'hola, soy',
        role: 'Ingeniero de IA · Desarrollador Full-Stack · Ingeniería Informática | España ↔ Remoto',
        bio: 'Construyo y despliego <em>software de producción de extremo a extremo</em>: aplicaciones con LLMs, sistemas distribuidos y plataformas en tiempo real. En transición desde la Ingeniería de Datos hacia la Ingeniería de IA, con foco en arquitecturas local-first, modelos propios e IA centrada en las personas.',
        getInTouch: 'contactar',
        viewProjects: 'ls proyectos/',
        downloadCv: 'Curriculum Vitae'
      },
      terminal: {
        title: '~/ask-me.sh',
        status: 'listo',
        welcome: 'conectado a ajgarciarias.dev — pregunta lo que quieras sobre Toni, proyectos o stack.',
        placeholder: 'pregunta lo que quieras sobre Toni…',
        send: 'enviar ↵',
        chips: [
          '¿cuál es tu stack?',
          'háblame de F1-BUGAMBRA',
          'háblame de SmartFruitClassifier',
          'háblame de GRAPHQLDESK',
          'háblame de DIVINANDO',
          '¿estás disponible para trabajar?'
        ]
      },
      projects: {
        eyebrow: 'TRABAJO DESTACADO',
        title: 'Proyectos seleccionados',
        path: '~/proyectos/todos',
        count: '9 proyectos configurados',
        filterAll: 'Todos',
        filterAi: '🤖 Full IA · Orquestación IA',
        filterHandmade: '🛠️ Hecho a Mano · Desde Cero',
        filterDone: 'Producción [Terminados]',
        filterProgress: 'En Desarrollo',
        badgeAi: '🤖 Full IA',
        badgeHandmade: '🛠️ Hecho a Mano · Desde Cero',
        statusDone: 'Producción · Terminado',
        statusClosed: 'Cerrado · Finalizado',
        statusSpace: 'Producción · Live Space',
        statusTfg: 'En Desarrollo · TFG',
        statusLab: 'En Desarrollo · Live Lab',
        viewLive: '↗ Ver App',
        viewSource: '↗ Código Fuente',
        viewLab: '↗ Entrar al Laboratorio',
        viewGenerator: '🎲 Generador de Preguntas',
        viewUsability: '↗ Informe de Usabilidad',
        viewRepo: '↗ Repositorio',
        viewSpace: '🤗 Hugging Face Space',
        watchAuction: '▶ Vídeo de la Subasta',
        watchVideo: '▶ Ver Vídeo',
        previewGallery: '🖼️ Capturas',
        f1: {
          tag: 'Fórmula 1 y Plataforma en Tiempo Real',
          title: 'F1-BUGAMBRA',
          meta: '2025 · Full-Stack e IA',
          desc: 'Plataforma integral de liga de Fórmula 1 con telemetría en directo, canal Bugambra TV, archivo histórico de escuderías y economía virtual con sala de subastas de pilotos en tiempo real sincronizada mediante Firestore.',
          f1: 'Sala de subastas en vivo sincronizada con listeners de Firestore, pujas simultáneas y control estricto de presupuestos.',
          f2: 'Diseño auditable: resultados de carreras almacenados como revisiones inmutables para recalcular clasificaciones.',
          f3: 'PWA instalable y generación de imágenes de los ganadores de cada carrera con la API de Gemini desde el servidor.'
        },
        smartfruit: {
          tag: 'Visión Computacional · Transfer Learning',
          title: 'SmartFruitClassifier',
          meta: '2025 · EfficientNet-B0 y Hugging Face',
          desc: 'Clasificador de imágenes de fruta (5 clases) basado en Transfer Learning sobre EfficientNet-B0 congelado y búsqueda aleatoria de hiperparámetros, con un 92,9 % de precisión en test frente al 63,2 % de la CNN propia anterior. Desplegado en Hugging Face Spaces.',
          f1: 'Búsqueda aleatoria de unidades densas, dropout, tasa de aprendizaje, L2 y label smoothing, con early stopping y ajuste de la tasa de aprendizaje.',
          f2: 'Evaluado sobre un conjunto de test separado con matrices de confusión y precisión y exhaustividad por clase.',
          f3: 'Aplicación web interactiva en vivo desplegada en Hugging Face Spaces con inferencia visual inmediata.'
        },
        ipo: {
          tag: 'IPO / HCI · Recuperación Activa',
          title: 'IPO Study Lab',
          meta: '2026–27 · Plataforma Educativa',
          desc: 'Laboratorio de estudio interactivo para Interacción Persona-Ordenador basado en recuperación activa. Incluye bancos de test por temas con corrección razonada, niveles de certeza metacognitiva y una auditoría completa de usabilidad aplicada sobre F1-BUGAMBRA.',
          f1: 'Bancos de preguntas (Temas 1, 2 y 3) centrados en contraste conceptual y análisis de errores seguros.',
          f2: 'Informe completo de usabilidad con rediseños antes/después de F1-BUGAMBRA basados en principios de IPO.',
          f3: 'Registro local de progreso y refuerzo de conceptos dudosos.',
          viewAudit: '↗ Auditoría de Usabilidad'
        },
        clevertracker: {
          title: 'CleverTracker',
          badge: 'En Desarrollo · Online',
          meta: '2026 · Node.js, SQLite y Firebase',
          desc: 'App web para apuntar entrenos y comidas en un solo sitio: rutinas, temporizador de descanso, calorías y macros, peso y gráficas de progreso.',
          f1: 'Acceso con Google mediante Firebase Authentication y una base de datos separada para cada cuenta.',
          f2: 'Biblioteca de ejercicios en español con pasos, vídeos y el músculo que trabaja cada uno.',
          f3: 'Buscador de alimentos y lector de códigos de barras con datos de Open Food Facts.'
        },
        divinando: {
          tag: 'Proyecto Fin de Ciclo (FP) · Ingeniería Base',
          badge: 'Proyecto Final FP · Terminado',
          title: 'DIVINANDO',
          meta: '2022 · Kotlin, Android y Firebase',
          desc: 'Programado desde cero como proyecto final de ciclo formativo (DAM): una app Android de adivinar palabras con cuentas de usuario y clasificaciones.',
          f1: 'Desarrollado íntegramente desde cero sin atajos de generación por IA, consolidando fundamentos de ingeniería del software.',
          f2: 'App Android en Kotlin con Firebase Authentication (correo, Google y Facebook), Cloud Firestore y Storage, y módulos de validación en Python integrados con Chaquopy.',
          f3: 'App con autenticación de usuarios, clasificaciones competitivas y mecánicas de adivinanza de palabras.'
        },
        graphqldesk: {
          tag: 'Espacios Corporativos · Reserva de Puestos',
          badge: 'Corporativo · Terminado',
          title: 'GRAPHQLDESK · Enterprise Desk Sharing',
          meta: '2022 · GraphQL, Next.js, TypeORM y Python OpenCV',
          desc: 'Plataforma corporativa de reserva interactiva de puestos de trabajo sobre planos arquitectónicos (DeskShare). Combina detección automática de mesas mediante visión artificial (Python OpenCV + WebSockets) con un backend GraphQL + TypeORM + MySQL y planos esquemáticos SVG anonimizados en Next.js.',
          f1: 'Extracción automática de coordenadas de puestos desde planos mediante detección de blobs con Python OpenCV y sincronización por WebSockets.',
          f2: 'Planos esquemáticos SVG multi-zona con estado en tiempo real (libre, reservado, parcial, propio, bloqueado) y validación de solapamiento horario.',
          f3: 'Modo administrador con selección múltiple mediante recuadro de arrastre para bloqueo masivo de puestos y gestión de reservas.'
        },
        motor: {
          badge: 'En desarrollo · Activo',
          title: 'motor-agentico',
          meta: '2026 · Python, LangGraph, FastAPI y LiteLLM',
          desc: 'Agente de código con revisión humana: gateway unificado LiteLLM, orquestador de estados LangGraph (FastAPI) y CLI multi-proyecto para desarrollo automatizado seguro.',
          f1: 'Flujo de revisión humana (human-in-the-loop) con orquestación de estados en LangGraph.',
          f2: 'Gateway unificado LiteLLM compatible con múltiples proveedores de LLM sobre FastAPI.',
          f3: 'CLI multi-proyecto para tareas de programación automatizadas con puertas de aprobación.'
        },
        foodex: {
          title: 'Foodex · TFG',
          meta: '2026 · Python e Ingeniería del Software',
          desc: 'Trabajo Fin de Grado (TFG) de Ingeniería Informática, especialidad Ingeniería del Software. Diseñado con arquitectura modular limpia e hitos iterativos.',
          f1: 'Arquitectura modular en Python diseñada bajo buenas prácticas de Ingeniería del Software.',
          f2: 'Desarrollo activo con hitos iterativos y pruebas automatizadas.',
          f3: 'Enfocado en modelado limpio de dominio y límites de servicio mantenibles.'
        },
        i18nipo: {
          title: 'Registro de Permisos',
          meta: '2026 · JavaFX y Maven (i18n)',
          desc: 'Aplicación de escritorio para gestionar permisos con ID, usuario y descripción del acceso, en español, inglés y portugués.',
          f1: 'Permite dar de alta, consultar, modificar y eliminar registros de permisos.',
          f2: 'Interfaz JavaFX con selección de idioma en español, inglés y portugués.',
          f3: 'Los registros se guardan en un fichero TSV; los textos y las imágenes de idioma se cargan desde archivos externos.'
        }
      },
      blog: {
        eyebrow: 'NOTAS DE CAMPO',
        title: 'cat ~/notas',
        path: '~/notas · 5 casos de estudio',
        subpath: 'Análisis de ingeniería',
        entriesCount: '5 casos de estudio',
        pageSubtitle: 'Casos de estudio técnicos y arquitectura de mis proyectos: concurrencia en tiempo real, transfer learning para visión computacional y fundamentos de ingeniería.',
        searchPlaceholder: 'buscar notas…',
        filterAll: 'todos (3)',
        filterRealtime: 'Tiempo Real',
        filterVision: 'Visión Computacional',
        filterCore: 'Ingeniería Base e IA',
        readPost: 'leer análisis →',
        minRead: 'min de lectura',
        featuredTag: '★ DESTACADO · ANÁLISIS TÉCNICO',
        kickerBio: '#TRANSFER-LEARNING · VISIÓN COMPUTACIONAL',
        kickerCore: '#INGENIERÍA-BASE · ORQUESTACIÓN IA',
        archiveBtn: 'ls ~/notas/todas →',
        backHome: '← /inicio'
      },
      about: {
        eyebrow: 'SOBRE MÍ',
        title: 'Filosofía de Ingeniería',
        path: '~/sobre-mi/trayectoria',
        p1: 'Soy estudiante de Ingeniería Informática enfocado en la Ingeniería de IA: diseño de agentes autónomos, sistemas potenciados por LLMs y aplicaciones web completas para producción. Con experiencia previa en Ingeniería de Datos, aplico bases sólidas de modelado de datos, tuberías eficientes y fiabilidad de sistemas al desarrollo de soluciones modernas de IA generativa.',
        p2: 'Mi trabajo se fundamenta en tres principios:',
        pr1Title: 'Human First AI',
        pr1Desc: 'La IA debe amplificar la capacidad de decisión de las personas, no suplantarla mediante cajas negras. Los sistemas deben ser explicables, transparentes y orientados al usuario.',
        pr2Title: 'Local-First y Soberanía de Datos',
        pr2Desc: 'Siempre que sea técnicamente viable, el procesamiento debe residir en el hardware del usuario, sin costes recurrentes por API ni compromisos de privacidad.',
        pr3Title: 'Artesanía en Producción',
        pr3Desc: 'Desde el diseño del esquema de base de datos y la concurrencia en red hasta la tipografía y las microinteracciones, una solución no está terminada hasta que resulta rápida, robusta y agradable.',
        toolboxTitle: 'Herramientas y Tecnologías'
      },
      contact: {
        eyebrow: 'CONTACTO',
        title: 'Construyamos algo.',
        path: '~/contacto',
        replyTime: '● responde en < 24h',
        locationLabel: 'ubicación',
        locationVal: 'España · CET (GMT+1)',
        statusLabel: 'estado',
        statusVal: 'abierto a proyectos · 2026',
        focusLabel: 'especialidad',
        focusVal: 'Ingeniería de IA y Sistemas Full-Stack',
        githubLabel: 'github',
        linkedinLabel: 'linkedin',
        cvLabel: 'cv / curriculum',
        cvDownload: 'Curriculum.pdf (Descargar)',
        formName: 'NOMBRE',
        formEmail: 'CORREO ELECTRÓNICO',
        formMessage: 'MENSAJE',
        formPlaceholder: '¿Qué proyecto estás construyendo?',
        formSend: 'enviar mensaje',
        formNote: 'protegido · entrega directa a ajgarciarias@gmail.com'
      },
      footer: {
        copy: '© 2026 Antonio José García Arias',
        note: '· desarrollado con esmero, estética Blue Cyan, servido en GitHub Pages'
      }
    }
  };

  // ==========================================================================
  // Blog Articles Full Data
  // ==========================================================================
  const ARTICLES = [
    {
      id: 'f1-bugambra-realtime-auction',
      title: 'From WhatsApp Chaos to Real-time Auctions: Engineering the F1-BUGAMBRA Live Bidding Engine',
      titleEs: 'Del caos de WhatsApp a subastas en tiempo real: La ingeniería de F1-BUGAMBRA',
      date: 'SEP 20, 2026',
      dateEs: '20 SEP 2026',
      readTime: '6 min read',
      readTimeEs: '6 min de lectura',
      tags: ['Realtime', 'Firestore', 'F1-BUGAMBRA', 'Concurrency'],
      excerpt: 'How we codified an unruly championship spreadsheet and chaotic WhatsApp group bids into an authoritative real-time platform with anti-sniping and concurrency locks.',
      excerptEs: 'Cómo convertimos una hoja de Excel rebelde y ofertas caóticas de WhatsApp en una plataforma en tiempo real con protección anti-francotirador y control de concurrencia.',
      content: `
        <h3>1. The Origin: A Spreadsheet on the Verge of Collapse</h3>
        <p>At the start of the championship, the regulations of our Formula 1 league lived in an Excel spreadsheet we maintained together: driver standings, constructor budgets, penalties, contract durations, and buyout clauses. It functioned smoothly until multiple team managers attempted to edit it at the same moment after a Sunday Grand Prix, corrupting standings and breaking cell formulas.</p>
        <p>The breaking point was driver transfer windows. In a WhatsApp group, team principals shouted bids for free-agent drivers at 23:59:59. Disputes erupted over who posted first, whose message had a timestamp delay, and whether a team even had the bank balance to honor the clause.</p>

        <div class="reader-callout">
          <strong>The Engineering Mandate:</strong> Move every single column from the spreadsheet into code. Create one single source of truth, validate budget constraints automatically, and build a synchronized live auction room that runs itself.
        </div>

        <h3>2. Solving Concurrency in the Live Auction Room</h3>
        <p>The auction module needed to support simultaneous bidding across multiple phones with zero latency surprises. If Team Ferrari and Team Mercedes bid on a driver at the same millisecond, two things must be guaranteed:</p>
        <ul>
          <li><strong>Serializability:</strong> Only one bid can hold the current highest price; the other must immediately fail or increment.</li>
          <li><strong>Solvency Check:</strong> A team's remaining budget must be verified before writing the transaction, taking into account driver salaries and team operations.</li>
        </ul>

        <pre><code>// Atomic bid transaction logic
await runTransaction(db, async (transaction) => {
  const auctionRef = doc(db, 'auctions', driverId);
  const auctionDoc = await transaction.get(auctionRef);
  const teamRef = doc(db, 'teams', bidderTeamId);
  const teamDoc = await transaction.get(teamRef);

  const currentBid = auctionDoc.data().currentBid;
  const teamBudget = teamDoc.data().availableBudget;

  if (proposedBid <= currentBid) {
    throw new Error('Bid must be strictly higher than current amount');
  }
  if (teamBudget < proposedBid) {
    throw new Error('Insufficient funds in team balance');
  }

  // Extend countdown if bid placed in final 15 seconds ("Anti-Snipe")
  const timeLeft = auctionDoc.data().deadline.toMillis() - Date.now();
  let newDeadline = auctionDoc.data().deadline;
  if (timeLeft < 15000) {
    newDeadline = Timestamp.fromMillis(Date.now() + 15000);
  }

  transaction.update(auctionRef, {
    currentBid: proposedBid,
    highestBidder: bidderTeamId,
    deadline: newDeadline,
    bidHistory: arrayUnion({ team: bidderTeamId, amount: proposedBid, time: Timestamp.now() })
  });
});</code></pre>

        <h3>3. The Anti-Snipe Countdown Mechanism</h3>
        <p>In online auctions, sniping (bidding at the last fraction of a second so competitors cannot react) ruins the competitive spirit. We implemented an automatic countdown extender: whenever any valid bid lands with less than 15 seconds remaining on the clock, the countdown resets to 15 seconds. This simple rule turned heated WhatsApp arguments into an exciting live event where teams watch the screen and decide their strategic limit in real time.</p>

        <h3>4. Transitioning to an Authoritative Backend</h3>
        <p>While the initial implementation leveraged Firebase Firestore client-side security rules, we are completing a migration to a Node.js + PostgreSQL backend with transactional integrity and audit tables. Every change of a point or a euro is an immutable ledger entry, ensuring that a championship is never patched by hand, but recomputed deterministically.</p>
      `,
      contentEs: `
        <h3>1. El origen: Una hoja de cálculo al borde del colapso</h3>
        <p>Al comienzo del campeonato, el reglamento de nuestra liga de Fórmula 1 residía en una hoja de Excel compartida: clasificaciones de pilotos, presupuestos de constructores, penalizaciones, duraciones de contratos y cláusulas de rescisión. Funcionaba bien hasta que varios directores de equipo intentaron editarla a la vez tras un Gran Premio de domingo, corrompiendo fórmulas y desincronizando tablas.</p>
        <p>El punto de quiebre fue el mercado de fichajes. En un grupo de WhatsApp, los jefes de equipo lanzaban pujas por pilotos libres a las 23:59:59. Surgían disputas sobre quién envió primero, qué mensaje llegó con retraso de red y si un equipo disponía realmente del saldo bancario para afrontar la cláusula.</p>

        <div class="reader-callout">
          <strong>El mandato técnico:</strong> Trasladar cada columna del Excel a reglas de código verificadas. Crear una única fuente de verdad, validar los presupuestos de manera automática y construir una sala de subastas sincronizada en tiempo real.
        </div>

        <h3>2. Control de concurrencia en la sala de subastas</h3>
        <p>El módulo de subastas requería operar de manera sincronizada en múltiples teléfonos móviles sin sorpresas de latencia. Si dos equipos pujan por un piloto en el mismo milisegundo, deben cumplirse dos garantías:</p>
        <ul>
          <li><strong>Serializabilidad:</strong> Solo una puja puede liderar el precio actual; la otra debe rebotar o incrementarse de inmediato.</li>
          <li><strong>Comprobación de solvencia:</strong> El presupuesto restante del equipo debe verificarse atómicamente antes de registrar la puja.</li>
        </ul>

        <pre><code>// Transacción atómica de puja en tiempo real
await runTransaction(db, async (transaction) => {
  const auctionRef = doc(db, 'auctions', driverId);
  const auctionDoc = await transaction.get(auctionRef);
  const teamRef = doc(db, 'teams', bidderTeamId);
  const teamDoc = await transaction.get(teamRef);

  const currentBid = auctionDoc.data().currentBid;
  const teamBudget = teamDoc.data().availableBudget;

  if (proposedBid <= currentBid) {
    throw new Error('La puja debe superar la oferta actual');
  }
  if (teamBudget < proposedBid) {
    throw new Error('Presupuesto insuficiente en la cuenta del equipo');
  }

  // Regla anti-francotirador: ampliar 15 segundos si puja al final
  const timeLeft = auctionDoc.data().deadline.toMillis() - Date.now();
  let newDeadline = auctionDoc.data().deadline;
  if (timeLeft < 15000) {
    newDeadline = Timestamp.fromMillis(Date.now() + 15000);
  }

  transaction.update(auctionRef, {
    currentBid: proposedBid,
    highestBidder: bidderTeamId,
    deadline: newDeadline,
    bidHistory: arrayUnion({ team: bidderTeamId, amount: proposedBid, time: Timestamp.now() })
  });
});</code></pre>

        <h3>3. El mecanismo de cuenta atrás anti-francotirador</h3>
        <p>En subastas digitales, pujar en la última décima de segundo sin dar margen de réplica arruina la competición. Implementamos una extensión dinámica: cuando entra una puja válida a menos de 15 segundos del final, el reloj se extiende a 15 segundos. Esto convirtió las discusiones caóticas de chat en un evento emocionante donde cada escudería decide su límite financiero en directo.</p>
      `
    },
    {
      id: 'smartfruit-bio-inspired-ai',
      title: 'Transfer Learning in Practice: From a 63% CNN to 93% with EfficientNet-B0 in SmartFruitClassifier',
      titleEs: 'Transfer Learning en la práctica: de una CNN del 63 % al 93 % con EfficientNet-B0 en SmartFruitClassifier',
      date: 'JAN 18, 2026',
      dateEs: '18 ENE 2026',
      readTime: '5 min read',
      readTimeEs: '5 min de lectura',
      tags: ['EfficientNet-B0', 'TransferLearning', 'Keras', 'HuggingFace', 'ComputerVision'],
      excerpt: 'How a frozen EfficientNet-B0 backbone, a small trainable head and random-search tuning lifted test accuracy from 63.2% to 92.9% on five fruit classes.',
      excerptEs: 'Cómo un backbone EfficientNet-B0 congelado, una cabeza entrenable pequeña y la búsqueda aleatoria de hiperparámetros subieron la precisión en test del 63,2 % al 92,9 % en cinco clases de fruta.',
      content: `
        <h3>1. Starting Point: A Custom CNN at 63%</h3>
        <p>The first version of <strong>SmartFruitClassifier</strong> (developed during my mobility program at ISEC Coimbra) was a CNN trained from scratch. On a held-out test set of 1,000 images across five classes (apple, banana, cucumber, grapefruit and pomegranate) it reached <strong>63.2% accuracy</strong>, with heavy confusion between visually similar fruits.</p>

        <h3>2. Transfer Learning with EfficientNet-B0</h3>
        <ul>
          <li><strong>Frozen backbone:</strong> <code>EfficientNet-B0</code> pre-trained on ImageNet, with its own preprocessing and global average pooling.</li>
          <li><strong>Small trainable head:</strong> dropout, a dense ReLU layer with L2 regularization, a second dropout and a softmax over the five classes.</li>
          <li><strong>Random search:</strong> dense units, dropout rates, learning rate, L2 and label smoothing sampled per trial, with early stopping, checkpointing and learning-rate reduction on plateau.</li>
        </ul>

        <div class="reader-callout">
          <strong>Key Result:</strong> 92.9% accuracy on the same 1,000-image test set (vs. 63.2% for the custom CNN). The remaining errors concentrate on pomegranate and grapefruit predicted as apple, visible in the confusion matrix.
        </div>

        <h3>3. From Notebook to a Live Space</h3>
        <p>The trained model is served through an interactive Gradio app on <strong>Hugging Face Spaces</strong>, where anyone can upload an image and inspect per-class confidence scores.</p>
      `,
      contentEs: `
        <h3>1. Punto de partida: una CNN propia al 63 %</h3>
        <p>La primera versión de <strong>SmartFruitClassifier</strong> (desarrollado durante mi estancia en ISEC Coímbra) era una CNN entrenada desde cero. Sobre un conjunto de test separado de 1.000 imágenes y cinco clases (manzana, plátano, pepino, pomelo y granada) alcanzaba un <strong>63,2 % de precisión</strong>, con mucha confusión entre frutas parecidas.</p>

        <h3>2. Transfer Learning con EfficientNet-B0</h3>
        <ul>
          <li><strong>Backbone congelado:</strong> <code>EfficientNet-B0</code> preentrenado en ImageNet, con su propio preprocesamiento y global average pooling.</li>
          <li><strong>Cabeza entrenable pequeña:</strong> dropout, una capa densa ReLU con regularización L2, un segundo dropout y softmax sobre las cinco clases.</li>
          <li><strong>Búsqueda aleatoria:</strong> unidades densas, dropout, tasa de aprendizaje, L2 y label smoothing muestreados en cada prueba, con early stopping, checkpoints y reducción de la tasa de aprendizaje en meseta.</li>
        </ul>

        <div class="reader-callout">
          <strong>Resultado clave:</strong> 92,9 % de precisión sobre el mismo test de 1.000 imágenes (frente al 63,2 % de la CNN propia). Los errores que quedan se concentran en granada y pomelo clasificados como manzana, como muestra la matriz de confusión.
        </div>

        <h3>3. Del notebook a un Space en vivo</h3>
        <p>El modelo entrenado se sirve con una app interactiva en Gradio sobre <strong>Hugging Face Spaces</strong>, donde cualquiera puede subir una imagen y ver la confianza por clase.</p>
      `
    },
    {
      id: 'divinando-core-foundations-to-ai',
      title: 'From Scratch Core Logic in DIVINANDO to AI Orchestration: Why Foundations Matter',
      titleEs: 'De programar DIVINANDO desde cero a la Orquestación con IA: Por qué importan los fundamentos',
      date: 'MAY 10, 2026',
      dateEs: '10 MAY 2026',
      readTime: '5 min read',
      readTimeEs: '5 min de lectura',
      tags: ['Kotlin', 'Android', 'Firebase', 'DIVINANDO', 'AIOrchestration'],
      excerpt: 'Why coding DIVINANDO from scratch in Kotlin with Firebase shaped how I orchestrate AI-assisted workflows today to ship production software faster without losing control of the underlying architecture.',
      excerptEs: 'Por qué programar DIVINANDO desde cero en Kotlin con Firebase definió mi forma actual de orquestar flujos asistidos por IA para entregar herramientas reales más rápido sin perder el control arquitectónico.',
      content: `
        <h3>1. Building DIVINANDO Without Shortcuts</h3>
        <p>When we built <strong>DIVINANDO</strong> as our vocational capstone project (DAM Final Degree Project), every line of code—from the game logic in <code>Kotlin</code> to the Firebase data model and the authentication flows—was written by hand from scratch.</p>
        <p>Debugging Android lifecycles, modelling data in Cloud Firestore, and wiring email, Google and Facebook sign-in by hand taught me how software actually works underneath the abstractions.</p>

        <div class="reader-callout">
          <strong>Engineering Principle:</strong> Writing every single line of code from scratch isn't always the smartest path when delivery time, efficiency, and costs matter—but you can only orchestrate AI effectively if you deeply understand the underlying engineering.
        </div>

        <h3>2. Combining Solid Foundations with AI-Assisted Workflows</h3>
        <p>Today's software landscape has shifted. By combining those foundations and my professional experience building data pipelines at Civica and T-Systems with <strong>advanced prompt engineering, guardrails, and AI orchestration</strong>, I can deliver complete production suites—like <em>F1-BUGAMBRA</em> and <em>IPO Study Lab</em>—in a fraction of the traditional time.</p>
        <ul>
          <li><strong>Architecture First:</strong> I design the data model, concurrency locks, and security boundaries before generating or writing implementation code.</li>
          <li><strong>Verification &amp; Guardrails:</strong> Every AI-assisted module is audited for edge cases, transactional integrity, and runtime performance.</li>
        </ul>
      `,
      contentEs: `
        <h3>1. Construyendo DIVINANDO sin atajos</h3>
        <p>Cuando desarrollamos <strong>DIVINANDO</strong> como Proyecto Final de Ciclo Formativo (DAM), cada línea de código —desde la lógica del juego en <code>Kotlin</code> hasta el modelo de datos en Firebase y la autenticación— se programó a mano desde cero.</p>
        <p>Depurar el ciclo de vida de Android, modelar datos en Cloud Firestore y montar a mano el inicio de sesión con correo, Google y Facebook me dio una base sólida para comprender cómo funciona realmente el software por debajo de las abstracciones.</p>

        <div class="reader-callout">
          <strong>Principio de ingeniería:</strong> Escribir cada línea de código desde cero no siempre es el camino más inteligente cuando importan los tiempos de entrega, la eficiencia y los costes; pero solo puedes orquestar IA con criterio si dominas los fundamentos técnicos.
        </div>

        <h3>2. Uniendo fundamentos sólidos con flujos asistidos por IA</h3>
        <p>Combinando esa base y mi experiencia profesional construyendo tuberías de datos en Civica y T-Systems con <strong>prompt engineering avanzado, guardrails y orquestación de IA</strong>, hoy construyo y despliego herramientas reales completas —como <em>F1-BUGAMBRA</em> e <em>IPO Study Lab</em>— mucho más rápido sin perder el control sobre la arquitectura.</p>
        <ul>
          <li><strong>Arquitectura primero:</strong> Diseño el modelo de datos, el control de concurrencia y las reglas de seguridad antes de implementar.</li>
          <li><strong>Verificación rigurosa:</strong> Cada componente se audita para garantizar integridad transaccional, privacidad y rendimiento en producción.</li>
        </ul>
      `
    }
  ];

  // ==========================================================================
  // Terminal Engine (Natural Knowledge Base)
  // ==========================================================================
  const TERMINAL_KNOWLEDGE = {
    stack: {
      en: "Toni's primary engineering stack includes:\n• Languages: Python, TypeScript, JavaScript, Java, SQL, Kotlin, C++\n• Frontend: React 19, Tailwind CSS, Vite, Next.js\n• Backend: Node.js (Express), FastAPI, GraphQL, PostgreSQL, MySQL, Firebase (Firestore, Auth, Storage)\n• Cloud & Infra: Oracle Cloud (OCI), Linux/systemd, Docker, GitHub Actions, Git\n• AI & ML: LangGraph agents, LLM APIs (Gemini, LiteLLM), TensorFlow/Keras, Computer Vision (OpenCV), Prompt Engineering",
      es: "El stack técnico principal de Toni comprende:\n• Lenguajes: Python, TypeScript, JavaScript, Java, SQL, Kotlin, C++\n• Frontend: React 19, Tailwind CSS, Vite, Next.js\n• Backend: Node.js (Express), FastAPI, GraphQL, PostgreSQL, MySQL, Firebase (Firestore, Auth, Storage)\n• Cloud e Infra: Oracle Cloud (OCI), Linux/systemd, Docker, GitHub Actions, Git\n• IA y ML: Agentes con LangGraph, APIs de LLM (Gemini, LiteLLM), TensorFlow/Keras, Visión Computacional (OpenCV), Prompt Engineering"
    },
    f1: {
      en: "F1-BUGAMBRA is a complete Formula 1 league platform featuring:\n• Live telemetry and results dashboard built in React 19 + TypeScript + Tailwind.\n• Real-time multiplayer driver auction synced through Firestore, with budget locks.\n• Installable PWA, plus server-side Gemini API generation of race-winner images.\n• Deployed live at: https://f1-bugambra.vercel.app\n• YouTube auction demo: https://youtu.be/vmT-NIviEfI",
      es: "F1-BUGAMBRA es una plataforma integral de liga de F1 que incluye:\n• Panel de clasificaciones y telemetría en tiempo real en React 19 + TypeScript + Tailwind.\n• Sala de subastas de pilotos multijugador sincronizada con Firestore y control presupuestario.\n• PWA instalable y generación de imágenes de ganadores con la API de Gemini desde el servidor.\n• Enlace a la app: https://f1-bugambra.vercel.app\n• Demostración en vídeo: https://youtu.be/vmT-NIviEfI"
    },
    smartfruit: {
      en: "SmartFruitClassifier is Toni's Computer Vision & Transfer Learning project:\n• Classifies 5 fruit classes with 92.9% test accuracy using Transfer Learning on EfficientNet-B0 (vs. 63.2% for the previous custom CNN).\n• Hyperparameters tuned with random search, early stopping and learning-rate scheduling.\n• Live Hugging Face Space: https://huggingface.co/spaces/toniariasss/SmartFruitClassiffier\n• GitHub: https://github.com/ajgarciarias10/SmartFruitClassifier",
      es: "SmartFruitClassifier es el proyecto de Visión Computacional y Transfer Learning de Toni:\n• Clasifica 5 clases de fruta con un 92,9 % de precisión en test usando Transfer Learning sobre EfficientNet-B0 (frente al 63,2 % de la CNN propia anterior).\n• Hiperparámetros ajustados con búsqueda aleatoria, early stopping y ajuste de la tasa de aprendizaje.\n• Demo en vivo en Hugging Face: https://huggingface.co/spaces/toniariasss/SmartFruitClassiffier\n• GitHub: https://github.com/ajgarciarias10/SmartFruitClassifier"
    },
    ipo: {
      en: "IPO Study Lab is an active-recall testing lab for Human-Computer Interaction:\n• Interactive question banks covering Topics 1, 2, and 3 with reasoned explanations.\n• Includes an in-depth real-world Usability Audit report analyzing F1-BUGAMBRA with before/after screenshots.\n• Live right now at: /ipo/ (click Study IPO in the top bar!)",
      es: "IPO Study Lab es un laboratorio de recuperación activa para Interacción Persona-Ordenador:\n• Tests interactivos de los Temas 1, 2 y 3 con corrección razonada y niveles de certeza.\n• Incluye un informe completo de usabilidad evaluando F1-BUGAMBRA con capturas antes/después.\n• Disponible ahora mismo en: /ipo/ (¡accede desde el menú superior!)"
    },
    divinando: {
      en: "DIVINANDO is Toni's FP Final Degree Project (DAM):\n• Coded entirely from scratch as a vocational capstone project, demonstrating strong core logic and problem-solving.\n• Android app in Kotlin with Firebase (Auth, Firestore, Storage) and Python modules via Chaquopy.\n• Video demo: https://www.youtube.com/watch?v=gyAzFh-lDJg\n• GitHub repository: https://github.com/ajgarciarias10/DIVINANDO",
      es: "DIVINANDO es el Proyecto Final de Ciclo Formativo (DAM) de Toni:\n• Programado íntegramente desde cero como proyecto final, demostrando sólida lógica de programación y resolución de problemas.\n• App Android en Kotlin con Firebase (Auth, Firestore, Storage) y módulos en Python mediante Chaquopy.\n• Vídeo demostrativo: https://www.youtube.com/watch?v=gyAzFh-lDJg\n• Repositorio en GitHub: https://github.com/ajgarciarias10/DIVINANDO"
    },
    graphqldesk: {
      en: "GRAPHQLDESK (DeskShare) is an enterprise Hot-Desking & Workstation Reservation platform built by Toni (2022):\n• Coded entirely from scratch using Next.js, React, Apollo Client, Express + GraphQL, TypeORM, MySQL, and Python OpenCV.\n• Detects workstation coordinates automatically from architectural blueprints via OpenCV SimpleBlobDetector and WebSockets.\n• Features anonymized schematic SVG maps (Campus Norte, Sede Central, Centro I+D, Torre Tecnológica), shift overlap validation, and an Admin drag-select tool for bulk blocking.\n• Interactive Live Demo: https://ajgarciarias10.github.io/graphqldesk/\n• GitHub repository: https://github.com/ajgarciarias10/GRAPHQLDESK",
      es: "GRAPHQLDESK (DeskShare) es una plataforma corporativa de reserva de puestos (Hot-Desking) desarrollada por Toni (2022):\n• Programada íntegramente a mano desde cero con Next.js, React, Apollo Client, Express + GraphQL, TypeORM, MySQL y Python OpenCV.\n• Detecta automáticamente las coordenadas de cada mesa sobre planos arquitectónicos con OpenCV y WebSockets.\n• Presentada con planos esquemáticos SVG 100% anonimizados (Campus Norte, Sede Central, Centro I+D, Torre Tecnológica), validación de turnos horarios y panel Admin con selección por arrastre.\n• Demo interactiva en vivo: https://ajgarciarias10.github.io/graphqldesk/\n• Repositorio en GitHub: https://github.com/ajgarciarias10/GRAPHQLDESK"
    },
    hire: {
      en: "Yes! Toni is based in Spain (CET / GMT+1) and is actively open to AI Engineering, Full-Stack, and Software Engineering opportunities (Remote / Hybrid / On-site).\n• Email: ajgarciarias@gmail.com\n• GitHub: https://github.com/ajgarciarias10\n• Hugging Face: https://huggingface.co/toniariasss\n• CV available for direct download in the header and contact section!",
      es: "¡Sí! Toni reside en España (CET / GMT+1) y está abierto activamente a oportunidades en Ingeniería de IA, Full-Stack y Desarrollo de Software (Remoto / Híbrido / Presencial).\n• Correo: ajgarciarias@gmail.com\n• GitHub: https://github.com/ajgarciarias10\n• Hugging Face: https://huggingface.co/toniariasss\n• ¡CV disponible para descarga directa en la cabecera y en la sección de contacto!"
    },
    default: {
      en: "I am Toni's terminal companion. You can ask me about his projects (F1-BUGAMBRA, SmartFruitClassifier, DIVINANDO, GRAPHQLDESK), in-progress work (IPO Study Lab), his engineering stack, or how to contact him.",
      es: "Soy el asistente de terminal de Toni. Puedes preguntarme sobre sus proyectos (F1-BUGAMBRA, SmartFruitClassifier, DIVINANDO, GRAPHQLDESK), desarrollos en curso (IPO Study Lab), su stack tecnológico o cómo contactar con él."
    }
  };

  // ==========================================================================
  // App State
  // ==========================================================================
  let currentLang = localStorage.getItem('site_lang') || 'en';
  let currentTheme = localStorage.getItem('site_theme') || 'dark';

  // ==========================================================================
  // DOM Elements
  // ==========================================================================
  const elHtml = document.documentElement;
  const elThemeBtn = document.getElementById('theme-toggle');
  const elLangBtns = document.querySelectorAll('.lang-btn');
  const elMobileBtn = document.getElementById('mobile-menu-btn');
  const elMobileDrawer = document.getElementById('mobile-drawer');
  const elMobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const elMobileClose = document.getElementById('mobile-drawer-close');
  const elNavLinks = document.querySelectorAll('.nav-link');

  // Terminal elements
  const elTerminalBody = document.getElementById('terminal-messages');
  const elTerminalForm = document.getElementById('terminal-form');
  const elTerminalInput = document.getElementById('terminal-input');
  const elTerminalChips = document.getElementById('terminal-chips');

  // Project filter elements
  const elFilterBtns = document.querySelectorAll('.filter-btn');
  const elProjectCards = document.querySelectorAll('.project-card');

  // Modal elements
  const elLightbox = document.getElementById('lightbox-modal');
  const elLightboxImg = document.getElementById('lightbox-img');
  const elLightboxCaption = document.getElementById('lightbox-caption');
  const elArticleModal = document.getElementById('article-modal');
  const elArticleTitle = document.getElementById('article-title');
  const elArticleMeta = document.getElementById('article-meta');
  const elArticleTags = document.getElementById('article-tags');
  const elArticleContent = document.getElementById('article-content');

  // ==========================================================================
  // Initialization
  // ==========================================================================
  function init() {
    setupTorchlight();
    setupTheme();
    setupI18n();
    setupTerminal();
    setupFilters();
    setupModals();
    setupContactForm();
    setupMobileDrawer();
    setupBlogSearch();
  }

  // ==========================================================================
  // Blog Search & Tag Filters
  // ==========================================================================
  function setupBlogSearch() {
    const searchInput = document.getElementById('blog-search-input');
    const tagBtns = document.querySelectorAll('.blog-tag-btn');
    let activeTag = 'all';

    function filterBlogCards() {
      const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
      document.querySelectorAll('.blog-featured-card, .blog-mini-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        const tagsAttr = (card.getAttribute('data-tags') || '').toLowerCase();
        const matchesQuery = !q || text.includes(q);
        const matchesTag = activeTag === 'all' || tagsAttr.includes(activeTag.toLowerCase()) || text.includes(activeTag.toLowerCase());
        card.style.display = (matchesQuery && matchesTag) ? '' : 'none';
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', filterBlogCards);
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          this.value = '';
          filterBlogCards();
        }
      });
    }

    tagBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        tagBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        activeTag = this.getAttribute('data-blog-tag') || 'all';
        filterBlogCards();
      });
    });
  }

  // ==========================================================================
  // 1. Torchlight Spotlight (Following pointer)
  // ==========================================================================
  function setupTorchlight() {
    let ticking = false;
    window.addEventListener('pointermove', function (e) {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          elHtml.style.setProperty('--mx', e.clientX + 'px');
          elHtml.style.setProperty('--my', e.clientY + 'px');
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ==========================================================================
  // 2. Theme Toggle (Dark / Light)
  // ==========================================================================
  function setupTheme() {
    elHtml.setAttribute('data-theme', currentTheme);
    updateThemeIcon();

    if (elThemeBtn) {
      elThemeBtn.addEventListener('click', function () {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        elHtml.setAttribute('data-theme', currentTheme);
        localStorage.setItem('site_theme', currentTheme);
        updateThemeIcon();
      });
    }
  }

  function updateThemeIcon() {
    if (!elThemeBtn) return;
    if (currentTheme === 'dark') {
      elThemeBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <circle cx="12" cy="12" r="5"></circle>
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path>
        </svg>`;
      elThemeBtn.setAttribute('aria-label', 'Switch to light theme');
    } else {
      elThemeBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>`;
      elThemeBtn.setAttribute('aria-label', 'Switch to dark theme');
    }
  }

  // ==========================================================================
  // 3. Internationalization (i18n)
  // ==========================================================================
  function setupI18n() {
    elLangBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        const lang = this.getAttribute('data-lang');
        if (lang && lang !== currentLang) {
          currentLang = lang;
          localStorage.setItem('site_lang', currentLang);
          applyTranslations();
          updateLangBtns();
          renderTerminalChips();
        }
      });
    });

    applyTranslations();
    updateLangBtns();
  }

  function updateLangBtns() {
    elLangBtns.forEach(btn => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function applyTranslations() {
    const dict = I18N[currentLang] || I18N.en;

    // Translate any element with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = getNestedValue(dict, key);
      if (val !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = val;
        } else {
          el.innerHTML = val;
        }
      }
    });

    // Translate placeholder attributes specifically
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      const val = getNestedValue(dict, key);
      if (val !== undefined) el.placeholder = val;
    });

    // Translate blog article cards dynamically (both index.html and blog/index.html)
    const isEs = currentLang === 'es';
    document.querySelectorAll('[data-article-id]').forEach(card => {
      const id = card.getAttribute('data-article-id');
      const article = ARTICLES.find(a => a.id === id);
      if (!article) return;

      const titleEl = card.querySelector('[data-article-title]');
      const excerptEl = card.querySelector('[data-article-excerpt]');
      const dateEl = card.querySelector('[data-article-date]');
      const readTimeEl = card.querySelector('[data-article-readtime]');

      if (titleEl) titleEl.textContent = isEs ? (article.titleEs || article.title) : article.title;
      if (excerptEl) excerptEl.textContent = isEs ? (article.excerptEs || article.excerpt) : article.excerpt;
      if (dateEl) dateEl.textContent = isEs ? (article.dateEs || article.date) : article.date;
      if (readTimeEl) readTimeEl.textContent = isEs ? (article.readTimeEs || article.readTime) : article.readTime;
    });

    // Translate document title
    if (window.location.pathname.includes('/blog')) {
      document.title = isEs
        ? 'Blog · Notas de Campo — Antonio José García Arias'
        : 'Blog · Field Notes — Antonio José García Arias';
    } else {
      document.title = isEs
        ? 'Antonio José García Arias — Ingeniero de IA y Desarrollador Full-Stack'
        : 'Antonio José García Arias — AI Engineer & Full-Stack Developer';
    }
  }

  function getNestedValue(obj, path) {
    return path.split('.').reduce((prev, curr) => (prev && prev[curr] !== undefined) ? prev[curr] : undefined, obj);
  }

  // ==========================================================================
  // 4. Interactive Terminal Widget (`~/ask-me.sh`)
  // ==========================================================================
  function setupTerminal() {
    renderTerminalChips();

    if (elTerminalForm) {
      elTerminalForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const text = elTerminalInput.value.trim();
        if (!text) return;

        appendUserMessage(text);
        elTerminalInput.value = '';
        respondToQuery(text);
      });
    }
  }

  function renderTerminalChips() {
    if (!elTerminalChips) return;
    const dict = I18N[currentLang] || I18N.en;
    const chips = dict.terminal.chips || [];

    elTerminalChips.innerHTML = chips.map(chipText => `
      <button type="button" class="terminal-chip" data-chip="${chipText}">${chipText}</button>
    `).join('');

    elTerminalChips.querySelectorAll('.terminal-chip').forEach(btn => {
      btn.addEventListener('click', function () {
        const text = this.getAttribute('data-chip');
        appendUserMessage(text);
        respondToQuery(text);
      });
    });
  }

  function appendUserMessage(text) {
    if (!elTerminalBody) return;
    const msgEl = document.createElement('div');
    msgEl.className = 'terminal-msg user';
    msgEl.innerHTML = `
      <div class="terminal-msg-tag">// you</div>
      <div class="terminal-msg-text">${escapeHtml(text)}</div>
    `;
    elTerminalBody.appendChild(msgEl);
    elTerminalBody.scrollTop = elTerminalBody.scrollHeight;
  }

  function appendBotMessage(text) {
    if (!elTerminalBody) return;
    const msgEl = document.createElement('div');
    msgEl.className = 'terminal-msg bot';
    
    // Convert links to clickable html
    const formattedText = text.replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
    );

    msgEl.innerHTML = `
      <div class="terminal-msg-tag">// system</div>
      <div class="terminal-msg-text">${formattedText}</div>
    `;
    elTerminalBody.appendChild(msgEl);
    elTerminalBody.scrollTop = elTerminalBody.scrollHeight;
  }

  function respondToQuery(query) {
    const q = query.toLowerCase();
    let key = 'default';

    if (q.includes('stack') || q.includes('technolog') || q.includes('tool') || q.includes('lenguaj') || q.includes('herramienta')) {
      key = 'stack';
    } else if (q.includes('f1') || q.includes('bugambra') || q.includes('auction') || q.includes('subasta') || q.includes('formula')) {
      key = 'f1';
    } else if (q.includes('fruit') || q.includes('fruta') || q.includes('smartfruit') || q.includes('huggingface') || q.includes('efficientnet')) {
      key = 'smartfruit';
    } else if (q.includes('ipo') || q.includes('hci') || q.includes('study') || q.includes('lab') || q.includes('usab') || q.includes('test')) {
      key = 'ipo';
    } else if (q.includes('divinando') || q.includes('dam') || q.includes('fp') || q.includes('capstone') || q.includes('wordle')) {
      key = 'divinando';
    } else if (q.includes('graphql') || q.includes('desk') || q.includes('t-systems') || q.includes('tsystems') || q.includes('puesto')) {
      key = 'graphqldesk';
    } else if (q.includes('hire') || q.includes('trabaj') || q.includes('contrat') || q.includes('contact') || q.includes('disponib') || q.includes('available')) {
      key = 'hire';
    }

    const response = (TERMINAL_KNOWLEDGE[key] && TERMINAL_KNOWLEDGE[key][currentLang]) 
      || TERMINAL_KNOWLEDGE[key].en;

    // Simulate typing delay
    setTimeout(() => {
      appendBotMessage(response);
    }, 280);
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Active projects menu: opens on hover (mouse), tap or keyboard
  document.querySelectorAll('.nav-menu').forEach(menu => {
    const button = menu.querySelector('.nav-menu-btn');
    let timer;
    const toggle = open => {
      clearTimeout(timer);
      menu.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
    };
    menu.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') toggle(true);
    });
    menu.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      clearTimeout(timer);
      timer = setTimeout(() => toggle(false), 160);
    });
    button.addEventListener('click', event => {
      // With a mouse it is already open: clicking must not close it
      const mouse = event.pointerType === 'mouse';
      toggle(mouse || !menu.classList.contains('open'));
    });
    menu.addEventListener('focusout', event => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget)) toggle(false);
    });
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) || event.target.closest('a')) toggle(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !menu.classList.contains('open')) return;
      if (menu.contains(document.activeElement)) button.focus();
      toggle(false);
    });
  });

  // ==========================================================================
  // 5. Project Filter Tabs
  // ==========================================================================
  function setupFilters() {
    elFilterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        elFilterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');

        elProjectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          const origin = card.getAttribute('data-origin');
          if (filter === 'all' || category === filter || origin === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ==========================================================================
  // 6. Modals (Lightbox & Blog Reader)
  // ==========================================================================
  function setupModals() {
    // Lightbox triggers
    document.querySelectorAll('[data-lightbox-src]').forEach(trigger => {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        const src = this.getAttribute('data-lightbox-src');
        const caption = this.getAttribute('data-lightbox-caption') || '';
        openLightbox(src, caption);
      });
    });

    // Blog article reader triggers
    document.querySelectorAll('[data-article-id]').forEach(trigger => {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        const id = this.getAttribute('data-article-id');
        openArticle(id);
      });
    });

    // Close buttons
    document.querySelectorAll('.modal-close-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        closeModals();
      });
    });

    // Click outside dialog to close
    [elLightbox, elArticleModal].forEach(modal => {
      if (modal) {
        modal.addEventListener('click', function (e) {
          if (e.target === this) {
            closeModals();
          }
        });
      }
    });

    // Keyboard ESC to close
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModals();
      }
    });
  }

  function openLightbox(src, caption) {
    if (!elLightbox || !elLightboxImg) return;
    elLightboxImg.src = src;
    elLightboxCaption.textContent = caption;
    elLightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function openArticle(articleId) {
    const article = ARTICLES.find(a => a.id === articleId);
    if (!article || !elArticleModal) return;

    const isEs = currentLang === 'es';
    elArticleTitle.textContent = isEs ? (article.titleEs || article.title) : article.title;
    elArticleMeta.innerHTML = `
      <span>${article.date}</span>
      <span>·</span>
      <span>${isEs ? (article.readTimeEs || article.readTime) : article.readTime}</span>
    `;

    elArticleTags.innerHTML = article.tags.map(t => `<span class="project-chip">#${t}</span>`).join('');
    elArticleContent.innerHTML = isEs ? (article.contentEs || article.content) : article.content;

    elArticleModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModals() {
    if (elLightbox) elLightbox.classList.remove('open');
    if (elArticleModal) elArticleModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ==========================================================================
  // 7. Mobile Drawer Navigation
  // ==========================================================================
  function setupMobileDrawer() {
    if (elMobileBtn) {
      elMobileBtn.addEventListener('click', function () {
        elMobileDrawer.classList.add('open');
        elMobileBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    }

    function closeDrawer() {
      if (elMobileDrawer) elMobileDrawer.classList.remove('open');
      if (elMobileBackdrop) elMobileBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (elMobileClose) elMobileClose.addEventListener('click', closeDrawer);
    if (elMobileBackdrop) elMobileBackdrop.addEventListener('click', closeDrawer);

    elNavLinks.forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // ==========================================================================
  // 8. Contact Form Mailto Handler
  // ==========================================================================
  function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

      window.location.href = `mailto:ajgarciarias@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Run on DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Export for testing
  window.PortfolioApp = {
    openLightbox,
    openArticle,
    setLanguage: function (lang) {
      currentLang = lang;
      applyTranslations();
      updateLangBtns();
      renderTerminalChips();
    }
  };

})();
