/* ===== DS: feedback (toast) ===== */
function gsToast(msg,o={}){let w=document.getElementById('gsToasts');if(!w){w=document.createElement('div');w.id='gsToasts';w.className='gs-toasts gs';document.body.appendChild(w);}
 const t=document.createElement('div');t.className='gs-toast'+(o.error?' gs-toast--error':'');t.setAttribute('role',o.error?'alert':'status');
 t.innerHTML=`<span class="gs-toast__ic">${ic(o.error?'alert':'check',16)}</span><div class="gs-toast__tx">${tkEsc(msg)}${o.sub?`<small>${tkEsc(o.sub)}</small>`:''}</div>${o.undo?'<button class="gs-toast__act">Desfazer</button>':''}<button class="gs-toast__x" aria-label="Fechar">${ic('x',14)}</button>`;
 w.appendChild(t);let tm;const bye=()=>{clearTimeout(tm);t.classList.add('is-out');setTimeout(()=>t.remove(),200)};const arm=()=>{if(!o.error)tm=setTimeout(bye,o.undo?5000:2200)};
 t.onmouseenter=()=>clearTimeout(tm);t.onmouseleave=arm;t.querySelector('.gs-toast__x').onclick=bye;
 if(o.undo)t.querySelector('.gs-toast__act').onclick=()=>{o.undo();bye()};arm();}
/* ===== DS: modal de confirmação ===== */
function gsConfirm({title,text,ok,danger,onOk,icon}){const ov=document.createElement('div');ov.className='gs-overlay gs';
 ov.innerHTML=`<div class="gs-modal gm gm-sm" role="dialog" aria-modal="true"><div class="gm-hd"><div><h3>${tkEsc(title)}</h3></div><button class="gs-modal__x" aria-label="Fechar">${ic('x',16)}</button></div><div class="gm-bd"><p class="gm-tx">${text}</p></div><div class="gm-ft"><button class="gs-btn" data-c>Cancelar</button><button class="gs-btn ${danger?'gs-btn--danger-solid':'gs-btn--primary'}" data-o>${icon===''?'':danger?ic(icon||'trash',16):''}${tkEsc(ok)}</button></div></div>`;
 const close=()=>{ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 document.body.appendChild(ov);ov.querySelector('[data-o]').focus();
 ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-c],.gs-modal__x'))close();else if(e.target.closest('[data-o]')){close();onOk()}};}
/* Exclusão com confirmação + toast com Desfazer */
tkDel=function(id){const i=TKlist.findIndex(x=>x.id===id),t=TKlist[i];
 gsConfirm({title:'Excluir tarefa?',text:`"${tkEsc(t.title)}" será removida para todos os repositores.`,ok:'Excluir',danger:true,onOk:()=>{
  TKlist=TKlist.filter(x=>x.id!==id);if(act==='Tarefas'&&!sub)render();
  gsToast('Tarefa excluída',{undo:()=>{TKlist.splice(i,0,t);if(act==='Tarefas'&&!sub)render();gsToast('Exclusão desfeita')}});}});};
/* Salvar com toast */
const _tkSave=tkSave;tkSave=function(){const ed=!!fs.id,n=TKlist.length;_tkSave();if(!sub)gsToast(ed?'Alterações salvas':'Tarefa criada');};
/* Páginas ainda não redesenhadas */
const WIP={
 'Dashboard':['Visão geral da operação.',['/dashboard']],
 'Vendas':['Listagem de vendas.',['/vendas','/vendas/relatorio']],
 'Conciliação':['Conciliação financeira.',['/conciliacao','/conciliacao/desvios-report']],

 'Escanear NF-e':['Leitura de nota fiscal na entrada de estoque.',['/nfe/lote','/nfe/conferencia/:nfeKey']],
 'Acompanhar NF-e':['Status das notas fiscais.',['/nfe/acompanhar','/nfe/pendentes']],
 'Inventário':['Contagem de estoque.',['/inventory']],
 'Produtos':['Cadastro de produtos.',['/products','/products/new']],
 'Registrar perda':['Registro de perdas.',['(ação rápida da Home)']],
 'Planejar reposição':['Planejamento das separações.',['/planning','/planning/separacoes','/planning/new','/planning/:separacaoId/continuar','/planning/:separacaoId/repor']],
 'Reposição':['Reposições em andamento.',['/reposicao','/gondolas','/gondolas/:gondolaId/rapida','/session/:sessionId/check','/session/:sessionId/restock','/session/:sessionId/expiration','/session/:sessionId/summary']],
 'Reconhecer produto':['Reconhecimento por imagem.',['/vision']],
 'Planogramas':['Planogramas das gôndolas.',['/planograms','/planograms/new','/planograms/:gondolaId/edit','/planograms/:gondolaId/suggestions']],
 'Hist. reposição':['Histórico de reposições.',['/history/restocks','/history/restocks/:sessionId/relatorio']],
 'Hist. remoções':['Histórico de remoções.',['/history/removals','/inventory/removals']],
 'Hist. perdas':['Histórico de perdas.',['/history/thefts']]};
Object.keys(WIP).forEach(k=>{if(!PG[k])PG[k]=()=>`<div class="ix wip"><div class="gs-card"><div class="gs-emptystate"><span class="gs-emptystate__ic">${ic('edit',20)}</span><b>${k} ainda não foi redesenhada</b><p>${WIP[k][0]} Telas do sistema atual que entram aqui:</p><ul>${WIP[k][1].map(r=>`<li>${r}</li>`).join('')}</ul></div></div></div>`;});

/* Clicar na linha da tabela abre o "ver" da linha (ação principal) */
document.addEventListener('click',e=>{const tr=e.target.closest('tbody tr');if(!tr||e.target.closest('button,a,input,select,label,textarea,[data-tt]'))return;
 const v=tr.querySelector('.hs-eye,button[title^="Ver"]');if(v)v.click()});

