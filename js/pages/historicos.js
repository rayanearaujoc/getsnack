/* ===== Históricos ===== */
const HMAP={'ReGra':'LswWbCDwQgcWF63M7','Pacto':'Ca7StoAx4FdbUs6KA','IPOG 2º':'Z1Hw9otjrEfmWiht9','IPOG 4º':'Z1Hw9otjrEfmWiht9','Carpal':'QXRymkiVobgMpC9p7','Tratortem':'9Y13gENZtRVc4QWa6','Rede JS':'otkfeUiz4V28Hebf9','Vittá':'iqo5PAY2TUGoee5s7','Center X':'M3wjt6aK8HeXpTv16','URBS Aluga':'6beNsP7rLPpXywVo9'};
const hD=(m,d,h,mi)=>new Date(2026,m-1,d,h,mi);
const hHr=d=>`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
const hDT=d=>`${tkFm(d)}, ${hHr(d)}`;
const hDTf=d=>`${d.toLocaleDateString('pt-BR')} às ${hHr(d)}`;
const HPOOL=[...new Map([...RRP.map(p=>[p[0],p[1]]),...CPR.map(p=>[p[0],+(p[2]*.55).toFixed(2)])]).entries()];
/* Reposições (sessões) */
const HRP=(()=>{const real=[['ReGra',74,237,hD(11,30,15,20)],['Pacto',1,12,hD(11,30,11,55)],['Pacto',71,263,hD(11,30,11,28)],['IPOG 2º',90,258,hD(11,27,13,55)],['Carpal',96,259,hD(11,27,10,40)],['Tratortem',98,320,hD(11,26,15,24)],['ReGra',86,289,hD(11,24,10,37)],['Rede JS',56,156,hD(11,23,10,14)],['Vittá',61,192,hD(11,19,12,29)],['Center X',48,157,hD(11,19,11,46)],['Tratortem',132,353,hD(11,18,15,27)],['ReGra',119,283,hD(11,17,15,50)],['Pacto',160,365,hD(11,17,11,35)],['IPOG 4º',23,145,hD(11,16,16,7)],['IPOG 2º',40,151,hD(11,16,15,37)],['URBS Aluga',82,280,hD(11,16,11,4)],['Tratortem',51,119,hD(11,13,11,29)],['ReGra',82,211,hD(11,11,12,0)],['Pacto',59,193,hD(11,10,14,44)],['IPOG 2º',20,130,hD(11,10,11,48)]];
 const R=ccRnd(4242);let d=hD(11,9,15,0);for(let i=0;i<28;i++){d=new Date(d.getTime()-(1+Math.floor(R()*3))*864e5);d.setHours(9+Math.floor(R()*7),Math.floor(R()*60));const n=20+Math.floor(R()*90);real.push([RRG[Math.floor(R()*RRG.length)],n,n*2+Math.floor(R()*n),new Date(d)])}
 return real.map((s,i)=>{const R=ccRnd(i*331+17),pool=HPOOL.map(p=>[p,R()]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);let it;
  if(s[1]===1)it=[{n:'Pepsi Black 350ml',q:12}];else{const n=Math.min(s[1],pool.length);it=pool.slice(0,n).map(p=>({n:p[0],q:1}));for(let k=n;k<s[2];k++)it[Math.floor(R()*n)].q++;it.sort((a,b)=>a.n.localeCompare(b.n,'pt-BR'))}
  const np=R()<.55?0:1+Math.floor(R()*4);
  return {id:i,g:s[0],np:it.length,un:s[2],at:s[3],by:'Kayky',cod:Math.floor(R()*0xffffffff).toString(16).toUpperCase().padStart(8,'0'),it,np2:np}})})();
/* Remoções */
const HRM=[['Pringles Queijo 109g','Inventário (CD)',hD(10,30,14,47),'Erro de lançamento','x','Pedro Repositor',2],['Ruffles Cebola e Salsa 76g','IPOG 4º',hD(8,6,16,31),'Vencido / validade','d','',1],['Amendoim Mendorato 24g','IPOG 4º',hD(8,6,16,29),'Vencido / validade','d','',2],['Charge Nestlé 40g','IPOG 4º',hD(8,6,16,28),'Vencido / validade','d','',2],['Lacta Oreo 20g','IPOG 2º',hD(8,5,17,57),'Vencido / validade','d','',3],['Charge Nestlé 40g','IPOG 2º',hD(8,5,17,57),'Vencido / validade','d','',2],['Belive Queijo 35g','URBS Aluga',hD(8,4,19,51),'Vencido / validade','d','',1],['Ruffles Original 68g','URBS Aluga',hD(8,4,19,51),'Vencido / validade','d','',1],['Lacta Oreo 20g','URBS Aluga',hD(8,4,19,49),'Vencido / validade','d','',4],['Lays Queijo Camembert 62g','URBS Aluga',hD(8,4,19,49),'Vencido / validade','d','',1],['Sprite Sem Açucar 350ml','Tencel',hD(7,28,18,14),'Vencido / validade','d','',1],['Doritos QJ Nacho 32g','Tencel',hD(7,28,16,49),'Vencido / validade','d','',1],['Ruffles Original 33g','Tencel',hD(7,28,16,49),'Vencido / validade','d','',2],['Batata Ruffles Cebola e Salsa 32g','Tencel',hD(7,28,16,48),'Vencido / validade','d','',1],['Danix Choco Choco 130g','Tencel',hD(7,28,16,48),'Vencido / validade','d','',1],['Ruffles Original 33g','Rede JS',hD(7,24,11,30),'Vencido / validade','d','',1],['Ruffles Original 33g','Center X',hD(7,24,11,29),'Vencido / validade','d','',1],['Ruffles Original 33g','Vittá',hD(7,23,14,42),'Vencido / validade','d','',1],['Ruffles Original 33g','Vittá',hD(7,23,14,42),'Vencido / validade','d','',5],['Ruffles Original 33g','Center X',hD(7,22,20,52),'Vencido / validade','d','',3]].map(r=>({n:r[0],loc:r[1],at:r[2],mot:r[3],tp:r[4],by:r[5],q:r[6]}));
/* Perdas */
const HPD=(()=>{const at=hD(11,30,15,20),l=[['Bauducco Choco Biscuit Branco Netflix 80g',2,1,1,0],['Trento Massimo Duo 25g',3,0,5,2],['Wafer Rancheiro Limão 78g',4,2,6,2],['Nutrata Havanna Zeron 40g',0,0,4,3],['Snickers Branco 42g',4,0,4,1],['Doritos Qj Nacho 37g',5,4,1,0],['Wafer Chocolate Itamaraty 80g',3,0,1,0],['Doritos Qj Nacho 75g',2,1,1,0],['Trento Speciale Avelã e Pistache 26g',2,0,2,0],['Cheetos Crunchy Super Cheddar 48g',5,0,5,3],['Trento Massimo Nuts 25g',3,3,5,0],['Protein Crisp Cookies and Cream 45g',2,0,1,0],['Nutrata Nestlé Charge 45g',2,0,1,0],['Passatempo Original 130g',27,24,3,0],['Cheetos Onda Requeijão 40g',5,3,2,0],['Bolinho Bauducco Baunilha 40g',16,0,16,3],['Halls Uva Verde 28g',2,0,1,0],['Paçoca DaColônia Rolha',20,0,20,0],['Biscoito Mini Oreo 35g',2,0,2,1],['Mentos Fruit 37,5g',16,15,1,0]].map(r=>({n:r[0],g:'ReGra',rep:r[1],vd:r[2],esp:r[3],enc:r[4],at,real:true}));
 HRP.slice(1).forEach((s,i)=>{if(s.id===1)return;const R=ccRnd(i*577+9),k=1+Math.floor(R()*8);for(let j=0;j<k;j++){const p=s.it[Math.floor(R()*s.it.length)],d=R()<.6?1+Math.floor(R()*2):R()<.7?3+Math.floor(R()*3):6+Math.floor(R()*12),rep=Math.floor(R()*12)+d,vd=Math.floor(R()*rep*.6),esp=Math.max(d,rep-vd),enc=esp-d;l.push({n:p.n,g:s.g,rep,vd,esp,enc,at:s.at,real:s.at>=hD(10,1,0,0)})}});return l})();
/* Estado e componentes comuns */
const HPK=['all','h','7','30','m','p','c'];
const hsNew=x=>Object.assign({per:'all',cu:[tkD0(6),tkD1(0)],pg:0},x);
const HS={rp:hsNew({g:''}),rm:hsNew({g:''}),pd:hsNew({g:'',q:'',m:''})};
const hsIn=(s,d)=>{if(s.per==='all')return true;const r=s.per==='c'?s.cu:TKPR[s.per][1]();return d>=r[0]&&d<=r[1]};
const hsPl=k=>k==='all'?'Todo o período':TKPR[k][0];
const hsLbl=s=>{if(s.per!=='c')return hsPl(s.per);const a=tkFm(s.cu[0]),b=tkFm(s.cu[1]);return a===b?a:a+' a '+b};
const hsPer=s=>matchMedia('(max-width:860px)').matches?hsSel('Período','per',HPK.filter(k=>k!=='c').map(k=>[k,hsPl(k)]),s.per==='c'?'all':s.per):`<div class="dd"><button class="fb" data-hdd aria-haspopup="true"><span>Período</span><b>${hsLbl(s)}</b>${ic('down',14)}</button><div class="pp" hidden data-hpp>${HPK.filter(k=>k!=='c'||!matchMedia('(max-width:860px)').matches).map(k=>`<button data-hper="${k}"${k===s.per?' class="on"':''}>${hsPl(k)}${k===s.per?ic('check',14):''}</button>`).join('')}<div class="cu"${s.per==='c'?'':' hidden'} data-hcu><label>De<input type="date" data-hd1 value="${tkIso(s.cu[0])}"></label><label>Até<input type="date" data-hd2 value="${tkIso(s.cu[1])}"></label><button class="ap" data-hap>Aplicar</button></div></div></div>`;
const hsSel=(l,k,o,v)=>`<div class="fc"><span>${l}</span><select data-hsel="${k}">${o.map(x=>`<option value="${x[0]}"${x[0]===v?' selected':''}>${x[1]}</option>`).join('')}</select>${ic('down',14)}</div>`;
const hsGo=v=>[['','Todas']].concat(RRG.map(g=>[g,g]));
const hsDirty=(s,def)=>Object.keys(def).some(k=>s[k]!==def[k]);
const hsClr=(s,def)=>`<button class="tk-clear" data-hclr${hsDirty(s,def)?'':' hidden'}>Limpar filtros</button>`;
const HKI={'Sessões':'hist','Unidades repostas':'box','Registros':'files','Unidades removidas':'trash','Ocorrências':'alert','Unidades desviadas':'alert','Produtos':'box','Gôndolas':'grid','Concluídas':'check','Pendentes':'fclock','Com foto':'frame'};
const hsKp=k=>`<div class="tk-kpis hs-kp">${k.map(x=>`<div class="tk-kpi${x[2]?' neg':''}"><span class="tk-kic">${ic(HKI[x[0]]||'tasks',18)}</span><div><small>${x[0]}</small><b>${x[1]}</b></div></div>`).join('')}</div>`;
const hsTbl=(head,rows,total,pg,word,empty)=>`<div class="cd tk-tbl"><div class="tw"><table><thead><tr>${head.map(h=>`<th${h[1]?` class="${h[1]}"`:''}>${h[0]}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.join(''):`<tr><td colspan="${head.length}" class="hs-em">${empty}</td></tr>`}</tbody></table></div>${tkPgn(pg,total,word)}</div>`;
const hsPage=(l,s)=>{const np=Math.max(1,Math.ceil(l.length/TKPS));s.pg=Math.min(s.pg,np-1);return l.slice(s.pg*TKPS,s.pg*TKPS+TKPS)};
function hsWire(s,def,extra){const ct=$('ct');ct.onkeydown=null;ct.oninput=null;
 ct.onchange=e=>{const k=e.target.dataset.hsel;if(k){s[k]=e.target.value;s.pg=0;render()}};
 ct.onclick=e=>{const q=x=>e.target.closest(x),pp=ct.querySelector('[data-hpp]'),fb=ct.querySelector('[data-hdd]');
  if(q('[data-hdd]')){const v=pp.hidden;pp.hidden=!v;fb.classList.toggle('open',v);return}
  const p=q('[data-hper]');if(p){if(p.dataset.hper==='c'){ct.querySelectorAll('[data-hper]').forEach(b=>{const on=b===p;b.classList.toggle('on',on);b.innerHTML=b.textContent+(on?ic('check',14):'')});ct.querySelector('[data-hcu]').hidden=false;return}s.per=p.dataset.hper;s.pg=0;render();return}
  if(q('[data-hap]')){const a=new Date(ct.querySelector('[data-hd1]').value+'T00:00'),b=new Date(ct.querySelector('[data-hd2]').value+'T23:59:59');if(!isNaN(a)&&!isNaN(b)){s.cu=a<=b?[a,b]:[new Date(b.getTime()-86399e3),new Date(a.getTime()+86399e3)];s.per='c';s.pg=0;render()}return}
  if(q('[data-hpp]'))return;if(pp&&!pp.hidden){pp.hidden=true;fb.classList.remove('open')}
  if(q('[data-hclr]')){Object.assign(s,def,{pg:0});render();return}
  const pg=q('[data-pg]');if(pg&&!pg.disabled){s.pg+=pg.dataset.pg==='next'?1:-1;render();$('ct').scrollTop=0;return}
  if(extra)extra(q)}}
const hsModal=(t,d,body)=>{const ov=document.createElement('div');ov.className='gs-overlay gs';ov.innerHTML=`<div class="gs-modal gm hs-md" role="dialog" aria-modal="true">${gmHd(t,d)}<div class="gm-sc">${body}</div></div>`;document.body.appendChild(ov);
 const close=()=>{ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 ov.onclick=e=>{if(e.target===ov||e.target.closest('.gs-modal__x'))close()};const md=ov.querySelector('.gs-modal');md.tabIndex=-1;md.style.outline='none';md.focus();return {ov,close}};
const hsKv=rows=>`<dl class="hs-dl">${rows.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
const pTh=()=>'';
const hsEye=(a,l)=>`<button class="gs-ib hs-eye" ${a} aria-label="${l}" title="${l}">${ic('eye',16)}</button>`;
/* Hist. reposição */
const HRPdef={g:'',per:'all'};
const hrpList=()=>HRP.filter(s=>(!HS.rp.g||s.g===HS.rp.g)&&hsIn(HS.rp,s.at));
PG['Hist. reposição']=()=>{const s=HS.rp,l=hrpList(),rows=hsPage(l,s);
 return `<div class="ix tk hs">${hsKp([['Sessões',vdN(l.length)],['Unidades repostas',vdN(l.reduce((a,x)=>a+x.un,0))]])}
 <div class="flt">${hsSel('Gôndola','g',hsGo(),s.g)}${hsPer(s)}${hsClr(s,HRPdef)}</div>
 ${hsTbl([['Gôndola'],['Status'],['Produtos','r'],['Unidades','r'],['Repositor'],['Data'],['','hs-ac']],rows.map(x=>`<tr><td class="hs-nm">${tkEsc(x.g)}${HMAP[x.g]?`<a class="hs-map" href="https://maps.app.goo.gl/${HMAP[x.g]}" target="_blank" rel="noopener" title="Ver no mapa" aria-label="Ver ${tkEsc(x.g)} no mapa">${ic('pin',14)}</a>`:''}</td><td><span class="tk-badge">Concluído</span></td><td class="r mu">${x.np}</td><td class="r mu">${vdN(x.un)}</td><td class="mu">${x.by}</td><td class="mu">${hDT(x.at)}</td><td class="hs-ac">${hsEye(`data-hrp="${x.id}"`,'Ver detalhes')}</td></tr>`),l.length,s.pg,'sessões','Nenhuma reposição encontrada com esses filtros.')}</div>`};
PGi['Hist. reposição']=()=>hsWire(HS.rp,HRPdef,q=>{const b=q('[data-hrp]');if(b)hrpOpen(+b.dataset.hrp)});
const hrpRem=x=>HPD.filter(p=>p.g===x.g&&+p.at===+x.at);
function hrpOpen(id){const x=HRP[id],rem=hrpRem(x),pu=rem.reduce((a,p)=>a+p.esp-p.enc,0);
 const m=hsModal('Detalhes da sessão',tkEsc(x.g),`<section class="vm-s">${hsKv([['Data',hDTf(x.at)],['Repositor',x.by],['Unidades repostas',`<span class="hs-pos">+${vdN(x.un)}</span>`],['Perdas',pu?`<span class="hs-neg">${vdN(pu)}</span>`:'Nenhuma'],['Código',`<code>${x.cod}</code>`]])}</section>
 <section class="vm-s"><button class="hs-cf${pu?' bad':''}" data-hcf><span class="hs-cfi">${ic(pu?'alert':'doc',16)}</span><span><b>Relatório de conferência</b><small>${pu?`${vdN(pu)} ${pu===1?'item não pago':'itens não pagos'}, pronto para enviar`:'Sem divergência, pronto para enviar'}</small></span>${ic('right',16)}</button></section>
 <section class="vm-s"><div class="seg hs-seg"><button class="on" data-htab="r">Reposições <em>${x.it.length}</em></button><button data-htab="m">Remoções <em>${rem.length}</em></button></div>
 <div data-hpane="r">${x.it.map(i=>`<div class="hs-it"><span class="p-nm">${pTh()}${tkEsc(i.n)}</span><b>+${i.q}</b></div>`).join('')}</div>
 <div data-hpane="m" hidden>${rem.length?rem.map(p=>`<div class="hs-it"><span class="p-nm">${pTh()}<span>${tkEsc(p.n)}<small>Esperado: ${p.esp}, encontrado: ${p.enc}</small></span></span><b class="neg">−${p.esp-p.enc}</b></div>`).join(''):'<p class="hs-emp">Nenhuma remoção nesta sessão.</p>'}</div></section>`);
 m.ov.querySelectorAll('[data-htab]').forEach(t=>t.onclick=()=>{m.ov.querySelectorAll('[data-htab]').forEach(o=>o.classList.toggle('on',o===t));m.ov.querySelectorAll('[data-hpane]').forEach(pn=>pn.hidden=pn.dataset.hpane!==t.dataset.htab)});
 m.ov.querySelector('[data-hcf]').onclick=()=>{m.close();HS.conf=id;sub='Relatório de conferência';goLoad(800)}}
/* Relatório de conferência */
const HFORA=[['Monster Zero Açúcar 473ml','Energéticos',13,188.5],['Monster Ultra 473ml','Energéticos',6,91.2],['Monster Rio Punch 473ml','Energéticos',4,59.2],['Água com Gás Lia 500ml','Bebidas',12,48],['Extra Power Tropical Hits 473ml','Energéticos',4,47.6],['Red Bull Zero 250ml','Energéticos',3,40.5],['Fanta Mistério 350ml','Refrigerantes',5,36],['Bis Xtra Original 45g','Doces',5,34.75],['Lays Sour Cream 62g','Snacks',2,31.4],['Schweppes Cítrus Zero 350ml','Refrigerantes',4,27.4],['Del Valle Manga 290ml','Bebidas',4,25.2],['Kit Kat White 41,5g','Doces',3,20.4]];
SUB['Relatório de conferência']=()=>{const x=HRP[HS.conf||0],R=ccRnd(x.id*71+3),w0=new Date(x.at.getTime()-30*864e5);
 const base=x.it.concat(HPOOL.filter(p=>!x.it.some(i=>i.n===p[0])).slice(0,Math.max(0,7-x.it.length)).map(p=>({n:p[0],q:0})));const cf=base.slice(0,Math.max(7,Math.min(40,base.length))).map((i,k)=>{const pago=Math.floor(R()*6),esp=Math.max(0,i.q+Math.floor(R()*6)-pago);return {n:i.n,esp,cont:esp,pago,np:0,am:0}});
 hrpRem(x).forEach(p=>{let c=cf.find(c=>c.n===p.n);if(!c){c={n:p.n,esp:0,cont:0,pago:p.vd,np:0,am:0};cf.push(c)}c.esp+=p.esp;c.np+=p.esp-p.enc;c.cont=c.esp-c.np;c.pago=Math.max(c.pago,p.vd)});
 if(R()<.5){const c=cf[Math.floor(R()*cf.length)];c.am=1+Math.floor(R()*4);c.cont+=c.am}
 const S=k=>cf.reduce((a,c)=>a+c[k],0),pago=S('pago'),np=S('np'),am=S('am'),esp=S('esp'),cont=S('cont'),pr=n=>(HPOOL.find(p=>p[0]===n)||[0,3])[1]*1.8,vnr=cf.reduce((a,c)=>a+c.np*pr(c.n),0),hon=(pago+np)?pago/(pago+np):1;
 const nv=cf.filter(c=>c.np),lv=hon>=.98?'Excelente':hon>=.9?'Bom':hon>=.8?'Atenção':'Crítico';
 const tx=VD.filter(t=>t.at>=w0).filter(t=>t.items.reduce((a,i)=>a+i.q,0)>=3||t.total>30).slice(0,12),nq=t=>t.items.reduce((a,i)=>a+i.q,0);
 const fv=HFORA.reduce((a,f)=>a+f[3],0),fq=HFORA.reduce((a,f)=>a+f[2],0);
 const body=`<div class="rp-res${np?' bad':''}"><span class="rp-ri">${ic(np?'alert':'check',20)}</span><div class="rp-rt"><h3>${np?`Conferência com ${nv.length} ${nv.length===1?'produto divergente':'produtos divergentes'}`:'Conferência sem divergência'}</h3><p>${np?`${np} ${np===1?'unidade saiu':'unidades saíram'} da gôndola sem passar pelo caixa, somando ${ixF(vnr)}.`:`Todos os ${cf.length} produtos contados bateram com o esperado depois de descontadas as vendas do período.`}</p></div><div class="rp-rn"><b>${np}</b><span>Itens não pagos</span></div></div>
 ${rpKpis([[cf.length,'Produtos conferidos'],[vdN(x.un),'Unidades repostas'],[esp,'Esperado na contagem'],[cont,'Encontrado na contagem'],[pago,'Unidades pagas no período'],[np,'Unidades não pagas'],[ixF(vnr),'Valor não recebido'],[rpPct(hon),'Índice de honestidade']])}
 <section><h2>Índice de honestidade da gôndola</h2><p class="rp-s">Fração do que saiu da prateleira no período que passou pelo caixa.</p>
 <div class="rp-hon"><div class="rp-hon-t"><b class="${lv==='Excelente'||lv==='Bom'?'':'bad'}">${rpPct(hon)}</b><span class="hs-lv ${lv==='Excelente'||lv==='Bom'?'ok':'bad'}">${lv}</span></div>
 <div class="rp-hb"><i style="width:${(hon*100).toFixed(1)}%"></i></div><div class="rp-hl"><span>${pago} un pagas</span><span class="bad">${np} un não pagas</span></div>
 <p class="rp-s">Cálculo: ${pago} unidades pagas ÷ ${pago+np} unidades que saíram da prateleira (pagas + não pagas) = ${rpPct(hon)}.</p></div></section>
 <section><h2>Leitura executiva</h2>
 <p>Entre ${hDTf(w0).replace(' às ',' ')} e ${hDTf(x.at).replace(' às ',' ')}, a gôndola ${tkEsc(x.g)} teve <b>${pago}</b> unidades pagas dos produtos conferidos. Na conferência foram contados <b>${cf.length}</b> produtos, e a reposição repôs <b>${vdN(x.un)}</b> unidades em ${x.it.length} ${x.it.length===1?'produto':'produtos'}.</p>
 <p>${np?`Foram encontradas <b>${np}</b> unidades não pagas em ${nv.length} ${nv.length===1?'produto':'produtos'}, somando <b>${ixF(vnr)}</b> não recebidos.`:'Nenhuma divergência foi encontrada: o contado igualou o esperado em todos os produtos conferidos.'}</p>
 ${am?`<p>${am===1?'Foi encontrada 1 unidade':`Foram encontradas ${am} unidades`} acima do esperado. Sobra costuma indicar reposição não registrada ou contagem anterior divergente.</p>`:''}
 <p>No mesmo período houve ${tx.length} compras com vários itens no mesmo pagamento ou acima de R$ 30, listadas adiante.</p></section>
 <section class="rp-bad"><h2>Itens não pagos</h2><p class="rp-s">Esperado = saldo do sistema menos tudo que foi pago no período. Não pago = esperado menos o que foi contado.</p>
 ${nv.length?rpTable([['Produto'],['Esperado',1],['Contado',1],['Não pago',1],['Valor',1]],nv.map(c=>[tkEsc(c.n),c.esp,c.cont,c.np,ixF(c.np*pr(c.n))]),['Total','','',np,ixF(vnr)]):'<p class="rp-s">Nenhum item divergente nesta conferência.</p>'}</section>
 <section class="rp-warn"><h2>Itens pagos fora do previsto</h2><p class="rp-s">Produtos pagos nesta gôndola no período que não constavam do estoque previsto nem foram conferidos.</p>
 ${rpTable([['Produto'],['Categoria'],['Unidades',1],['Valor pago',1]],HFORA.map(f=>[f[0],f[1],f[2],ixF(f[3])]),['Total','',fq,ixF(fv)])}</section>
 <section><h2>Compras com vários itens ou acima de R$ 30</h2><p class="rp-s">Pagamentos do período com 3 ou mais itens, ou valor acima de R$ 30.</p>
 ${rpTable([['Data'],['Pagador e CPF'],['Pagamento'],['Itens',1],['Valor',1],['Composição']],tx.map(t=>[rpDT(t.at),t.cli?`${tkEsc(t.cli)}<small>CPF ${t.cpf}</small>`:'Não informado',t.pay,nq(t),ixF(t.total),t.items.map(i=>`${i.q}× ${tkEsc(i.n)}`).join('; ')]))}</section>
 <section class="rp-br"><h2>Conferência completa, produto a produto</h2><p class="rp-s">Todos os produtos contados nesta sessão, inclusive os que bateram.</p>
 ${rpTable([['Produto'],['Esperado',1],['Contado',1],['Pago no período',1],['Não pago',1],['A mais',1]],cf.map(c=>[tkEsc(c.n),c.esp,c.cont,c.pago,c.np,c.am]),['Total',esp,cont,pago,np,am])}</section>
 <section><h2>Como este relatório é apurado</h2><ol class="rp-l"><li><b>Saldo.</b> O sistema mantém, por produto, o saldo da gôndola desde a última reconciliação física. Ele sobe com a reposição e desce com remoções e perdas registradas.</li><li><b>Pago.</b> Toda venda paga da gôndola na janela do relatório é somada por produto.</li><li><b>Esperado.</b> Saldo menos o que foi pago.</li><li><b>Não pago.</b> Esperado menos o que o repositor contou.</li></ol>
 <p class="rp-s">CPF exibido apenas mascarado, conforme a LGPD. Valores de venda e custo usam o preço atual de catálogo do produto.</p></section>
 <section><h2>Recomendações</h2><ul class="rp-l">${np?'<li>Conferir na próxima visita os produtos com unidades não pagas.</li>':'<li>Manter a rotina atual de conferência: o resultado desta visita não apresentou divergência.</li>'}<li>Revisar as ${tx.length} compras destacadas, conferindo se a composição paga corresponde ao que saiu da prateleira.</li><li>Alinhar o catálogo da gôndola: houve pagamento de produtos que não constavam do estoque previsto para este ponto.</li></ul>
 <p class="rp-s">Este relatório é um instrumento de gestão compartilhada entre a GetSnack e a empresa parceira. Os números descrevem o comportamento do ponto de venda, não a conduta de pessoas identificadas.</p></section>`;
 return rpShell({mod:'Conferência de gôndola',title:'Relatório de conferência',tag:tkEsc(x.g),range:`${w0.toLocaleDateString('pt-BR')} a ${x.at.toLocaleDateString('pt-BR')}`,days:30,obj:`Contagem em ${hDTf(x.at)}, por ${x.by}. Compara, produto a produto, o que o sistema esperava encontrar na gôndola com o que foi contado no momento da reposição. Tudo que foi pago no período já está descontado.`,body})};
S['Relatório de conferência']={parent:'Hist. reposição',acts:[]};SUBi['Relatório de conferência']=rpWire;
PA['Relatório de conferência']=()=>`<button class="btn pri" data-rprint>${ic('download',16)}Exportar PDF</button>`;
PDS['Relatório de conferência']=()=>{const x=HRP[HS.conf||0];return `${tkEsc(x.g)}, contagem em ${hDTf(x.at)}`};
/* Hist. remoções */
const HRMdef={g:'',per:'all'};
PG['Hist. remoções']=()=>{const s=HS.rm,l=HRM.filter(r=>(!s.g||r.loc===s.g)&&hsIn(s,r.at)),rows=hsPage(l,s);
 return `<div class="ix tk hs">${hsKp([['Registros',vdN(l.length)],['Unidades removidas','−'+vdN(l.reduce((a,r)=>a+r.q,0)),1]])}
 <div class="flt">${hsSel('Gôndola','g',hsGo(),s.g)}${hsPer(s)}${hsClr(s,HRMdef)}</div>
 ${hsTbl([['Produto'],['Local'],['Motivo'],['Tipo'],['Registrado por'],['Data'],['Quantidade','r']],rows.map(r=>`<tr><td class="hs-nm"><span class="p-nm">${pTh()}${tkEsc(r.n)}</span></td><td class="mu">${tkEsc(r.loc)}</td><td class="mu">${r.mot}</td><td>${r.tp==='d'?'<span class="hs-bd hi">Descarte</span>':'<span class="hs-bd">Excluído do inventário</span>'}</td><td class="mu">${r.by||'Não informado'}</td><td class="mu">${hDT(r.at)}</td><td class="r hs-neg">−${r.q}</td></tr>`),l.length,s.pg,'registros','Nenhuma remoção encontrada nesse período.')}</div>`};
PGi['Hist. remoções']=()=>hsWire(HS.rm,HRMdef);
/* Hist. perdas */
const HPDdef={g:'',q:'',m:'',per:'all'};
const hpdList=()=>{const s=HS.pd;return HPD.filter(p=>{const d=p.esp-p.enc;return (!s.g||p.g===s.g)&&hsIn(s,p.at)&&(!s.m||p.real)&&(!s.q||(s.q==='b'?d<=2:s.q==='m'?d>=3&&d<=5:d>=6))})};
PG['Hist. perdas']=()=>{const s=HS.pd,l=hpdList(),rows=hsPage(l,s),un=l.reduce((a,p)=>a+p.esp-p.enc,0);
 return `<div class="ix tk hs">${hsKp([['Ocorrências',vdN(l.length)],['Unidades desviadas','−'+vdN(un),1],['Produtos',vdN(new Set(l.map(p=>p.n)).size)],['Gôndolas',vdN(new Set(l.map(p=>p.g)).size)]])}
 <div class="flt">${hsSel('Gôndola','g',hsGo(),s.g)}${hsPer(s)}${hsSel('Quantidade desviada','q',[['','Todas'],['b','Baixa (1–2)'],['m','Média (3–5)'],['a','Alta (6+)']],s.q)}<div class="hs-fw">${hsSel('Modelo de apuração','m',[['','Tudo'],['r','Só desvio real']],s.m)}${gsTip('Só desvio real','Mostra só as ocorrências apuradas descontando o que foi vendido. As ocorrências antigas somavam a venda como perda.',1)}</div>${hsClr(s,HPDdef)}</div>
 ${hsTbl([['Produto'],['Gôndola'],['Reposto','r'],['Vendido','r'],['Esperado','r'],['Encontrado','r'],['Desvio','r'],['Data']],rows.map(p=>{const d=p.esp-p.enc;return `<tr><td class="hs-nm"><span class="p-nm">${pTh()}${tkEsc(p.n)}</span></td><td class="mu">${tkEsc(p.g)}</td><td class="r mu">${p.rep}</td><td class="r mu">${p.vd}</td><td class="r mu">${p.esp}</td><td class="r mu">${p.enc}</td><td class="r"><span class="hs-bd ${d>=6?'hi':d>=3?'md':''}">−${d}</span></td><td class="mu">${hDT(p.at)}</td></tr>`}),l.length,s.pg,'ocorrências','Nenhuma perda encontrada com esses filtros.')}</div>`};
PGi['Hist. perdas']=()=>hsWire(HS.pd,HPDdef);
/* Hist. tarefas: comprovante em modal */
tkxLB=function(e){const [g,mo]=e.where.split(' · ');hsModal(tkEsc(e.task),e.status==='done'?'Concluída':'Pendente',`${e.photo?`<div class="hs-ph"><div class="hs-img" role="img" aria-label="Foto enviada como comprovante"></div></div>`:`<div class="hs-ph"><div class="hs-nop">${ic('frame',22)}<span>${e.status==='done'?'Sem foto enviada':'Aguardando conclusão'}</span></div></div>`}<section class="vm-s">${hsKv([['Repositor',tkEsc(e.rep)],['Gôndola',tkEsc(g||'')],['Momento',tkEsc(mo||'')],['Concluída em',e.at?hDTf(e.at):'Aguardando']])}</section>`)};
