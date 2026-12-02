/* ===== Vendas ===== */
const VD=(()=>{let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
 const PRD=[['Coca Cola Zero 350ml','Refrigerantes',6.6],['Coca Cola 350ml','Refrigerantes',6.4],['Monster Zero Açúcar 473ml','Energéticos',14.5],['Coca Cola 2L','Refrigerantes',15],['Passatempo Original 130g','Biscoitos',4.26],['Pepsi Black 350ml','Refrigerantes',5.85],['Monster Juice Mango Loco 473ml','Energéticos',14.8],['Extra Power 270ml','Energéticos',7.5],['Protein Crisp Ovomaltine 45g','Barras',16.38],['Água com Gás Lia 500ml','Bebidas',4],['Fanta Laranja 350 ml','Refrigerantes',5.75],['Bis Xtra Original 45g','Doces',6.7],['Snickers Original 45g','Doces',6.89],['Prestígio 33g','Doces',4.8],['Trento Milk 29g','Doces',4.4],['Lays Sour Cream 62g','Snacks',15],['Doritos Qj Nacho 37g','Snacks',5.68],['Cheetos Onda Requeijão 40g','Snacks',5.6],['Wafer Rancheiro Morango','Biscoitos',3.71],['Mentos Frutas Vermelhas 37,5g','Balas',3.8],['Halls Mentol 27,5g','Balas',3.2],['La Fruit Maracujá 350ml','Bebidas',5.6],['Pirakids Piracanjuba 200ml','Bebidas',2.45],['Guaraná Zero 350ml','Refrigerantes',5.85]];
 const GD=['ReGra','Tratortem','Pacto','IPOG 2º','Center X','IPOG 4º','Vittá','Rede JS','URBS Aluga','Carpal','Tencel','Pontua'],GW=[23,19,11,8,7,6,6,5,5,4,3,2];
 const PAY=['PIX','Crédito','Débito','Voucher','Carteira'],PW=[71,15,8,5.6,.4];
 const CLI=['Diogo Marciano Costa','Ana Paula Ribeiro','Lucas Ferreira','Mariana Souza','Pedro Henrique Lima','Juliana Alves','Rafael Martins','Camila Rocha'];
 const pick=(a,w)=>{let t=w.reduce((x,y)=>x+y,0),r=R()*t;for(let i=0;i<a.length;i++){if((r-=w[i])<0)return a[i]}return a[a.length-1]};
 const now=new Date(),out=[];let id=1;
 for(let d=0;d<30;d++){const day=new Date(now);day.setDate(now.getDate()-d);const wd=day.getDay(),n=wd===0?1:wd===6?4:12+Math.floor(R()*6);
  for(let k=0;k<n;k++){const at=new Date(day);let h=d===0?Math.min(now.getHours(),7+Math.floor(R()*12)):7+Math.floor(R()*12);at.setHours(h,Math.floor(R()*60),0,0);if(d===0&&at>now)at.setTime(now-60000*(k+1)*7);
   const g=R()<.006?'Sem gôndola':pick(GD,GW),ch=g==='ReGra'?'Maquininha':(R()<.08?'Maquininha':'App'),ni=R()<.72?1:R()<.8?2:3,items=[];
   for(let j=0;j<ni;j++){const p=PRD[Math.floor(Math.pow(R(),1.6)*PRD.length)],q=R()<.85?1:2,ex=items.find(x=>x.n===p[0]);if(ex)ex.q+=q;else items.push({n:p[0],c:p[1],q,u:p[2]})}
   const gross=items.reduce((a,i)=>a+i.q*i.u,0),cup=ch==='App'&&R()<.03,disc=cup?Math.round(gross*.05*100)/100:0;
   out.push({id:id++,at,g,ch,pay:pick(PAY,PW),items,gross,disc,total:Math.round((gross-disc)*100)/100,cost:gross*.538,cli:ch==='App'?CLI[Math.floor(R()*CLI.length)]:null,cpf:ch==='App'?`${String(100+Math.floor(R()*899))}.***.***-${String(10+Math.floor(R()*89))}`:null,ref:(ch==='App'?'getsnack_pix_':'pos_')+Math.floor(R()*1e9).toString(16),cup:cup?'APP5-'+Math.floor(R()*1e8).toString(16).toUpperCase():null})}}
 return out.sort((a,b)=>b.at-a.at)})();
