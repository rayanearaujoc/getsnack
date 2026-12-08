/* ===== Planejar reposição (base: HML /planning, /planning/separacoes, /planning/new) =====
   Página: Reposições planejadas + Precisam de atenção + Ver todas as separações.
   Subpáginas: "Separações" (Ativas/Expiradas) e "Nova separação" (Unidade → Separação → Validade → Resumo). */
S['Separações']={parent:'Planejar reposição',acts:[]};
P.clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
P.cam='<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>';
let plOK=false;/* true só quando a Nova separação foi aberta por plStart/plResume */
const PLMAN=new Set(['Tencel','IPOG 2º','URBS Aluga','ReGra','Rede JS','Vittá','Pontua']);/* sem planograma: só separação manual */
const PLATT=[['Pacto',170],['Center X',22],['IPOG 4º',20],['Tratortem',31]];/* precisam de atenção: produtos para repor */
const plCat=n=>/água|coca|guaraná|sprite|power|yopro|la fruit|pirakids|ml\b/i.test(n)?'Bebidas':/ruffles|doritos|cheetos|lays|pringles|explos|batata|belive|amendoim/i.test(n)?'Salgados':/biscoito|oreo|passatempo|danix|bauducco|wafer|belvita|bolinho|bon o bon/i.test(n)?'Biscoitos':/barra|nutrata|protein|nuts|trento|&joy|crisp|charge/i.test(n)?'Barras':'Doces';
const plHash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const PLPROD=Object.keys(IMG).sort((a,b)=>a.localeCompare(b,'pt')).map(n=>({n,cat:plCat(n),est:5+plHash(n)%40}));
const plProd=n=>PLPROD.find(p=>p.n===n);
let PLsep=[],PLplan=[],plTab='a',nw=null;
const PLexp=[['IPOG 4º','03/12/2026 às 08:10',14,'Planograma'],['Pacto','02/12/2026 às 17:42',22,'Planograma'],['ReGra','01/12/2026 às 09:05',6,'Separação manual']];
const plNow=()=>{const d=new Date(),p=x=>String(x).padStart(2,'0');return `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} às ${p(d.getHours())}:${p(d.getMinutes())}`};
const plUn=it=>it.reduce((a,i)=>a+i.q,0);
const plTasks=g=>(typeof TKlist!=='undefined'?TKlist:[]).filter(t=>t.ativa&&t.moments.includes('sep_start')&&t.gond.includes(g));

/* ---------- Página principal ---------- */
PDS['Planejar reposição']=()=>'';
PG['Planejar reposição']=()=>{plOK=false;const n=PLplan.length;
 return `<div class="pl">
 <section><h2 class="pl-h">Reposições planejadas</h2>
 <div class="pl-hero"><div class="pl-hero-t"><span class="pl-ct">${String(n).padStart(2,'0')}</span><div><b>${n?`${n} reposiç${n>1?'ões':'ão'} planejada${n>1?'s':''}`:'Nenhuma reposição planejada'}</b>
 ${n?`<p>${PLplan.map(p=>`${tkEsc(p.g)} – ${p.un} un`).join('<br>')}</p>`:'<p>Planeje a próxima reposição para manter as gôndolas abastecidas.</p>'}</div></div>
 <button type="button" class="gs-btn" data-plrep>Iniciar reposição${ic('right',16)}</button></div></section>
 <section><h2 class="pl-h">Precisam de atenção</h2><div class="pl-grid">${PLATT.map(([g,q])=>{const s=PLsep.find(x=>x.g===g);return `<div class="gs-card pl-gc"><div class="pl-gch"><b>${tkEsc(g)}</b><span class="pl-warn">Atenção</span></div><small>${q} produtos para repor</small>
 <button type="button" class="gs-btn pl-ob" data-plg="${g}">${s?'Continuar separação':'Planejar reposição'}${ic('right',14)}</button></div>`}).join('')}</div>
 <button type="button" class="pl-all" data-plall>Ver todas as separações${ic('right',14)}</button></section></div>`};
PGi['Planejar reposição']=()=>{$('ct').onclick=e=>{
 if(e.target.closest('[data-plrep]')){act='Reposição';sub=null;render();return}
 if(e.target.closest('[data-plall]')){sub='Separações';render();return}
 const g=e.target.closest('[data-plg]');if(g){const s=PLsep.find(x=>x.g===g.dataset.plg);if(s)plResume(s);else plStart(g.dataset.plg);return}}};

