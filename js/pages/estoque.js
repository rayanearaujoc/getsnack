/* ===== Estoque: Escanear NF-e, Acompanhar NF-e, Inventário, Produtos ===== */
const esR=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const esD=(d,h,m)=>{const x=tkD0(d);x.setHours(h,m);return x};
Object.assign(HKI,{'Notas':'files','Valor total':'doc','Itens':'box','Chaves inconsistentes':'alert','Lotes':'box','Unidades em estoque':'clip'});
P.loss='<path d="M16 16h6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><path d="M3.29 7 12 12l8.71-5"/><path d="M12 22V12"/>';
P.img='<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>';P.minus='<path d="M5 12h14"/>';P.shelf='<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18"/>';
P.link='<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>';
P.copy='<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>';

/* Fotos dos produtos (as mesmas do sistema atual) */
const SB='https://hcuzrcwyvwuuyxomcmkg.supabase.co/storage/v1/object/public/product-images/',BB='https://d28250becc7738f71de571da9895d6fe.cdn.bubble.io/';
const IMG={'Doritos sweet chili 32g':BB+'f1761950713475x593490080499346200/190953-800-auto.webp','Nutrata Whey Grego Brownie de Chocolate 40g':SB+'283851d2-d7da-4470-8cf1-58de10422dae.jpg','Nutrata Caramel Protein 45g':SB+'2ef5e9f8-2a5c-420a-8027-b74256213d31.jpg','Nutrata Whey Grego Mousse de Maracujá 40g':SB+'c8fdd8ee-041a-4284-8486-851c19db4cc0.webp','Nutrata Dark Caramel Protein 45g':SB+'6a1467df-fca1-4486-88a3-0fcb6ede1fde.webp','Nutrata Whey Grego Torta Limão 40g':SB+'0e1f7f6a-f3e0-4c02-8f23-637da8d35a73.webp','Nutrata Whey Brigadeiro 40g':BB+'f1761218673454x488057788514756540/nutrata_whey_grego_40g_display_c_12_barras_brigadeiro_335_2_ee470cb7374ba23a134f6eef77a5020c.webp','Nutrata Bacio de Latte Caramelo Salgado 45g':SB+'e3174472-448d-495e-8338-2dbd2e7dda64.png','Nutrata Whey Grego Cookies & Cream 40g':SB+'9fed5960-5294-4c49-b957-a180896864f4.jpeg','YoPro Nutrata Morango 55g':BB+'f1761219204325x160219595149650780/nutrata_yopro_55g_display_c_12_barras_morango_com_chocolate_branco_343_2_2afb218eb0b03bae88305626e87f8eb1.webp','Nuts Chocolate 25g':SB+'7fe42925-c3ac-4b7d-817e-501f9ea3d6c2.jpeg','Monster Pacific Punch 473ml':SB+'71dae5ec-5189-48f6-b3fb-0c2f36e67ffe.jpeg','Monster Ultra Watermelon 473ml':SB+'30cf3e26-86bc-4238-9043-a83413041ad9.jpeg','Sprite Sem Açúcar 350ml':BB+'f1759151216354x432247583308422700/sprite-sem-acucar.png','YoPro Nutrata Chocolate 55g':BB+'f1761219114340x329542954026367700/yo%20pro%20nutrata%20chocolate.webp','La Fruit Maracujá 350ml':SB+'19c95857-ba5c-41db-90bc-7ddb1b9ed35e.webp','Monster 269ml':BB+'f1756913398940x551219924162398500/energetico_monster_tradicional_lata_269ml_c_06_1205_1_2ec24548363cb51ab356972ffa48d125.webp','Chocolate Lollo 28g':BB+'f1764873474007x927089307072492800/20240830005154_8132991868_DMZ.png','Prestígio 33g':BB+'f1745859896341x459268464671165360/prestigio-33g.webp',
'&Joy Barra Sortidas':BB+'f1714719661994x139812524223265730/29.png','+Mu Choco Wheyfer 6g Mix':BB+'f1756234465666x183627345934468160/Snacks.png','Açaí Polpa Turma da Mônica 220ml':BB+'f1759498489863x206198054223139870/acai_polpa_norte%2B220ml.png','Água com gás Indaiá':BB+'f1759240532454x287402773418079500/agua_gas_indaia.webp','Água com Gás Lia 500ml':BB+'f1714700929054x381492625474079800/3.png','Água com Gás Mineiro 500ml':BB+'f1764864012232x477234939587497700/220800_56f9fc5f203944239e0b1cd7d4f4e688~mv2.avif','Água Premium Lindoia com Gás 510ml':SB+'c8301dc7-dbe3-49a7-9e06-132db48c13f1.webp','Água sem Gás 350 ml':BB+'f1745861606420x830330570725379000/agua-sem-gas-350.jpeg','Água Tônica 269ml':BB+'f1714700870026x654859694653552300/7.png','Amendoim Dacolônia 140g':BB+'f1745861578094x479316512554523140/amedoim-dacolonia-140g.webp','Amendoim Mendorato 24g':BB+'f1714719366819x428837220106532700/39.png','Amendoim Ovinho Elma Chips 65g':SB+'14cdd443-4442-41e5-8f7e-0885bd5f1416.webp','Arcor Rocklets 40g':BB+'f1771942963865x365038677573104960/1xg.avif','Azedinha Morango 29g':SB+'56f15770-7124-451d-aed9-89b5bf5d65d5.jpeg','Azedinha Uva 29g':SB+'45ce7ee4-c9bd-4c25-b31a-e4c0b5747f81.jpeg','Azedinho Uva 27,9g':SB+'ce689165-e66d-4ee2-b7cf-929b4835bc4e.jpeg','B-Ready 22g Nutella':BB+'f1758902427923x467914689801904640/bready_nutella.webp','Baconzitos 34g':BB+'f1768231038475x896118794006901200/salgadinho-bacon-elma-chips-baconzitos-34g_jpg.webp','Bala Dadinho 90g':SB+'053987d8-7106-43bd-9243-9c834dc09fd7.jpeg','Bala Dadinho Zero 90g':SB+'853174e3-91c9-4414-9e31-a10ae7bd8fd1.jpeg','Bananinha 0% 25g':BB+'f1756234658140x133792061487608260/doce_banana_rei_doces_25g_c_castanh_8df11993-329e-4416-8199-14610c108fa0.jpeg','Bananinha Paraibuna':BB+'f1755198178059x262766753430390120/bananada-sem-acucar-23g-bananinha-paraibuna.jpg','Barra Garoto Crunch 80g':BB+'f1765995585008x368625263685151040/WhatsApp%20Image%202025-12-13%20at%2015.34.12.jpeg','Barra Supino Banana com Chocolate Branco 24g':SB+'dcd67683-4195-4c18-81f3-9f8ae6fc46bf.jpeg','Barra Supino com Chocolate ao Leite 24g':SB+'21ea0fc4-ed8a-45d3-8166-e997d73e7cb5.jpeg','Barra Supino Mix 24g':BB+'f1757354925902x998496327989499000/61LZpHrvmJL._UF894%2C1000_QL80_.jpg'};
const esPh=(n,s)=>`<span class="es-ph${s?' '+s:''}">${IMG[n]?`<img src="${IMG[n]}" alt="" loading="lazy" onerror="this.remove()">`:''}${ic('box',16)}</span>`;
const esPN=(n,sub)=>`<div class="es-pn">${esPh(n)}<div><span class="es-nm">${tkEsc(n)}</span>${sub||''}</div></div>`;