const VDF={canal:['App','Maquininha'],cat:[...new Set(VD.flatMap(t=>t.items.map(i=>i.c)))],pay:['PIX','Crédito','Débito','Voucher','Carteira'],gond:[...new Set(VD.map(t=>t.g))],faixa:['Até R$ 10','R$ 10 a R$ 30','R$ 30 a R$ 60','Acima de R$ 60'],cupom:['Sem cupom','Com cupom']};
const VDL={canal:'Canal',cat:'Categoria',pay:'Pagamento',gond:'Gôndola',faixa:'Faixa de valor',cupom:'Cupom'};
const vdFx=t=>t.total<=10?'Até R$ 10':t.total<=30?'R$ 10 a R$ 30':t.total<=60?'R$ 30 a R$ 60':'Acima de R$ 60';
const vdKey={canal:t=>[t.ch],cat:t=>t.items.map(i=>i.c),pay:t=>[t.pay],gond:t=>[t.g],faixa:t=>[vdFx(t)],cupom:t=>[t.cup?'Com cupom':'Sem cupom']};
const VORD=[['rec','Mais recentes'],['old','Mais antigas'],['val','Maior valor'],['itm','Mais itens']];
const VPER=[['7','Últimos 7 dias'],['30','Últimos 30 dias'],['m','Este mês'],['c','Personalizado']];
let vd={br:'pay',tab:'t',q:'',g:'Todas as gôndolas',per:'30',cu:null,ord:'rec',f:{},pg:0,open:null,drawer:null};
const VPS=20;
const vdD0=n=>{const d=new Date();d.setDate(d.getDate()-n);d.setHours(0,0,0,0);return d};
function vdRange(){if(vd.per==='c'&&vd.cu)return vd.cu;if(vd.per==='m'){const a=vdD0(0);a.setDate(1);return [a,new Date()]}return [vdD0(+vd.per-1),new Date()]}
const vdFmt=d=>String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');
function vdBase(){const [a,b]=vdRange();return VD.filter(t=>t.at>=a&&t.at<=b&&(vd.g==='Todas as gôndolas'||t.g===vd.g))}
function vdMatch(t,f,skip){for(const k in f){if(k===skip||!f[k].length)continue;if(!vdKey[k](t).some(v=>f[k].includes(v)))return false}return true}
function vdList(){const q=vd.q.trim().toLowerCase();let l=vdBase().filter(t=>vdMatch(t,vd.f)&&(!q||t.items.some(i=>i.n.toLowerCase().includes(q))||(t.cli||'').toLowerCase().includes(q)||(t.cpf||'').includes(q)||(t.cup||'').toLowerCase().includes(q)||t.ref.includes(q)));
 const o={rec:(a,b)=>b.at-a.at,old:(a,b)=>a.at-b.at,val:(a,b)=>b.total-a.total,itm:(a,b)=>b.items.reduce((x,i)=>x+i.q,0)-a.items.reduce((x,i)=>x+i.q,0)}[vd.ord];return l.sort(o)}
