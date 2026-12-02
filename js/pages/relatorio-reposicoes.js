/* ===== Relatório de reposições ===== */
const RRP=[["Água com Gás Mineiro 500ml",1.52],["Barra Supino com Chocolate ao Leite 24g",2.06],["Batata Cebola e Salsa Explosão 40g",1.99],["Belvita Cacau e Cereais 25g",1.5],["Belvita Mel e Gotas de Cacau 25g",1.5],["Bis Xtra Black 45g",3.72],["Biscoito Mini Oreo 35g",2.5],["Chocolate Lollo 28g",2.81],["Coca Cola 350ml",3.54],["Coca Cola Zero 350ml",3.66],["Explosão Bacon 70g",2],["Explosão Batata Churrasco 40g",1.5],["Explosão Batata Costelinha com Limão 40g",1.99],["Explosão Costela Picante no Bafo 70g",1],["Explositos Cebola 45g",1.15],["Explositos Galinha 45g",1.15],["Explositos Presunto 45g",1.2],["Explositos Queijo 45g",1.2],["Explositos Requeijão 45g",1.2],["Extra Power 270ml",4.15],["Extra Power Juice Duo Verde 473ml",4.49],["Extra Power Juice Ruby Shock 473ml",4.49],["Extra Power Melancia 473ml",4.49],["Guaraná Mineiro 350ml",2.59],["Guaraná Mineiro Zero 350ml",2.9],["La Fruit Maracujá 200ml",1.99],["La Fruit Pêssego 200ml",1.99],["La Fruit Uva 200ml",1.99],["Monster 269ml",6.77],["Monster Juice Mango Loco 473ml",7.69],["Monster Pacific Punch 473ml",8.99],["Monster Ultra Watermelon 473ml",8.5],["Nutrata Bacio de Latte Caramelo Salgado 45g",9.1],["Nutrata Caramel Protein 45g",9.8],["Nutrata Dark Caramel Protein 45g",9.8],["Nutrata Whey Brigadeiro 40g",7.14],["Nutrata Whey Doce de Leite 40g",7.81],["Nutrata Whey Grego Brownie de Chocolate 40g",8.1],["Nutrata Whey Grego Cookies & Cream 40g",8.9],["Nutrata Whey Grego Mousse de Maracujá 40g",8.5],["Nutrata Whey Grego Torta Limão 40g",8.49],["Nutrata Whey Morango 40g",7.5],["Nuts Chocolate 25g",3.18],["Nuts Morango 25g",3.18],["Nuts Pasta de Amendoim 25g",3.06],["Pepsi Black 350ml",3.23],["Pirakids Piracanjuba 200ml",1.34],["Prestígio 33g",2.68],["Prestígio Branco 33g",2.35],["Prestígio Dark 33g",2.32],["Schweppes Citrus 350ml",3.48],["Snickers Branco 42g",3.78],["Snickers Dark 42g",3.6],["Snickers Maracujá 42g",3.11],["Snickers Morango 42g",3.85],["Snickers Original 45g",3.72],["Snickers Pé de Moleque 42g",3.6],["Sprite Sem Açucar 350ml",3.36],["Sukita Laranja 350ml",3.23],["Trento Branco Dark 29g",2.3],["Trento Duo 29g",2.3],["Trento Torta de Limão 29g",2.3],["YoPro 15g Proteínas Chocolate 250ml",7.19],["YoPro 15g Proteínas Morango 250ml",7.19],["YoPro Nutrata Chocolate 55g",8.85],["YoPro Nutrata Morango 55g",8.72],["Batata Lays Clássica 70g",7.02],["Batata Ruffles Cebola e Salsa 32g",3.54],["Bauducco Baunilha 140g",2.5],["Bauducco Recheadinho Chocolate 104g",3.84],["Bauducco Recheadinho Goiaba 112g",3.84],["Biscoito Bauducco Morango 140g",2.9],["Bolacha Prestígio 140g",3.97],["Cheetos Crunchy Super Cheddar 48g",2.8],["Cheetos Lua 34g",2.99],["Cheetos Onda Requeijão 40g",2.9],["Doritos Dinamita Flamin Hot 60g",4.94],["Doritos Qj Nacho 37g",2.6],["Doritos sweet chili 32g",3.54],["Fandangos Presunto 35g",2.75],["Fruit-tella Mousse de Maracujá 41g",2.05],["Halls Menta 28g",1.7],["Lays Salt Vinegar 62g",8.6],["Mentos Frutas Vermelhas 37,5g",2.2],["Mentos Mint 37,5g",2.15],["Mentos Tutti Frutti 37,5g",2.2],["Nesfit Cacau e Avelã 140g",3.69],["Nestlé Choco Waffle ao Leite 80g",6.15],["Passatempo Original 130g",2.38],["Protein Crisp Ovomaltine 45g",9],["Ruffles Cebola e Salsa 68g",6.5],["Ruffles Churasco 33g",4.12],["Salpet Tradicional 100g",2.1],["Tostines Especiarias 150g",3.99],["Wafer Rancheiro Chocolate 78g",1.99],["Wafer Rancheiro Morango",1.99]];
const RRG=['Carpal','Center X','IPOG 2º','IPOG 4º','Pacto','Pontua','Rede JS','ReGra','Tencel','Tratortem','URBS Aluga','Vittá'],RRU=['Kayky','Marcos','Ana'];
const rrIso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const rrPar=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const rrPer={w:'Esta semana',pw:'Semana passada',m:'Este mês'};
function rrRange(k){const t=new Date();t.setHours(0,0,0,0);const dw=(t.getDay()+6)%7,mo=new Date(t);mo.setDate(t.getDate()-dw);
 if(k==='pw'){const a=new Date(mo);a.setDate(mo.getDate()-7);const b=new Date(mo);b.setDate(mo.getDate()-1);return [a,b]}
 if(k==='m')return [new Date(t.getFullYear(),t.getMonth(),1),t];return [mo,t]}
