/* ===== Celular: barra de abas embaixo, páginas de atalhos e Início (como o app do repositor) ===== */
const isM=()=>matchMedia('(max-width:860px)').matches;
P.upf='<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3-3 3 3"/>';
P.home='<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>';
P.repo='<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3.3 7.6 12 12.5l8.7-4.9M12 22v-9.5"/><path d="M17 3v4M15 5h4"/>';
P.repf='<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 18v-3M12 18v-6M16 18v-4"/>';
/* MT_COMPLETO e MH_COMPLETO: padrão mobile com todas as páginas (backlog, visão de gestor no celular).
   O protótipo mostra a visão do repositor, igual ao HML (hml.reposicao.getsnack.com.br). */
const MT_COMPLETO=[['@Início','Início','home'],['@Reposição','Reposição','repo'],['@Estoque','Estoque','grid'],['@Relatórios','Relatórios','repf'],['@Histórico','Histórico','hist']];
const MT=MT_COMPLETO.filter(t=>t[0]!=='@Relatórios');
const MG={g:['#e6f2ec','#1D7153'],a:['#fdf0e1','#a35a0b'],r:['#fdeceb','#c0392b'],p:['#efeafd','#6d4bd1'],b:['#e8f0fb','#2f64b5']};
const MH={
 '@Reposição':{t:'Reposição',d:'Planeje, reponha e organize as gôndolas.',g:[[null,null,[['Planejar reposição','Separar antes de ir','cal','g'],['Reposição','Reabastecer gôndolas','open','g'],['Reconhecer produto','Identificar via câmera (IA)','scan','p'],['Planogramas','Distribuição dos produtos','grid','b'],['Tarefas','Checklist da reposição','tasks','a']]]]},
 '@Estoque':{t:'Estoque',d:'Consulte e gerencie seus produtos e entradas.',g:[['Entradas e notas','Receber mercadoria e cadastrar itens novos',[['Escanear NF-e','Importação em lote','upf','g'],['Acompanhar NF-e','Consultar e baixar notas','doc','g'],['Novo produto','Cadastrar via código de barras','frame','g']]],['Estoque e produtos','Consultar saldo, catálogo e registrar perdas',[['Inventário','Ver estoque atual','clip','a'],['Produtos','Consultar catálogo','box','a'],['Registrar perda','Remoção com autorização','trash','r']]]]},
 '@Relatórios':{t:'Relatórios',d:'Acompanhe os resultados e a operação.',g:[['Gestão e análise','Números do negócio e fechamento',[['Dashboard','Visão geral do negócio','grid','p'],['Indicadores financeiros','Métricas e vendas','chart','p'],['Vendas','Transações por gôndola e período','cart','p'],['Conciliação','Reposto × vendido','sync','p'],['Relatório','Extrato semanal','doc','p']]],['Administração','Equipe e acessos ao sistema',[['Usuários','Cadastrar, editar e desativar','users','b']]]]},
 '@Histórico':{t:'Histórico',d:'O que já foi feito e registrado.',g:[[null,null,[['Hist. reposição','Reabastecimentos','hist','g'],['Hist. remoções','Perdas manuais','fclock','r'],['Hist. perdas','Ocorrências e furtos','alert','r'],['Hist. tarefas','Tarefas concluídas','tasks','a']]]]}};
