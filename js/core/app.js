const P={power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',lines:'<path d="M4 6h16"/><path d="M4 12h11"/><path d="M4 18h6"/>',eye:'<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',pin:'<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',right:'<path d="m9 18 6-6-6-6"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
chart:'<path d="M12 16v5M16 14v7M20 10v11M4 18v3M8 14v7"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"/>',
cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
sync:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5"/>',
doc:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/>',
scan:'<path d="M20 10V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 14a2 2 0 0 0-2 2M20 14a2 2 0 0 1 2 2M20 22a2 2 0 0 0 2-2M16 22a2 2 0 0 1-2-2"/>',
files:'<path d="M20 7h-3a2 2 0 0 1-2-2V2"/><path d="M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2z"/><path d="M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8"/>',
clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
trash:'<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>',
cal:'<path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="m9 16 2 2 4-4"/>',
open:'<path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
frame:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
hist:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M12 7v5l4 2"/>',
fclock:'<path d="M16 22h2a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="8" cy="16" r="6"/><path d="M9.5 17.5 8 16.25V14"/>',
alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4M12 17h.01"/>',
plus:'<path d="M5 12h14M12 5v14"/>',check:'<path d="M20 6 9 17l-5-5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',back:'<path d="m12 19-7-7 7-7M19 12H5"/>',
down:'<path d="m6 9 6 6 6-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',up:'<path d="m18 15-6-6-6 6"/>',
pl:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M16 15l-3-3 3-3"/>',
po:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M14 9l3 3-3 3"/>',
user:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/>',
out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',filter:'<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',tasks:'<path d="m3 7 2 2 4-4M3 17l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'};
const ic=(k,s=16)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24">${P[k]}</svg>`;
const D=[
{n:'Relatórios',a:[['Indicadores financeiros','chart'],['Vendas','cart'],['Conciliação','sync'],['Relatório','doc']]},
{n:'Estoque',a:[['Escanear NF-e','scan'],['Acompanhar NF-e','files'],['Inventário','clip'],['Produtos','box'],['Registrar perda','trash']]},
{n:'Reposição',a:[['Planejar reposição','cal'],['Reposição','open'],['Reconhecer produto','frame'],['Planogramas','grid'],['Tarefas','tasks']]},
{n:'Histórico',a:[['Hist. reposição','hist'],['Hist. remoções','fclock'],['Hist. perdas','alert'],['Hist. tarefas','cal']]},
{n:'Configurações',a:[['Usuários','users']]}];
const $=id=>document.getElementById(id),sb=$('sb');
let act='Tarefas',sub=null;
/* Ações do cabeçalho por página: p=1 → botão primário (verde #1D7153) */
const H={'Planejar reposição':[{l:'Nova separação',i:'plus',p:1,go:'Nova separação'}]};
/* Subpáginas: aparecem com botão Voltar no cabeçalho */
const S={'Nova separação':{parent:'Planejar reposição',acts:[]},'Nova tarefa':{parent:'Tarefas',acts:[]},'Editar tarefa':{parent:'Tarefas',acts:[]}};
const SUB={},SUBi={};
/* Barra de filtros abaixo do cabeçalho (exemplo) */
const chip=t=>`<button class="chip">${t}${ic('down',14)}</button>`;
const F={};const closed=new Set();
function render(){
 const c=sb.classList.contains('c'),pop=$('pop').classList.contains('show');
 const b=(n,i)=>`<button class="it${act===n?' on':''}" ${c?`title="${n}" `:''}data-n="${n}"><span class="ico">${ic(i)}</span><span class="lb">${n}</span></button>`;
 $('nav').innerHTML=b('Dashboard','grid')+(c?D.map(s=>s.a.map(x=>b(x[0],x[1])).join('')).join(''):
  D.map(s=>`<div class="sec${closed.has(s.n)?' cl':''}"><button class="sh" data-s="${s.n}"><span>${s.n}</span><span class="chv">${ic('down',13)}</span></button><div class="bd">${s.a.map(x=>b(x[0],x[1])).join('')}</div></div>`).join(''))+`<button class="it it-out" data-logout ${c?'title="Sair" ':''}><span class="ico">${ic('out')}</span><span class="lb">Sair</span></button>`;
 $('tg').innerHTML=ic(c?'po':'pl',15);
 $('tg').setAttribute('aria-label',c?'Expandir menu':'Recolher menu');
 $('cx').innerHTML=ic(pop?'up':'down',15);
 document.body.classList.toggle('sub',!!sub);
 const sec=(D.find(s=>s.a.some(x=>x[0]===act))||{n:''}).n,TT={'Usuários':'Gestão de usuários','Hist. reposição':'Histórico de reposição','Hist. remoções':'Histórico de remoções','Hist. perdas':'Histórico de perdas','Hist. tarefas':'Histórico de tarefas','Relatório':'Relatório das últimas reposições'};let tt=sub||TT[act]||act;
 $('bc').innerHTML=(sec?`<span>${sec}</span><i>/</i>`:'')+(sub?`<button data-crumb>${TT[act]||act}</button><i>/</i><b aria-current="page">${sub==='Gôndola'?tkEsc(cc.open):sub}</b>`:`<b aria-current="page">${TT[act]||act}</b>`);
 $('ha').innerHTML='';
 $('tb').innerHTML=!sub&&F[act]?F[act]:'';
 const key=sub||act,acts=PA[key]?PA[key]():(sub?S[sub].acts:H[act]||[]).map(a=>`<button class="btn${a.p?' pri':''}" data-go="${a.go||''}">${a.i?ic(a.i,16):''}<span class="bl">${a.l}</span></button>`).join(''),desc=PDS[key]?PDS[key]():'';
 if(sub==='Gôndola')tt=cc.open;
 const ph=`<div class="ph${sub?' has-bk':''}"><div class="ph-l"><button type="button" class="ph-mn" data-phm aria-label="${sb.classList.contains('c')?'Expandir menu':'Recolher menu'}" title="${sb.classList.contains('c')?'Expandir menu':'Recolher menu'}">${ic('lines',18)}</button><div class="ph-t">${sub?`<button class="ph-bk" data-phb aria-label="Voltar">${ic('back',16)}<span>Voltar</span></button>`:''}<h1 id="ti">${tt}${sub&&S[sub].g?`<span class="gd" title="Gôndola">${S[sub].g}</span>`:''}</h1>${desc?`<p>${desc}</p>`:''}</div></div>${acts?`<div class="ph-a">${acts}</div>`:''}</div>`;
 if(LOAD){$('ct').innerHTML=ph+skel(sub||act);$('ct').setAttribute('aria-busy','true');return}
 $('ct').removeAttribute('aria-busy');
 $('ct').innerHTML=ph+(sub?(SUB[sub]?SUB[sub]():`<div class="card"><b>Selecione a unidade</b><p>Escolha a unidade que receberá esta separação.</p><label for="un">Unidade</label><select class="sel" id="un"><option>Selecione uma unidade</option><option>Unidade 01</option><option>Unidade 02</option><option>Unidade 03</option></select></div>`):(PG[act]?PG[act]():''));
 if(!sub&&PGi[act])PGi[act]();
 if(sub&&SUBi[sub])SUBi[sub]();
}
/* Ações e descrição do cabeçalho de cada página */
const PA={},PDS={};
$('ct').addEventListener('click',e=>{if(e.target.closest('[data-phb]')){e.stopPropagation();sub=null;render();return}const g=e.target.closest('.ph [data-go]');if(g){e.stopPropagation();if(g.dataset.go==='Nova tarefa')tkNew();else if(S[g.dataset.go]){sub=g.dataset.go;render()}}},true);
$('nav').onclick=e=>{
 const s=e.target.closest('[data-s]');
 if(s){closed.has(s.dataset.s)?closed.delete(s.dataset.s):closed.add(s.dataset.s);render();return}
 const b=e.target.closest('[data-n]');if(b){act=b.dataset.n;sub=null;closeM();HEAVY.has(act)?goLoad():render()}
};
$('bc').onclick=e=>{if(e.target.closest('[data-crumb]')){sub=null;render()}};
$('tg').onclick=()=>{sb.classList.toggle('c');$('pop').classList.remove('show');render()};
document.addEventListener('click',e=>{if(e.target.closest('[data-phm]')){e.preventDefault();$('tg').click()}},true);
$('pc').onclick=e=>{e.stopPropagation();$('pop').classList.toggle('show');render()};
document.onclick=e=>{if(!e.target.closest('#pop')&&$('pop').classList.contains('show')){$('pop').classList.remove('show');render()}};
$('i2').innerHTML=ic('out',13);
function closeM(){sb.classList.remove('open');$('ov').classList.remove('show');$('pop').classList.remove('show')}
$('hb').innerHTML=ic('menu',20);$('xb').innerHTML=ic('x',18);
$('hb').onclick=()=>{sb.classList.add('open');$('ov').classList.add('show')};
$('xb').onclick=closeM;$('ov').onclick=closeM;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
const mq=matchMedia('(max-width:1023px)');
mq.onchange=()=>{sb.classList.remove('c');closeM();render()};
