// Gera as stories do Storybook a partir de design-system/catalog.js.
// O catálogo continua sendo a única fonte da verdade: ao mudar um componente
// lá, rode `npm run storybook` (ou `npm run gerar`) e o Storybook acompanha.
import { readFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..', '..');
const saida = join(aqui, '..', 'stories', 'componentes');

const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(raiz, 'design-system', 'catalog.js'), 'utf8'), ctx);
const catalogo = ctx.window.DS_CATALOG;

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const js = (v) => JSON.stringify(v);
const bonito = (h) => h.replace(/></g, '>\n<');

rmSync(saida, { recursive: true, force: true });
mkdirSync(saida, { recursive: true });

// Ícones e outros dados de fundamentos ficam num módulo à parte.
const icones = (catalogo.find((e) => e.icons) || {}).icons || [];
writeFileSync(join(saida, 'icones.js'), `// Gerado por scripts/gerar-stories.mjs. Não edite.\nexport const ICONES = ${js(icones)};\n`);

let n = 0;
catalogo.forEach((e) => {
  if (!e.states || !e.states.length) return;
  n++;
  const docs = [
    e.desc,
    '',
    '**Uso**',
    ...e.use.map((x) => `- ${x}`),
    '',
    '**Evitar**',
    ...e.avoid.map((x) => `- ${x}`),
  ].join('\n');

  const estados = e.states.map((s, i) => {
    const nome = js(s.l);
    if (s.menu) {
      return `export const Estado${i + 1} = {\n  name: ${nome},\n  render: () => menuInterativo(${js(s.menu)}),\n  parameters: { docs: { source: { code: 'Ver js/core/app.js (menu do app)' } } },\n};`;
    }
    return `export const Estado${i + 1} = {\n  name: ${nome},\n  render: () => estado(${js(s.h)}, ${js(s.w || '')}),\n  parameters: { docs: { source: { code: ${js(bonito(s.h))} } } },\n};`;
  });

  const temMenu = e.states.some((s) => s.menu);
  const todos = !temMenu && e.states.length > 1
    ? `export const TodosOsEstados = {\n  name: 'Todos os estados',\n  render: () => todosOsEstados(${js(e.states.map((s) => ({ l: s.l, h: s.h, w: s.w || '', full: !!s.full })))}, ${js(e.one || '')}),\n  parameters: { docs: { source: { code: ${js(e.states.map((s) => `<!-- ${s.l} -->\n${bonito(s.h)}`).join('\n\n'))} } } },\n};\n\n`
    : '';

  const arquivo = `// Gerado por scripts/gerar-stories.mjs a partir de design-system/catalog.js. Não edite.
import { estado, todosOsEstados, menuInterativo } from '../../.storybook/render.js';

export default {
  title: ${js(`${e.g}/${e.n}`)},
  tags: ['autodocs'],
  parameters: { docs: { description: { component: ${js(docs)} } } },
};

${todos}${estados.join('\n\n')}
`;
  writeFileSync(join(saida, `${String(n).padStart(2, '0')}-${slug(e.n)}.stories.js`), arquivo);
});

console.log(`Storybook: ${n} componentes gerados a partir do catálogo.`);
