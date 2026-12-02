/* ===== Usuários ===== */
const UTP={g:'Gestor',r:'Repositor',f:'Financeiro'};
let US=[['Eduardo Peixoto','eduardo@getsnack.com.br','r',1],['Jair Gestor','jairneto@discente.ufg.br','g',1],['Jair Repositor','jair_1neto@hotmail.com','r',1],['joaopedrodebritotome','joaopedrodebritotome@discente.ufg.br','g',1],['Kayky','kaykycorrea190@gmail.com','r',1],['Leticia','leticia@getsnack.com.br','f',1],['Pedro Peixoto','pedro+gestor@getsnack.com.br','g',1],['Pedro Repositor','pedro+repositor@getsnack.com.br','g',1],['Rayane (Repositor)','rayane.araujo@gmail.com','r',1],['Rayane Araujo','rayane.araujo@discente.ufg.br','g',1,1],['Marco Aurélio Peixoto','marco+gestor@getsnack.com.br','r',0],['Marco Repositor','marco+repositor@getsnack.com.br','g',0],['Pablo','rochapablo022@gmail.com','r',0]].map((u,i)=>({id:i+1,n:u[0],e:u[1],t:u[2],on:!!u[3],me:!!u[4]}));
const us={q:'',st:'',pg:0};
const usIni=n=>{const w=n.replace(/\(.*?\)/g,'').trim().split(/\s+/);return ((w[0]||'')[0]+((w.length>1?w[w.length-1]:'')[0]||'')).toUpperCase()};
const usList=()=>US.filter(u=>(!us.st||(us.st==='a'?u.on:!u.on))&&(!us.q||(u.n+' '+u.e).toLowerCase().includes(us.q.toLowerCase()))).sort((a,b)=>(b.on-a.on)||a.n.localeCompare(b.n,'pt-BR'));
function usRows(){const l=usList(),np=Math.max(1,Math.ceil(l.length/TKPS));us.pg=Math.min(us.pg,np-1);const rows=l.slice(us.pg*TKPS,us.pg*TKPS+TKPS);
 return `<div class="tw"><table><thead><tr><th class="us-th">Usuário</th><th>E-mail</th><th>Tipo</th><th>Status</th><th class="us-acth">Ações</th></tr></thead><tbody>${rows.length?rows.map(u=>`<tr class="${u.on?'':'us-off'}"><td><div class="us-u"><span class="us-av">${usIni(u.n)}</span><b>${tkEsc(u.n)}${u.me?' <em>(você)</em>':''}</b></div></td><td class="mu">${tkEsc(u.e)}</td>
 <td><span class="us-tp us-${u.t}">${UTP[u.t]}</span></td><td><span class="us-st${u.on?' on':''}">${u.on?'Ativo':'Inativo'}</span></td>
 <td class="us-acth"><div class="us-ac"><button class="gs-ib" data-ued="${u.id}" aria-label="Editar ${tkEsc(u.n)}" title="Editar">${ic('edit',16)}</button>${u.me?'':u.on?`<button class="gs-ib us-dis" data-uof="${u.id}" aria-label="Desativar ${tkEsc(u.n)}" title="Desativar">${ic('power',16)}</button>`:`<button class="gs-ib us-act" data-uon="${u.id}" aria-label="Ativar ${tkEsc(u.n)}" title="Ativar">${ic('power',16)}</button>`}</div></td></tr>`).join(''):`<tr><td colspan="5" class="hs-em">Nenhum usuário encontrado.</td></tr>`}</tbody></table></div>${tkPgn(us.pg,l.length,'usuários')}`}
PG['Usuários']=()=>`<div class="ix tk hs us"><div class="flt"><label class="srch tk-grow">${ic('search',16)}<input id="usq" placeholder="Pesquise por nome ou e-mail" value="${tkEsc(us.q)}" aria-label="Pesquisar usuário"></label>
 <div class="fc"><span>Status</span><select id="usst"><option value="">Todos</option><option value="a"${us.st==='a'?' selected':''}>Ativos</option><option value="i"${us.st==='i'?' selected':''}>Inativos</option></select>${ic('down',14)}</div></div>
 <div class="cd tk-tbl" id="uscard">${usRows()}</div></div>`;
