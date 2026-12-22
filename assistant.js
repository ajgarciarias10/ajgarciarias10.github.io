/* Rule-based assistant for ~/ask-me.sh. Project answers come from the same texts as the
   project cards (I18N), so they cannot drift apart. No network calls and no AI model. */
(function (root) {
  'use strict';
  const SITE = 'https://ajgarciarias10.github.io';
  const GITHUB = 'https://github.com/ajgarciarias10';

  // `names` identify the project on their own; `words` only hint at it.
  const PROJECTS = [
    { id: 'clevertracker', active: true, names: ['clevertracker', 'clever tracker', 'tracker', 'ritmo'], words: ['entreno', 'entrenos', 'entrenar', 'gimnasio', 'gym', 'workout', 'workouts', 'comidas', 'meals', 'calorias', 'calories', 'dieta', 'diet', 'fitness', 'rutinas', 'routines', 'macros'], links: { app: `${SITE}/CleverTracker/` } },
    { id: 'f1', active: true, names: ['f1', 'bugambra', 'f1 bugambra', 'formula 1', 'formula'], words: ['subasta', 'subastas', 'auction', 'auctions', 'pilotos', 'drivers', 'carreras', 'racing', 'liga', 'league'], links: { app: `${SITE}/F1-BUGAMBRA/`, video: 'https://youtu.be/vmT-NIviEfI' } },
    { id: 'ipo', active: true, names: ['ipo', 'hci', 'study lab', 'study ipo', 'estudio ipo'], words: ['usabilidad', 'usability', 'test', 'tests', 'examen', 'exam', 'repaso', 'preguntas', 'quiz'], links: { app: `${SITE}/ipo/`, audit: `${SITE}/ipo/usabilidad-f1.html` } },
    { id: 'smartfruit', names: ['smartfruitclassifier', 'smartfruit', 'smart fruit', 'fruit', 'fruits', 'fruta', 'frutas'], words: ['efficientnet', 'transfer learning', 'huggingface', 'hugging face', 'clasificador', 'classifier', 'vision', 'cnn', 'keras', 'tensorflow'], links: { app: 'https://huggingface.co/spaces/toniariasss/SmartFruitClassiffier', code: `${GITHUB}/SmartFruitClassifier` } },
    { id: 'divinando', names: ['divinando'], words: ['kotlin', 'android', 'dam', 'fp', 'wordle', 'palabras', 'capstone'], links: { video: 'https://www.youtube.com/watch?v=gyAzFh-lDJg', code: `${GITHUB}/DIVINANDO` } },
    { id: 'graphqldesk', names: ['graphqldesk', 'graphql desk', 'deskshare', 'desk'], words: ['graphql', 'puesto', 'puestos', 'reservas', 'booking', 'reservation', 'hot desking', 'oficina', 'opencv', 'planos'], links: { app: `${SITE}/graphqldesk/`, code: `${GITHUB}/GRAPHQLDESK` } },
    { id: 'motor', active: true, names: ['motor agentico', 'motor', 'agentico'], words: ['agente', 'agentes', 'agent', 'agents', 'langgraph', 'litellm', 'orquestador', 'orchestrator'], links: {} },
    { id: 'foodex', active: true, names: ['foodex'], words: ['tfg', 'fin de grado', 'final degree', 'thesis', 'tesis'], links: { code: `${GITHUB}/foodex` } },
    { id: 'i18nipo', names: ['registro de permisos', 'permissions registry', 'permisos', 'permissions'], words: ['javafx', 'maven', 'i18n', 'internacionalizacion', 'escritorio', 'desktop'], links: {} }
  ];

  const TOPICS = {
    active: ['trabajas', 'trabaja', 'activo', 'activos', 'active', 'ahora', 'actualmente', 'currently', 'current', 'haciendo', 'en desarrollo', 'in progress', 'working on', 'ultimo', 'ultimos', 'latest', 'nuevo', 'nuevos', 'recent'],
    projects: ['proyecto', 'proyectos', 'project', 'projects', 'portfolio', 'portafolio', 'apps', 'hecho', 'built', 'creado', 'trabajos'],
    stack: ['stack', 'tecnologia', 'tecnologias', 'technology', 'technologies', 'tech', 'lenguaje', 'lenguajes', 'language', 'languages', 'herramienta', 'herramientas', 'tools', 'frameworks', 'programas', 'skills', 'habilidades', 'python', 'typescript', 'javascript', 'java', 'react', 'docker', 'sql', 'backend', 'frontend'],
    ai: ['ia', 'ai', 'inteligencia artificial', 'artificial intelligence', 'machine learning', 'ml', 'llm', 'llms'],
    about: ['quien', 'who', 'toni', 'antonio', 'sobre ti', 'sobre el', 'about you', 'about him', 'about toni', 'bio', 'experiencia', 'experience', 'trayectoria', 'background', 'estudias', 'estudia', 'estudios', 'studies', 'universidad', 'university', 'carrera', 'degree', 'filosofia', 'philosophy', 'principios', 'principles'],
    cv: ['cv', 'curriculum', 'resume', 'curriculo'],
    contact: ['contacto', 'contactar', 'contact', 'email', 'correo', 'mail', 'escribir', 'escribirte', 'linkedin', 'github', 'telefono', 'phone', 'reach', 'hablar contigo'],
    hire: ['contratar', 'contratarte', 'hire', 'hiring', 'disponible', 'disponibilidad', 'available', 'availability', 'trabajar', 'empleo', 'job', 'oferta', 'freelance', 'colaborar', 'collaborate', 'practicas', 'internship', 'remoto', 'remote', 'vives', 'ubicacion', 'location', 'based', 'spain', 'espana'],
    blog: ['blog', 'articulo', 'articulos', 'article', 'articles', 'posts', 'notas', 'notes'],
    self: ['bot', 'robot', 'eres una ia', 'eres humano', 'chatgpt', 'gpt', 'are you an ai', 'are you human', 'are you real', 'como funcionas', 'how do you work'],
    thanks: ['gracias', 'thanks', 'thank you', 'genial', 'perfecto', 'great', 'cool'],
    hello: ['hola', 'buenas', 'buenos dias', 'hello', 'hi', 'hey', 'ayuda', 'help']
  };
  // With equal scores, the first one wins.
  const ORDER = ['self', 'cv', 'hire', 'contact', 'active', 'ai', 'stack', 'blog', 'projects', 'about', 'thanks', 'hello'];
  const LINK_WORDS = ['enlace', 'enlaces', 'link', 'links', 'url', 'demo', 'repo', 'repositorio', 'repository', 'codigo', 'code', 'source', 'video', 'probar', 'probarlo', 'probarla', 'try', 'donde', 'where', 'verlo', 'verla'];
  const MORE_WORDS = ['mas', 'more', 'detalles', 'details', 'cuentame', 'explica', 'tell me more', 'ese', 'esa', 'that', 'it'];
  const SPANISH = new Set('hola que cual cuales como donde quien cuando hablame cuentame dime tu tus su sus el la los las de del es son estas esta tienes tiene puedo puedes para por con sobre proyectos proyecto gracias eres haces mas una uno ensename'.split(' '));
  const ENGLISH = new Set('hello hi what which how where who when tell show your his the is are do does you can could i for with about project projects thanks more me and of to'.split(' '));

  const TEXT = {
    en: {
      app: 'Open it', video: 'Video', code: 'Source code', audit: 'Usability report',
      noLinks: name => `${name} has no public link yet: its repository is private. You can ask Toni for access at ajgarciarias@gmail.com.`,
      active: 'Projects Toni is working on right now:', projects: 'Projects on this site:', ask: 'Ask me about any of them by name.',
      stack: "Toni's stack:\n• Languages: Python, TypeScript, JavaScript, Java, SQL, Kotlin, PHP, C++\n• Frontend: React 19, Tailwind CSS, Vite, Next.js\n• Backend and data: Node.js / Express, FastAPI, GraphQL, PostgreSQL, SQLite, MySQL, Firebase\n• Cloud and infra: Oracle Cloud (OCI), Linux / systemd, Docker, Git\n• AI: LangGraph agents, LLM APIs (Gemini, LiteLLM), TensorFlow / Keras, computer vision",
      ai: 'Toni works with AI in two ways:\n• Building it: motor-agentico (a code agent with human review) and SmartFruitClassifier (computer vision).\n• Building with it: the cards marked “Full AI” were developed by orchestrating AI agents. DIVINANDO and GRAPHQLDESK were coded by hand.\nHis rule is “Human First AI”: AI should support human judgment, not replace it.',
      cv: `You can download Toni's CV here:\n${SITE}/assets/Curriculum.pdf`,
      contact: `The easiest way is email: ajgarciarias@gmail.com\n• GitHub: ${GITHUB}\n• Contact form: ${SITE}/#contact`,
      hire: `Yes, Toni is open to AI Engineering, Full-Stack and Software Engineering roles, and to collaborations. He is based in Spain (CET): remote, hybrid or on-site.\n• Email: ajgarciarias@gmail.com\n• CV: ${SITE}/assets/Curriculum.pdf`,
      blog: `The blog has case studies about his projects: real-time auctions, transfer learning and engineering fundamentals.\n${SITE}/blog/`,
      self: 'I am a small script with prepared answers, not an AI model. I run in your browser and nothing you type leaves it. For anything I do not know, write to Toni: ajgarciarias@gmail.com',
      thanks: 'You are welcome! Anything else about Toni or his projects?',
      hello: 'Hi! I can tell you about Toni, his projects, his stack, his CV or how to contact him. Try “what are you working on?” or a project name.',
      unknown: 'I do not have an answer for that. I know about Toni, his stack, his CV, how to contact him and these projects:'
    },
    es: {
      app: 'Ábrelo', video: 'Vídeo', code: 'Código', audit: 'Informe de usabilidad',
      noLinks: name => `${name} todavía no tiene enlace público: su repositorio es privado. Puedes pedirle acceso a Toni en ajgarciarias@gmail.com.`,
      active: 'Proyectos en los que Toni trabaja ahora:', projects: 'Proyectos de esta web:', ask: 'Pregúntame por cualquiera por su nombre.',
      stack: 'El stack de Toni:\n• Lenguajes: Python, TypeScript, JavaScript, Java, SQL, Kotlin, PHP, C++\n• Frontend: React 19, Tailwind CSS, Vite, Next.js\n• Backend y datos: Node.js / Express, FastAPI, GraphQL, PostgreSQL, SQLite, MySQL, Firebase\n• Nube e infraestructura: Oracle Cloud (OCI), Linux / systemd, Docker, Git\n• IA: agentes con LangGraph, APIs de LLM (Gemini, LiteLLM), TensorFlow / Keras, visión computacional',
      ai: 'Toni trabaja con IA de dos formas:\n• Creándola: motor-agentico (un agente de código con revisión humana) y SmartFruitClassifier (visión computacional).\n• Usándola para crear: las fichas marcadas «Full IA» se desarrollaron orquestando agentes de IA. DIVINANDO y GRAPHQLDESK están programados a mano.\nSu principio es «Human First AI»: la IA apoya la decisión de las personas, no la sustituye.',
      cv: `Puedes descargar el CV de Toni aquí:\n${SITE}/assets/Curriculum.pdf`,
      contact: `Lo más fácil es el correo: ajgarciarias@gmail.com\n• GitHub: ${GITHUB}\n• Formulario: ${SITE}/#contact`,
      hire: `Sí, Toni está abierto a puestos de Ingeniería de IA, Full-Stack y Desarrollo de Software, y a colaboraciones. Vive en España (CET): remoto, híbrido o presencial.\n• Correo: ajgarciarias@gmail.com\n• CV: ${SITE}/assets/Curriculum.pdf`,
      blog: `En el blog hay casos de estudio de sus proyectos: subastas en tiempo real, transfer learning y fundamentos de ingeniería.\n${SITE}/blog/`,
      self: 'Soy un script pequeño con respuestas preparadas, no un modelo de IA. Funciono en tu navegador y nada de lo que escribes sale de él. Si no sé algo, escribe a Toni: ajgarciarias@gmail.com',
      thanks: '¡De nada! ¿Quieres saber algo más de Toni o de sus proyectos?',
      hello: '¡Hola! Puedo hablarte de Toni, sus proyectos, su stack, su CV o cómo contactar con él. Prueba con «¿en qué trabajas ahora?» o el nombre de un proyecto.',
      unknown: 'No tengo respuesta para eso. Sé de Toni, su stack, su CV, cómo contactar con él y estos proyectos:'
    }
  };

  const normalize = text => String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  // One typo at most: a changed, missing, extra or swapped letter.
  function almost(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }

  function matcher(query) {
    const text = ` ${query} `;
    const words = query.split(' ');
    return term => text.includes(` ${term} `) || (term.length >= 6 && !term.includes(' ') && words.some(w => w.length >= 5 && almost(w, term)));
  }

  function create(i18n) {
    let last = null;

    function languageOf(query, fallback) {
      const words = query.split(' ');
      const es = words.filter(w => SPANISH.has(w)).length;
      const en = words.filter(w => ENGLISH.has(w)).length;
      return es === en ? fallback : es > en ? 'es' : 'en';
    }
    const card = (project, lang) => i18n[lang].projects[project.id];
    const linksOf = (project, lang) => Object.entries(project.links).map(([kind, url]) => `• ${TEXT[lang][kind]}: ${url}`);
    const listOf = (projects, lang) => projects.map(p => `• ${card(p, lang).title}`).join('\n');

    function describe(project, lang) {
      const c = card(project, lang);
      return [`${c.title} (${c.meta})`, c.desc, linksOf(project, lang).join('\n'), [c.f1, c.f2, c.f3].filter(Boolean).map(f => `• ${f}`).join('\n')].filter(Boolean).join('\n\n');
    }
    function links(project, lang) {
      const { title } = card(project, lang);
      const found = linksOf(project, lang);
      return found.length ? `${title}:\n${found.join('\n')}` : TEXT[lang].noLinks(title);
    }

    // Returns { lang, topic, text }.
    function reply(input, siteLang) {
      const query = normalize(input);
      const lang = languageOf(query, siteLang === 'es' ? 'es' : 'en');
      const t = TEXT[lang];
      const has = matcher(query);
      const any = terms => terms.some(has);
      const wantsLinks = any(LINK_WORDS);
      const project = (found) => {
        last = found[found.length - 1];
        return { lang, topic: found.map(p => p.id).join('+'), text: found.map(p => (wantsLinks ? links : describe)(p, lang)).join('\n\n———\n\n') };
      };

      const named = PROJECTS.filter(p => any(p.names));
      if (named.length) return project(named.slice(0, 3));

      const scores = ORDER.map(id => [id, TOPICS[id].filter(has).length]);
      const best = scores.reduce((a, b) => (b[1] > a[1] ? b : a));
      const hinted = PROJECTS.map(p => [p, p.words.filter(has).length]).reduce((a, b) => (b[1] > a[1] ? b : a));
      if (hinted[1] && hinted[1] >= best[1]) return project([hinted[0]]);
      // "And the link?", "tell me more" refer to the last project.
      if (last && (wantsLinks || any(MORE_WORDS)) && (!best[1] || (wantsLinks && best[0] === 'projects'))) return project([last]);
      if (!best[1]) return { lang, topic: 'unknown', text: `${t.unknown}\n${listOf(PROJECTS, lang)}` };

      const id = best[0];
      if (id === 'active') return { lang, topic: id, text: `${t.active}\n${listOf(PROJECTS.filter(p => p.active), lang)}\n\n${t.ask}` };
      if (id === 'projects') return { lang, topic: id, text: `${t.projects}\n${listOf(PROJECTS, lang)}\n\n${t.ask}` };
      if (id === 'about') return { lang, topic: id, text: i18n[lang].about.p1 };
      return { lang, topic: id, text: t[id] };
    }
    return { reply };
  }

  if (typeof module === 'object' && module.exports) module.exports = { create, PROJECTS };
  else root.TerminalAssistant = { create };
})(typeof window === 'undefined' ? globalThis : window);
