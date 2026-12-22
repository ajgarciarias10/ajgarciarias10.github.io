import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const { create, PROJECTS } = createRequire(import.meta.url)('../assistant.js');
const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('const I18N = {');
const i18n = vm.runInNewContext(`(${app.slice(start + 13, app.indexOf('\n  };', start) + 4)})`);
const topic = (text, lang = 'es') => create(i18n).reply(text, lang).topic;

test('every project card exists in both languages and has an answer', () => {
  for (const lang of ['en', 'es']) {
    assert.deepEqual(Object.keys(i18n[lang].projects).filter(k => typeof i18n[lang].projects[k] === 'object').sort(), PROJECTS.map(p => p.id).sort());
    for (const p of PROJECTS) {
      const reply = create(i18n).reply(p.names[0], lang);
      assert.equal(reply.topic, p.id);
      assert.ok(reply.text.includes(i18n[reply.lang].projects[p.id].desc), p.id);
    }
  }
});

test('understands the usual questions', () => {
  const cases = {
    '¿en qué trabajas ahora?': 'active', '¿qué proyectos tienes?': 'projects', 'what are you working on?': 'active', '¿cuál es tu stack?': 'stack', 'what is your stack?': 'stack',
    '¿Quién es Toni?': 'about', 'who is Toni?': 'about', '¿estás disponible para trabajar?': 'hire', 'are you available for hire?': 'hire', 'quiero colaborar contigo': 'hire',
    'pásame tu CV': 'cv', '¿cómo puedo contactar?': 'contact', 'hola': 'hello', 'gracias!': 'thanks', '¿eres una IA?': 'self', '¿sabes de inteligencia artificial?': 'ai', '¿qué estudias?': 'about',
    'háblame de CleverTracker': 'clevertracker', 'tell me about F1-BUGAMBRA': 'f1', 'app para apuntar entrenos': 'clevertracker', '¿cuál es tu TFG?': 'foodex', 'motor-agentico': 'motor', 'registro de permisos': 'i18nipo',
    '¿dónde trabajas?': 'active', 'busco a alguien para trabajar en remoto': 'hire', 'una app para el gimnasio': 'clevertracker', 'usabilidad': 'ipo', 'sabes python?': 'stack', 'blog': 'blog'
  };
  for (const [text, expected] of Object.entries(cases)) assert.equal(topic(text), expected, text);
});

test('matches whole words, tolerating typos', () => {
  assert.equal(topic('smartfruitclasifier'), 'smartfruit');
  assert.equal(topic('clevertraker'), 'clevertracker');
  assert.equal(topic('contcato'), 'contact');
  for (const text of ['latest', 'labor', '¿qué tiempo hace en París?', 'asdf', '???']) assert.notEqual(topic(text), 'ipo', text);
  assert.equal(topic('¿qué tiempo hace en París?'), 'unknown');
});

test('answers about two projects and remembers the last one', () => {
  assert.equal(topic('compara F1 y CleverTracker'), 'clevertracker+f1');
  const chat = create(i18n);
  chat.reply('háblame de divinando', 'es');
  const { topic: next, text } = chat.reply('¿y el código?', 'es');
  assert.equal(next, 'divinando');
  assert.ok(text.includes('github.com/ajgarciarias10/DIVINANDO') && !text.includes(i18n.es.projects.divinando.desc));
  assert.match(chat.reply('enlace de motor-agentico', 'es').text, /privado/);
});

test('replies in the language of the question', () => {
  assert.equal(create(i18n).reply('hola, ¿qué proyectos tienes?', 'en').lang, 'es');
  assert.equal(create(i18n).reply('tell me about your projects', 'es').lang, 'en');
  assert.equal(create(i18n).reply('F1', 'es').lang, 'es');
});