/* ---------- Notas ---------- */
const NFST={p:'Pendente',a:'Em ajuste',c:'Concluída'};
const NF=[[126478,'3','COMERCIAL DE SECOS E MOLHADOS CE LTDA','06.299.297/0001-14','p',812.4,0,9,14],[45702,'1','CANAA COMMERCE LTDA','31.301.487/0001-76','a',1204.9,0,11,12],[8231,'136','PEPSICO DO BRASIL LTDA','31.565.104/0181-14','a',690.15,1,16,8],
[126477,'3','COMERCIAL DE SECOS E MOLHADOS CE LTDA','06.299.297/0001-14','c',795.96,5,12,53,12],[45661,'1','CANAA COMMERCE LTDA','31.301.487/0001-76','c',1833.12,5,12,52,17],[125967,'3','COMERCIAL DE SECOS E MOLHADOS CE LTDA','06.299.297/0001-14','c',1696.01,13,13,19,16],
[125695,'3','COMERCIAL DE SECOS E MOLHADOS CE LTDA','06.299.297/0001-14','c',2262.3,15,7,45,15],[125699,'3','COMERCIAL DE SECOS E MOLHADOS CE LTDA','06.299.297/0001-14','c',317.4,15,7,45,5],[125711,'3','COMERCIAL DE SECOS E MOLHADOS CE LTDA','06.299.297/0001-14','c',647.35,15,7,44,7],[8219,'136','PEPSICO DO BRASIL LTDA','31.565.104/0181-14','c',543.51,18,9,1,4],
[41502,'1','B J V ATACADO E VAREJO DE ALIMENTOS E EM','31.307.035/0001-00','c',2795.12,18,8,55,80],[719505,'38','REFRESCOS BANDEIRANTES IND. E COM. LTDA','03.380.763/0015-07','c',264.22,22,9,14,2],[719503,'38','REFRESCOS BANDEIRANTES IND. E COM. LTDA','03.380.763/0015-07','c',464.37,22,9,13,2],
[125005,'3','COMERCIAL DE SECOS E MOLHADOS CE LTDA','06.299.297/0001-14','c',2490.84,26,14,24,17],[22465,'1','Produtos Alimentícios Explosão LTDA','01.121.126/0001-87','c',422.2,26,14,22,9],[8192,'136','PEPSICO DO BRASIL LTDA','31.565.104/0181-14','c',2068.86,28,16,25,17]]
 .map(x=>({n:x[0],s:x[1],f:x[2],cnpj:x[3],st:x[4],v:x[5],at:esD(x[6],x[7],x[8]),it:x[9]||[6,9,4][x[0]%3]}));
const nfKey=n=>('5226'+'11'+n.cnpj.replace(/\D/g,'')+'55'+n.s.padStart(3,'0')+String(n.n).padStart(9,'0')+'1'+String(n.n*7919).slice(0,7)+'6').slice(0,44).padEnd(44,'0');
const nfBd=st=>st==='c'?'<span class="tk-badge">Concluída</span>':`<span class="hs-bd${st==='a'?' md':''}">${NFST[st]}</span>`;
const NFdef={per:'all',st:'',pg:0},nfS=hsNew({st:'',q:''});
/* Escanear NF-e */
let esKey='',esTyp=false;
const esAdj=()=>NF.filter(n=>n.st==='a');
PG['Escanear NF-e']=()=>{const aj=esAdj();return `<div class="ix tk hs es es-sc">
 <div class="gs-card es-scan${esTyp||esKey?' typ':''}">
  <button class="es-frame es-mob" data-escam aria-label="Abrir scanner">${ic('frame',30)}<span>Escaneie ou digite o código de barras da nota</span></button>
  <button class="gs-btn gs-btn--primary es-big es-mob" data-escam>${ic('scan',18)}Abrir scanner</button>
  <div class="es-or es-mob"><span>ou digite</span></div>
  <div class="es-dhr es-dsk"><div><b class="es-dh">Ler nota fiscal</b><span class="es-dhs">Use a câmera ou digite o código da nota.</span></div><div class="es-ch"><button class="gs-btn" data-escam>${ic('scan',16)}Usar câmera</button><button class="gs-btn${esTyp?' is-on':''}" data-estyp>${ic('edit',16)}Digitar código</button></div></div>
  <div class="es-row"><div class="gs-field"><label class="gs-label" for="eskey">Chave da NF-e ou código da nota</label><input class="gs-input" id="eskey" inputmode="numeric" autocomplete="off" placeholder="44 números da chave de acesso" value="${esKey}"><span class="gs-error" hidden>A chave tem 44 números.</span></div>
  <div class="es-acts"><button class="gs-btn gs-btn--primary es-big" id="esok"${esKey?'':' disabled'}>${ic('check',16)}Confirmar nota</button></div></div>
 </div>
 <button class="gs-card es-adj es-mob" data-esadj><span class="tk-kic">${ic('alert',18)}</span><span><b>Notas aguardando ajuste</b><small>Notas com diferença na conferência</small></span><span class="hs-bd md">${aj.length}</span>${ic('right',16)}</button>
 <div class="es-dsk"><h2 class="es-h2">Aguardando ajuste</h2>${nfTbl(aj,aj.length,0,'Nenhuma nota aguardando ajuste.',1)}</div>
</div>`};
PGi['Escanear NF-e']=()=>{const ct=$('ct'),inp=$('eskey'),ok=$('esok'),er=inp.nextElementSibling;ct.onchange=null;ct.onkeydown=null;
 ct.oninput=e=>{if(e.target===inp){esKey=inp.value.replace(/\D/g,'').slice(0,44);inp.value=esKey;ok.disabled=!esKey;er.hidden=true;inp.removeAttribute('aria-invalid')}};
 ct.onclick=e=>{const q=s=>e.target.closest(s);
  if(q('[data-escam]')){esCam(k=>{esKey=k;inp.value=k;ok.disabled=false;er.hidden=true;inp.removeAttribute('aria-invalid')});return}
  const nb=q('[data-nfit]');if(nb){nfOpen(nb.dataset.nfit);return}
  if(q('[data-estyp]')){esTyp=true;render();setTimeout(()=>{const i=$('eskey');if(i)i.focus()},0);return}
  if(q('[data-esadj]')){nfS.st='a';nfS.pg=0;act='Acompanhar NF-e';render();return}
  if(q('#esok')){if(esKey.length<8){er.hidden=false;inp.setAttribute('aria-invalid','true');inp.focus();return}
   ok.disabled=true;ok.innerHTML='<span class="sp"></span>Enviando';setTimeout(()=>{esKey='';render();gsToast('Nota enviada para conferência')},700)}}};

/* Câmera simulada: lê sozinha depois de 2 s */
function esCam(done,tip){const ov=document.createElement('div');ov.className='es-cam gs';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Scanner da nota');
 ov.innerHTML=`<div class="es-ct"><b>Escanear nota</b><button class="es-x" aria-label="Fechar scanner">${ic('x',18)}</button></div>
 <div class="es-vf"><i></i><i></i><i></i><i></i><span class="es-ln"></span></div>
 <p class="es-tip">${tip||'Aponte para o código de barras da nota'}</p>
 <button class="es-type">Digitar o código</button>`;
 document.body.appendChild(ov);const close=()=>{clearTimeout(t);ov.remove()};
 ov.onclick=e=>{if(e.target.closest('.es-x,.es-type')){close();if(e.target.closest('.es-type'))$('eskey').focus()}};
 const t=setTimeout(()=>{ov.classList.add('ok');ov.querySelector('.es-tip').textContent='Nota lida';setTimeout(()=>{close();done('52261106299297000114550030001264781000126478');gsToast('Código lido')},700)},2000)}