PGi['Usuários']=()=>{const ct=$('ct'),upd=()=>{$('uscard').innerHTML=usRows()};ct.onkeydown=null;
 ct.oninput=e=>{if(e.target.id==='usq'){us.q=e.target.value;us.pg=0;upd()}};
 ct.onchange=e=>{if(e.target.id==='usst'){us.st=e.target.value;us.pg=0;upd()}};
 ct.onclick=e=>{const q=s=>e.target.closest(s);
  if(q('#usnew')){usForm();return}
  const ed=q('[data-ued]');if(ed){usForm(US.find(u=>u.id==ed.dataset.ued));return}
  const of=q('[data-uof]');if(of){const u=US.find(x=>x.id==of.dataset.uof);gsConfirm({title:'Desativar usuário?',text:`${tkEsc(u.n)} perde o acesso ao sistema até ser ativado de novo.`,ok:'Desativar',danger:true,icon:'',onOk:()=>{u.on=false;upd();gsToast('Usuário desativado',{undo:()=>{u.on=true;upd()}})}});return}
  const on=q('[data-uon]');if(on){const u=US.find(x=>x.id==on.dataset.uon);u.on=true;upd();gsToast('Usuário ativado');return}
  const pg=q('[data-pg]');if(pg&&!pg.disabled){us.pg+=pg.dataset.pg==='next'?1:-1;upd()}}};
function usForm(u){const ed=!!u,tp=u?u.t:'';
 opModal(`${gmHd(ed?'Editar usuário':'Cadastrar usuário',ed?'Altere as informações do usuário selecionado.':'Adicione um novo usuário à equipe.')}
 <div class="gm-bd"><div class="gs-field"><label class="gs-label" for="usn">Nome completo <i class="gs-req">*</i></label><input class="gs-input" id="usn" placeholder="Ex.: João Silva Costa" value="${ed?tkEsc(u.n):''}" autocomplete="off"><span class="gs-error" hidden>Informe o nome completo.</span></div>
 ${ed?`<div class="gs-field"><label class="gs-label" for="use">E-mail</label><input class="gs-input" id="use" value="${tkEsc(u.e)}" disabled><span class="gs-help">O e-mail não pode ser alterado.</span></div>`:
 `<div class="gm-2"><div class="gs-field"><label class="gs-label" for="use">E-mail <i class="gs-req">*</i></label><input class="gs-input" id="use" type="email" placeholder="Ex.: joao.silva@gmail.com" autocomplete="off"><span class="gs-error" hidden>Informe um e-mail válido.</span></div>
 <div class="gs-field"><label class="gs-label" for="usp">Senha <i class="gs-req">*</i></label><div class="us-pw"><input class="gs-input" id="usp" type="password" placeholder="Senha de acesso inicial" autocomplete="new-password"><button type="button" class="us-eye" data-ueye aria-label="Mostrar senha">${ic('eye',16)}</button></div><span class="gs-error" hidden>Mínimo de 8 caracteres.</span></div></div>
 <span class="gs-help us-hint">A senha precisa ter no mínimo 8 caracteres. Passe para o usuário trocar no primeiro acesso.</span>`}
 <div class="gs-field"><span class="gs-label">Tipo de usuário <i class="gs-req">*</i></span><div class="tk-chips" role="radiogroup" aria-label="Tipo de usuário">${Object.entries(UTP).map(([k,l])=>`<button type="button" class="tk-cp rd${tp===k?' on is-on':''}" data-tp="${k}" role="radio" aria-checked="${tp===k}"><span class="bx">${ic('check',10)}</span>${l}</button>`).join('')}</div><span class="gs-error" hidden data-tperr>Escolha o tipo de usuário.</span></div></div>
 <div class="gm-ft"><button type="button" class="gs-btn" data-c>Cancelar</button><button class="gs-btn gs-btn--primary">${ed?'Salvar alterações':ic('plus',16)+'Cadastrar usuário'}</button></div>`,ov=>{
  const f=id=>ov.querySelector(id),err=(el,b)=>{const e=el.closest('.gs-field').querySelector('.gs-error');if(e)e.hidden=!b;el.classList.toggle('is-invalid',b);b?el.setAttribute('aria-invalid','true'):el.removeAttribute('aria-invalid')};
  const n=f('#usn'),t=f('[data-tp].is-on');let ok=true;
  err(n,!n.value.trim());if(!n.value.trim())ok=false;
  if(!ed){const e=f('#use'),p=f('#usp'),ve=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.value.trim()),vp=p.value.length>=8;err(e,!ve);err(p,!vp);if(!ve||!vp)ok=false;
   if(ve&&US.some(x=>x.e.toLowerCase()===e.value.trim().toLowerCase())){const m=e.closest('.gs-field').querySelector('.gs-error');m.textContent='Já existe um usuário com este e-mail.';m.hidden=false;ok=false}}
  f('[data-tperr]').hidden=!!t;if(!t)ok=false;
  if(!ok)return false;
  if(ed){u.n=n.value.trim();u.t=t.dataset.tp;gsToast('Alterações salvas')}else{US.push({id:Math.max(...US.map(x=>x.id))+1,n:n.value.trim(),e:f('#use').value.trim(),t:t.dataset.tp,on:true});gsToast('Usuário cadastrado')}
  $('uscard').innerHTML=usRows()});
 const ov=document.querySelector('.gs-overlay:last-of-type'),eye=ov&&ov.querySelector('[data-ueye]');if(ov){ov.addEventListener('input',e=>{const fd=e.target.closest('.gs-field');if(fd){const er=fd.querySelector('.gs-error');if(er)er.hidden=true;e.target.removeAttribute('aria-invalid')}});ov.addEventListener('click',e=>{if(e.target.closest('[data-tp]'))ov.querySelector('[data-tperr]').hidden=true})}if(eye)eye.onclick=()=>{const p=ov.querySelector('#usp'),sh=p.type==='password';p.type=sh?'text':'password';eye.setAttribute('aria-label',sh?'Ocultar senha':'Mostrar senha');eye.classList.toggle('on',sh)}}
