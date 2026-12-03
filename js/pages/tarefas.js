/* ===== Tarefas (feature) ===== */
const tkEsc=s=>(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TK={
 gond:['Center X','Pacto','Casa','Tencel','IPOG 2º','IPOG 4º','URBS Aluga','ReGra','Rede JS','Vittá','Tratortem','Carpal','Pontua'],
 rep:['Marcos','Ana','João','Eduardo'],
 mom:{home:'Home',sep_start:'Separação · início',sep_end:'Separação · fim',rep_start:'Reposição · início',rep_end:'Reposição · fim'},
 repL:{recorrente:'Recorrente',periodo:'Período',uma_vez:'Uma vez'},
 repC:{recorrente:'#1D7153',periodo:'#b7791f',uma_vez:'#8a96a0'}
};
let TKlist=[
 {id:1,criada:'2026-10-20',title:'Limpar o chão do estoque',orient:'Varrer e passar pano antes de montar as caixas.',moments:['sep_start','sep_end'],repeat:'recorrente',obrig:true,photo:true,gond:[...TK.gond],rep:['Marcos','Ana'],ativa:true},
 {id:2,criada:'2026-10-28',title:'Conferir validade dos produtos',orient:'Checar as datas e separar os itens vencidos.',moments:['rep_start'],repeat:'recorrente',obrig:true,photo:false,gond:['Center X','IPOG 2º'],rep:['Marcos'],ativa:true},
 {id:3,criada:'2026-11-03',title:'Registrar a gôndola organizada',orient:'Fotografar a gôndola abastecida ao final.',moments:['rep_end'],repeat:'recorrente',obrig:true,photo:true,gond:['Center X'],rep:['Ana'],ativa:true},
 {id:4,criada:'2026-11-09',title:'Repor guardanapos na copa',orient:'Levar o pacote extra do estoque nesta semana.',moments:['home'],repeat:'periodo',obrig:false,photo:false,gond:['Pacto'],rep:['João'],ativa:false},
 {id:5,criada:'2026-11-12',title:'Checar a temperatura da geladeira',orient:'Anotar e fotografar o termômetro.',moments:['rep_start'],repeat:'recorrente',obrig:false,photo:true,gond:[...TK.gond],rep:['Marcos','Ana','João'],ativa:true},
 {id:6,criada:'2026-11-13',title:'Organizar as caixas de separação',orient:'Empilhar as caixas vazias no canto do estoque.',moments:['sep_end'],repeat:'recorrente',obrig:false,photo:false,gond:['Center X','Pacto','Casa'],rep:['Eduardo'],ativa:true},
 {id:7,criada:'2026-11-14',title:'Limpar o vidro da gôndola',orient:'Passar pano com álcool no vidro e nas prateleiras.',moments:['rep_end'],repeat:'recorrente',obrig:false,photo:true,gond:[...TK.gond],rep:[...TK.rep],ativa:true},
 {id:8,criada:'2026-11-15',title:'Conferir a etiqueta de preço nova',orient:'Verificar se todas as etiquetas foram trocadas.',moments:['rep_start'],repeat:'uma_vez',obrig:true,photo:true,gond:['IPOG 2º','IPOG 4º'],rep:['Marcos','Ana'],ativa:true},
 {id:9,criada:'2026-10-14',title:'Verificar a iluminação da gôndola',orient:'Conferir se todas as luzes estão acesas.',moments:['rep_start'],repeat:'recorrente',obrig:false,photo:false,gond:[...TK.gond],rep:[...TK.rep],ativa:true},
 {id:10,criada:'2026-10-09',title:'Recolher embalagens e lixo',orient:'Juntar as caixas vazias e levar ao descarte.',moments:['rep_end'],repeat:'recorrente',obrig:false,photo:false,gond:[...TK.gond],rep:[...TK.rep],ativa:true},
 {id:11,criada:'2026-10-02',title:'Conferir o estoque de sacolas',orient:'Avisar o gestor se estiver abaixo de um pacote.',moments:['home'],repeat:'recorrente',obrig:false,photo:false,gond:['Center X','Tencel'],rep:['João','Eduardo'],ativa:true},
 {id:12,criada:'2026-09-25',title:'Inventário rápido de bebidas',orient:'Contar as bebidas da geladeira e registrar a foto.',moments:['rep_end'],repeat:'periodo',obrig:true,photo:true,gond:['Vittá','Carpal'],rep:['Ana'],ativa:true}
];
let tkSeq=13,tkf={q:'',rep:'',gond:'',rpt:'',pg:0};
const tkHasF=()=>!!(tkf.q||tkf.rep||tkf.gond||tkf.rpt);
const tkMes=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const tkData=d=>{const [y,m,dd]=d.split('-');return `${dd} ${tkMes[+m-1]} ${y}`;};
const tkHoje=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
function tkApplies(arr,total,fem){const all=fem?'Todas':'Todos';if(arr.length>=total)return all;if(arr.length<=1)return tkEsc(arr[0]||'Nenhum');return tkEsc(arr[0])+' <span class="mu">+'+(arr.length-1)+'</span>';}
function tkFiltered(){return TKlist.filter(t=>{
 if(tkf.q&&!t.title.toLowerCase().includes(tkf.q.toLowerCase()))return false;
 if(tkf.rep&&!t.rep.includes(tkf.rep))return false;
 if(tkf.gond&&!t.gond.includes(tkf.gond))return false;
 if(tkf.rpt&&t.repeat!==tkf.rpt)return false;
 return true;}).sort((a,b)=>b.criada.localeCompare(a.criada)||b.id-a.id);}
let TKPS=10;
function tkPgn(pg,total,word){if(matchMedia('(max-width:860px)').matches){const sh=Math.min(total,(pg+1)*TKPS);return total>sh?`<div class="m-more" data-more><span class="m-spin"></span>Carregando mais ${word}</div>`:(total>TKPS?`<div class="m-end">Você viu todos os ${total} ${word}</div>`:'')}
const np=Math.max(1,Math.ceil(total/TKPS)),o=pg*TKPS,n=Math.min(TKPS,total-o);
 return `<div class="pgn"><span>${total?`Mostrando ${o+1}–${o+n} de ${total} ${word}`:`Nenhum resultado`}</span><div><span>${pg+1} / ${np}</span><button class="pgb pv" data-pg="prev" aria-label="Página anterior"${pg===0?' disabled':''}>${ic('down',14)}</button><button class="pgb nx" data-pg="next" aria-label="Próxima página"${pg>=np-1?' disabled':''}>${ic('down',14)}</button></div></div>`;}
function tkCardHTML(){const all=tkFiltered(),np=Math.max(1,Math.ceil(all.length/TKPS));tkf.pg=Math.min(tkf.pg||0,np-1);const rows=all.slice(tkf.pg*TKPS,tkf.pg*TKPS+TKPS);
 return `<div class="tw"><table>
    <thead><tr><th>Criada em</th><th>Tarefa</th><th>Repetição</th><th>Gôndolas</th><th>Repositores</th><th>Ações</th></tr></thead>
    <tbody>${rows.length?rows.map(t=>`<tr>
  <td class="mu">${tkData(t.criada)}</td>
  <td style="font-weight:600">${tkEsc(t.title)}</td>
  <td><span class="tk-dot"><i style="background:${TK.repC[t.repeat]}"></i>${TK.repL[t.repeat]}</span></td>
  <td class="mu">${tkApplies(t.gond,TK.gond.length,true)}</td>
  <td class="mu">${tkApplies(t.rep,TK.rep.length,false)}</td>
  <td><div class="tk-ia"><button class="tk-ib" data-ed="${t.id}" title="Editar" aria-label="Editar">${ic('edit',15)}</button><button class="tk-ib dg" data-del="${t.id}" title="Excluir" aria-label="Excluir">${ic('trash',15)}</button></div></td>
 </tr>`).join(''):`<tr><td colspan="6" style="text-align:center;color:#505d57;padding:36px">Nenhuma tarefa encontrada com esses filtros.</td></tr>`}</tbody>
   </table></div>${tkPgn(tkf.pg,all.length,'tarefas')}`;}
function tkKpiHTML(){const k=[['Tarefas',TKlist.length,'tasks'],['Tarefas recorrentes',TKlist.filter(t=>t.repeat==='recorrente').length,'repeat']];
 return k.map(x=>`<div class="tk-kpi"><span class="tk-kic">${ic(x[2],18)}</span><div><small>${x[0]}</small><b>${x[1]}</b></div></div>`).join('');}
PG['Tarefas']=()=>`<div class="ix tk">
  <div class="tk-kpis" id="tkkp">${tkKpiHTML()}</div>
  <div class="flt">
   <label class="srch tk-grow">${ic('search',16)}<input id="tkq" placeholder="Buscar tarefa" value="${tkEsc(tkf.q)}"></label>
   <div class="fc"><span>Gôndola</span><select id="tkfg"><option value="">Todas</option>${TK.gond.map(g=>`<option${tkf.gond===g?' selected':''}>${g}</option>`).join('')}</select>${ic('down',14)}</div>
   <div class="fc"><span>Repetição</span><select id="tkfp"><option value="">Todas</option>${Object.entries(TK.repL).map(([v,l])=>`<option value="${v}"${tkf.rpt===v?' selected':''}>${l}</option>`).join('')}</select>${ic('down',14)}</div>
   <button class="tk-clear" id="tkclr"${tkHasF()?'':' hidden'}>Limpar filtros</button>
  </div>
  <div class="cd tk-tbl" id="tkcard">${tkCardHTML()}</div>
 </div>`;
PGi['Tarefas']=()=>{
 const upd=()=>{const c=document.getElementById('tkcard');if(c)c.innerHTML=tkCardHTML();const b=document.getElementById('tkclr');if(b)b.hidden=!tkHasF();};
 $('ct').onkeydown=null;
 $('ct').oninput=e=>{if(e.target.id==='tkq'){tkf.q=e.target.value;tkf.pg=0;upd();}};
 $('ct').onchange=e=>{const i=e.target.id;if(i==='tkfg')tkf.gond=e.target.value;else if(i==='tkfp')tkf.rpt=e.target.value;else return;tkf.pg=0;upd();};
 $('ct').onclick=e=>{
  if(e.target.closest('#tknew')){tkNew();return;}
  if(e.target.closest('#tkclr')){tkf={q:'',rep:'',gond:'',rpt:'',pg:0};render();return;}
  const pg=e.target.closest('[data-pg]');if(pg){tkf.pg+=pg.dataset.pg==='next'?1:-1;upd();return;}
  const ed=e.target.closest('[data-ed]');if(ed){tkEdit(+ed.dataset.ed);return;}
  const dl=e.target.closest('[data-del]');if(dl){tkDel(+dl.dataset.del);return;}
 };};
/* ---- Form (Nova / Editar tarefa) ---- */
function tkNewFs(){return {id:null,titulo:'',orient:'',moments:new Set(),repeat:'recorrente',obrig:false,photo:false,gond:new Set(),rep:new Set(),dStart:'',dEnd:'',open:null,err:false};}
let fs=tkNewFs();
function tkMultiLabel(set,total,fem){if(set.size===0)return fem?'Selecione as gôndolas':'Selecione os repositores';if(set.size>=total)return fem?'Todas as gôndolas':'Todos os repositores';if(set.size===1)return tkEsc([...set][0]);return set.size+(fem?' gôndolas selecionadas':' repositores selecionados');}
function tkMulti(key,items,set,fem,bad){const open=fs.open===key;
 return `<div class="tk-dd"><button type="button" class="tk-fb${open?' open':''}${bad?' er':''}${set.size?'':' ph'}" data-ms="${key}"><b>${tkMultiLabel(set,items.length,fem)}</b>${ic('down',14)}</button>
  <div class="tk-pp"${open?'':' hidden'}>
   <button type="button" class="tk-ck all${set.size>=items.length?' on':''}" data-all="${key}"><span class="bx">${ic('check',11)}</span>${fem?'Selecionar todas':'Selecionar todos'}</button>
   ${items.map(it=>`<button type="button" class="tk-ck${set.has(it)?' on':''}" data-opt="${key}" data-v="${tkEsc(it)}"><span class="bx">${ic('check',11)}</span>${it}</button>`).join('')}
  </div></div>`;}
const TKCTX=[
 {k:'home',t:'Home',d:'Sempre disponível na tela inicial do repositor.',m:['home']},
 {k:'sep',t:'Separação',d:'Disponível quando o repositor estiver separando, no estoque.',m:['sep_start','sep_end']},
 {k:'rep',t:'Reposição',d:'Disponível quando o repositor estiver repondo, na gôndola.',m:['rep_start','rep_end']}];
const tkSel=(attrs,opts,val)=>`<div class="tk-selw"><select class="tk-in" ${attrs}>${opts.map(o=>`<option value="${o[0]}"${val===o[0]?' selected':''}>${o[1]}</option>`).join('')}</select>${ic('down',14)}</div>`;
const tkTgl=(id,on,t,d)=>`<button type="button" class="tk-tr" id="${id}" role="switch" aria-checked="${on}"><span><b>${t}</b><small>${d}</small></span><span class="tk-tg${on?' on':''}"></span></button>`;
const TKRPT=[['recorrente','Recorrente','A tarefa aparece sempre que o momento escolhido acontecer.'],['periodo','Por um período','A tarefa aparece somente entre as datas de início e término.'],['uma_vez','Apenas uma vez','A tarefa deixa de aparecer depois que o repositor concluir.']];
function tkForm(){const f=fs,e=f.err;
 const eT=e&&!f.titulo.trim(),eO=e&&!f.orient.trim(),eM=e&&!f.moments.size,eG=e&&!f.gond.size,eR=e&&!f.rep.size,eD=e&&f.repeat==='periodo'&&(!f.dStart||!f.dEnd);
 const hint=(c,t)=>c?`<div class="tk-er">${t}</div>`:'';
 const sec=(n,t,d,body)=>`<section class="tk-sc"><div class="tk-an"><span class="tk-n">${n}</span><div><b>${t}</b><p>${d}</p></div></div><div class="tk-bd">${body}</div></section>`;
 return `<div class="ix tk"><form class="cd tk-one" onsubmit="return false">
  ${sec(1,'O que fazer','O título e a orientação que o repositor vai ler.',`
   <div class="tk-fg"><label class="tk-lbl" for="tkt">Título da tarefa</label><input class="tk-in${eT?' er':''}" id="tkt" value="${tkEsc(f.titulo)}" placeholder="Ex.: Limpar o chão do estoque">${hint(eT,'Informe o título da tarefa.')}</div>
   <div class="tk-fg"><label class="tk-lbl" for="tko">Orientação</label><textarea class="tk-ta${eO?' er':''}" id="tko" placeholder="Descreva o que precisa ser feito">${tkEsc(f.orient)}</textarea>${hint(eO,'Informe a orientação da tarefa.')}</div>`)}
  ${sec(2,'Quando aparece','Em qual momento a tarefa é exibida e por quanto tempo ela se repete.',`
   <div class="tk-fg"><span class="tk-lbl">Momento</span>
    <div class="tk-list${eM?' er':''}">${TKCTX.map(c=>{const on=c.m.some(m=>f.moments.has(m)),s=f.moments.has(c.m[0]),en=c.m[1]&&f.moments.has(c.m[1]);
     return `<div class="tk-li"><button type="button" class="tk-cr${on?' on':''}" data-ctx="${c.k}" role="checkbox" aria-checked="${on}"><span class="bx">${ic('check',11)}</span><span><b>${c.t}</b><small>${c.d}</small></span></button>${on&&c.m.length>1?tkSel(`data-pos="${c.k}" aria-label="Exibir em ${c.t}"`,[['start','Ao iniciar'],['end','Ao finalizar'],['both','Ao iniciar e ao finalizar']],s&&en?'both':en?'end':'start'):''}</div>`;}).join('')}</div>${hint(eM,'Marque ao menos um momento.')}</div>
   <div class="tk-fg"><span class="tk-lbl">Repetição</span>
    <div class="tk-chips" role="radiogroup">${TKRPT.map(r=>`<button type="button" class="tk-cp rd${f.repeat===r[0]?' on':''}" data-r="${r[0]}" role="radio" aria-checked="${f.repeat===r[0]}"><span class="bx">${ic('check',10)}</span>${r[1]}</button>`).join('')}</div>
    <p class="tk-note">${TKRPT.find(r=>r[0]===f.repeat)[2]}</p>
    ${f.repeat==='periodo'?`<div class="tk-g2 tk-dt"><div><label class="tk-lbl" for="tkd1">Início</label><input class="tk-in${eD&&!f.dStart?' er':''}" type="date" id="tkd1" value="${f.dStart}"></div><div><label class="tk-lbl" for="tkd2">Término</label><input class="tk-in${eD&&!f.dEnd?' er':''}" type="date" id="tkd2" value="${f.dEnd}"></div></div>`:''}</div>${hint(eD,'Informe início e término.')}`)}
  ${sec(3,'Para quem','As gôndolas onde a tarefa vale e os repositores que vão executar.',`
   <div class="tk-g2"><div class="tk-fg"><span class="tk-lbl">Gôndolas</span>${tkMulti('gond',TK.gond,f.gond,true,eG)}${hint(eG,'Selecione ao menos uma gôndola.')}</div>
    <div class="tk-fg"><span class="tk-lbl">Repositores</span>${tkMulti('rep',TK.rep,f.rep,false,eR)}${hint(eR,'Selecione ao menos um repositor.')}</div></div>`)}
  ${sec(4,'Como concluir','As regras que o repositor segue para dar a tarefa como feita.',`
   <div class="tk-list tk-two">${`<div class="tk-li">${tkTgl('tkob',f.obrig,'Tarefa obrigatória','O repositor precisa concluir para seguir. Desativada, ele pode pular.')}</div><div class="tk-li">${tkTgl('tkph',f.photo,'Exigir foto','O repositor envia uma foto como comprovante ao concluir.')}</div>`}</div>`)}
  <div class="tk-ft"><button type="button" class="btn" id="tkcancel">Cancelar</button><button type="button" class="btn pri" id="tksave">${f.id?'Salvar alterações':'Criar tarefa'}</button></div>
 </form></div>`;}
SUB['Nova tarefa']=tkForm;SUB['Editar tarefa']=tkForm;
function tkReForm(){$('ct').innerHTML=tkForm();const p=$('ct').querySelector('.tk-pp:not([hidden])');if(p&&p.getBoundingClientRect().bottom>innerHeight-8)p.classList.add('up');}
function tkFormWire(){
 $('ct').onkeydown=null;
 $('ct').oninput=e=>{const id=e.target.id;if(id==='tkt')fs.titulo=e.target.value;else if(id==='tko')fs.orient=e.target.value;else if(id==='tkd1')fs.dStart=e.target.value;else if(id==='tkd2')fs.dEnd=e.target.value;};
 $('ct').onchange=e=>{const t=e.target;
  if(t.id==='tkrp'){fs.repeat=t.value;tkReForm();return;}
  if(t.dataset&&t.dataset.pos){const c=TKCTX.find(x=>x.k===t.dataset.pos);c.m.forEach(x=>fs.moments.delete(x));if(t.value!=='end')fs.moments.add(c.m[0]);if(t.value!=='start')fs.moments.add(c.m[1]);}};
 $('ct').onclick=e=>{
  if(e.target.closest('#tksave')){tkSave();return;}
  if(e.target.closest('#tkcancel')){sub=null;render();return;}
  const cx=e.target.closest('[data-ctx]');if(cx){const c=TKCTX.find(x=>x.k===cx.dataset.ctx);if(c.m.some(x=>fs.moments.has(x)))c.m.forEach(x=>fs.moments.delete(x));else fs.moments.add(c.m[0]);fs.open=null;tkReForm();return;}
  const rr=e.target.closest('[data-r]');if(rr){fs.repeat=rr.dataset.r;fs.open=null;tkReForm();return;}
  if(e.target.closest('#tkob')){fs.obrig=!fs.obrig;tkReForm();return;}
  if(e.target.closest('#tkph')){fs.photo=!fs.photo;tkReForm();return;}
  const al=e.target.closest('[data-all]');if(al){const k=al.dataset.all,set=k==='gond'?fs.gond:fs.rep,items=k==='gond'?TK.gond:TK.rep;if(set.size>=items.length)set.clear();else items.forEach(i=>set.add(i));tkReForm();return;}
  const op=e.target.closest('[data-opt]');if(op){const set=op.dataset.opt==='gond'?fs.gond:fs.rep,v=op.dataset.v;set.has(v)?set.delete(v):set.add(v);tkReForm();return;}
  const ms=e.target.closest('[data-ms]');if(ms){fs.open=fs.open===ms.dataset.ms?null:ms.dataset.ms;tkReForm();return;}
  if(fs.open&&!e.target.closest('.tk-pp')&&!e.target.closest('select,input,textarea')){fs.open=null;tkReForm();}
 };}
SUBi['Nova tarefa']=tkFormWire;SUBi['Editar tarefa']=tkFormWire;
function tkNew(){fs=tkNewFs();sub='Nova tarefa';render();}
function tkEdit(id){const t=TKlist.find(x=>x.id===id);fs={id:t.id,titulo:t.title,orient:t.orient,moments:new Set(t.moments),repeat:t.repeat,obrig:t.obrig,photo:t.photo,gond:new Set(t.gond),rep:new Set(t.rep),dStart:t.dStart||'',dEnd:t.dEnd||'',open:null,err:false};sub='Editar tarefa';render();}
function tkSave(){const ok=fs.titulo.trim()&&fs.orient.trim()&&fs.moments.size&&fs.gond.size&&fs.rep.size&&(fs.repeat!=='periodo'||(fs.dStart&&fs.dEnd));
 if(!ok){fs.err=true;fs.open=null;tkReForm();const b=$('ct').querySelector('.er');if(b&&b.scrollIntoView)b.scrollIntoView({block:'center'});return;}
 const data={title:fs.titulo.trim(),orient:fs.orient.trim(),moments:[...fs.moments],repeat:fs.repeat,obrig:fs.obrig,photo:fs.photo,gond:[...fs.gond],rep:[...fs.rep],ativa:true,dStart:fs.dStart,dEnd:fs.dEnd};
 if(fs.id){Object.assign(TKlist.find(x=>x.id===fs.id),data);}else{data.id=tkSeq++;data.criada=tkHoje();TKlist.unshift(data);}
 sub=null;render();}
function tkDel(id){const t=TKlist.find(x=>x.id===id);const ov=document.createElement('div');ov.className='tk-ov';
 ov.innerHTML=`<div class="tk-lb" style="width:360px"><div style="font-weight:600;font-size:15px;color:#161a17;margin-bottom:6px">Excluir tarefa?</div><p style="font-size:12px;color:#2f3a35;margin-bottom:18px">"${tkEsc(t.title)}" será removida para todos os repositores. Esta ação não pode ser desfeita.</p><div style="display:flex;gap:10px"><button class="btn" id="tkno" style="flex:1;justify-content:center">Cancelar</button><button class="btn" id="tkyes" style="flex:1;justify-content:center;background:#c0392b;border-color:#c0392b;color:#fff">Excluir</button></div></div>`;
 document.body.appendChild(ov);ov.querySelector('#tkno').onclick=()=>ov.remove();
 ov.querySelector('#tkyes').onclick=()=>{TKlist=TKlist.filter(x=>x.id!==id);ov.remove();render();};
 ov.onclick=e=>{if(e.target===ov)ov.remove();};}
/* ---- Histórico de tarefas ---- */
const tkAgo=(n,h,m)=>{const d=new Date();d.setDate(d.getDate()-n);d.setHours(h,m,0,0);return d;};
const TKX=[
 ['Limpar o chão do estoque','Eduardo','Center X · Separação',[0,8,12],1],['Checar a temperatura da geladeira','Marcos','IPOG 2º · Reposição',[0,9,40],1],
 ['Conferir validade dos produtos','Marcos','Center X · Reposição',[0,9,55],0],['Registrar a gôndola organizada','Ana','Center X · Reposição',[0,10,30],1],
 ['Repor guardanapos na copa','Eduardo','Pacto · Home',null,0],['Checar a temperatura da geladeira','João','Casa · Reposição',null,0],
 ['Limpar o chão do estoque','Ana','Pacto · Separação',[1,8,5],1],['Conferir validade dos produtos','Marcos','IPOG 2º · Reposição',[1,10,20],0],
 ['Registrar a gôndola organizada','Ana','Tencel · Reposição',[1,15,2],1],['Limpar o chão do estoque','Marcos','Center X · Separação',[2,7,58],1],
 ['Checar a temperatura da geladeira','João','Vittá · Reposição',[3,11,14],1],['Conferir validade dos produtos','Eduardo','ReGra · Reposição',[5,9,31],0],
 ['Limpar o chão do estoque','Eduardo','Casa · Separação',[9,8,20],1],['Registrar a gôndola organizada','Ana','Carpal · Reposição',[16,14,45],1],
 ['Checar a temperatura da geladeira','Marcos','Pontua · Reposição',[24,10,3],1],['Limpar o chão do estoque','Ana','Rede JS · Separação',[38,8,10],1]
].map(x=>({task:x[0],rep:x[1],where:x[2],at:x[3]?tkAgo(...x[3]):null,status:x[3]?'done':'pending',photo:!!x[4]}));
const tkD0=n=>{const d=new Date();d.setDate(d.getDate()-n);d.setHours(0,0,0,0);return d;},tkD1=n=>{const d=tkD0(n);d.setHours(23,59,59,999);return d;};
const TKPR={h:['Hoje',()=>[tkD0(0),tkD1(0)]],o:['Ontem',()=>[tkD0(1),tkD1(1)]],'7':['Últimos 7 dias',()=>[tkD0(6),tkD1(0)]],'30':['Últimos 30 dias',()=>[tkD0(29),tkD1(0)]],
 m:['Este mês',()=>{const a=tkD0(0);a.setDate(1);return [a,tkD1(0)];}],p:['Mês passado',()=>{const a=tkD0(0);a.setDate(1);a.setMonth(a.getMonth()-1);const b=tkD0(0);b.setDate(0);b.setHours(23,59,59,999);return [a,b];}],c:['Personalizado',null]};
const TKPK=['h','o','7','30','m','p','c'];
let tkx={q:'',rep:'',st:'',per:'7',cu:[tkD0(6),tkD1(0)],pg:0};
const tkxHasF=()=>!!(tkx.q||(tkx.rep&&!matchMedia('(max-width:860px)').matches)||tkx.st||tkx.per!=='7');
const tkxRange=()=>tkx.per==='c'?tkx.cu:TKPR[tkx.per][1]();
const tkFm=d=>d.getDate()+' '+tkMes[d.getMonth()];
const tkIso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function tkxPerLabel(){if(tkx.per!=='c')return TKPR[tkx.per][0];const r=tkx.cu,a=tkFm(r[0]),b=tkFm(r[1]);return a===b?a:a+' – '+b;}
function tkxKp(){const l=tkxFiltered(),d=l.filter(e=>e.status==='done');if(matchMedia('(max-width:860px)').matches){const c=d.length;return `<div class="m-tk"><span class="m-tkt">Suas tarefas, ${tkxPerLabel().toLowerCase()}</span><div class="m-tkn"><div><b>${c}</b><span>${c===1?'tarefa concluída':'tarefas concluídas'}</span></div></div></div>`}return hsKp([['Registros',vdN(l.length)],['Concluídas',vdN(d.length)],['Pendentes',vdN(l.length-d.length)],['Com foto',vdN(l.filter(e=>e.photo).length)]])}
function tkxFiltered(){const r=tkxRange();return TKX.filter(e=>{
 if(tkx.q){const q=tkx.q.toLowerCase();if(!(e.task.toLowerCase().includes(q)||e.rep.toLowerCase().includes(q)))return false;}
 if(tkx.rep&&e.rep!==tkx.rep)return false;
 if(tkx.st&&e.status!==tkx.st)return false;
 if(e.at&&(e.at<r[0]||e.at>r[1]))return false;return true;});}
function tkxCardHTML(){const all=tkxFiltered(),np=Math.max(1,Math.ceil(all.length/TKPS));tkx.pg=Math.min(tkx.pg||0,np-1);const o=tkx.pg*TKPS,rows=all.slice(o,o+TKPS);
 return `<div class="tw"><table>
   <thead><tr><th>Tarefa</th><th>Repositor</th><th>Gôndola</th><th>Momento</th><th>Concluída em</th><th>Status</th><th class="hs-ac"></th></tr></thead>
   <tbody>${rows.length?rows.map((e,i)=>`<tr>
  <td style="font-weight:600">${tkEsc(e.task)}</td>
  <td class="mu">${tkEsc(e.rep)}</td>
  <td class="mu">${tkEsc(e.where.split(' · ')[0])}</td><td class="mu">${tkEsc(e.where.split(' · ')[1]||'')}</td>
  <td class="mu">${e.at?`${tkFm(e.at)}, ${String(e.at.getHours()).padStart(2,'0')}:${String(e.at.getMinutes()).padStart(2,'0')}`:'Aguardando'}</td>
  <td>${e.status==='done'?'<span class="tk-badge">Concluída</span>':'<span class="tk-mut" style="cursor:default">Pendente</span>'}</td>
  <td class="hs-ac"><button class="gs-ib hs-eye" data-ph="${o+i}" aria-label="Ver tarefa" title="Ver tarefa">${ic('eye',16)}</button></td>
 </tr>`).join(''):`<tr><td colspan="7" style="text-align:center;color:#505d57;padding:36px">Nenhum registro encontrado com esses filtros.</td></tr>`}</tbody>
  </table></div>${tkPgn(tkx.pg,all.length,'registros')}`;}
function tkxPerHTML(){const r=tkxRange();return `<div id="hxpl">${TKPK.map(k=>`<button data-k="${k}"${k===tkx.per?' class="on"':''}>${TKPR[k][0]}${k===tkx.per?ic('check',14):''}</button>`).join('')}</div><div class="cu" id="hxcu"${tkx.per==='c'?'':' hidden'}><label>De<input type="date" id="hxd1" value="${tkIso(r[0])}"></label><label>Até<input type="date" id="hxd2" value="${tkIso(r[1])}"></label><button class="ap" id="hxap">Aplicar</button></div>`;}
PG['Hist. tarefas']=()=>{if(matchMedia('(max-width:860px)').matches)tkx.rep=TK.rep[0];else if(tkx.rep===TK.rep[0]&&window.tkxAuto)tkx.rep='';window.tkxAuto=matchMedia('(max-width:860px)').matches;return `<div class="ix tk hs"><div id="hxk">${tkxKp()}</div>
  <div class="flt">
   <label class="srch tk-grow">${ic('search',16)}<input id="hxq" placeholder="${matchMedia('(max-width:860px)').matches?'Buscar tarefa':'Buscar por tarefa ou repositor'}" value="${tkEsc(tkx.q)}"></label>
   <div class="fc m-hide"><span>Repositor</span><select id="hxr"><option value="">Todos</option>${TK.rep.map(r=>`<option${tkx.rep===r?' selected':''}>${r}</option>`).join('')}</select>${ic('down',14)}</div>
   <div class="fc"><span>Status</span><select id="hxs"><option value="">Todos</option><option value="done"${tkx.st==='done'?' selected':''}>Concluídas</option><option value="pending"${tkx.st==='pending'?' selected':''}>Pendentes</option></select>${ic('down',14)}</div>
   ${matchMedia('(max-width:860px)').matches?`<div class="fc"><span>Período</span><select id="hxper">${TKPK.filter(k=>k!=='c').map(k=>`<option value="${k}"${k===tkx.per?' selected':''}>${TKPR[k][0]}</option>`).join('')}</select>${ic('down',14)}</div>`:`<div class="dd"><button class="fb" id="hxfb" aria-haspopup="true"><span>Período</span><b id="hxpv">${tkxPerLabel()}</b>${ic('down',14)}</button><div class="pp" id="hxpp" hidden>${tkxPerHTML()}</div></div>`}
   <button class="tk-clear" id="hxclr"${tkxHasF()?'':' hidden'}>Limpar filtros</button>
  </div>
  <div class="cd tk-tbl" id="hxcard">${tkxCardHTML()}</div>
 </div>`};
PGi['Hist. tarefas']=()=>{
 const g=i=>document.getElementById(i);
 const upd=()=>{g('hxcard').innerHTML=tkxCardHTML();g('hxk').innerHTML=tkxKp();g('hxclr').hidden=!tkxHasF();if(g('hxpv'))g('hxpv').textContent=tkxPerLabel();};
 const close=()=>{if(!g('hxpp'))return;g('hxpp').hidden=true;g('hxfb').classList.remove('open');};
 $('ct').onkeydown=null;
 $('ct').oninput=e=>{if(e.target.id==='hxq'){tkx.q=e.target.value;tkx.pg=0;upd();}};
 $('ct').onchange=e=>{if(e.target.id==='hxper')tkx.per=e.target.value;else if(e.target.id==='hxr')tkx.rep=e.target.value;else if(e.target.id==='hxs')tkx.st=e.target.value;else return;tkx.pg=0;upd();};
 $('ct').onclick=e=>{const t=e.target;
  if(t.closest('#hxfb')){const was=!g('hxpp').hidden;g('hxpp').hidden=was;g('hxfb').classList.toggle('open',!was);return;}
  const k=t.closest('#hxpl button');if(k){tkx.per=k.dataset.k;tkx.pg=0;g('hxpp').innerHTML=tkxPerHTML();upd();if(tkx.per!=='c')close();return;}
  if(t.closest('#hxap')){const a=new Date(g('hxd1').value+'T00:00'),b=new Date(g('hxd2').value+'T23:59:59');if(!isNaN(a)&&!isNaN(b)){tkx.cu=a<=b?[a,b]:[new Date(g('hxd2').value+'T00:00'),new Date(g('hxd1').value+'T23:59:59')];tkx.pg=0;upd();close();}return;}
  if(t.closest('#hxpp'))return;
  if(g('hxpp')&&!g('hxpp').hidden)close();
  if(t.closest('#hxclr')){tkx={q:'',rep:'',st:'',per:'7',cu:[tkD0(6),tkD1(0)],pg:0};render();return;}
  const pg=t.closest('[data-pg]');if(pg){tkx.pg+=pg.dataset.pg==='next'?1:-1;upd();return;}
  const ph=t.closest('[data-ph]');if(ph){tkxLB(tkxFiltered()[+ph.dataset.ph]);return;}
 };};
function tkxLB(e){const ov=document.createElement('div');ov.className='tk-ov';
 ov.innerHTML=`<div class="tk-lb"><div class="tk-img"></div><div class="tk-cap"><b>${tkEsc(e.task)}</b><span>${tkEsc(e.rep)} · ${tkEsc(e.where)} · ${tkFm(e.at)}, ${String(e.at.getHours()).padStart(2,'0')}:${String(e.at.getMinutes()).padStart(2,'0')}</span></div><button class="btn" id="lbx" style="width:100%;justify-content:center;margin-top:14px">Fechar</button></div>`;
 document.body.appendChild(ov);ov.querySelector('#lbx').onclick=()=>ov.remove();ov.onclick=ev=>{if(ev.target===ov)ov.remove();};}