/* ---------- Separações (Ativas / Expiradas) ---------- */
SUB['Separações']=()=>{plOK=false;const a=plTab==='a',list=a?PLsep:PLexp;
 return `<div class="pl"><div class="seg pl-seg" role="tablist"><button role="tab" data-pltab="a" class="${a?'on':''}">Ativas <i>${PLsep.length}</i></button><button role="tab" data-pltab="e" class="${a?'':'on'}">Expiradas <i>${PLexp.length}</i></button></div>
 ${list.length?`<div class="pl-sl">${list.map((s,i)=>a?`<div class="gs-card pl-sc"><div class="pl-sch"><b>${tkEsc(s.g)}</b><span class="pl-tm">${ic('clock',12)}48h</span><button type="button" class="gs-ib pl-del" data-pldel="${i}" aria-label="Excluir separação" title="Excluir separação">${ic('trash',16)}</button></div>
 <ul class="pl-meta"><li>${ic('cal',14)}Criada ${s.at}</li><li>${ic('box',14)}${s.items.length} produto${s.items.length===1?'':'s'}</li><li>${ic('frame',14)}${s.mode==='plan'?'Planograma':'Separação manual'}</li></ul>
 <button type="button" class="pl-scf" data-plcont="${i}"><span class="gs-badge">Em separação</span><span>Continuar separação${ic('right',14)}</span></button></div>`
 :`<div class="gs-card pl-sc"><div class="pl-sch"><b>${tkEsc(s[0])}</b></div><ul class="pl-meta"><li>${ic('cal',14)}Criada ${s[1]}</li><li>${ic('box',14)}${s[2]} produtos</li><li>${ic('frame',14)}${s[3]}</li></ul><div class="pl-scf is-off"><span class="gs-badge gs-badge--neutral">Expirada</span></div></div>`).join('')}</div>`
 :`<div class="gs-card pl-empty"><b>Nenhuma separação ativa</b><p>As separações em andamento aparecem aqui por 48h.</p></div>`}
 <button type="button" class="pl-fab" data-plnew aria-label="Nova separação">${ic('plus',22)}</button></div>`};
SUBi['Separações']=()=>{$('ct').onclick=e=>{const t=e.target.closest('[data-pltab]');if(t){plTab=t.dataset.pltab;render();return}
 if(e.target.closest('[data-plnew]')){plStart();return}
 const c=e.target.closest('[data-plcont]');if(c){plResume(PLsep[+c.dataset.plcont]);return}
 const d=e.target.closest('[data-pldel]');if(d){const s=PLsep[+d.dataset.pldel];gsConfirm({title:'Excluir separação?',text:`A separação da ${tkEsc(s.g)} com ${s.items.length} produto${s.items.length===1?'':'s'} será descartada.`,ok:'Excluir',danger:true,onOk:()=>{PLsep.splice(+d.dataset.pldel,1);render();gsToast('Separação excluída')}})}}};