/* Acompanhar NF-e */
const nfList=()=>{const q=(nfS.q||'').toLowerCase().replace(/[.\/-\s]/g,'');return NF.filter(n=>(!nfS.st||n.st===nfS.st)&&hsIn(nfS,n.at)&&(!q||(n.n+' '+n.f+' '+n.cnpj+' '+nfKey(n)).toLowerCase().replace(/[.\/-\s]/g,'').includes(q)))};
const nfTbl=(rows,tot,pg,em,ck)=>hsTbl([['Nota'],['Fornecedor'],['Registrada em'],['Itens','r'],['Valor','r'],['Situação'],['Ações','us-acth']],rows.map(n=>`<tr><td><b>Nº ${n.n}</b><small class="es-sub">NF-e, série ${n.s}, GO</small></td><td><span class="es-nm">${tkEsc(n.f)}</span><small class="es-sub">${n.cnpj}</small></td><td class="mu">${hDT(n.at)}</td><td class="r mu">${n.it}</td><td class="r"><b>${esR(n.v)}</b></td><td>${nfBd(n.st)}</td><td class="us-acth"><div class="us-ac">${ck?`<button class="gs-ib us-act" data-nfit="${n.n}" title="Conferir nota" aria-label="Conferir nota ${n.n}">${ic('check',16)}</button>`:`<button class="gs-ib" data-nfit="${n.n}" title="Ver nota" aria-label="Ver nota ${n.n}">${ic('eye',16)}</button>`}</div></td></tr>`),tot,pg,'notas',em);
const nfCard=n=>`<button class="gs-card es-nfc" data-nfit="${n.n}"><span class="es-nft"><b>Nº ${n.n}</b>${nfBd(n.st)}</span><span class="es-nff">${tkEsc(n.f)}</span><span class="es-nfm">Série ${n.s}, GO<i></i>${n.cnpj}</span><span class="es-nfb"><span class="es-dt">${ic('cal',14)}${hDT(n.at)}</span><b>${esR(n.v)}</b></span></button>`;
const nfKp=l=>hsKp([['Notas',vdN(l.length)],['Valor total',esR(l.reduce((a,n)=>a+n.v,0))],['Itens',vdN(l.reduce((a,n)=>a+n.it,0))],['Chaves inconsistentes','0']]);
const nfBody=()=>{const l=nfList(),rows=hsPage(l,nfS);const k=$('nfkp');if(k)k.innerHTML=nfKp(l);return `<div class="es-dsk">${nfTbl(rows,l.length,nfS.pg,'Nenhuma nota encontrada.')}</div>
 <div class="es-mob"><div class="es-grid">${rows.length?rows.map(nfCard).join(''):`<div class="gs-card es-empty">Nenhuma nota encontrada.</div>`}</div>${l.length>TKPS?`<div class="cd tk-tbl es-pg">${tkPgn(nfS.pg,l.length,'notas')}</div>`:''}</div>`};
const DANFE=[['Portal Nacional da NF-e','Consulta oficial da SEFAZ. Cole a chave e resolva o captcha para ver a nota completa.',1],['Meu DANFE','Gera o espelho do DANFE em PDF a partir da chave. Prático quando só falta o documento para imprimir.'],['DANFE Online','Alternativa para gerar o PDF quando o Meu DANFE estiver fora do ar.']];
function nfOpen(id){const n=NF.find(x=>x.n==id),k=nfKey(n),kf=k.replace(/(\d{4})(?=\d)/g,'$1 ');
 hsModal(`NF-e Nº ${n.n}`,tkEsc(n.f),`<section class="vm-s"><dl class="hs-dl">${[['Situação',nfBd(n.st)],['Valor total',esR(n.v)],['Série',n.s],['UF do emitente','GO'],['Emissão',String(n.at.getMonth()+1).padStart(2,'0')+'/'+n.at.getFullYear()],['Itens',n.it],['CNPJ do emitente',n.cnpj],['Registrada',hDT(n.at)]].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></section>
 <section class="vm-s"><div class="gs-field"><span class="gs-label">Chave de acesso</span><button class="es-key" data-cpk="${k}" title="Copiar chave"><code>${kf}</code>${ic('copy',16)}</button><span class="gs-help">Clique para copiar.</span></div></section>
 <section class="vm-s"><b class="es-sh">Emitir espelho / DANFE</b><p class="es-shp">A chave é copiada ao abrir o portal. Lá é só colar para gerar o PDF.</p><div class="es-links">${DANFE.map(d=>`<button class="es-lk${d[2]?' of':''}" data-danfe="${k}"><span><b>${d[0]}${d[2]?' <span class="tk-badge">Oficial</span>':''}</b><small>${d[1]}</small></span>${ic('link',16)}</button>`).join('')}</div></section>`);
 const md=document.querySelector('.hs-md');md.onclick=e=>{const c=e.target.closest('[data-cpk],[data-danfe]');if(!c)return;try{navigator.clipboard.writeText(c.dataset.cpk||c.dataset.danfe)}catch(_){}gsToast(c.dataset.cpk?'Chave copiada':'Chave copiada, abra o portal e cole')}}
PA['Acompanhar NF-e']=()=>`<button class="btn pri" id="nfexp">${ic('download',16)}<span class="bl">Exportar CSV</span></button>`;
PG['Acompanhar NF-e']=()=>`<div class="ix tk hs es"><div id="nfkp">${nfKp(nfList())}</div><div class="flt"><label class="srch tk-grow">${ic('search',16)}<input id="nfq" placeholder="Nº da nota, fornecedor, CNPJ ou chave" value="${tkEsc(nfS.q)}" aria-label="Pesquisar nota"></label>
 ${hsSel('Situação','st',[['','Todas'],['p','Pendentes'],['a','Em ajuste'],['c','Concluídas']],nfS.st)}${hsPer(nfS)}${hsClr(nfS,NFdef)}</div><div id="nfbox">${nfBody()}</div></div>`;
PGi['Acompanhar NF-e']=()=>{hsWire(nfS,Object.assign({q:''},NFdef),q=>{
  if(q('#nfexp'))return gsToast('CSV das notas exportado');
  const b=q('[data-nfit]');if(b)nfOpen(b.dataset.nfit)});
 $('ct').oninput=e=>{if(e.target.id==='nfq'){nfS.q=e.target.value;nfS.pg=0;$('nfbox').innerHTML=nfBody()}}};