const vdNF=()=>Object.values(vd.f).reduce((a,v)=>a+v.length,0);
const vdN=n=>n.toLocaleString('pt-BR'),vdT=n=>vdN(n)+(n===1?' transação':' transações');
const vdDay=d=>{const t=vdD0(0),y=vdD0(1),x=new Date(d);x.setHours(0,0,0,0);return +x===+t?'Hoje':+x===+y?'Ontem':x.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'}).replace(/^./,c=>c.toUpperCase())};
const vdHr=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
function vdKpis(){const b=vdBase(),rec=b.reduce((a,t)=>a+t.total,0),it=b.reduce((a,t)=>a+t.items.reduce((x,i)=>x+i.q,0),0),dc=b.filter(t=>t.disc),cost=b.reduce((a,t)=>a+t.cost,0),n=b.length||1;
 return `<div class="cd kp ft"><small>Receita recebida</small><b>${ixF(rec)}</b><span>${vdN(b.length)} transações, ${vdN(it)} itens</span></div>
 <div class="cd kp"><small>Ticket médio</small><b>${ixF(rec/n)}</b><span>${(it/n).toFixed(1).replace('.',',')} itens por venda</span></div>
 <div class="cd kp"><small>Cupons e descontos</small><b>${ixF(dc.reduce((a,t)=>a+t.disc,0))}</b><span>${dc.length} ${dc.length===1?'venda':'vendas'} com desconto</span></div>
 <div class="cd kp"><small>Margem bruta estimada</small><b>${ixF(rec-cost)}</b><span>${Math.round((rec-cost)/(rec||1)*100)}%, custo ${ixF(cost)}</span></div>`}
function vdRow(t){const it=t.items,nm=tkEsc(it[0].n)+(it.length>1?`<span class="vd-more">+${it.length-1}</span>`:'');
 return `<tr class="vd-tr" data-tx="${t.id}" tabindex="0"><td class="mu vd-dt">${hDT(t.at)}</td><td><b class="vd-nm">${nm}</b><small class="vd-sub vd-mob">${tkEsc(t.g)}, ${t.ch}, ${t.pay}</small>${t.cup?`<small class="vd-sub">Cupom ${t.cup}</small>`:''}</td><td class="mu hm">${tkEsc(t.g)}</td><td class="mu hm">${t.ch}</td><td class="mu hm">${t.pay}</td><td class="r"><b>${ixF(t.total)}</b>${t.disc?`<small class="vd-sub">−${ixF(t.disc)} desconto</small>`:''}</td><td class="vd-cv"><span>${ic('down',14)}</span></td></tr>`}
function vdOpenTx(id){const t=VD.find(x=>x.id===id),it=t.items,nq=it.reduce((x,i)=>x+i.q,0),dl=rows=>`<dl class="hs-dl">${rows.map(r=>`<div${r[2]?' class="full"':''}><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
 const m=hsModal('Venda de '+ixF(t.total),t.at.toLocaleDateString('pt-BR')+' às '+vdHr(t.at),`<section class="vm-s">${dl([['Gôndola',tkEsc(t.g)],['Canal',t.ch],['Meio de pagamento',t.pay],['Cliente',t.cli?tkEsc(t.cli):'Não identificado'],['CPF',t.cpf||'Não informado']].concat(t.cup?[['Cupom',t.cup]]:[]).concat([['Referência',`<code>${t.ref}</code>`,1]]))}</section>
 <section class="vm-s"><h4 class="vt-h">Itens <em>${nq}</em></h4>${it.map(i=>`<div class="vt-it"><div><b>${tkEsc(i.n)}</b><small>${i.c}</small></div><div class="r"><b>${ixF(i.q*i.u)}</b><small>${i.q} × ${ixF(i.u)}</small></div></div>`).join('')}
 <div class="vt-sum">${t.disc?`<div><span>Subtotal</span><span>${ixF(t.gross)}</span></div><div><span>Desconto (cupom)</span><span>−${ixF(t.disc)}</span></div>`:''}<div class="tp"><span>Total pago</span><b>${ixF(t.total)}</b></div><div class="mg"><span>Margem estimada</span><span>${ixF(t.total-t.cost)}</span></div></div></section>`)}
function vdTx(){const l=vdList(),np=Math.max(1,Math.ceil(l.length/VPS));vd.pg=Math.min(vd.pg,np-1);const o=vd.pg*VPS,rows=l.slice(o,o+VPS),paid=l.reduce((a,t)=>a+t.total,0);
 let body='',last='';const grp=vd.ord==='rec'||vd.ord==='old';
 rows.forEach(t=>{body+=vdRow(t)});
 return `<div class="vd-sum"><span>${vdT(l.length)}</span><b>${ixF(paid)} pago</b></div>
 <div class="cd tk-tbl vd-tbl"><div class="tw"><table><thead><tr><th style="width:130px">Data</th><th>Produtos</th><th class="hm">Gôndola</th><th class="hm">Canal</th><th class="hm">Pagamento</th><th class="r">Valor</th><th style="width:48px"><span class="vh">Detalhes</span></th></tr></thead>
 <tbody>${body||`<tr><td colspan="7" style="text-align:center;color:#505d57;padding:36px">Nenhuma transação encontrada com esses filtros.</td></tr>`}</tbody></table></div>${tkPgn(vd.pg,l.length,'transações').replace(/data-pg=/g,'data-vpg=')}</div>`}
function vdCols(data,o){const mx=Math.max(...data.map(d=>d.v),1),step=o.step(mx),top=Math.ceil(mx/step)*step||1,ticks=[];for(let v=top;v>=0;v-=step)ticks.push(v);const pk=data.reduce((x,y)=>y.v>x.v?y:x,data[0]);
 return `<div class="vc${o.dense?' dense':''}"><div class="vc-y">${ticks.map(v=>`<span>${o.fy(v)}</span>`).join('')}</div><div class="vc-p"><div class="vc-g">${ticks.map(()=>'<i></i>').join('')}</div>
 <div class="vc-b">${data.map(d=>`<div class="vc-c${d===pk&&d.v?' pk':''}"><div class="vc-bar" style="height:${d.v/top*100}%">${d===pk&&d.v?`<em class="vc-lb">${o.pkl(d)}</em>`:(o.lbl?`<em class="vc-v">${o.lbl(d)}</em>`:'')}</div><div class="vc-tt"><b>${d.t}</b>${o.tt(d)}</div></div>`).join('')}</div>
 <div class="vc-x">${data.map((d,i)=>`<span>${o.fx(d,i)}</span>`).join('')}</div></div></div>`}
function vdBars(rows,max){return rows.map(r=>`<div class="vd-br" data-tt="${tt(r[0],r[1]+(r[3]?', '+r[3]:''))}"><div class="t"><b>${r[0]}</b><span>${r[1]}</span></div><div class="bar"><i style="width:${max?r[2]/max*100:0}%"></i></div>${r[3]?`<small>${r[3]}</small>`:''}</div>`).join('')}
function vdRes(){const b=vdBase(),rec=b.reduce((a,t)=>a+t.total,0)||1,pc=v=>Math.round(v/rec*100)+'%';
 const [a,z]=vdRange(),days=[];for(let d=new Date(a);d<=z;d.setDate(d.getDate()+1)){const k=new Date(d).toDateString();days.push([new Date(d),b.filter(t=>t.at.toDateString()===k).reduce((x,t)=>x+t.total,0)])}
 const mx=Math.max(...days.map(d=>d[1]),1),best=days.reduce((x,y)=>y[1]>x[1]?y:x,days[0]);
 const grp=(fn)=>{const m={};b.forEach(t=>fn(t).forEach(([k,v,n])=>{m[k]=m[k]||[0,0,0];m[k][0]+=v;m[k][1]+=n||1;m[k][2]++}));return Object.entries(m).sort((x,y)=>y[1][0]-x[1][0])};
 const pay=grp(t=>[[t.pay,t.total]]),gd=grp(t=>[[t.g,t.total]]),ct=grp(t=>t.items.map(i=>[i.c,i.q*i.u,i.q])),pr=grp(t=>t.items.map(i=>[i.n,i.q*i.u,i.q])).slice(0,15),cat=Object.fromEntries(VD.flatMap(t=>t.items.map(i=>[i.n,i.c])));
 const hr=Array.from({length:24},(_,h)=>b.filter(t=>t.at.getHours()===h).length),hm=Math.max(...hr,1);
 const WD=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],wd=WD.map((w,i)=>{const l=b.filter(t=>t.at.getDay()===i);return [w,l.reduce((x,t)=>x+t.total,0),l.length]}),wm=Math.max(...wd.map(w=>w[1]),1);
 const hrs=hr.map((n,h)=>({h,v:n})),h0=Math.max(0,hrs.findIndex(x=>x.v)),h1=23-[...hrs].reverse().findIndex(x=>x.v),hv=hrs.slice(h0,Math.max(h0,h1)+1),hpk=hv.reduce((x,y)=>y.v>x.v?y:x,hv[0]),hh=x=>String(x).padStart(2,'0')+'h';
 const stepN=m=>m<=8?2:m<=20?5:m<=50?10:m<=100?20:50,stepR=m=>{const r=m/4,p=Math.pow(10,Math.floor(Math.log10(r)));return Math.ceil(r/p)*p},fk=v=>v>=1000?'R$ '+(v/1000).toLocaleString('pt-BR',{maximumFractionDigits:1})+'k':'R$ '+Math.round(v);
 return `<div class="cd"><div class="ch"><h3>Receita por dia</h3><span class="sd2">Melhor dia: ${vdFmt(best[0])}, ${ixF(best[1])}</span></div>
 ${vdCols(days.map(d=>({t:d[0].toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'}),v:d[1]})),{dense:days.length>14,step:stepR,fy:fk,fx:(d,i)=>(days.length<=14||i%3===0)?vdFmt(days[i][0]):'',pkl:d=>ixF(d.v),tt:d=>ixF(d.v)})}</div>
 <div class="cd"><div class="ch"><h3>Horários de venda</h3><span class="sd2">Pico às ${hh(hpk.h)}, ${vdT(hpk.v)}</span></div>
 ${vdCols(hv.map(x=>({t:hh(x.h)+' às '+hh(x.h+1),v:x.v})),{step:stepN,fy:v=>v,fx:(d,i)=>hh(hv[i].h),lbl:d=>d.v||'',pkl:d=>`Pico ${d.v}`,tt:d=>vdT(d.v)})}</div>
 ${(()=>{const R={pay:['Meio de pagamento',pay.map(([k,v])=>[k,v[0],vdT(v[2])])],dia:['Dia da semana',[1,2,3,4,5,6,0].map(i=>[WD[i],wd[i][1],vdT(wd[i][2])])],gond:['Gôndola',gd.map(([k,v])=>[tkEsc(k),v[0],`${vdT(v[2])}, ticket ${ixF(v[0]/v[2])}`])],cat:['Categoria',ct.map(([k,v])=>[k,v[0],`${vdN(v[1])} un vendidas`])]},cur=R[vd.br]||R.pay,mx=Math.max(...cur[1].map(r=>r[1]),1);
 return `<div class="cd vd-brk"><div class="ch"><h3>Receita por ${cur[0].toLowerCase()}</h3><div class="seg vd-bseg">${Object.keys(R).map(k=>`<button class="${(R[vd.br]?vd.br:'pay')===k?'on':''}" data-vbr="${k}">${R[k][0]}</button>`).join('')}</div></div>
 <div class="vd-rk">${cur[1].map(r=>`<div class="vd-rr${r[1]===mx&&r[1]>0?' is-top':''}" data-tt="${tt(r[0],ixF(r[1])+', '+pc(r[1]))}"><b class="rk-n">${r[0]}</b><div class="bar rk-b"><i style="width:${r[1]/mx*100}%"></i></div><b class="rk-v">${ixF(r[1])}</b><span class="rk-p">${pc(r[1])}</span><span class="rk-s">${r[2]}</span></div>`).join('')}</div></div>`})()}
 <div class="cd" style="padding:0"><div class="ch" style="padding:24px 24px 0;margin-bottom:16px"><h3>Produtos mais vendidos</h3><span class="sd2">Top 15 por receita</span></div><div class="tw"><table><thead><tr><th style="width:56px">#</th><th>Produto</th><th>Categoria</th><th class="r">Qtd</th><th class="r">Preço médio</th><th class="r">Valor</th><th class="r">Participação</th></tr></thead><tbody>${pr.map(([k,v],i)=>`<tr><td class="mu">${i+1}</td><td><b class="vd-nm">${tkEsc(k)}</b></td><td class="mu">${cat[k]}</td><td class="r mu">${v[1]}</td><td class="r mu">${ixF(v[0]/v[1])}</td><td class="r"><b>${ixF(v[0])}</b></td><td class="r mu">${pc(v[0])}</td></tr>`).join('')}</tbody></table></div></div></div></div>`}