const rr={per:'w',d1:rrIso(rrRange('w')[0]),d2:rrIso(rrRange('w')[1]),g:'all',err:''};
const RMES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const rrTxt=(a,b)=>`${String(a.getDate()).padStart(2,'0')} de ${RMES[a.getMonth()]}${a.getFullYear()!==b.getFullYear()?' de '+a.getFullYear():''} a ${String(b.getDate()).padStart(2,'0')} de ${RMES[b.getMonth()]} de ${b.getFullYear()}`;
function rrData(){const a=rrPar(rr.d1),b=rrPar(rr.d2),gs=rr.g==='all'?RRG:[rr.g],out=[];
 gs.forEach(g=>{const gi=RRG.indexOf(g),reps=[];
  for(let d=new Date(a);d<=b;d.setDate(d.getDate()+1)){const R=ccRnd(gi*7919+d.getFullYear()*372+d.getMonth()*31+d.getDate()*17);if(d.getDay()===0||R()>.24)continue;
   const n=R()<.3?2:1;let h=8+Math.floor(R()*7),mi=Math.floor(R()*60);
   for(let k=0;k<n;k++){const pool=RRP.map(p=>[p,R()]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]),ni=k?1+Math.floor(R()*4):14+Math.floor(R()*40),Q=[1,2,2,2,3,3,4,6,6,12];
    const it=pool.slice(0,ni).map(p=>({n:p[0],q:Q[Math.floor(R()*Q.length)],u:p[1]})).sort((x,y)=>x.n.localeCompare(y.n,'pt-BR'));
    const at=new Date(d);at.setHours(h,mi);reps.push({at,by:RRU[Math.floor(R()*RRU.length)],it,tot:it.reduce((s,i)=>s+i.q*i.u,0)});mi+=20+Math.floor(R()*40);if(mi>59){h+=Math.floor(mi/60);mi%=60}}}
  if(reps.length)out.push({g,reps,tot:reps.reduce((s,r)=>s+r.tot,0)})});
 return out}
const rrFmt=d=>d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
PG['Relatório']=()=>{const ks=['w','pw','m','c'],lb=k=>k==='c'?'Personalizado':rrPer[k],ok=rr.d1&&rr.d2,rg=ok?`${rrFmt(rrPar(rr.d1))} a ${rrFmt(rrPar(rr.d2))}`:'';
 return `<div class="ix rr"><form class="cd rr-f" onsubmit="return false">
 <div class="rr-fh"><span class="rr-fi">${ic('doc',18)}</span><div><h3>Extrato de reposições</h3><p>Selecione o período e a gôndola para gerar o relatório.</p></div></div>
 <div class="rr-fb"><div class="gm-2">
  <div class="gs-field"><span class="gs-label">Período</span><div class="dd rr-dd"><button type="button" class="fb" data-rdd aria-haspopup="true"><b>${lb(rr.per)}</b><em>${rg}</em>${ic('down',14)}</button>
   <div class="pp" hidden data-rpp>${ks.map(k=>`<button type="button" data-rper="${k}"${k===rr.per?' class="on"':''}>${lb(k)}${k===rr.per?ic('check',14):''}</button>`).join('')}
   <div class="cu"${rr.per==='c'?'':' hidden'} data-rcu><div class="rr-cu2"><label>De<input type="date" id="rrd1" value="${rr.d1}" max="${rrIso(new Date())}"></label><label>Até<input type="date" id="rrd2" value="${rr.d2}" max="${rrIso(new Date())}"></label></div>${rr.err?`<div class="tk-er">${rr.err}</div>`:''}<button type="button" class="ap" data-rap>Aplicar</button></div></div></div></div>
  <div class="gs-field"><label class="gs-label" for="rrg">Gôndola</label><div class="gs-selw"><select class="gs-select" id="rrg"><option value="all">Todas as gôndolas</option>${RRG.map(g=>`<option${rr.g===g?' selected':''}>${g}</option>`).join('')}</select>${ic('down',14)}</div></div>
 </div></div>
 <div class="rr-ft"><button type="submit" class="btn pri" data-rgen>${ic('doc',16)}Gerar relatório</button></div></form></div>`};