/* Filtro avançado de categorias (painel lateral) */
const esK=p=>p.c+'›'+p.sc;
const esNF=s=>(s.f||[]).length;
const esFBtn=s=>`<button class="fb vd-fbtn${esNF(s)?' act':''}" data-esfil>${ic('filter',14)}<b>Filtros</b>${esNF(s)?`<span class="vd-n">${esNF(s)}</span>`:''}</button>`;
function esDrawer(s,base,word,apply){let d=[...(s.f||[])];const draw=()=>{const cats=[...new Set(base.map(p=>p.c))].sort(),n=base.filter(p=>!d.length||d.includes(esK(p))).length;
 return `<div class="gs-overlay gs vd-ov"><div class="vd-drw" role="dialog" aria-modal="true" aria-label="Filtros"><header><h3>Filtros</h3><button class="gs-modal__x" style="position:static" data-vx aria-label="Fechar">${ic('x',16)}</button></header>
 <div class="vd-dbody">${cats.map(c=>`<section><h4>${c}</h4>${[...new Set(base.filter(p=>p.c===c).map(p=>p.sc))].sort().map(v=>{const k=c+'›'+v,on=d.includes(k);return `<button class="vd-ck${on?' is-on':''}" data-fk="${tkEsc(k)}" role="checkbox" aria-checked="${on}"><span class="gs-box">${ic('check',11)}</span><span class="l">${tkEsc(v)}</span><em>${vdN(base.filter(p=>esK(p)===k).length)}</em></button>`}).join('')}</section>`).join('')}</div>
 <footer><button class="gs-btn" data-vclr>Limpar</button><button class="gs-btn gs-btn--primary" data-vapply style="flex:1">Ver ${vdN(n)} ${word}</button></footer></div></div>`};
 document.body.insertAdjacentHTML('beforeend',draw());let ov=document.querySelector('.vd-ov');
 const close=()=>{ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 const re=()=>{const sc=ov.querySelector('.vd-dbody').scrollTop,h=draw();ov.outerHTML=h;ov=document.querySelector('.vd-ov');ov.style.animation='none';ov.querySelector('.vd-drw').style.animation='none';ov.querySelector('.vd-dbody').scrollTop=sc;ov.onclick=click};
 const click=e=>{const t=e.target;if(t===ov||t.closest('[data-vx]')){close();return}
  const c=t.closest('[data-fk]');if(c){const k=c.dataset.fk,i=d.indexOf(k);i<0?d.push(k):d.splice(i,1);re();return}
  if(t.closest('[data-vclr]')){d=[];re();return}
  if(t.closest('[data-vapply]')){s.f=d;s.pg=0;close();apply()}};ov.onclick=click}

/* ---------- Produtos (catálogo) ---------- */
let PRD=[['&Joy Barra Sortidas','Barras','Barras de Cereal','',5.4,3.29,1],['+Mu Choco Wheyfer 6g Mix','Doces','Chocolates','',11.3,6.86,1],['Açaí Polpa Turma da Mônica 220ml','Congelados','Açaí','',15.25,8.24],['Água com gás Indaiá','Bebidas','Águas com Gás','7896445490550',3.6,1.95],
['Água com Gás Lia 500ml','Bebidas','Águas com Gás','7898165420039',4,2.14],['Água com Gás Mineiro 500ml','Bebidas','Águas com Gás','7897184000727',2.75,1.52],['Água Premium Lindoia com Gás 510ml','Bebidas','Águas com Gás','7898210050525',4.5,2.1],['Água sem Gás 350 ml','Bebidas','Águas','',2.6,1.4],
['Água Tônica 269ml','Bebidas','Águas','',4.85,2.62],['Amendoim Dacolônia 140g','Doces','Amendoim','',6.85,3.69],['Amendoim Mendorato 24g','Snacks','Nuts e Mixes','7896336016111',2.25,1.22],['Amendoim Ovinho Elma Chips 65g','Snacks','Salgadinhos','7892840818258',6.5,3.5],
['Arcor Rocklets 40g','Doces','Chocolates','7898142853720',4.9,2.65],['Azedinha Morango 29g','Balas','Balas','7896286614191',1.8,0.9],['Azedinha Uva 29g','Balas','Balas','7896286615334',1.8,0.9],['Azedinho Uva 27,9g','Balas','Balas','7891151039710',1.8,0.85],
['B-Ready 22g Nutella','Doces','Chocolates','7898024397915',6.4,3.4],['Baconzitos 34g','Snacks','Salgadinhos','7892840824815',5.6,3.04],['Bala Dadinho 90g','Balas','Balas','7898530840486',9.35,5],['Bala Dadinho Zero 90g','Balas','Balas','7898530842114',11.25,6],
['Bananinha 0% 25g','Fit','Zero Açúcar','7898619510095',3.85,2.07],['Bananinha Paraibuna','Doces','De Fruta','7896885500109',4.3,2.32],['Barra Garoto Crunch 80g','Doces','Barras','7891000397107',12.8,6.92],['Barra Supino Banana com Chocolate Branco 24g','Barras','Barras Proteicas','7896798603591',4,2.06],['Barra Supino com Chocolate ao Leite 24g','Barras','Barras Proteicas','7896798603584',4,2.06],['Barra Supino Mix 24g','Barras','Barras Proteicas','',3.5,2.1,1],
['Doritos sweet chili 32g','Snacks','Salgadinhos','7892840823566',6.5,3.4],['Nutrata Whey Grego Brownie de Chocolate 40g','Barras','Barras Proteicas','7898641590112',9.9,5.3],['Nutrata Caramel Protein 45g','Barras','Barras Proteicas','7898641590358',9.9,5.3],['Nutrata Whey Grego Mousse de Maracujá 40g','Barras','Barras Proteicas','7898641590136',9.9,5.3],['Nutrata Dark Caramel Protein 45g','Barras','Barras Proteicas','7898641590372',9.9,5.3],['Nutrata Whey Grego Torta Limão 40g','Barras','Barras Proteicas','7898641590143',9.9,5.3],['Nutrata Whey Brigadeiro 40g','Barras','Barras Proteicas','7898641590129',9.9,5.3],['Nutrata Bacio de Latte Caramelo Salgado 45g','Barras','Barras Proteicas','7898641590389',9.9,5.3],['Nutrata Whey Grego Cookies & Cream 40g','Barras','Barras Proteicas','7898641590150',9.9,5.3],['YoPro Nutrata Morango 55g','Barras','Barras Proteicas','7898641590402',11.9,6.4],['Nuts Chocolate 25g','Barras','Barras de Cereal','7896004004433',3.2,1.7],['Monster Pacific Punch 473ml','Energéticos','Tradicionais','1220000250475',11.5,6.2],['Monster Ultra Watermelon 473ml','Energéticos','Zero / Sugar Free','1220000250444',11.5,6.2],['Sprite Sem Açúcar 350ml','Refrigerantes','Zero / Diet','7894900681000',5.2,2.8],['YoPro Nutrata Chocolate 55g','Barras','Barras Proteicas','7898641590419',11.9,6.4],['La Fruit Maracujá 350ml','Bebidas','Sucos','7898192034123',6.9,3.7]]
 .map((x,i)=>({id:i,n:x[0],c:x[1],sc:x[2],bc:x[3],pv:x[4],pc:x[5],off:!!x[6]})).sort((a,b)=>a.n.localeCompare(b.n,'pt-BR'));
const prSku=p=>p.c.slice(0,3)+'-'+p.n.split(/\s+/).slice(0,2).map(w=>w.replace(/[^A-Za-zÀ-ú0-9]/g,'').slice(0,3)).join('-');
const prBy=n=>PRD.find(p=>p.n===n);
const CATS=()=>[...new Set(PRD.map(p=>p.c))].sort();
const prOff='<span class="es-off">Oculto na loja</span>';
function prView(p){const ov=document.createElement('div');ov.className='gs-overlay gs';ov.innerHTML=`<div class="gs-modal gm es-pm" role="dialog" aria-modal="true">${gmHd('Produto','')}
 <div class="gm-bd"><div class="pv-hd">${esPh(p.n,'md')}<div><b>${tkEsc(p.n)}</b><span>${p.c} › ${p.sc}</span>${p.off?'<span class="hs-bd hi">Oculto na loja</span>':'<span class="tk-badge">Visível na loja</span>'}</div></div>
 <div class="pv-pr"><div><span>Preço de venda</span><b>${esR(p.pv)}</b></div><div><span>Preço de compra</span><b>${esR(p.pc)}</b></div></div>
 <dl class="pv-dl"><div><dt>Código de barras</dt><dd>${p.bc||'Sem código'}</dd></div><div><dt>SKU</dt><dd>${prSku(p)}</dd></div></dl></div>
 <div class="gm-ft"><button class="gs-btn" data-c>Fechar</button><button class="gs-btn gs-btn--primary" data-ped>${ic('edit',16)}Editar produto</button></div></div>`;
 document.body.appendChild(ov);const close=()=>{ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-c],.gs-modal__x')){close();return}if(e.target.closest('[data-ped]')){close();prForm(p)}}}
function prForm(p){const ed=!!p,sel=(id,o,v)=>`<select class="gs-select" id="${id}">${o.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('')}</select>`;
 opModal(`${gmHd(ed?'Editar produto':'Cadastrar produto','')}<div class="gm-bd">
 <div class="es-pf"><label class="es-addph${ed&&IMG[p.n]?' has':''}" title="${ed&&IMG[p.n]?'Trocar foto':'Adicionar foto'}"><input type="file" accept="image/*" hidden data-phin>${ed&&IMG[p.n]?`<img src="${IMG[p.n]}" alt="">`:''}<span class="es-adi">${ic('img',22)}<em>${ic('plus',12)}</em></span><small>${ed&&IMG[p.n]?'Trocar foto':'Adicionar foto'}</small></label><div class="gs-field" style="flex:1"><label class="gs-label" for="prn">Nome do produto <i class="gs-req">*</i></label><input class="gs-input" id="prn" value="${ed?tkEsc(p.n):''}" placeholder="Ex.: Doritos sweet chili 32g"><span class="gs-error" hidden>Informe o nome.</span></div></div>
 <div class="gm-2"><div class="gs-field"><label class="gs-label" for="prc">Categoria</label>${sel('prc',CATS(),ed?p.c:CATS()[0])}</div><div class="gs-field"><label class="gs-label" for="prs">Subcategoria</label><input class="gs-input" id="prs" value="${ed?tkEsc(p.sc):''}" placeholder="Ex.: Salgadinhos"></div></div>
 <div class="gm-2"><div class="gs-field"><label class="gs-label" for="prpc">Preço de compra</label><input class="gs-input" id="prpc" inputmode="decimal" value="${ed?esR(p.pc):''}" placeholder="R$ 0,00"></div><div class="gs-field"><label class="gs-label" for="prpv">Preço de venda</label><input class="gs-input" id="prpv" inputmode="decimal" value="${ed?esR(p.pv):''}" placeholder="R$ 0,00"></div></div>
 <div class="gm-2"><div class="gs-field"><label class="gs-label" for="prbc">Código de barras</label><input class="gs-input" id="prbc" inputmode="numeric" value="${ed?p.bc:''}" placeholder="EAN de 13 números"></div><div class="gs-field"><label class="gs-label">SKU</label><input class="gs-input" value="${ed?prSku(p):'Gerado ao salvar'}" disabled></div></div>
 </div><div class="gm-ft"><button type="button" class="gs-btn" data-c>Cancelar</button><button class="gs-btn gs-btn--primary">${ed?'Salvar alterações':ic('plus',16)+'Cadastrar produto'}</button></div>`,ov=>{
  const n=ov.querySelector('#prn');if(!n.value.trim()){n.setAttribute('aria-invalid','true');n.parentNode.querySelector('.gs-error').hidden=false;return false}
  gsToast(ed?'Produto atualizado':'Produto cadastrado')});
 document.querySelectorAll('.gs-overlay select').forEach(s=>{if(window.fsUp)fsUp(s)});
 const fi=document.querySelector('.gs-overlay [data-phin]');if(fi)fi.onchange=()=>{const f=fi.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const l=fi.closest('.es-addph');let im=l.querySelector('img');if(!im){im=document.createElement('img');l.insertBefore(im,l.querySelector('.es-adi'))}im.src=r.result;l.classList.add('has');l.querySelector('small').textContent='Trocar foto'};r.readAsDataURL(f)}}

/* ---------- Inventário ---------- */
const INV=[['Doritos sweet chili 32g',2,0,14,15],['Nutrata Whey Grego Brownie de Chocolate 40g',16,0,10,38,'15/03/2027'],['Nutrata Caramel Protein 45g',16,0,10,32,'15/03/2027'],['Nutrata Whey Grego Mousse de Maracujá 40g',16,0,10,28,'15/03/2027'],
['Nutrata Dark Caramel Protein 45g',16,0,10,24,'02/04/2027'],['Nutrata Whey Grego Torta Limão 40g',16,0,10,24],['Nutrata Whey Brigadeiro 40g',18,0,10,17],['Nutrata Bacio de Latte Caramelo Salgado 45g',16,0,10,16],
['Nutrata Whey Grego Cookies & Cream 40g',16,0,10,15],['YoPro Nutrata Morango 55g',15,0,9,51,'20/02/2027'],['Nuts Chocolate 25g',1,0,9,40],['Monster Pacific Punch 473ml',9,0,9,27,'10/08/2027'],
['Monster Ultra Watermelon 473ml',3,3,12,28],['Sprite Sem Açúcar 350ml',6,3,12,24,'30/05/2027'],['YoPro Nutrata Chocolate 55g',6,3,9,45],['La Fruit Maracujá 350ml',12,4,8,10,'12/01/2027']]
 .map((x,i)=>{const p=prBy(x[0]);return {id:i,n:x[0],c:p.c,sc:p.sc,q:x[1],at:esD(x[2],x[3],x[4]),val:x[5]||''}});
const invS=hsNew({q:'',f:[]}),INVdef={per:'all',pg:0};
const invList=()=>INV.filter(p=>(!invS.f.length||invS.f.includes(esK(p)))&&hsIn(invS,p.at)&&(!invS.q||p.n.toLowerCase().includes(invS.q.toLowerCase())));
const invBody=()=>{const l=invList(),rows=hsPage(l,invS),q=p=>`<b class="es-qt${p.q<=2?' lo':''}">${p.q}</b>`;
 return `<div class="es-dsk">${hsTbl([['Produto'],['Categoria'],['Validade'],['Entrada'],['Qtd','r'],['Ações','us-acth']],rows.map(p=>`<tr><td>${esPN(p.n)}</td><td><span class="es-cat">${p.c}</span></td><td class="mu">${p.val||'Sem validade'}</td><td class="mu">${hDT(p.at)}</td><td class="r">${q(p)}</td><td class="us-acth"><div class="us-ac"><button class="gs-ib" data-invv="${p.id}" title="Ver produto" aria-label="Ver produto ${tkEsc(p.n)}">${ic('eye',16)}</button><button class="gs-ib es-lossb" data-invp="${p.id}" title="Registrar perda" aria-label="Registrar perda de ${tkEsc(p.n)}">${ic('loss',16)}</button><button class="gs-ib us-dis" data-invx="${p.id}" title="Excluir lote" aria-label="Excluir lote de ${tkEsc(p.n)}">${ic('trash',16)}</button></div></td></tr>`),l.length,invS.pg,'lotes','Nenhum lote encontrado.')}</div>
 <div class="es-mob"><div class="es-grid">${rows.length?rows.map(p=>`<article class="gs-card es-lot"><div class="es-lh">${esPN(p.n,`<span class="mu">${p.c}</span>`)}<span class="hs-bd${p.q<=2?' md':''}">${p.q} un</span></div>
 <div class="es-ft"><span class="es-dt">${ic('cal',14)}${hDT(p.at)}</span><span class="es-dt">${p.val?'Validade '+p.val:'Sem validade'}</span></div><div class="es-lb"><button class="gs-btn es-sm" data-invv="${p.id}">${ic('eye',14)}Ver produto</button><button class="gs-btn es-sm es-dg" data-invp="${p.id}">${ic('loss',14)}Registrar perda</button><button class="gs-ib us-dis es-del" data-invx="${p.id}" aria-label="Excluir lote">${ic('trash',16)}</button></div></article>`).join(''):`<div class="gs-card es-empty">Nenhum lote encontrado.</div>`}</div>${l.length>TKPS?`<div class="cd tk-tbl es-pg">${tkPgn(invS.pg,l.length,'lotes')}</div>`:''}</div>`};
PA['Inventário']=()=>`<button class="btn pri" id="invadd">${ic('plus',16)}<span class="bl">Adicionar lote</span></button>`;
PG['Inventário']=()=>`<div class="ix tk hs es">${hsKp([['Lotes','454'],['Unidades em estoque','3.907']])}
 <div class="flt"><label class="srch tk-grow">${ic('search',16)}<input id="invq" placeholder="Buscar produto" value="${tkEsc(invS.q)}" aria-label="Buscar produto"></label>${hsPer(invS).replace('<span>Período</span>','<span>Adicionado em</span>')}${esFBtn(invS)}</div>
 <div id="invbox">${invBody()}</div></div>`;
function invAdd(){let pick=null;const ov=document.createElement('div');ov.className='gs-overlay gs';document.body.appendChild(ov);
 const close=()=>{ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 const lot=p=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return [p.c.slice(0,3),p.n.slice(0,3).toUpperCase(),p.sc.slice(0,3)].join('-')+'_'+d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'_'+z(d.getHours())+z(d.getMinutes())+z(d.getSeconds())};
 const s1=(q='')=>`<div class="gs-modal gm es-am">${gmHd('Nova entrada de estoque','')}<div class="gm-bd"><button class="gs-btn es-full es-bc" data-bc>${ic('scan',16)}Ler código de barras</button><div class="es-or"><span>ou busque por nome</span></div>
  <label class="srch">${ic('search',16)}<input id="iaq" placeholder="Ex.: Pringles, Coca-Cola" value="${tkEsc(q)}"></label><div class="es-pl" id="iapl">${s1l(q)}</div></div><div class="gm-ft"><button class="gs-btn" data-c>Cancelar</button></div></div>`;
 const s1l=q=>PRD.filter(p=>!q||(p.n+' '+p.bc).toLowerCase().includes(q.toLowerCase())).slice(0,30).map(p=>`<button class="es-pi" data-pick="${p.id}">${esPN(p.n,`<span class="mu">${p.c} › ${p.sc}</span>`)}${ic('right',16)}</button>`).join('')||'<p class="mu" style="padding:16px">Nenhum produto encontrado.</p>';
 const s2=p=>`<form class="gs-modal gm es-am" novalidate>${gmHd('Nova entrada de estoque','')}<div class="gm-bd">
  <div class="es-chip">${esPN(p.n,`<span class="mu">${p.c} › ${p.sc}</span>`)}<button type="button" class="gs-btn es-sm" data-back>Trocar</button></div>
  <div class="gs-field"><label class="gs-label">ID do lote</label><input class="gs-input" value="${lot(p)}" disabled><span class="gs-help">Gerado automaticamente. Não editável.</span></div>
  <div class="gm-2"><div class="gs-field"><label class="gs-label" for="iaqt">Quantidade <i class="gs-req">*</i></label><input class="gs-input" id="iaqt" inputmode="numeric" placeholder="Ex.: 24"><span class="gs-error" hidden>Informe a quantidade.</span></div>
  <div class="gs-field"><label class="gs-label" for="iavu">Valor unitário</label><input class="gs-input" id="iavu" value="${esR(p.pc)}"><span class="gs-help">Preço de compra do produto. Altere se o lote for diferente.</span></div></div>
  <div class="gs-field"><label class="gs-label" for="iavd">Data de validade (opcional)</label><input class="gs-input" id="iavd" type="date"><div class="es-qd">${[30,45,90,120].map(d=>`<button type="button" class="gs-btn es-sm" data-plus="${d}">+${d} dias</button>`).join('')}</div></div>
  <div class="gs-field"><label class="gs-label" for="ianl">Número do lote (opcional)</label><div class="es-row" style="align-items:center"><input class="gs-input" id="ianl" value="${p.n.slice(0,3).toUpperCase()}-${p.sc.slice(0,2).toUpperCase()}-${String(new Date().getMonth()+1).padStart(2,'0')}/${String(new Date().getFullYear()).slice(2)}"><button type="button" class="gs-btn es-sm" data-auto>${ic('repeat',14)}Auto</button></div><span class="gs-help">Código legível para achar o produto real (ex.: caixas ou fardos).</span></div>
  </div><div class="gm-ft"><button type="button" class="gs-btn" data-c>Cancelar</button><button class="gs-btn gs-btn--primary">${ic('check',16)}Adicionar ao estoque</button></div></form>`;
 const show=h=>{ov.innerHTML=h;const f=ov.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();const q=ov.querySelector('#iaqt');if(!(+q.value>0)){q.setAttribute('aria-invalid','true');q.parentNode.querySelector('.gs-error').hidden=false;q.focus();return}close();gsToast('Lote adicionado ao estoque')};if(!isM()){const i=ov.querySelector('#iaq,#iaqt');if(i)i.focus()}};
 show(s1());
 ov.oninput=e=>{if(e.target.id==='iaq')ov.querySelector('#iapl').innerHTML=s1l(e.target.value)};
 ov.onclick=e=>{const t=e.target;if(t===ov||t.closest('[data-c],.gs-modal__x')){close();return}
  const pk=t.closest('[data-pick]');if(pk){pick=PRD.find(p=>p.id==pk.dataset.pick);show(s2(pick));return}
  if(t.closest('[data-back]')){show(s1());return}
  if(t.closest('[data-bc]')){esCam(()=>{pick=PRD.find(p=>p.bc)||PRD[0];show(s2(pick))},'Aponte para o código de barras do produto');return}
  const pl=t.closest('[data-plus]');if(pl){const d=new Date();d.setDate(d.getDate()+ +pl.dataset.plus);ov.querySelector('#iavd').value=d.toISOString().slice(0,10);return}
  if(t.closest('[data-auto]')){ov.querySelector('#ianl').value=pick.n.slice(0,3).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase()}}}