function vdPerLabel(){if(vd.per==='c'&&vd.cu)return vdFmt(vd.cu[0])+' a '+vdFmt(vd.cu[1]);return VPER.find(p=>p[0]===vd.per)[1]}
function vdDrawer(){const base=vdBase();const f=vd.drawer;const cnt=(k,v)=>base.filter(t=>vdMatch(t,f,k)&&vdKey[k](t).includes(v)).length;const n=base.filter(t=>vdMatch(t,f)).length;
 return `<div class="gs-overlay gs vd-ov"><aside class="vd-drw" role="dialog" aria-modal="true" aria-label="Filtros"><header><h3>Filtros</h3><button class="gs-modal__x" style="position:static" data-vx aria-label="Fechar">${ic('x',16)}</button></header>
 <div class="vd-dbody">${Object.keys(VDF).map(k=>`<section><h4>${VDL[k]}</h4>${VDF[k].map(v=>{const on=(f[k]||[]).includes(v);return `<button class="vd-ck${on?' is-on':''}" data-fk="${k}" data-fv="${tkEsc(v)}" role="checkbox" aria-checked="${on}"><span class="gs-box">${ic('check',11)}</span><span class="l">${tkEsc(v)}</span><em>${vdN(cnt(k,v))}</em></button>`}).join('')}</section>`).join('')}</div>
 <footer><button class="gs-btn" data-vclr>Limpar</button><button class="gs-btn gs-btn--primary" data-vapply style="flex:1">Ver ${vdN(n)} transações</button></footer></aside></div>`}