PA['Usuários']=()=>`<button class="btn pri" id="usnew">${ic('plus',16)}Novo usuário</button>`;

PA['Tarefas']=()=>`<button class="btn pri" id="tknew">${ic('plus',16)}Nova tarefa</button>`;
PA['Vendas']=()=>`<div class="flt ph-flt"><div class="dd vd-exp"><button class="fb" data-vdd="x">${ic('download',14)}<b>Exportar</b>${ic('down',14)}</button><div class="pp vd-xpp" hidden data-vpp="x"><p>${vdN(vdBase().length)} transações<br><span>${tkEsc(vd.g)}, ${vdFmt(vdRange()[0])} a ${vdFmt(vdRange()[1])}/${vdRange()[1].getFullYear()}</span></p><button data-vxp="CSV">Planilha (CSV)</button><button data-vxp="PDF">Relatório para imprimir (PDF)</button></div></div></div>`;
PA['Conciliação']=()=>`<div class="flt ph-flt"><div class="dd cc-pdf"><button class="fb" data-cpdf>${ic('download',14)}<b>Relatório de desvios</b></button><div class="pp cc-msg" hidden data-vpp="pdf"><b>Selecione uma gôndola</b><span>O relatório de desvios é gerado por gôndola.</span><button class="ap" data-cpick>Escolher gôndola</button></div></div></div>`;
PA['Relatório de vendas']=PA['Relatório de desvios']=()=>`<button class="btn pri" data-rprint>${ic('download',16)}Exportar PDF</button>`;
PDS['Relatório de vendas']=()=>`${tkEsc(vd.g)}, ${rpRange(vdRange()).txt}`;
PDS['Relatório de desvios']=()=>{const per=cc.per,r=per==='m'?(()=>{const a=vdD0(0);a.setDate(1);return [a,new Date()]})():[vdD0(+per-1),new Date()];return `${tkEsc(cc.g)}, ${rpRange(r).txt}`};