PGi['Inventário']=()=>{hsWire(invS,Object.assign({q:'',f:[]},INVdef),q=>{
  if(q('#invadd')){invAdd();return}
  if(q('[data-esfil]')){esDrawer(invS,INV,'lotes',render);return}
  const v=q('[data-invv]');if(v){prView(prBy(INV[v.dataset.invv].n));return}
  if(q('[data-invp]')){act='Registrar perda';render();return}
  const x=q('[data-invx]');if(x){const p=INV[x.dataset.invx];gsConfirm({title:'Excluir lote?',text:`O lote de ${p.n} (${p.q} un) sai do estoque. Essa ação não pode ser desfeita.`,ok:'Excluir lote',danger:1,icon:'trash',onOk:()=>{INV.splice(INV.indexOf(p),1);INV.forEach((y,i)=>y.id=i);render();gsToast('Lote excluído')}})}});
 $('ct').oninput=e=>{if(e.target.id==='invq'){invS.q=e.target.value;invS.pg=0;$('invbox').innerHTML=invBody()}}};

/* ---------- Página Produtos ---------- */
const prS={q:'',f:[],v:'',pg:0};
const prList=()=>{const q=prS.q.toLowerCase();return PRD.filter(p=>(!prS.f.length||prS.f.includes(esK(p)))&&(!prS.v||(prS.v==='o')===p.off)&&(!q||(p.n+' '+p.bc).toLowerCase().includes(q)))};
const prSub=p=>p.off?prOff:p.bc?`<small class="es-sub">${p.bc}</small>`:'';
const prBody=()=>{const l=prList(),np=Math.max(1,Math.ceil(l.length/TKPS));prS.pg=Math.min(prS.pg,np-1);const rows=l.slice(prS.pg*TKPS,prS.pg*TKPS+TKPS);
 return `<div class="es-dsk">${hsTbl([['Produto'],['Categoria'],['Preço de venda','r'],['Preço de compra','r'],['Ações','us-acth']],rows.map(p=>`<tr><td>${esPN(p.n,prSub(p))}</td><td><span class="es-cat">${p.c}</span></td><td class="r"><b class="es-pvv">${esR(p.pv)}</b></td><td class="r mu">${esR(p.pc)}</td><td class="us-acth"><div class="us-ac"><button class="gs-ib" data-prv="${p.id}" title="Ver produto" aria-label="Ver ${tkEsc(p.n)}">${ic('eye',16)}</button></div></td></tr>`),l.length,prS.pg,'produtos','Nenhum produto encontrado.')}</div>
 <div class="es-mob"><div class="es-grid">${rows.length?rows.map(p=>`<button class="gs-card es-pr" data-prv="${p.id}">${esPN(p.n,`<span class="mu">${p.c} › ${p.sc}</span>${prSub(p)}`)}<div class="es-pv"><b>${esR(p.pv)}</b><small>${esR(p.pc)} compra</small></div></button>`).join(''):`<div class="gs-card es-empty">Nenhum produto encontrado.</div>`}</div>${l.length>TKPS?`<div class="cd tk-tbl es-pg">${tkPgn(prS.pg,l.length,'produtos')}</div>`:''}</div>`};