PG['Vendas']=()=>`<div class="ix vd">
 <div class="row2"><div class="seg" data-vt><button class="${vd.tab==='t'?'on':''}" data-vtab="t">Transações</button><button class="${vd.tab==='r'?'on':''}" data-vtab="r">Resumo</button></div>
 <div class="flt"><div class="dd"><button class="fb" data-vdd="g"><span>Gôndola</span><b>${tkEsc(vd.g)}</b>${ic('down',14)}</button><div class="pp" hidden data-vpp="g">${['Todas as gôndolas',...TK.gond].map(g=>`<button data-vg="${tkEsc(g)}"${g===vd.g?' class="on"':''}>${tkEsc(g)}${g===vd.g?ic('check',14):''}</button>`).join('')}</div></div>
 <div class="dd"><button class="fb" data-vdd="p"><span>Período</span><b>${vdPerLabel()}</b>${ic('down',14)}</button><div class="pp" hidden data-vpp="p">${VPER.map(p=>`<button data-vp="${p[0]}"${p[0]===vd.per?' class="on"':''}>${p[1]}${p[0]===vd.per?ic('check',14):''}</button>`).join('')}<div class="cu"${vd.per==='c'?'':' hidden'} data-vcu><label>De<input type="date" id="vd1"></label><label>Até<input type="date" id="vd2"></label><button class="ap" data-vap>Aplicar</button></div></div></div>
</div></div>
 <div class="g4" id="vdk">${vdKpis()}</div>
 ${vd.tab==='t'?`<div class="flt vd-bar"><label class="srch tk-grow">${ic('search',16)}<input id="vdq" placeholder="Buscar por produto, cliente, CPF, cupom ou referência" value="${tkEsc(vd.q)}"></label>
 <button class="fb vd-fbtn${vdNF()?' act':''}" data-vfil>${ic('filter',14)}<b>Filtros</b>${vdNF()?`<span class="vd-n">${vdNF()}</span>`:''}</button>
 <div class="dd"><button class="fb" data-vdd="o"><span>Ordenar</span><b>${VORD.find(o=>o[0]===vd.ord)[1]}</b>${ic('down',14)}</button><div class="pp" hidden data-vpp="o">${VORD.map(o=>`<button data-vo="${o[0]}"${o[0]===vd.ord?' class="on"':''}>${o[1]}${o[0]===vd.ord?ic('check',14):''}</button>`).join('')}</div></div>
 <button class="tk-clear" data-vclrall${vdNF()||vd.q?'':' hidden'}>Limpar filtros</button></div>
 <div id="vdlist">${vdTx()}</div>`:`<div id="vdres">${vdRes()}</div>`}
 <p class="note">* Considera apenas vendas confirmadas (exclui pendentes e canceladas). Margem estimada pelo custo médio dos produtos.</p></div>`;
