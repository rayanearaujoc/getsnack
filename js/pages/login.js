/* ===== Login ===== */
(function(){const L=$('lgn'),f=$('lgnf'),e=$('lge'),pw=$('lgp'),er=$('lgner'),bt=$('lgb'),eye=$('lgeye');document.body.classList.add('lgd');eye.innerHTML=ic('eye',16);const i3=document.getElementById('i3');if(i3)i3.innerHTML=ic('grid',13);const tl=document.querySelector('aside .tile svg');if(tl)$('lgic').innerHTML=tl.outerHTML;const art=L.querySelector('.lgn-art');if(tl&&art)art.innerHTML=`<span class="lgn-sym">${tl.outerHTML}</span>`;
 const fe=(el,b,m)=>{const x=el.closest('.gs-field').querySelector('.gs-error');if(m)x.textContent=m;x.hidden=!b;b?el.setAttribute('aria-invalid','true'):el.removeAttribute('aria-invalid')};
 eye.onclick=()=>{const sh=pw.type==='password';pw.type=sh?'text':'password';eye.setAttribute('aria-label',sh?'Ocultar senha':'Mostrar senha');eye.classList.toggle('on',sh)};
 f.addEventListener('input',ev=>{fe(ev.target,false);er.hidden=true});
 const lgM=()=>matchMedia('(max-width:860px)').matches;
 /* Protótipo: escolher a visão. Gestor = computador, Repositor = celular. Se a tela atual não for a da visão escolhida, abre o sistema num quadro com a largura certa. */
 const SIM=new URLSearchParams(location.search).get('sim');let role=SIM||(lgM()?'r':'g');const rb=$('lgrole');
 const setR=r=>{role=r;rb.querySelectorAll('button').forEach(b=>{const on=b.dataset.role===r;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})};setR(role);
 rb.onclick=ev=>{const b=ev.target.closest('[data-role]');if(b)setR(b.dataset.role)};
 const simOpen=r=>{const w=r==='r'?390:1280,fit=r==='g'||matchMedia('(pointer:coarse)').matches,k=fit?Math.min(1,innerWidth/w):1;
  const box=document.createElement('div');box.id='gsim';box.className='gsim'+(fit?' fit':'');const fr=document.createElement('iframe');fr.title='GetSnack';fr.src=location.pathname+'?sim='+r;
  fr.style.cssText=`width:${w}px;height:${Math.round((fit?innerHeight:Math.min(innerHeight-48,844))/k)}px;transform:scale(${k});transform-origin:top left`;
  const wr=document.createElement('div');wr.className='gsim-w';wr.style.cssText=`width:${Math.round(w*k)}px;height:${Math.round(parseFloat(fr.style.height)*k)}px`;wr.appendChild(fr);box.appendChild(wr);document.body.appendChild(box);
  bt.disabled=false;bt.innerHTML='<span>Entrar</span>'};
 addEventListener('message',ev=>{if(ev.data==='gs-sair'){const b=$('gsim');if(b)b.remove()}});
 f.onsubmit=ev=>{ev.preventDefault();er.hidden=true;bt.disabled=true;bt.innerHTML='<span class="sp"></span><span>Entrando</span>';setTimeout(()=>{if(!SIM&&(role==='r')!==lgM())simOpen(role);else go()},600)};
 function go(){act='Dashboard';sub=null;document.body.classList.remove('lgd');document.body.classList.add('app-in');L.classList.add('out');goLoad();setTimeout(()=>{L.hidden=true;document.body.classList.remove('app-in');bt.disabled=false;bt.innerHTML='<span>Entrar</span>'},500)}
 window.gsLogout=()=>{if(SIM&&parent!==window){parent.postMessage('gs-sair','*');return}L.hidden=false;void L.offsetWidth;L.classList.remove('out');document.body.classList.add('lgd');pw.value='';e.focus()};
 if(SIM){go();return}
 setTimeout(()=>{if(!lgM())e.focus()},50)})();