PGi['Relatório']=()=>{const ct=$('ct'),pp=()=>ct.querySelector('[data-rpp]'),fb=()=>ct.querySelector('[data-rdd]'),open=v=>{pp().hidden=!v;fb().classList.toggle('open',v)};ct.onkeydown=null;ct.oninput=null;
 ct.onchange=e=>{if(e.target.id==='rrg')rr.g=e.target.value};
 ct.onclick=e=>{const q=s=>e.target.closest(s);
  if(q('[data-rdd]')){open(pp().hidden);return}
  const p=q('[data-rper]');if(p){const k=p.dataset.rper;rr.err='';if(k==='c'){rr.per='c';ct.querySelectorAll('[data-rper]').forEach(b=>{const on=b===p;b.classList.toggle('on',on);b.innerHTML=b.textContent+(on?ic('check',14):'')});ct.querySelector('[data-rcu]').hidden=false;return}
   rr.per=k;const r=rrRange(k);rr.d1=rrIso(r[0]);rr.d2=rrIso(r[1]);render();return}
  if(q('[data-rap]')){const a=ct.querySelector('#rrd1').value,b=ct.querySelector('#rrd2').value;if(!a||!b){rr.err='Informe as duas datas.';render();open(true);return}if(a>b){rr.err='A data inicial precisa ser anterior à final.';render();open(true);return}rr.d1=a;rr.d2=b;rr.err='';render();return}
  if(q('[data-rpp]'))return;
  if(pp()&&!pp().hidden)open(false);
  if(q('[data-rgen]')){sub='Extrato de reposições';goLoad(800)}}};
const rrDH=d=>`${d.toLocaleDateString('pt-BR')} às ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
SUB['Extrato de reposições']=()=>{const D=rrData(),tot=D.reduce((s,g)=>s+g.tot,0),nr=D.reduce((s,g)=>s+g.reps.length,0),un=D.reduce((s,g)=>s+g.reps.reduce((x,r)=>x+r.it.reduce((y,i)=>y+i.q,0),0),0);
 if(!D.length)return `<div class="ix rr"><div class="cd"><div class="gs-emptystate"><span class="gs-emptystate__ic">${ic('doc',20)}</span><b>Nenhuma reposição no período</b><p>Altere o período ou a gôndola e gere o relatório de novo.</p></div></div></div>`;
 const kp=(t,v,f)=>`<div class="cd kp${f?' ft':''}"><small>${t}</small><b>${v}</b></div>`;
 return `<div class="ix vd rr"><div class="g4">${kp('Total do período',ixF(tot),1)}${kp('Reposições',vdN(nr))}${kp('Itens repostos',vdN(un)+' un')}${kp('Custo médio por unidade',ixF(tot/(un||1)))}</div>
 ${D.map((g,gi)=>`<section class="cd rr-g"><header class="rr-gh"><div class="rr-gn"><span class="rr-gi">${ic('box',18)}</span><div><small>${gi+1}ª gôndola</small><h3>${tkEsc(g.g)}</h3></div></div><div class="rr-gt"><small>Total</small><b>${ixF(g.tot)}</b></div></header>
  ${g.reps.map((r,i)=>`<div class="rr-r"><div class="rr-rh"><b>${i+1}ª reposição</b><span><svg width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${rrDH(r.at)}</span><span>${ic('user',14)}${r.by}</span></div>
   <div class="rr-tw"><table><thead><tr><th>Produto</th><th class="r">Qtd</th><th class="r">Preço un.</th><th class="r">Total</th></tr></thead><tbody>${r.it.map(x=>`<tr><td>${tkEsc(x.n)}</td><td class="r mu">${x.q} un</td><td class="r mu">${ixF(x.u)}</td><td class="r so">${ixF(x.q*x.u)}</td></tr>`).join('')}</tbody>
   <tfoot><tr><td colspan="3">Subtotal da ${i+1}ª reposição</td><td class="r">${ixF(r.tot)}</td></tr></tfoot></table></div></div>`).join('')}</section>`).join('')}
 <div class="cd rr-tot"><span>Total geral</span><b>${ixF(tot)}</b></div></div>`};
S['Extrato de reposições']={parent:'Relatório',acts:[]};SUBi['Extrato de reposições']=rpWire;
PA['Extrato de reposições']=()=>`<button class="btn pri" data-rprint>${ic('download',16)}Exportar PDF</button>`;
PDS['Extrato de reposições']=()=>`${rr.g==='all'?'Todas as gôndolas':tkEsc(rr.g)}, ${rrTxt(rrPar(rr.d1),rrPar(rr.d2))}`;