/* ---------- Nova separação ---------- */
const PLST=['Unidade','Separação','Validade','Resumo'];
function plStart(g){plOK=true;nw={step:0,g:null,mode:null,items:[],cat:'Todas'};act='Planejar reposição';sub='Nova separação';render();if(g)setTimeout(()=>plMode(g),0)}
function plResume(s){plOK=true;nw=s.w;nw.step=1;act='Planejar reposição';sub='Nova separação';render()}
const plStepper=()=>`<ol class="pl-stp">${PLST.map((s,i)=>`<li class="${i<nw.step?'done':i===nw.step?'on':''}">${i<nw.step&&i>0?`<button type="button" data-plstep="${i}">${s}</button>`:`<span>${s}</span>`}</li>`).join('')}</ol>`;
SUB['Nova separação']=()=>{if(!plOK){plOK=true;nw=null}if(!nw)nw={step:0,g:null,mode:null,items:[],cat:'Todas'};const st=nw.step;let body='';
 if(st===0)body=`<div class="pl-grid pl-ug">${RPG.map(g=>`<button type="button" class="gs-card m-gc pl-uc" data-plu="${g}"><span class="m-ic">${ic('shelf',18)}</span><span class="m-gcv">${ic('right',16)}</span><b>${tkEsc(g)}</b>${PLMAN.has(g)?'<span class="gs-badge gs-badge--neutral">Só manual</span>':''}</button>`).join('')}</div>`;
 else if(st===1){const cats=['Todas',...new Set(nw.items.map(i=>i.cat))],vis=nw.items.filter(i=>nw.cat==='Todas'||i.cat===nw.cat);
  body=`<div class="pl-bx"><div class="pl-sum"><b>${nw.items.length} produto${nw.items.length===1?'':'s'} na caixa</b><span>${plUn(nw.items)} un</span></div>
  <div class="pl-tools"><button type="button" class="gs-btn" data-pladd>${ic('plus',16)}Adicionar produto</button><button type="button" class="gs-btn" data-plscan>${ic('frame',16)}Ler código de barras</button></div>
  ${nw.items.length?`${cats.length>2?`<div class="seg pl-cats">${cats.map(c=>`<button type="button" data-plcat="${c}" class="${c===nw.cat?'on':''}">${c}</button>`).join('')}</div>`:''}
  <div class="pl-items">${vis.map(i=>{const k=nw.items.indexOf(i);return `<div class="gs-card pl-it"><div class="pl-ith">${esPh(i.n)}<div class="pl-itn"><b>${tkEsc(i.n)}</b><span><em class="gs-badge">Estoque: ${i.est}</em>${i.sol?`<small>Solicitado: ${i.sol}</small>`:''}</span></div><button type="button" class="gs-ib pl-del" data-plrm="${k}" aria-label="Remover da caixa" title="Remover da caixa">${ic('trash',16)}</button></div>
  <div class="pl-itq"><button type="button" class="gs-btn" data-plq="${k}" data-v="1">+1</button><button type="button" class="gs-btn" data-plq="${k}" data-v="5">+5</button><button type="button" class="gs-btn" data-plq="${k}" data-v="10">+10</button><button type="button" class="gs-btn" data-pled="${k}" aria-label="Editar quantidade" title="Editar quantidade">${ic('edit',16)}</button><span class="pl-qv"><b>${i.q}</b> un</span></div></div>`}).join('')}</div>`
  :`<div class="pl-emp">${ic('box',28)}<b>Caixa vazia</b><p>Bipe o código do produto ou adicione pela busca. Os itens aparecem aqui, separados por categoria.</p></div>`}</div>
  <button type="button" class="pl-fab" data-plscan aria-label="Ler código de barras">${ic('frame',22)}</button>`}
 else if(st===2)body=`<div class="pl-note">Opcional – informe a validade dos produtos repostos.</div><div class="gs-card pl-vl">${nw.items.map((i,k)=>`<div class="pl-vr">${esPN(i.n,'')}<input class="gs-input" type="date" data-plval="${k}" value="${i.val||''}" aria-label="Validade de ${tkEsc(i.n)}"></div>`).join('')}</div>`;
 else{const rup=nw.items.filter(i=>i.sol&&i.q<i.sol);
  body=`<div class="pl-kp"><div class="gs-card"><b>${nw.items.length}</b><small>Produtos separados</small></div><div class="gs-card${rup.length?' is-bad':''}"><b>${rup.length}</b><small>Produtos com ruptura</small></div></div>
  <h2 class="pl-h">Produtos separados</h2><div class="gs-card pl-rl">${nw.items.map(i=>`<div class="pl-rr">${esPN(i.n,`<small>${i.sol?`Solicitado: ${i.sol} – `:''}Separado: ${i.q}</small>`)}<span class="gs-badge${i.sol&&i.q<i.sol?' gs-badge--danger':''}">${i.q} un</span></div>`).join('')}</div>`}
 const ft=st===1?`<button type="button" class="gs-btn gs-btn--primary" data-plnext ${nw.items.length?'':'disabled'}>${nw.items.length?`Avançar – ${plUn(nw.items)} un`:'Adicione um produto para começar'}${nw.items.length?ic('right',16):''}</button>`:st===2?`<button type="button" class="gs-btn gs-btn--primary" data-plnext>Avançar para Resumo${ic('right',16)}</button>`:st===3?`<button type="button" class="gs-btn gs-btn--primary" data-plfin>${ic('check',16)}Concluir separação</button>`:'';
 return `<div class="pl pl-w">${nw.g&&st>0?`<div class="pl-gn">${ic('shelf',14)}${tkEsc(nw.g)}</div>`:''}${plStepper()}${body}${ft?`<div class="pl-ft">${ft}</div>`:''}</div>`};