PGi['Vendas']=()=>{const ct=$('ct'),re=()=>{render();},list=()=>{const l=document.getElementById('vdlist');if(l)l.innerHTML=vdTx();const c=ct.querySelector('[data-vclrall]');if(c)c.hidden=!(vdNF()||vd.q)};
 const closeAll=()=>{ct.querySelectorAll('[data-vpp]').forEach(p=>p.hidden=true);ct.querySelectorAll('.fb.open').forEach(b=>b.classList.remove('open'))};
 ct.onchange=null;
 ct.oninput=e=>{if(e.target.id==='vdq'){vd.q=e.target.value;vd.pg=0;vd.open=null;list()}};
 ct.onclick=e=>{const t=e.target,q=s=>t.closest(s);
  const dd=q('[data-vdd]');if(dd){const p=ct.querySelector(`[data-vpp="${dd.dataset.vdd}"]`),was=!p.hidden;closeAll();p.hidden=was;dd.classList.toggle('open',!was);return}
  const g=q('[data-vg]');if(g){vd.g=g.dataset.vg;vd.pg=0;re();return}
  const p=q('[data-vp]');if(p){vd.per=p.dataset.vp;if(vd.per!=='c'){vd.pg=0;re()}else{ct.querySelector('[data-vcu]').hidden=false;const r=vdRange();ct.querySelector('#vd1').value=tkIso(vd.cu?vd.cu[0]:r[0]);ct.querySelector('#vd2').value=tkIso(vd.cu?vd.cu[1]:r[1])}return}
  if(q('[data-vap]')){const a=new Date(ct.querySelector('#vd1').value+'T00:00'),b=new Date(ct.querySelector('#vd2').value+'T23:59:59');if(!isNaN(a)&&!isNaN(b)){vd.cu=a<=b?[a,b]:[b,a];vd.pg=0;re()}return}
  const o=q('[data-vo]');if(o){vd.ord=o.dataset.vo;vd.pg=0;re();return}
  const x=q('[data-vxp]');if(x){closeAll();if(x.dataset.vxp==='PDF'){sub='Relatório de vendas';render()}else gsToast('Planilha CSV gerada',{sub:`${vdN(vdBase().length)} transações`});return}
  if(q('.pp'))return;closeAll();
  const br=q('[data-vbr]');if(br){vd.br=br.dataset.vbr;const r=document.getElementById('vdres');if(r)r.innerHTML=vdRes();return}
  const tb=q('[data-vtab]');if(tb){vd.tab=tb.dataset.vtab;re();return}
  if(q('[data-vfil]')){vd.drawer=JSON.parse(JSON.stringify(vd.f));vdOpenDrawer();return}
  if(q('[data-vclrall]')){vd.f={};vd.q='';vd.pg=0;re();return}
  const pg=q('[data-vpg]');if(pg&&!pg.disabled){vd.pg+=pg.dataset.vpg==='next'?1:-1;vd.open=null;list();return}
  const tr=q('[data-tx]');if(tr){vdOpenTx(+tr.dataset.tx);return}};
 ct.onkeydown=e=>{const tr=e.target.closest&&e.target.closest('[data-tx]');if(tr&&(e.key==='Enter'||e.key===' ')){e.preventDefault();vdOpenTx(+tr.dataset.tx)}};};
function vdOpenDrawer(){let ov=document.querySelector('.vd-ov');const html=vdDrawer();if(ov){const sc=ov.querySelector('.vd-dbody').scrollTop;ov.outerHTML=html;ov=document.querySelector('.vd-ov');ov.querySelector('.vd-dbody').scrollTop=sc;ov.style.animation='none';ov.querySelector('.vd-drw').style.animation='none'}else{document.body.insertAdjacentHTML('beforeend',html);ov=document.querySelector('.vd-ov')}
 const close=()=>{ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 ov.onclick=e=>{const t=e.target;if(t===ov||t.closest('[data-vx]')){close();return}
  const c=t.closest('[data-fk]');if(c){const k=c.dataset.fk,v=c.dataset.fv,a=vd.drawer[k]=vd.drawer[k]||[];const i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);document.removeEventListener('keydown',esc);vdOpenDrawer();return}
  if(t.closest('[data-vclr]')){vd.drawer={};document.removeEventListener('keydown',esc);vdOpenDrawer();return}
  if(t.closest('[data-vapply]')){vd.f=vd.drawer;vd.pg=0;vd.open=null;close();render()}}}
