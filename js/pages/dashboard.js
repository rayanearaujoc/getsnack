/* ===== Dashboard ===== */
const DGA=[['Tratortem',118.4],['ReGra',104.25],['Pacto',71.3],['IPOG 2º',40.9],['Center X',36.8],['Rede JS',34.2],['IPOG 4º',31.5],['URBS Aluga',30.1],['Vittá',29.37],['Carpal',27.6],['Tencel',21.05],['Pontua',11.2]];
PA['Dashboard']=()=>`<div class="ix db-ph"><div class="dd"><button class="fb" aria-haspopup="true"><span>Período</span><b id="pv"></b><em id="pr"></em>${ic('down',14)}</button><div class="pp" id="pp" hidden><div id="pl"></div><div class="cu" id="pc2" hidden><label>De<input type="date" id="d1"></label><label>Até<input type="date" id="d2"></label><button class="ap" id="ap">Aplicar</button></div></div></div><div hidden><b id="gv"></b><div id="gl"></div><b id="cv"></b><div id="cl"></div></div></div>`;
function dbGond(){const S=[...DGA].sort((a,b)=>b[1]-a[1]),hi=S.slice(0,6),lo=S.slice(-6).reverse(),mx=S[0][1],n=S.length;
 const row=(g,c)=>{const i=S.indexOf(g);return `<div class="db-gr ${c}" data-tt="${tt(g[0],ixF(g[1])+', '+(g[1]/TOT*100).toFixed(1).replace('.',',')+'% do faturamento<br>'+(i+1)+'º de '+n)}"><span class="db-gn">${g[0]}</span><div class="db-gb"><i style="width:${g[1]/mx*100}%"></i></div><b>${ixF(g[1])}</b></div>`};
 return `<div class="db-g2"><div><h4>Maior faturamento</h4>${hi.map(g=>row(g,'hi')).join('')}</div><div><h4>Menor faturamento</h4>${lo.map(g=>row(g,'lo')).join('')}</div></div>`}
PG['Dashboard']=()=>`<div class="ix db"><div class="g4 db-k"><div class="cd kp ft"><small>Vendas no período</small><b>${ixF(TOT)}</b><span><span id="kpl">Últimos 7 dias</span>, hoje ${ixF(TW[2])}</span></div>
<div class="cd kp"><small>Ticket médio</small><b>${ixF(7.14)}</b><span>por venda</span></div>
<div class="cd kp"><small>Nº de vendas</small><b>78</b><span>89 itens</span></div>
<div class="cd kp"><small>Margem e markup</small><b>46,2%</b><span>Markup 85,9%</span></div></div>
<div class="gr"><div class="c7"><div class="cd" style="height:100%;margin:0"><div class="hd2"><h3>Crescimento</h3><div class="fg2"><em>Faturamento acumulado em 2026<b>${ixF(MV.slice(1).reduce((a,b)=>a+b,0))}</b></em><em>Maior faturamento (${MN[MV.indexOf(Math.max(...MV))]} 2026)<b>${ixF(Math.max(...MV))}</b></em></div></div><div class="rel" id="xg"></div></div></div>
<div class="c5"><div class="cd" style="height:100%;margin:0;display:flex;flex-direction:column"><div class="ch"><h3>Vendas por dia da semana</h3><div class="lg"><span><i style="background:#1D7153"></i>Essa semana</span><span><i style="background:#bfdccf"></i>Semana passada</span><span><i style="background:#fff;border:1.5px solid #2f3a35"></i>Média dos dias</span></div></div>
<div class="rel" id="xw"></div></div></div></div>
<div class="cd db-pm"><div class="ch"><h3>Métodos de pagamento</h3></div><div class="db-pmg">
<div class="db-ch">${CH.map(c=>`<div data-tt="${tt(c[0],ixF(TOT*c[1])+', '+Math.round(c[1]*100)+'%, '+c[2]+' vendas')}"><small>${c[0]}</small><b>${ixF(TOT*c[1])}</b><span>${Math.round(c[1]*100)}%, ${c[2]} vendas</span></div>`).join('')}</div>
<div class="dn">${ixDonut()}</div>
<ul class="pm">${PMS.map(m=>`<li data-tt="${tt(m[0],ixF(TOT*m[1])+', '+Math.round(m[1]*100)+'%')}"><i style="background:${m[2]}"></i>${m[0]}<b>${ixF(TOT*m[1])}</b><em>${Math.round(m[1]*100)}%</em></li>`).join('')}</ul></div></div>
<div class="cd db-gd"><div class="ch"><h3>Faturamento por gôndola</h3></div>${dbGond()}</div>
<p class="note">* Considera apenas vendas confirmadas (exclui pendentes e canceladas).</p>
<div class="xp cd" id="p2" hidden></div><div class="xp" id="p3" hidden></div></div>`;
PGi['Dashboard']=()=>PGi['Indicadores financeiros']();