SUBi['Nova separação']=()=>{const ct=$('ct');
 ct.onchange=e=>{const v=e.target.closest('[data-plval]');if(v)nw.items[+v.dataset.plval].val=v.value};
 ct.onclick=e=>{const T=s=>e.target.closest(s);let t;
 if(t=T('[data-plu]')){plMode(t.dataset.plu);return}
 if(t=T('[data-plstep]')){nw.step=+t.dataset.plstep;render();return}
 if(T('[data-pladd]')){plAdd();return}
 if(T('[data-plscan]')){plScan();return}
 if(t=T('[data-plcat]')){nw.cat=t.dataset.plcat;render();return}
 if(t=T('[data-plq]')){nw.items[+t.dataset.plq].q+= +t.dataset.v;plSave();render();return}
 if(t=T('[data-pled]')){plEdit(+t.dataset.pled);return}
 if(t=T('[data-plrm]')){const i=nw.items[+t.dataset.plrm];nw.items.splice(+t.dataset.plrm,1);if(!nw.items.some(x=>x.cat===nw.cat))nw.cat='Todas';plSave();render();gsToast('Removido da caixa');return}
 if(T('[data-plnext]')){if(nw.step===1)gsConfirm({title:'Avançar para a etapa de Validade?',text:`${nw.items.length} produto${nw.items.length===1?'':'s'} – ${plUn(nw.items)} un na caixa. Você ainda poderá voltar e editar.`,ok:'Avançar',icon:'check',onOk:()=>{nw.step=2;render()}});else{nw.step=3;render()}return}
 if(T('[data-plfin]')){const s=PLsep.findIndex(x=>x.w===nw);if(s>-1)PLsep.splice(s,1);PLplan.push({g:nw.g,un:plUn(nw.items)});const g=nw.g;nw=null;sub=null;render();gsToast('Separação concluída');return}}};
const plSave=()=>{let s=PLsep.find(x=>x.w===nw);if(!s){s={g:nw.g,at:plNow(),mode:nw.mode,w:nw};PLsep.unshift(s)}s.items=nw.items};