const MH_COMPLETO=JSON.parse(JSON.stringify(MH));
const MREP={'@Reposição':['Planejar reposição','Reposição','Reconhecer produto','Planogramas'],'@Estoque':['Escanear NF-e','Inventário','Registrar perda'],'@Histórico':['Hist. reposição','Hist. remoções','Hist. perdas']};
delete MH['@Relatórios'];Object.keys(MREP).forEach(k=>MH[k].g=MH[k].g.map(g=>[g[0],g[1],g[2].filter(i=>MREP[k].includes(i[0]))]).filter(g=>g[2].length));
const MOWN={};Object.keys(MH).forEach(h=>MH[h].g.forEach(g=>g[2].forEach(i=>{MOWN[i[0]]=h})));
const mIco=(i,c)=>`<span class="m-ic">${ic(i in P?i:'grid',18)}</span>`;
Object.keys(MH).forEach(k=>{PG[k]=()=>{const h=MH[k];return `<div class="m-hub"><div class="m-ht"><h1>${h.t}</h1></div>${h.g.map(g=>`<section class="m-sec">${g[0]?`<div class="m-sh"><b>${g[0]}</b></div>`:''}<div class="m-grid">${g[2].map(i=>`<button class="gs-card m-gc" data-mgo="${i[0]}">${mIco(i[2],i[3])}<span class="m-gcv">${ic('right',16)}</span><b>${i[0]}</b></button>`).join('')}</div></section>`).join('')}</div>`}});
const mHr=()=>{const h=new Date().getHours();return h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'};
PG['@Início']=()=>`<div class="m-hub m-home"><div class="m-ht"><span class="m-hi">${mHr()},</span><h1>Rayane!</h1></div>
 <section class="m-sec"><h2 class="m-h2">Ações rápidas</h2><div class="m-grid">${[['Reconhecer produto','scan','p'],['Registrar perda','trash','r'],['Inventário','clip','a']].map(i=>`<button class="gs-card m-gc" data-mgo="${i[0]}">${mIco(i[1],i[2])}<span class="m-gcv">${ic('right',16)}</span><b>${i[0]}</b></button>`).join('')}</div></section></div>`;
PDS['@Início']=PDS['@Reposição']=PDS['@Estoque']=PDS['@Relatórios']=PDS['@Histórico']=()=>'';
let mFirst=true;
const _render=render;
let mN=1,mAct='';
window.render=render=function(){
 if(act!==mAct){mAct=act;mN=1}TKPS=isM()?10*mN:10;
 if(isM()&&act==='Dashboard'&&!window.mDashOK){act='@Início'}
 if(!isM()&&act[0]==='@')act='Dashboard';
 const _pk=window.__mpk,_nk=act+'|'+(sub||'');window.__mpk=_nk;
 _render();
 if(isM()&&_pk&&_pk!==_nk&&!LOAD){const ct=$('ct');ct.classList.remove('m-in');void ct.offsetWidth;ct.classList.add('m-in');clearTimeout(window.__mit);window.__mit=setTimeout(()=>ct.classList.remove('m-in'),400)}
 const m=isM(),hub=act[0]==='@'&&!sub;document.body.classList.toggle('m-on',m);document.body.classList.toggle('m-hubp',m&&hub);
 let bar=$('mbar');if(!bar){bar=document.createElement('nav');bar.id='mbar';bar.className='m-bar';bar.setAttribute('aria-label','Menu principal');document.body.appendChild(bar);
  bar.onclick=e=>{const b=e.target.closest('[data-mt]');if(!b)return;window.mDashOK=false;act=b.dataset.mt;sub=null;render();$('ct').scrollTop=0}}
 const own=act[0]==='@'?act:MOWN[act]||'@Início';
 bar.innerHTML=MT.map(t=>`<button data-mt="${t[0]}"${own===t[0]?' class="on" aria-current="page"':''}><i>${ic(t[2],20)}</i><span>${t[1]}</span></button>`).join('');
 if(m){const hd=document.querySelector('.hd');let bk=$('mbk');if(!bk){bk=document.createElement('button');bk.id='mbk';bk.className='m-bk';bk.setAttribute('aria-label','Voltar');bk.innerHTML=ic('back',18);hd.prepend(bk);
   bk.onclick=()=>{if(sub){sub=null}else act=MOWN[act]||'@Início';render();$('ct').scrollTop=0}}}};
document.addEventListener('click',e=>{const g=e.target.closest('[data-mgo]');if(!g)return;const n=g.dataset.mgo;
 if(n==='Dashboard')window.mDashOK=true;
 if(n==='Novo produto'){act='Produtos';sub=null;render();prForm();return}
 const nb=document.querySelector(`#nav [data-n="${n}"]`);if(nb)nb.click();else{act=n;sub=null;render()}$('ct').scrollTop=0});
addEventListener('resize',()=>{const was=document.body.classList.contains('m-on');if(was!==isM())render()});
/* Celular: tabelas viram cards (rótulo de cada coluna ao lado do valor) */
const mLabel=root=>{(root||document).querySelectorAll('.tk-tbl table').forEach(t=>{const hs=[...t.querySelectorAll('thead th')].map(th=>th.textContent.trim());t.querySelectorAll('tbody tr').forEach(tr=>[...tr.children].forEach((td,i)=>{if(!td.hasAttribute('data-l'))td.setAttribute('data-l',hs[i]||'')}))})};
new MutationObserver(()=>mLabel($('ct'))).observe(document.getElementById('ct'),{childList:true,subtree:true});
/* Celular: resumo compacto no lugar dos cards de números e filtros num bottom sheet (botão Filtrar) */
const mFix=()=>{if(!isM())return;document.querySelectorAll('#ct .ix.hs:not(.es)').forEach(pg=>{
 const kp=pg.querySelector('.hs-kp:not([data-m])');
 if(kp){kp.dataset.m=1;const it=[...kp.querySelectorAll('.tk-kpi')].map(k=>[k.querySelector('small').textContent,k.querySelector('b').textContent,k.classList.contains('neg')]);
  const sm=document.createElement('div');sm.className='m-sum';const l=s=>s.toLowerCase();
  sm.innerHTML=`<div><small>${it[0][1]} ${l(it[0][0])}</small>${it[1]?`<p><b${it[1][2]?' class="neg"':''}>${it[1][1]}</b> ${l(it[1][0])}</p>`:''}${it.length>2?`<span>${it.slice(2).map(x=>`<em>${x[1]}</em> ${l(x[0])}`).join('<i></i>')}</span>`:''}</div>`;
  kp.before(sm)}
 const flt=pg.querySelector('.flt');if(!flt||flt.dataset.m)return;flt.dataset.m=1;
 const n=[...flt.children].filter(c=>!c.classList.contains('srch')&&!c.classList.contains('tk-clear')&&!c.classList.contains('m-hide')&&!c.hidden).length;if(!n)return;
 const b=document.createElement('button');b.type='button';b.className='m-fbtn';b.innerHTML=ic('filter',14)+'<span>Filtrar</span>';
 const srch=flt.querySelector('.srch'),sm=pg.querySelector('.m-sum');if(srch){srch.after(b);flt.classList.add('m-has-s')}else if(sm)sm.appendChild(b);else flt.prepend(b);
 const hd=document.createElement('div');hd.className='m-fhd';hd.innerHTML='<b>Filtros</b><button type="button" class="gs-modal__x" data-mfc aria-label="Fechar">'+ic('x',16)+'</button>';flt.prepend(hd);const ft=document.createElement('div');ft.className='m-fft';ft.innerHTML='<button type="button" class="gs-btn gs-btn--primary" data-mfc>Ver resultados</button>';flt.appendChild(ft);
 const bk=document.createElement('div');bk.className='m-fbk';flt.after(bk);
 const open=o=>{window.mFO=o?act:null;flt.classList.toggle('m-open',o);bk.classList.toggle('on',o)};if(window.mFO===act){flt.style.animation='none';open(true)}
 b.onclick=()=>open(true);bk.onclick=()=>open(false);flt.querySelectorAll('[data-mfc]').forEach(x=>x.onclick=()=>open(false))})};
new MutationObserver(()=>mFix()).observe(document.getElementById('ct'),{childList:true,subtree:true});
/* Celular: card próprio por histórico (mobile first) — monta a partir das colunas da tabela */
const MLC={
 'Hist. reposição':{t:'Gôndola',meta:['Data','Repositor'],line:c=>`${c['Produtos']} ${c['Produtos']==='1'?'produto':'produtos'}`,tag:'Status',val:c=>`<b class="m-v">${c['Unidades']}</b><small>un</small>`},
 'Hist. remoções':{img:1,t:'Produto',meta:['Local','Data'],line:c=>c['Motivo'],by:'Registrado por',tag:'Tipo',val:c=>`<b class="m-pill">${c['Quantidade']}</b>`},
 'Hist. perdas':{img:1,t:'Produto',meta:['Gôndola','Data'],line:c=>`Esperado ${c['Esperado']}, encontrado ${c['Encontrado']}`,val:c=>`<b class="m-pill">${c['Desvio']}</b>`},
 'Hist. tarefas':{t:'Tarefa',meta:['Gôndola','Momento'],line:c=>c['Concluída em']==='Aguardando'?'Aguardando':'Concluída em '+c['Concluída em'],tag:'Status'}};
const mCards=()=>{if(!isM())return;const cf=MLC[act];if(!cf||sub)return;document.querySelectorAll('#ct .ix.hs .tk-tbl table').forEach(t=>{
 const wrap=t.closest('.tk-tbl');if(wrap.dataset.mc===t.querySelector('tbody').innerHTML.length+'')return;wrap.dataset.mc=t.querySelector('tbody').innerHTML.length+'';
 const hs=[...t.querySelectorAll('thead th')].map(h=>h.textContent.trim());let box=wrap.querySelector('.m-lcs');if(!box){box=document.createElement('div');box.className='m-lcs';wrap.querySelector('.tw').after(box)}
 const rows=[...t.querySelectorAll('tbody tr')];
 box.innerHTML=rows.map((tr,i)=>{if(tr.querySelector('.hs-em'))return `<div class="m-lc m-em">${tr.textContent}</div>`;const c={},h={};[...tr.children].forEach((td,j)=>{c[hs[j]]=td.textContent.trim();h[hs[j]]=td.innerHTML});
  const nm=c[cf.t],pic=cf.img?`<span class="es-ph">${typeof IMG!=='undefined'&&IMG[nm]?`<img src="${IMG[nm]}" alt="" onerror="this.remove()">`:''}${ic('box',16)}</span>`:'';
  const meta=cf.meta.map(k=>c[k]).filter(Boolean);
  const by=cf.by&&c[cf.by]&&c[cf.by]!=='Não informado'?c[cf.by]:'',ln=cf.line?cf.line(c)||'':'',tg=cf.tag&&h[cf.tag]?h[cf.tag]:'';
  return `<div class="m-lc" data-mr="${i}" role="button" tabindex="0"><div class="m-lch">${pic}<div class="m-lcb"><b class="m-lct">${tkEsc(nm)}</b><span class="m-lcm">${meta.map(x=>`<span>${tkEsc(x)}</span>`).join('')}</span></div>${cf.val?`<div class="m-lcv">${cf.val(c,h)}</div>`:''}</div>${ln||tg?`<div class="m-lcf"><span class="m-lcl">${tkEsc(ln)}${by?`<small>Por ${tkEsc(by)}</small>`:''}</span>${tg?`<span class="m-lctag">${tg}</span>`:''}</div>`:''}</div>`}).join('');
 box.onclick=e=>{const r=e.target.closest('[data-mr]');if(!r)return;const tr=rows[+r.dataset.mr];const v=tr&&tr.querySelector('.hs-eye,button[title^="Ver"]');if(v)v.click()}})};
new MutationObserver(()=>mCards()).observe(document.getElementById('ct'),{childList:true,subtree:true});

/* Celular: rolagem infinita no lugar da paginação */
(function(){const ct=document.getElementById('ct');let busy=false;ct.addEventListener('scroll',()=>{if(!isM()||busy)return;const mo=ct.querySelector('[data-more]');if(!mo)return;const r=mo.getBoundingClientRect();if(r.top<innerHeight+200){busy=true;setTimeout(()=>{const y=ct.scrollTop;mN++;render();ct.scrollTop=y;busy=false},350)}},{passive:true})})();

/* Celular: sem esqueleto de carregamento (troca direto, com transição suave) */
if(typeof goLoad==='function'){const _gl=goLoad;window.goLoad=goLoad=function(ms){if(!isM())return _gl(ms);clearTimeout(LT);LOAD=false;render();$('ct').scrollTop=0}}
/* Celular: bottom sheets fecham deslizando para baixo */
(function(){const rm=Element.prototype.remove;Element.prototype.remove=function(){
 if(this.classList&&this.classList.contains('gs-overlay')&&isM()&&this.isConnected&&!this.__closing){this.__closing=1;this.classList.add('m-closing');setTimeout(()=>rm.call(this),200);return}
 return rm.call(this)}})();