PA['Produtos']=()=>`<button class="btn pri" id="prnew">${ic('plus',16)}<span class="bl">Cadastrar produto</span></button>`;
PG['Produtos']=()=>`<div class="ix tk hs es"><div class="flt"><label class="srch tk-grow">${ic('search',16)}<input id="prq" placeholder="Buscar por nome ou código de barras" value="${tkEsc(prS.q)}" aria-label="Buscar produto"></label>${hsSel('Na loja','v',[['','Todos'],['s','Visíveis'],['o','Ocultos']],prS.v)}${esFBtn(prS)}</div>
 <div id="prbox">${prBody()}</div></div>`;
PGi['Produtos']=()=>{const ct=$('ct'),upd=()=>{$('prbox').innerHTML=prBody()};ct.onkeydown=null;
 ct.oninput=e=>{if(e.target.id==='prq'){prS.q=e.target.value;prS.pg=0;upd()}};
 ct.onchange=e=>{const k=e.target.dataset.hsel;if(k){prS[k]=e.target.value;prS.pg=0;upd()}};
 ct.onclick=e=>{const q=s=>e.target.closest(s);
  if(q('#prnew')){prForm();return}
  if(q('[data-esfil]')){esDrawer(prS,PRD,'produtos',render);return}
  const v=q('[data-prv]');if(v){prView(PRD.find(p=>p.id==v.dataset.prv));return}
  const pg=q('[data-pg]');if(pg&&!pg.disabled){prS.pg+=pg.dataset.pg==='next'?1:-1;upd();ct.scrollTop=0}}};

