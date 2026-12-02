/* ===== Login ===== */
(function(){const L=$('lgn'),f=$('lgnf'),e=$('lge'),pw=$('lgp'),er=$('lgner'),bt=$('lgb'),eye=$('lgeye');document.body.classList.add('lgd');eye.innerHTML=ic('eye',16);const i3=document.getElementById('i3');if(i3)i3.innerHTML=ic('grid',13);const tl=document.querySelector('aside .tile svg');if(tl)$('lgic').innerHTML=tl.outerHTML;const art=L.querySelector('.lgn-art');if(tl&&art)art.innerHTML=`<span class="lgn-sym">${tl.outerHTML}</span>`;
 const fe=(el,b,m)=>{const x=el.closest('.gs-field').querySelector('.gs-error');if(m)x.textContent=m;x.hidden=!b;b?el.setAttribute('aria-invalid','true'):el.removeAttribute('aria-invalid')};
 eye.onclick=()=>{const sh=pw.type==='password';pw.type=sh?'text':'password';eye.setAttribute('aria-label',sh?'Ocultar senha':'Mostrar senha');eye.classList.toggle('on',sh)};
 f.addEventListener('input',ev=>{fe(ev.target,false);er.hidden=true});
 f.onsubmit=ev=>{ev.preventDefault();er.hidden=true;bt.disabled=true;bt.innerHTML='<span class="sp"></span><span>Entrando</span>';setTimeout(go,600)};
 function go(){act='Dashboard';sub=null;document.body.classList.remove('lgd');document.body.classList.add('app-in');L.classList.add('out');goLoad();setTimeout(()=>{L.hidden=true;document.body.classList.remove('app-in');bt.disabled=false;bt.innerHTML='<span>Entrar</span>'},500)}
 window.gsLogout=()=>{L.hidden=false;void L.offsetWidth;L.classList.remove('out');document.body.classList.add('lgd');pw.value='';e.focus()};
 setTimeout(()=>e.focus(),50)})();
