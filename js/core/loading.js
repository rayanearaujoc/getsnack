/* ===== Carregamento e transição ===== */
let LOAD=false,LT=0;const HEAVY=new Set(['Dashboard','Indicadores financeiros','Vendas','Conciliação','Hist. perdas']);
function goLoad(ms){LOAD=true;render();$('ct').scrollTop=0;clearTimeout(LT);LT=setTimeout(()=>{LOAD=false;const ct=$('ct');ct.classList.remove('enter');render();void ct.offsetWidth;ct.classList.add('enter');setTimeout(()=>ct.classList.remove('enter'),900)},ms||650)}
const sk=(w,h,r)=>`<span class="sk" style="width:${w};height:${h}px${r?';border-radius:'+r+'px':''}"></span>`;
function skel(k){const kp=n=>`<div class="sk-row sk-k${n}">${Array.from({length:n},()=>`<div class="sk-card">${sk('40%',12)}${sk('60%',22)}</div>`).join('')}</div>`;
 const fl=`<div class="sk-flt">${sk('220px',42,10)}${sk('220px',42,10)}${sk('220px',42,10)}</div>`;
 const tb=`<div class="sk-card sk-tb"><div class="sk-th"></div>${Array.from({length:7},()=>`<div class="sk-tr">${sk('28%',12)}${sk('14%',12)}${sk('12%',12)}${sk('16%',12)}</div>`).join('')}</div>`;
 const ch=h=>`<div class="sk-card">${sk('30%',14)}<div style="height:16px"></div>${sk('100%',h,10)}</div>`;
 const pp=`<div class="sk-paper">${sk('22%',12)}${sk('40%',26)}${sk('70%',12)}<div style="height:24px"></div>${sk('100%',120,8)}<div style="height:24px"></div>${Array.from({length:6},()=>sk('100%',12)).join('')}</div>`;
 let b;if(/^Hist|^Tarefas$/.test(k))b=kp(4)+fl+tb;else if(/^Relatório de|Extrato/.test(k))b=pp;else if(k==='Relatório')b=`<div class="sk-card">${sk('30%',16)}<div style="height:20px"></div><div class="sk-row sk-k2">${sk('100%',42,10)}${sk('100%',42,10)}</div></div>`;
 else if(/Indicadores|Vendas|Conciliação/.test(k))b=kp(4)+`<div class="sk-row sk-c">${ch(220)}${ch(220)}</div>`+tb;else b=kp(4)+tb;
 return `<div class="sk-wrap" role="status" aria-label="Carregando">${b}</div>`}