/* ---------- Registrar perda ---------- */
Object.assign(IMG,{'Tostines Especiarias 150g':SB+'a125f592-21fa-45c3-9c22-6ee50bf5af6b.webp','Snickers Pé de Moleque 42g':SB+'be0e8ad8-b278-4a48-ad48-d79857ed8628.jpeg','Freegells Cereja 27,9g':SB+'226482f7-12b6-433c-8e2c-04063e59055b.jpeg','Freegells Choc Cereja 27,6g':SB+'2e390993-a18a-4260-8666-13e5f54a36ad.webp','Freegells Choc Maracujá 27,6g':SB+'3994fa3f-9520-45f0-b62a-a139c63093c5.png','Freegells Eucalipto 27,9g':SB+'7b0cde0b-73d5-4cd6-ae58-8483407a8bae.jpeg','Freegells Melancia 27,9g':SB+'639c3848-80c6-4e20-8e85-0e28f68a98ee.jpeg','Freegells Melão com Cristais 27,9g':SB+'332b35e6-a904-4390-8408-5b75a08169b9.webp','Freegells Menta 27,9g':SB+'c4998026-c051-40f6-a34d-23f53e74b187.jpeg','Freegells Morango 27,9g':SB+'9a51750d-dbcb-4892-9077-5d045b1d7dd8.jpeg','Freegells Vit.C 27,9g':SB+'8182bdcc-41e8-4346-bcb2-8b5b18f8e6b9.png','Fruit-tella Mousse de Maracujá 41g':SB+'46823dfd-6dcc-4fa8-adce-dd20915b5bc1.webp'});
const RPG=['Center X','Pacto','Tencel','IPOG 2º','IPOG 4º','URBS Aluga','ReGra','Rede JS','Vittá','Tratortem','Carpal','Pontua'];
const RPL0=[['Água com Gás Mineiro 500ml','Bebidas','Águ-ÁGU-GásMin500_20261126_125909','04/04/2027',12],['Tostines Especiarias 150g','Biscoitos','Ama-TOS-Esp150_20261113_091614','05/02/2027',1],['Snickers Pé de Moleque 42g','Doces','Ame-SNI-PéMol42_20261126_134110','04/01/2027',4],['Freegells Cereja 27,9g','Balas','Bal-FRE-Cer27,9_20261002_111438','10/12/2026',2],['Freegells Choc Cereja 27,6g','Balas','Bal-FRE-ChoCer27,6_20261026_171029','19/02/2027',2],['Freegells Choc Maracujá 27,6g','Balas','Bal-FRE-ChoMar27,6_20261103_115937','03/03/2027',1],['Freegells Eucalipto 27,9g','Balas','Bal-FRE-Euc27,9_20261022_122551','',2],['Freegells Melancia 27,9g','Balas','Bal-FRE-Mel27,9_20261008_103635','10/12/2026',1],['Freegells Melancia 27,9g','Balas','Bal-FRE-Mel27,9_20261116_093550','',2],['Freegells Melão com Cristais 27,9g','Balas','Bal-FRE-MelCri27,9_20261026_170810','23/04/2027',4],['Freegells Menta 27,9g','Balas','Bal-FRE-Men27,9_20261103_115517','03/03/2027',1],['Freegells Morango 27,9g','Balas','Bal-FRE-Mor27,9_20261029_173217','',2],['Freegells Morango 27,9g','Balas','Bal-FRE-Mor27,9_20261116_093520','14/02/2027',2],['Freegells Vit.C 27,9g','Balas','Bal-FRE-Vit27,9_20261026_171120','19/03/2027',1],['Fruit-tella Mousse de Maracujá 41g','Balas','Bal-FRU-MouMar41_20261026_171136','09/04/2027',5],['Doritos sweet chili 32g','Snacks','Sal-DOR-SweChi32_20261130_141550','',2],['Monster Pacific Punch 473ml','Energéticos','Ene-MON-PacPun473_20261130_092700','10/08/2027',6],['Nutrata Caramel Protein 45g','Barras','Bar-NUT-CarPro45_20261130_103200','15/03/2027',3]];
const RPL={};RPG.forEach((g,gi)=>{RPL[g]=RPL0.filter((_,i)=>(i+gi)%4!==0||g==='Pacto').map((x,i)=>({id:g+i,n:x[0],c:x[1],lot:x[2],val:x[3],q:Math.max(1,(x[4]+gi*3+i)%13)}))});
const RPN={'Pacto':215,'Center X':184,'Tencel':96,'IPOG 2º':142,'IPOG 4º':167,'URBS Aluga':58,'ReGra':121,'Rede JS':88,'Vittá':73,'Tratortem':132,'Carpal':64,'Pontua':49};
const RPM=[['Retorno ao estoque (CD ou ilha)',['Erro de entrada']],['Descarte',['Vencido / validade','Avariado / danificado','Impróprio','Furto','Consumo interno','Outro']]];
const rpS={g:'',q:'',gq:'',pg:0};
const rpList=()=>(RPL[rpS.g]||[]).filter(p=>!rpS.q||(p.n+' '+p.lot).toLowerCase().includes(rpS.q.toLowerCase()));
const rpGBody=()=>{const l=RPG.filter(g=>!rpS.gq||g.toLowerCase().includes(rpS.gq.toLowerCase()));return l.length?l.map(g=>`<button class="gs-card rp-gc" data-rpg="${g}"><span class="tk-kic">${ic('shelf',18)}</span><span class="rp-gn"><b>${g}</b><small>${RPN[g]} lotes disponíveis</small></span><span class="rp-sel">Selecionar${ic('right',14)}</span></button>`).join(''):`<div class="gs-card es-empty">Nenhuma gôndola encontrada.</div>`};
const rpLBody=()=>{const l=rpList(),rows=l.slice(rpS.pg*TKPS,rpS.pg*TKPS+TKPS);
 return `<div class="es-dsk">${hsTbl([['Produto'],['Lote'],['Validade'],['Na gôndola','r'],['Ações','us-acth']],rows.map(p=>`<tr data-rpl="${p.id}" class="rp-tr"><td>${esPN(p.n,`<small class="es-sub">${p.c}</small>`)}</td><td><code class="rp-lot">${p.lot}</code></td><td class="mu">${p.val||'Sem validade'}</td><td class="r"><b>${p.q} un</b></td><td class="us-acth"><div class="us-ac"><button class="gs-ib es-lossb" data-rpl="${p.id}" title="Registrar perda" aria-label="Registrar perda de ${tkEsc(p.n)}">${ic('loss',16)}</button></div></td></tr>`),l.length,rpS.pg,'lotes','Nenhum lote encontrado.')}</div>
 <div class="es-mob"><div class="es-grid">${rows.length?rows.map(p=>`<button class="gs-card es-pr" data-rpl="${p.id}">${esPN(p.n,`<code class="rp-lot">${p.lot}</code>`)}<span class="hs-bd">${p.q} un</span></button>`).join(''):`<div class="gs-card es-empty">Nenhum lote encontrado.</div>`}</div>${l.length>TKPS?`<div class="cd tk-tbl es-pg">${tkPgn(rpS.pg,l.length,'lotes')}</div>`:''}</div>`};
