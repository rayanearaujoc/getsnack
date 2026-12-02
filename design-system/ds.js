(function(){const C=window.DS_CATALOG,list=document.getElementById('list'),toc=document.getElementById('toc'),q=document.getElementById('q');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const slug=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const pretty=h=>h.replace(/></g,'>\n<');
const st=s=>s.menu?`<div class="ds-st full"><span>${s.l}</span><div class="ds-prev dm-wrap" data-menu></div></div>`:s.img?`<div class="ds-st"><span>${s.l}</span><div class="ds-prev img${s.m?' m':''}"><img src="${s.img}" alt="${s.l}" loading="lazy"></div></div>`:`<div class="ds-st${s.full?' full':''}"><span>${s.l}</span><div class="ds-prev"><div class="${s.w}">${s.h}</div></div></div>`;
const FD=C.filter(e=>e.g==='Fundamentos');
const one=e=>`<div class="ds-states"><div class="ds-st full"><div class="ds-prev ds-one ${e.one}">${e.states.map(s=>`<div class="${s.w}">${s.h}</div>`).join('')}</div></div></div>`;
list.innerHTML=C.filter(e=>e.g!=='Fundamentos').map(e=>{const code=e.states.filter(s=>s.h).map(s=>`<!-- ${s.l} -->\n`+pretty(s.h)).join('\n\n');return `<section class="ds-card" id="${slug(e.n)}" data-search="${esc(norm(e.g+' '+e.n+' '+e.tags+' '+e.desc+' '+e.states.map(s=>s.l).join(' ')))}">
<span class="ds-g">${e.g}</span><h2>${e.n}</h2><p class="ds-desc">${e.desc}</p>
${e.one?one(e):`<div class="ds-states">${e.states.map(st).join('')}</div>`}
<div class="ds-rules"><div><b>Uso</b><ul>${e.use.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><b>Evitar</b><ul>${e.avoid.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
${code?`<details class="ds-code"><summary>Ver código</summary><pre>${esc(code)}</pre></details>`:''}</section>`}).join('');
/* menu interativo */
const MN=(C.find(e=>e.states.some(x=>x.menu))||{states:[]}).states.find(x=>x.menu);
if(MN){const m=MN.menu,host=document.querySelector('[data-menu]');let dev='d',col=false,open=false,act='Dashboard',closed=new Set();
 const item=(n,ico)=>`<button class="dm-it${act===n?' on':''}" data-dn="${n}" title="${col&&dev==='d'?n:''}"><span class="dm-ic">${ico}</span><span class="dm-lb">${n}</span></button>`;
 const side=()=>`<aside class="dm-side${col&&dev==='d'?' col':''}${dev==='m'?' drw'+(open?' open':''):''}"><div class="dm-top"><span class="dm-logo">${m.logo}</span><b class="dm-lb">Getsnack</b>${dev==='m'?`<button class="dm-x" data-dx aria-label="Fechar menu">${m.x}</button>`:''}</div><nav class="dm-nav">${item('Dashboard',m.dash)}${m.sec.map(s=>col&&dev==='d'?s.a.map(a=>item(a[0],a[1])).join(''):`<div class="dm-sec${closed.has(s.n)?' cl':''}"><button class="dm-sh" data-ds="${s.n}"><span>${s.n}</span>${m.down}</button><div class="dm-bd">${s.a.map(a=>item(a[0],a[1])).join('')}</div></div>`).join('')}${item('Sair',m.out)}</nav><div class="dm-ft"><span class="dm-av">RA</span><span class="dm-lb"><b>Rayane Araujo</b><small>Gestor</small></span></div></aside>`;
 const main=()=>`<div class="dm-main">${dev==='m'?`<div class="dm-bar"><button class="dm-hb" data-dh aria-label="Abrir menu">${m.menu}</button><b>${act}</b></div>`:''}<div class="dm-ph">${dev==='d'?`<button class="dm-mn" data-dc aria-label="${col?'Expandir':'Recolher'} menu" title="${col?'Expandir':'Recolher'} menu">${m.lines}</button>`:''}<h1>${act}</h1></div><div class="dm-sk"><i></i><i></i><i></i><i></i></div><div class="dm-sk2"></div></div>`;
 const draw=()=>{host.innerHTML=`<div class="dm-ctl"><div class="seg ix"><button class="${dev==='d'?'on':''}" data-dv="d">Desktop</button><button class="${dev==='m'?'on':''}" data-dv="m">Celular</button></div><span>${dev==='d'?'Clique no ícone ao lado do título para recolher ou expandir.':'Toque no menu do topo para abrir; feche no X ou no fundo escuro.'}</span></div><div class="dm-frame ${dev}">${side()}${dev==='m'&&open?'<div class="dm-ov" data-dx></div>':''}${main()}</div>`};
 host.addEventListener('click',e=>{const t=e.target;const q=x=>t.closest(x);
  if(q('[data-dv]')){dev=q('[data-dv]').dataset.dv;open=false;draw();return}
  if(q('[data-dc]')){col=!col;draw();return}
  if(q('[data-dh]')){open=true;draw();return}
  if(q('[data-dx]')){open=false;draw();return}
  const sh=q('[data-ds]');if(sh){const n=sh.dataset.ds;closed.has(n)?closed.delete(n):closed.add(n);draw();return}
  const it=q('[data-dn]');if(it){if(it.dataset.dn!=='Sair')act=it.dataset.dn;open=false;draw()}});
 draw()}
const groups=[...new Set(C.filter(e=>e.g!=='Fundamentos').map(e=>e.g))];
FD.forEach(e=>{if(e.icons){const h=document.getElementById('icons');if(h)h.innerHTML=e.icons.map(([k,v])=>`<div class="ds-icn"><span>${v}</span><code>${k}</code></div>`).join('')}});
document.getElementById('ncomp').textContent=C.filter(e=>e.g!=='Fundamentos').length;document.getElementById('ngrp').textContent=groups.length;
toc.innerHTML=`<h4>Fundamentos</h4><a href="#fundamentos">Cores, tipografia, ícones e espaçamento</a>`+groups.map(g=>`<h4>${g}</h4>`+C.filter(e=>e.g===g).map(e=>`<a href="#${slug(e.n)}">${e.n}</a>`).join('')).join('');
const T=['primary','primary-hover','primary-soft','brand-lime','ink','ink-2','muted','bg','surface','border','border-input','danger','danger-soft','warning','chart-1','chart-2','chart-3','sidebar-bg'],cs=getComputedStyle(document.documentElement);
document.getElementById('sw').innerHTML=T.map(t=>`<div><i style="background:var(--${t})"></i><span><b>--${t}</b><br><code>${cs.getPropertyValue('--'+t).trim()}</code></span></div>`).join('');
document.getElementById('sp').innerHTML=[4,8,12,16,24,32].map(v=>`<div><i style="width:${v}px;height:${v}px"></i>${v}px</div>`).join('')+['8','10','14','999'].map(r=>`<div><i style="width:40px;height:28px;border-radius:${r}px"></i>raio ${r}</div>`).join('');
q.addEventListener('input',()=>{const v=norm(q.value.trim());let n=0;document.querySelectorAll('[data-search]').forEach(s=>{const ok=!v||s.dataset.search.includes(v);s.hidden=!ok;if(ok)n++;const a=toc.querySelector(`[href="#${s.id}"]`);if(a)a.hidden=!ok});toc.querySelectorAll('h4').forEach(h=>{let el=h.nextElementSibling,any=false;while(el&&el.tagName==='A'){if(!el.hidden)any=true;el=el.nextElementSibling}h.hidden=!any});document.getElementById('none').hidden=n>0});
})();
/* item ativo no índice conforme a rolagem */
(function(){const toc=document.getElementById('toc'),secs=[...document.querySelectorAll('section[id]')];let cur;
const set=()=>{const y=window.scrollY+120;let a=secs[0];for(const s of secs){if(!s.hidden&&s.offsetTop<=y)a=s}if(a&&a!==cur){cur=a;toc.querySelectorAll('a').forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+a.id))}};
addEventListener('scroll',set,{passive:true});set()})();
