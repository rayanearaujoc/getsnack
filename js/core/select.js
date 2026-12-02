/* ===== Seletor do sistema (substitui o select do navegador) ===== */
function fsCloseAll(ex){document.querySelectorAll('.pp:not([hidden])').forEach(p=>{if(p!==ex)p.hidden=true});document.querySelectorAll('.fb.open').forEach(b=>{if(!ex||b.nextElementSibling!==ex)b.classList.remove('open')})}
function fsUp(sel){if(sel.dataset.fs)return;const w=sel.parentElement;if(!w||!(w.classList.contains('fc')||w.classList.contains('gs-selw')||w.classList.contains('tk-selw')))return;sel.dataset.fs=1;
 const isF=w.classList.contains('fc'),lb=isF?(w.querySelector('span')||{}).textContent||'':'';
 const dd=document.createElement('div');dd.className='dd fs'+(isF?'':' fs-field');const btn=document.createElement('button');btn.type='button';btn.className='fb';btn.setAttribute('aria-haspopup','listbox');if(sel.id)btn.id=sel.id+'-fs';
 const pp=document.createElement('div');pp.className='pp fs-pp';pp.hidden=true;pp.setAttribute('role','listbox');
 const paint=()=>{const o=sel.options[sel.selectedIndex];btn.innerHTML=(isF?`<span>${lb}</span>`:'')+`<b>${o?o.text:''}</b>`+ic('down',14);pp.innerHTML=[...sel.options].map((o,i)=>`<button type="button" role="option" aria-selected="${i===sel.selectedIndex}" data-fi="${i}"${i===sel.selectedIndex?' class="on"':''}>${o.text}${i===sel.selectedIndex?ic('check',14):''}</button>`).join('')};
 paint();w.replaceWith(dd);dd.append(btn,pp,sel);sel.hidden=true;
 if(sel.id){const l=document.querySelector(`label[for="${sel.id}"]`);if(l)l.htmlFor=btn.id}
 btn.addEventListener('click',e=>{e.stopPropagation();const open=pp.hidden;fsCloseAll();pp.hidden=!open;btn.classList.toggle('open',open);if(open&&dd.closest('.gs-modal')){const r=btn.getBoundingClientRect();Object.assign(pp.style,{position:'fixed',top:r.bottom+6+'px',left:r.left+'px',width:r.width+'px',minWidth:'0'})}});
 pp.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-fi]');if(!b)return;sel.selectedIndex=+b.dataset.fi;paint();pp.hidden=true;btn.classList.remove('open');sel.dispatchEvent(new Event('change',{bubbles:true}))});}
const fsScan=r=>(r.querySelectorAll?r:document).querySelectorAll('select:not([data-fs])').forEach(fsUp);
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){if(n.tagName==='SELECT')fsUp(n);else fsScan(n)}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{if(!e.target.closest('.fs'))document.querySelectorAll('.fs-pp:not([hidden])').forEach(p=>{p.hidden=true;p.previousElementSibling.classList.remove('open')})});
