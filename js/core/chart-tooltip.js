/* ===== Tooltip dos gráficos ===== */
document.addEventListener('click',e=>{if(e.target.closest('[data-logout]')){e.preventDefault();e.stopPropagation();$('pop').classList.remove('show');gsConfirm({title:'Sair da conta?',text:'Para acessar de novo, entre com seu e-mail e senha.',ok:'Sair',icon:'',onOk:()=>gsLogout()})}},true);
const GTT=document.createElement('div');GTT.className='gtt';GTT.setAttribute('role','tooltip');document.body.appendChild(GTT);
document.addEventListener('mousemove',e=>{const t=e.target.closest&&e.target.closest('[data-tt]');if(!t){GTT.classList.remove('on');return}if(GTT.dataset.src!==t.dataset.tt){GTT.innerHTML=t.dataset.tt;GTT.dataset.src=t.dataset.tt}GTT.classList.add('on');const w=GTT.offsetWidth,h=GTT.offsetHeight;let x=e.clientX+14,y=e.clientY-h-12;if(x+w>innerWidth-8)x=e.clientX-w-14;if(y<8)y=e.clientY+18;GTT.style.left=x+'px';GTT.style.top=y+'px'});
document.addEventListener('scroll',()=>GTT.classList.remove('on'),true);