/* Folha: como montar a caixa */
function plSheet(title,desc,body,onClick){const ov=document.createElement('div');ov.className='gs-overlay gs';ov.innerHTML=`<div class="gs-modal gm pl-sh" role="dialog" aria-modal="true">${gmHd(title,desc)}<div class="gm-bd">${body}</div></div>`;document.body.appendChild(ov);
 const close=()=>{ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 ov.onclick=e=>{if(e.target===ov||e.target.closest('.gs-modal__x')){close();return}onClick(e,close,ov)};return ov}
function plMode(g){const man=PLMAN.has(g);
 plSheet(tkEsc(g),'Como você quer montar a caixa?',`<div class="pl-opts"><button type="button" class="pl-opt" data-m="plan" ${man?'disabled':''}><span class="m-ic">${ic('grid',18)}</span><span><b>Importar planograma</b><small>${man?'Esta gôndola não tem planograma.':'O sistema calcula a necessidade da gôndola e monta a lista para você separar.'}</small></span>${man?'':ic('right',16)}</button>
 <button type="button" class="pl-opt" data-m="man"><span class="m-ic">${ic('frame',18)}</span><span><b>Separar itens manuais</b><small>Começa com a caixa vazia: bipe os produtos e as quantidades vão somando na lista.</small></span>${ic('right',16)}</button></div>`,(e,close)=>{const m=e.target.closest('[data-m]:not([disabled])');if(!m)return;close();
  nw.g=g;nw.mode=m.dataset.m;nw.cat='Todas';
  nw.items=nw.mode==='plan'?PLPROD.filter((p,i)=>(plHash(g)+i)%7===0).slice(0,9).map(p=>{const sol=2+(plHash(p.n+g)%10);return {...p,sol,q:Math.min(sol,p.est)}}):[];
  const tasks=plTasks(g);if(tasks.length)plCheck(g,tasks);else plGo()})}
const plGo=()=>{nw.step=1;if(nw.items.length)plSave();render()};
/* Folha: tarefas antes de iniciar (as tarefas do momento "Separação – início") */
function plCheck(g,tasks){const done=new Set(),ph=new Set();
 const html=()=>`<ul class="pl-ck">${tasks.map(t=>`<li class="${done.has(t.id)?'on':''}"><button type="button" class="pl-ckb" data-t="${t.id}" aria-pressed="${done.has(t.id)}"><span class="bx">${ic('check',12)}</span></button><div>${t.obrig?'<span class="gs-badge">Obrigatória</span>':''}<b>${tkEsc(t.title)}</b><small>${tkEsc(t.orient)}</small>${t.photo?`<button type="button" class="gs-btn pl-phb" data-ph="${t.id}">${ic(ph.has(t.id)?'check':'cam',14)}${ph.has(t.id)?'Foto adicionada':'Adicionar foto'}</button>`:''}</div></li>`).join('')}</ul>`;
 const ok=()=>tasks.every(t=>!t.obrig||(done.has(t.id)&&(!t.photo||ph.has(t.id))));
 const ov=plSheet('Antes de iniciar',`Conclua estas tarefas antes de iniciar – ${tkEsc(g)}`,`<div data-ckw>${html()}</div>`,(e,close,ov)=>{
  const b=e.target.closest('[data-t]'),p=e.target.closest('[data-ph]');
  if(p){const id=+p.dataset.ph;p.disabled=true;p.innerHTML=`${ic('cam',14)}Abrindo câmera…`;setTimeout(()=>{ph.add(id);done.add(id);up()},700);return}
  if(b){const id=+b.dataset.t,t=tasks.find(x=>x.id===id);if(t.photo&&!ph.has(id)){gsToast('Adicione a foto para concluir');return}done.has(id)?done.delete(id):done.add(id);up();return}
  if(e.target.closest('[data-go]')&&ok()){close();gsToast('Tarefas concluídas');plGo()}});
 const md=ov.querySelector('.gs-modal');md.insertAdjacentHTML('beforeend',`<div class="gm-ft pl-ckf"><button type="button" class="gs-btn gs-btn--primary" data-go disabled>Continuar</button><small>Conclua as tarefas obrigatórias para continuar.</small></div>`);
 const up=()=>{ov.querySelector('[data-ckw]').innerHTML=html();const k=ok();ov.querySelector('[data-go]').disabled=!k;ov.querySelector('.pl-ckf small').hidden=k};}
/* Folha: adicionar produto à caixa */
function plPut(p){const it=nw.items.find(i=>i.n===p.n);if(it)it.q++;else nw.items.push({...p,q:1});plSave();render();gsToast('Adicionado à caixa')}
function plAdd(){const list=q=>PLPROD.filter(p=>!q||p.n.toLowerCase().includes(q.toLowerCase())).slice(0,40).map(p=>`<button type="button" class="pl-pr" data-pn="${tkEsc(p.n)}">${esPN(p.n,`<small>${p.cat}</small>`)}${ic('right',16)}</button>`).join('')||'<p class="pl-none">Nenhum produto encontrado.</p>';
 const ov=plSheet('Adicionar à caixa','',`<button type="button" class="gs-btn pl-scb" data-sc>${ic('frame',16)}Ler código de barras</button><div class="pl-or">ou busque pelo nome</div><div class="srch pl-srch">${ic('search',16)}<input class="gs-input" placeholder="Ex.: Pringles, Coca-Cola" aria-label="Buscar produto"></div><div class="pl-prl">${list('')}</div>`,(e,close)=>{
  if(e.target.closest('[data-sc]')){close();plScan();return}const b=e.target.closest('[data-pn]');if(b){close();plPut(plProd(b.dataset.pn))}});
 const i=ov.querySelector('input');i.oninput=()=>{ov.querySelector('.pl-prl').innerHTML=list(i.value)};if(!isM())i.focus()}
/* Leitor de código de barras (simulado) */
function plScan(){const ov=document.createElement('div');ov.className='es-cam gs';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Leitor de código de barras');
 ov.innerHTML=`<div class="es-ct"><b>Ler código de barras</b><button class="es-x" aria-label="Fechar leitor">${ic('x',18)}</button></div><div class="es-vf"><i></i><i></i><i></i><i></i><span class="es-ln"></span></div><p class="es-tip">Aponte para o código de barras do produto</p>`;document.body.appendChild(ov);
 const close=()=>{clearTimeout(tm);clearTimeout(t2);ov.remove()};let t2;const tm=setTimeout(()=>{ov.classList.add('ok');t2=setTimeout(()=>{close();plPut(PLPROD[plHash(String(Date.now()))%PLPROD.length])},450)},1500);ov.onclick=e=>{if(e.target.closest('.es-x'))close()}}
/* Editar quantidade */
function plEdit(k){const it=nw.items[k];const ov=plSheet('Editar quantidade',tkEsc(it.n),`<div class="gs-field"><label class="gs-label" for="plqe">Quantidade (un)</label><input class="gs-input" id="plqe" inputmode="numeric" value="${it.q}"></div><div class="gm-ft"><button type="button" class="gs-btn" data-c>Cancelar</button><button type="button" class="gs-btn gs-btn--primary" data-ok>Salvar</button></div>`,(e,close,ov)=>{
  if(e.target.closest('[data-c]')){close();return}if(e.target.closest('[data-ok]')){const v=parseInt(ov.querySelector('#plqe').value,10);if(!(v>0)){gsToast('Informe uma quantidade maior que zero');return}it.q=v;close();plSave();render()}});
 const i=ov.querySelector('#plqe');i.oninput=()=>{i.value=i.value.replace(/\D/g,'')};if(!isM())i.select()}
