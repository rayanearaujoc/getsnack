/* ===== DS: dica (tooltip) ===== */
const gsTip=(t,html,right)=>`<span class="gs-tip${right?' is-r':''}"><button type="button" class="gs-tip__i" aria-label="${t}"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/></svg></button><span class="gs-tip__b" role="tooltip"><b>${t}</b>${html}</span></span>`;
