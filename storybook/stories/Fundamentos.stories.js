import { ICONES } from './componentes/icones.js';

const el = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

const TOKENS = ['primary', 'primary-hover', 'primary-soft', 'brand-lime', 'ink', 'ink-2', 'muted', 'bg', 'surface', 'border', 'border-input', 'danger', 'danger-soft', 'warning', 'chart-1', 'chart-2', 'chart-3', 'sidebar-bg'];

export default {
  title: 'Fundamentos',
  parameters: { docs: { description: { component: 'Cores, tipografia, ícones e espaçamento. As cores são lidas de css/tokens.css na hora, então sempre mostram o valor real.' } } },
  tags: ['autodocs'],
};

export const Cores = {
  render: () => {
    const cs = getComputedStyle(document.documentElement);
    return el(`<div class="ds-sw">${TOKENS.map((t) => `<div><i style="background:var(--${t})"></i><span><b>--${t}</b><br><code>${cs.getPropertyValue('--' + t).trim()}</code></span></div>`).join('')}</div>`);
  },
};

export const Tipografia = {
  render: () => el(`<div><div class="ds-type"><div><span style="font-size:20px;font-weight:600">Título da página 20/600</span></div><div><span style="font-size:15px;font-weight:600">Título de card 15/600</span></div><div><span style="font-size:13px;font-weight:500">Texto e campos 13/500</span></div><div><span style="font-size:12px;color:var(--muted)">Rótulo e apoio 12/500</span></div><div><span style="font-size:11px;color:var(--muted)">Legenda 11/500</span></div></div><p class="ds-note">Fonte Montserrat. Desktop usa tamanhos pequenos; só os campos do celular sobem para 16 px.</p></div>`),
};

export const Logo = {
  render: () => el(`<div class="ds-logo-box"><img src="./assets/logo-getsnack.svg" alt="Getsnack" style="height:28px;width:auto"></div>`),
};

export const Icones = {
  name: 'Ícones',
  render: () => el(`<div><p class="ds-note" style="margin-top:0">Traço de 2 px, cantos arredondados, sem preenchimento. Use pelo nome com <code>ic('nome', tamanho)</code>: 16 px em botões e tabelas, 18 px no menu.</p><div class="ds-icons">${ICONES.map(([k, v]) => `<div class="ds-icn"><span>${v}</span><code>${k}</code></div>`).join('')}</div></div>`),
};

export const EspacamentoERaios = {
  name: 'Espaçamento e raios',
  render: () => el(`<div class="ds-sp">${[4, 8, 12, 16, 24, 32].map((v) => `<div><i style="width:${v}px;height:${v}px"></i>${v}px</div>`).join('')}${['8', '10', '14', '999'].map((r) => `<div><i style="width:40px;height:28px;border-radius:${r}px"></i>raio ${r}</div>`).join('')}</div>`),
};