PA['Registrar perda']=()=>rpS.g?`<button class="btn es-dsk" data-rpx>${ic('repeat',16)}<span class="bl">Trocar gôndola</span></button>`:'';
PG['Registrar perda']=()=>rpS.g?`<div class="ix tk hs es"><div class="gs-card rp-cur"><span class="tk-kic">${ic('shelf',18)}</span><span class="rp-gn"><small>Gôndola selecionada</small><b>${rpS.g}</b><small>${RPN[rpS.g]} lotes disponíveis</small></span><button class="gs-btn es-sm es-mob" data-rpx>Trocar</button></div>
 <div class="flt"><label class="srch tk-grow">${ic('search',16)}<input id="rpq" placeholder="Buscar produto ou lote" value="${tkEsc(rpS.q)}" aria-label="Buscar produto ou lote"></label></div><div id="rpbox">${rpLBody()}</div></div>`
 :`<div class="ix tk hs es"><div class="rp-h1"><b>Onde está o produto?</b><span>Escolha a gôndola de origem para ver os lotes disponíveis.</span></div>
 <div class="flt"><label class="srch tk-grow">${ic('search',16)}<input id="rpgq" placeholder="Buscar gôndola" value="${tkEsc(rpS.gq)}" aria-label="Buscar gôndola"></label></div><div class="rp-gg" id="rpgbox">${rpGBody()}</div></div>`;
function rpForm(p){let q=1,mo='';const ov=document.createElement('div');ov.className='gs-overlay gs';
 ov.innerHTML=`<form class="gs-modal gm rp-fm" role="dialog" aria-modal="true" novalidate>${gmHd('Registrar perda','')}<div class="gm-bd">
 <div class="rp-pc">${esPN(p.n,`<code class="rp-lot">${p.lot}</code><small class="rp-ng">Na gôndola: ${p.q} un</small>`)}</div>
 <div class="gs-field"><span class="gs-label">Quantidade</span><div class="rp-st"><button type="button" class="gs-btn" data-qd="-1" aria-label="Diminuir">${ic('minus',16)}</button><input class="gs-input" id="rpqt" inputmode="numeric" value="1" aria-label="Quantidade"><button type="button" class="gs-btn" data-qd="1" aria-label="Aumentar">${ic('plus',16)}</button><span class="mu">de ${p.q} un</span></div></div>
 <div class="gs-field"><label class="gs-label" for="rpmo">Motivo <i class="gs-req">*</i></label><div class="gs-selw"><select class="gs-select" id="rpmo" required><option value="" disabled selected>Selecione o motivo</option>${RPM.map(g=>`<optgroup label="${g[0]}">${g[1].map(m=>`<option value="${m}">${m}</option>`).join('')}</optgroup>`).join('')}</select></div><span class="gs-error" id="rpmoe" hidden>Escolha o motivo.</span></div>
 <div class="gs-field"><label class="gs-label" for="rpob">Observações (opcional)</label><textarea class="gs-input gs-textarea" id="rpob" placeholder="Detalhes adicionais"></textarea></div>
 <div class="gs-field"><label class="gs-label" for="rppw">Senha de autorização <i class="gs-req">*</i></label><div class="rp-pw"><input class="gs-input" id="rppw" type="password" autocomplete="off" placeholder="Senha do processo de remoção"><button type="button" class="gs-ib" data-eye aria-label="Mostrar senha">${ic('eye',16)}</button></div><span class="gs-error" hidden>Informe a senha de autorização.</span></div>
 </div><div class="gm-ft"><button type="button" class="gs-btn" data-c>Cancelar</button><button class="gs-btn gs-btn--danger">${ic('loss',16)}Registrar perda</button></div></form>`;
 document.body.appendChild(ov);const ms=ov.querySelector('#rpmo');fsUp(ms);ms.onchange=()=>{mo=ms.value;ov.querySelector('#rpmoe').hidden=true};const f=ov.querySelector('form'),qi=ov.querySelector('#rpqt'),close=()=>{ov.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc);
 const setQ=v=>{q=Math.min(p.q,Math.max(1,v|0||1));qi.value=q};
 qi.oninput=()=>{qi.value=qi.value.replace(/\D/g,'')};qi.onblur=()=>setQ(+qi.value);
 ov.onclick=e=>{const t=e.target;if(t===ov||t.closest('[data-c],.gs-modal__x')){close();return}
  const d=t.closest('[data-qd]');if(d){setQ(q+ +d.dataset.qd);return}
  const ey=t.closest('[data-eye]');if(ey){const pw=ov.querySelector('#rppw');pw.type=pw.type==='password'?'text':'password';ey.setAttribute('aria-label',pw.type==='password'?'Mostrar senha':'Esconder senha')}};
 f.onsubmit=e=>{e.preventDefault();setQ(+qi.value);const pw=ov.querySelector('#rppw');let ok=true;
  if(!mo){ov.querySelector('#rpmoe').hidden=false;ok=false}
  if(!pw.value){pw.setAttribute('aria-invalid','true');pw.closest('.gs-field').querySelector('.gs-error').hidden=false;ok=false}
  if(!ok)return;close();p.q-=q;if(p.q<=0)RPL[rpS.g].splice(RPL[rpS.g].indexOf(p),1);render();gsToast(`Perda de ${q} un registrada`)};
 if(!isM())setTimeout(()=>qi.focus(),0)}
PGi['Registrar perda']=()=>{const ct=$('ct');ct.onkeydown=null;ct.onchange=null;
 ct.oninput=e=>{if(e.target.id==='rpq'){rpS.q=e.target.value;rpS.pg=0;$('rpbox').innerHTML=rpLBody()}if(e.target.id==='rpgq'){rpS.gq=e.target.value;$('rpgbox').innerHTML=rpGBody()}};
 ct.onclick=e=>{const q=s=>e.target.closest(s);
  const g=q('[data-rpg]');if(g){rpS.g=g.dataset.rpg;rpS.q='';rpS.pg=0;render();return}
  if(q('[data-rpx]')){rpS.g='';render();return}
  const l=q('[data-rpl]');if(l){rpForm(RPL[rpS.g].find(p=>p.id===l.dataset.rpl));return}
  const pg=q('[data-pg]');if(pg&&!pg.disabled){rpS.pg+=pg.dataset.pg==='next'?1:-1;$('rpbox').innerHTML=rpLBody();ct.scrollTop=0}}};
