// Monta as prévias com a mesma marcação do design-system/index.html,
// para o Storybook ficar idêntico ao catálogo.

const el = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

export const estado = (h, w) => el(`<div class="ds-prev"><div class="${w}">${h}</div></div>`);

export const todosOsEstados = (estados, one) => {
  if (one) {
    return el(`<div class="ds-prev ds-one ${one}">${estados.map((s) => `<div class="${s.w}">${s.h}</div>`).join('')}</div>`);
  }
  return el(`<div class="ds-states">${estados
    .map((s) => `<div class="ds-st${s.full ? ' full' : ''}"><span>${s.l}</span><div class="ds-prev"><div class="${s.w}">${s.h}</div></div></div>`)
    .join('')}</div>`);
};

// Menu lateral interativo (mesma lógica do design-system/ds.js).
export const menuInterativo = (m) => {
  const host = el('<div class="ds-prev dm-wrap"></div>');
  let dev = 'd', col = false, open = false, act = 'Dashboard';
  const closed = new Set();
  const item = (n, ico) => `<button class="dm-it${act === n ? ' on' : ''}" data-dn="${n}" title="${col && dev === 'd' ? n : ''}"><span class="dm-ic">${ico}</span><span class="dm-lb">${n}</span></button>`;
  const side = () => `<aside class="dm-side${col && dev === 'd' ? ' col' : ''}${dev === 'm' ? ' drw' + (open ? ' open' : '') : ''}"><div class="dm-top"><span class="dm-logo">${m.logo}</span><b class="dm-lb">Getsnack</b>${dev === 'm' ? `<button class="dm-x" data-dx aria-label="Fechar menu">${m.x}</button>` : ''}</div><nav class="dm-nav">${item('Dashboard', m.dash)}${m.sec.map((s) => (col && dev === 'd' ? s.a.map((a) => item(a[0], a[1])).join('') : `<div class="dm-sec${closed.has(s.n) ? ' cl' : ''}"><button class="dm-sh" data-ds="${s.n}"><span>${s.n}</span>${m.down}</button><div class="dm-bd">${s.a.map((a) => item(a[0], a[1])).join('')}</div></div>`)).join('')}${item('Sair', m.out)}</nav><div class="dm-ft"><span class="dm-av">RA</span><span class="dm-lb"><b>Rayane Araujo</b><small>Gestor</small></span></div></aside>`;
  const main = () => `<div class="dm-main">${dev === 'm' ? `<div class="dm-bar"><button class="dm-hb" data-dh aria-label="Abrir menu">${m.menu}</button><b>${act}</b></div>` : ''}<div class="dm-ph">${dev === 'd' ? `<button class="dm-mn" data-dc aria-label="${col ? 'Expandir' : 'Recolher'} menu" title="${col ? 'Expandir' : 'Recolher'} menu">${m.lines}</button>` : ''}<h1>${act}</h1></div><div class="dm-sk"><i></i><i></i><i></i><i></i></div><div class="dm-sk2"></div></div>`;
  const draw = () => {
    host.innerHTML = `<div class="dm-ctl"><div class="seg ix"><button class="${dev === 'd' ? 'on' : ''}" data-dv="d">Desktop</button><button class="${dev === 'm' ? 'on' : ''}" data-dv="m">Celular</button></div><span>${dev === 'd' ? 'Clique no ícone ao lado do título para recolher ou expandir.' : 'Toque no menu do topo para abrir; feche no X ou no fundo escuro.'}</span></div><div class="dm-frame ${dev}">${side()}${dev === 'm' && open ? '<div class="dm-ov" data-dx></div>' : ''}${main()}</div>`;
  };
  host.addEventListener('click', (e) => {
    const q = (x) => e.target.closest(x);
    if (q('[data-dv]')) { dev = q('[data-dv]').dataset.dv; open = false; return draw(); }
    if (q('[data-dc]')) { col = !col; return draw(); }
    if (q('[data-dh]')) { open = true; return draw(); }
    if (q('[data-dx]')) { open = false; return draw(); }
    const sh = q('[data-ds]');
    if (sh) { const n = sh.dataset.ds; closed.has(n) ? closed.delete(n) : closed.add(n); return draw(); }
    const it = q('[data-dn]');
    if (it) { if (it.dataset.dn !== 'Sair') act = it.dataset.dn; open = false; draw(); }
  });
  draw();
  return host;
};
