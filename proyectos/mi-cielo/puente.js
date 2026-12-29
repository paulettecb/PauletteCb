// Puente a Claude: copia el mensaje y abre Claude (en el proyecto de Paulette si guardó su liga).
// No manda nada por red. Ella pega el mensaje.
window.Puente=(()=>{
  const K='mi-cielo-proyecto',L=[],es=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
  const buena=u=>{try{const x=new URL(u);return x.protocol=='https:'&&x.hostname=='claude.ai'&&/^\/project\/[\w-]+\/?$/.test(x.pathname)?x.origin+x.pathname:''}catch(e){return''}};
  const proy=()=>{try{return buena(localStorage.getItem(K)||'')}catch(e){return''}};
  let yo='',tm;
  const aviso=t=>{let a=document.getElementById('aviso');if(!a){a=document.createElement('div');a.id='aviso';a.setAttribute('role','status');document.body.append(a)}a.textContent=t;a.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>a.classList.remove('on'),5000)};
  const copia=async(t,ok)=>{try{await navigator.clipboard.writeText(t);aviso(ok)}catch(e){aviso('No se pudo copiar. Inténtalo otra vez.')}};
  document.addEventListener('click',e=>{const a=e.target.closest('[data-cl]');if(!a)return;const p=proy();a.href=p||'https://claude.ai/new';copia((p?'':yo+'\n\n')+L[+a.dataset.cl],'Copiado. Pégalo en Claude.')});
  return{liga(m,t){L.push(m);return`<a class="cl" data-cl="${L.length-1}" href="${proy()||'https://claude.ai/new'}" target="_blank" rel="noopener">${es(t)}</a>`},
    ajustes(y){yo=y;const $=i=>document.getElementById(i);$('pu').value=proy();$('pg').onclick=()=>{const v=$('pu').value.trim(),u=buena(v);if(v&&!u){aviso('Esa liga no es de un proyecto de Claude.');return}try{u?localStorage.setItem(K,u):localStorage.removeItem(K)}catch(e){}aviso(u?'Listo, Kenna ya sabe a dónde ir.':'Se quitó el proyecto.')};$('pi').onclick=()=>copia(y,'Instrucciones copiadas. Pégalas en tu proyecto.')}}
})();
