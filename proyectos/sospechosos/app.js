{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const es=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const min=s=>s.charAt(0).toLowerCase()+s.slice(1),may=s=>s.charAt(0).toUpperCase()+s.slice(1);
const nuevo=()=>({paso:0,ap:null,seg:6,r:{},sal:[],man:{},rojo:[],otra:0});
let t='pelo',casos={pelo:nuevo(),cansancio:nuevo()},disc=false,antes=null;
const T=()=>TAB[t],C=()=>casos[t],S=()=>T().S;

/* EL MOTOR. Cada respuesta suma o resta luz. Nada más. */
const pts=(q,id)=>{const i=C().r[q];return i==null?0:T().Q[q].o[i][1][id]||0};
const alarma=id=>C().paso<1?0:C().rojo.length?C().rojo.reduce((a,i)=>a+(T().R[i][2][id]||0),0):T().RN[id]||0;
const suma=id=>alarma(id)+Object.keys(C().r).reduce((a,q)=>a+pts(q,id),0);
const apagada=id=>{const s=S()[id],m=C().man[id];if(m)return m==='no';if(s.nunca||s.lab)return false;return suma(id)<=(s.serio?-5:-3)};
const prendidas=()=>Object.keys(S()).filter(id=>!apagada(id));
const corta=(q,i)=>{const o=T().Q[q].o[i];return min(o[2]||o[0])};
const pesos=(id,signo)=>[...Object.keys(C().r).map(q=>[corta(q,C().r[q]),pts(q,id)]),...C().rojo.map(i=>[min(T().R[i][0]),T().R[i][2][id]||0]),['sin señales de alarma',C().paso&&!C().rojo.length&&T().RN[id]||0]].filter(x=>x[1]*signo>0).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).map(x=>x[0]);
const nivel=id=>{const x=suma(id);return x>=4?'n3':x>=2?'n2':x<0?'n0':'n1'};
/* La siguiente mejor pregunta es la que más mueve a los que siguen en pie. Las causas serias pesan un poco más */
const valor=q=>{const Q=T().Q[q],v=prendidas(),n=Object.keys(C().r).length,np=Object.keys(C().r).filter(x=>T().Q[x].tipo!=='m').length;
 return Q.o.reduce((a,o)=>a+v.reduce((b,id)=>b+Math.abs(o[1][id]||0)*(S()[id].serio?1.3:1),0),0)/Q.o.length*(Q.tipo==='m'?(np<5?.45:.95):1)+(Q.b||0)*(n<3?4:1)};
const mueve=q=>prendidas().filter(id=>T().Q[q].o.some(o=>o[1][id])).length;
const cola=()=>Object.keys(T().Q).filter(q=>!(q in C().r)).map(q=>[q,valor(q)]).sort((a,b)=>b[1]-a[1]);
const listo=()=>{const o=orden(),n=Object.keys(C().r).length;return n>=4&&o.length&&suma(o[0])>=4&&suma(o[0])-(o[1]?suma(o[1]):0)>=4&&!o.some((id,i)=>i&&S()[id].serio&&suma(id)>-3)};
const siguiente=()=>{const c=cola().filter(x=>!C().sal.includes(x[0]));return c.length&&c[0][1]>=2.2?c[0][0]:null};

/* DIBUJOS */
const FR='<svg viewBox="0 0 60 84" aria-hidden="true"><rect x="16" y="2" width="28" height="15" rx="4" fill="#A92F6C"/><rect x="16" y="11" width="28" height="6" fill="#0002"/><path d="M12 24c0-5 3-7 7-7h22c4 0 7 2 7 7 4 3 7 7 7 13v35c0 6-4 10-10 10H15C9 82 5 78 5 72V37c0-6 3-10 7-13Z" fill="#F6A9C0"/><path d="M5 40h50v27H5z" fill="#fff"/><path d="M13 48h34v4H13zM18 56h24v3.5H18z" fill="#A92F6C" opacity=".55"/><path d="M12 30c1-3 3-5 6-6" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".8"/></svg>';
const LU='<svg viewBox="0 0 84 84" aria-hidden="true"><path d="M53 53 76 76" stroke="#434D80" stroke-width="13" stroke-linecap="round"/><circle cx="35" cy="35" r="27" fill="#DCE6FF" stroke="#6B7AC1" stroke-width="9"/><path d="M20 34c1-8 7-14 15-14" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/></svg>';
const cara=s=>s.img==='frasco'?FR:s.img==='lupa'?LU:`<img src="img/${s.img}.webp" alt="">`;
const I={ojo:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="3.6" fill="currentColor"/></svg>',voz:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" fill="currentColor"/></svg>',tri:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 23 21.5H1Z" fill="#D6455F"/><path d="M12 9v6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="18.2" r="1.5" fill="#fff"/></svg>',tubo:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8v14a4 4 0 0 1-8 0Z" fill="#fff" stroke="#6B7AC1" stroke-width="2"/><path d="M9 11h6v6a3 3 0 0 1-6 0Z" fill="#D6455F"/><path d="M6.500 3h11" stroke="#6B7AC1" stroke-width="2.6" stroke-linecap="round"/></svg>'};

/* LA FACHADA */
function arma(){
 $('#fach').innerHTML=Object.entries(S()).map(([id,s])=>`<button class="ven" data-id="${id}"><span class="hue"><span class="cara">${cara(s)}</span><i class="hoja h1"></i><i class="hoja h2"></i>${s.serio?`<span class="sen">${I.tri}</span>`:s.lab?`<span class="sen">${I.tubo}</span>`:''}</span><b>${s.n}</b><em></em></button>`).join('');
 $('#tabs').innerHTML=Object.entries(TAB).map(([k,x])=>`<button data-t="${k}" aria-pressed="${k===t}">${x.t}</button>`).join('')}
function fachada(){
 const on=prendidas();
 $$('.ven').forEach(v=>{const id=v.dataset.id,s=S()[id],off=!on.includes(id),ap=C().ap===id;
  v.className=`ven ${off?'off':nivel(id)} ${ap?'ap':''}`;
  const e=ap?(off?'tu apuesta, ya cayó':'tu apuesta'):off?(C().man[id]?'la apagaste tú':`cayó por “${es(pesos(id,-1)[0]||'')}”`):s.nunca?'nunca se apaga':suma(id)>=4?'cada vez más':'';
  $('em',v).innerHTML=e;v.setAttribute('aria-label',`${s.n}, ${off?'apagada':'prendida'}${ap?', tu apuesta':''}`)});
 $('#cu').innerHTML=`<b>${on.length}</b> de ${Object.keys(S()).length} ventanas prendidas`;
 const top=orden().filter(id=>suma(id)>0).slice(0,3);
 $('#top').innerHTML=top.length?top.map(id=>`<button data-id="${id}">${S()[id].n}</button>`).join(''):'Toca una ventana para ver quién es.'}
const orden=()=>prendidas().filter(id=>!S()[id].nunca).sort((a,b)=>suma(b)-suma(a));

/* LA TARJETA */
function tarjeta(){
 const c=C(),x=$('#carta');let h='';
 const roj=c.rojo.map(i=>T().R[i]);
 $('#alerta').innerHTML=roj.length?`<b>Esto va primero</b>${roj.map(r=>`<p><strong>${r[0]}.</strong> ${r[1]}</p>`).join('')}`:'';$('#alerta').hidden=!roj.length;
 if(c.paso===0)h=`<p class="mini">Antes que nada</p><h2 tabindex="-1">¿Hay algo de esto?</h2><div class="ops">${T().R.map((r,i)=>`<button class="op ch" data-rojo="${i}" aria-pressed="${c.rojo.includes(i)}"><i></i>${r[0]}</button>`).join('')}</div><button class="btn" data-ir="1">${c.rojo.length?'Ya lo vi, seguir':'Nada de esto'}</button><p class="mue">Es un borrador. Pruébalo primero con pacientes que ya resolviste.</p>`;
 else if(c.paso===1)h=`<p class="mini">Primero tú</p><h2 tabindex="-1">¿Quién crees que fue?</h2><p class="por">Apuesta antes de preguntar, para que el tablero no te gane la idea. Toca una ventana o escógela aquí.</p><label class="sr" for="sel">Tu apuesta</label><select id="sel"><option value="">Escoge a un sospechoso</option>${Object.entries(S()).filter(([,s])=>!s.nunca).map(([id,s])=>`<option value="${id}" ${c.ap===id?'selected':''}>${s.n}</option>`).join('')}</select><div class="seg"><label for="seg">¿Qué tan seguro, del 0 al 10?</label><output id="segv">${c.seg}</output></div><input type="range" id="seg" min="0" max="10" value="${c.seg}"><div class="fila"><button class="btn" data-ir="2" ${c.ap?'':'aria-disabled="true"'}>Apostar</button><button class="lig" data-sin>Preguntar sin apostar</button></div>`;
 else{const q=c.q&&!(c.q in c.r)?c.q:siguiente();
  if(q){const Q=T().Q[q],n=mueve(q);h=`<p class="mini">${Q.tipo==='m'?I.ojo+'Míralo':I.voz+'Pregúntale'}</p><h2 tabindex="-1">${Q.q}</h2><p class="por">${Q.y}</p><div class="ops">${Q.o.map((o,i)=>`<button class="op" data-q="${q}" data-i="${i}">${o[0]}</button>`).join('')}</div>${listo()?`<p class="ya">Con esto ya puedes pasar a los estudios. Lo que sigue es para estar más seguro. <a href="#cierre">Ver el cierre</a></p>`:''}<p class="mue">${n===1?'Mueve a 1 de los que siguen en pie':`Mueve a ${n} de los que siguen en pie`}</p><div class="fila"><button class="lig" data-salta="${q}">Saltar</button><button class="lig" data-nota="q:${q}">Corregir esta pregunta</button></div>`}
  else h=`<p class="mini">Hasta aquí</p><h2 tabindex="-1">${orden()[0]&&suma(orden()[0])>0?`La luz más fuerte está en “${S()[orden()[0]].n}”`:'Nadie se ve más que los demás'}</h2><p class="por">Ya no queda pregunta que mueva mucho el tablero. Baja a ver qué pedir y guarda tu apuesta.</p><a class="btn" href="#cierre">Ver el cierre</a>`}
 x.innerHTML=h;
 const hs=Object.entries(c.r),al=c.paso?c.rojo.filter(i=>!T().R[i][3]):[];
 $('#hechas').innerHTML=hs.length+al.length?`<p>Ya contestado</p>${al.map(i=>`<button data-qr="${i}">${T().R[i][0]}<span aria-hidden="true">×</span></button>`).join('')}${hs.map(([q,i])=>`<button data-quita="${q}" aria-label="Quitar respuesta, ${es(T().Q[q].q)} ${es(T().Q[q].o[i][0])}">${may(corta(q,i))}<span aria-hidden="true">×</span></button>`).join('')}`:'';
 const cl=cola();$('#todas').innerHTML=c.paso>1&&cl.length?`<details ${c.otra?'open':''}><summary>Escoger otra pregunta</summary>${cl.map(([q])=>`<button data-elige="${q}">${T().Q[q].tipo==='m'?I.ojo:I.voz}${T().Q[q].q}</button>`).join('')}</details>`:'';
 const d=$('#todas details');if(d)d.ontoggle=()=>{c.otra=d.open?1:0}}

/* EL CIERRE */
const preg=q=>{const x=T().Q[q].q;return /[?.]$/.test(x)?x:x+'.'};
const estudios=()=>T().P.filter(p=>p.de.some(id=>!apagada(id)&&(S()[id].lab||suma(id)>=2||S()[id].serio&&suma(id)>=1)));
function cierre(){
 const c=C(),o=orden(),n=Object.keys(c.r).length;
 $('#lista').innerHTML=!n?'<li class="vac">Contesta la primera pregunta y aquí aparece el orden.</li>':o.slice(0,5).map(id=>{const a=pesos(id,1),b=pesos(id,-1),s=S()[id];return `<li><button data-id="${id}">${s.n}</button>${a.length?`<span class="fav"><b>A favor</b> ${es(a.slice(0,4).join(' · '))}</span>`:''}${b.length?`<span class="con"><b>En contra</b> ${es(b.slice(0,3).join(' · '))}</span>`:''}${!a.length&&!b.length?`<span>${s.lab?'Platicando no se puede descartar':'Nadie ha preguntado por esto'}</span>`:''}</li>`}).join('');
 const es2=estudios();$('#pedir').innerHTML=!n?'<li class="vac">Un estudio aparece cuando su resultado cambiaría una decisión.</li>':es2.map(p=>`<li><b>${p.n}</b><span>${p.si}</span></li>`).join('')||'<li class="vac">Nada por ahora.</li>';
 const fal=cola().slice(0,4);$('#falta').innerHTML=fal.length?fal.map(([q])=>`<li><button data-elige="${q}">${T().Q[q].q}</button></li>`).join(''):'<li class="vac">Ya preguntaste todo lo que trae este tablero.</li>';
 $('#nope').innerHTML=T().N.map(([a,b,f])=>`<li><b>${a}</b><span>${b} <a href="${F[f][1]}">${F[f][0].split(',')[0]}</a></span></li>`).join('');
 $('#hoja').textContent=hoja();
 $('#apu').innerHTML=c.ap?`Apostaste por <b>${S()[c.ap].n}</b>, con ${c.seg} de 10 de seguridad.`:'Todavía no hay apuesta. Toca una ventana y escoge “Apostar a esta”.';
 $('#fin').innerHTML=`<option value="">Todavía no sé qué era</option>${Object.entries(S()).filter(([,s])=>!s.nunca).map(([id,s])=>`<option value="${id}">${s.n}</option>`).join('')}<option value="x">Alguien que no está en el tablero</option>`;$('#fin').value=c.fin||'';if(document.activeElement!==$('#clave'))$('#clave').value=c.clave||'';$('#gua').textContent=c.id?'Guardar los cambios':'Guardar'}
function hoja(){
 const c=C(),L=[`Motivo. ${T().t}.`];
 if(c.rojo.length)L.push(`Señales de alarma. ${c.rojo.map(i=>T().R[i][0]).join('. ')}.`);
 L.push('','Lo que contestó');Object.entries(c.r).forEach(([q,i])=>L.push(`- ${preg(q)} ${T().Q[q].o[i][0]}.`));if(!Object.keys(c.r).length)L.push('- Todavía nada.');
 L.push('','Siguen en pie');orden().slice(0,5).forEach(id=>{const a=pesos(id,1),b=pesos(id,-1);L.push(`- ${S()[id].n}.${a.length?` A favor, ${a.join('; ')}.`:''}${b.length?` En contra, ${b.join('; ')}.`:''}`)});
 const e=estudios();if(e.length&&Object.keys(c.r).length){L.push('','Por pedir');e.forEach(p=>L.push(`- ${p.n}. ${p.si}`))}
 L.push('','Hecho con un tablero de apoyo en borrador. El diagnóstico lo hace el médico.');return L.join('\n')}

/* LO QUE SE GUARDA. En la cuenta si se puede, y si no, en este navegador */
const G={casos:{},notas:[],col:null,doc:null};
const LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('sosp-'+k)||'null');localStorage.setItem('sosp-'+k,JSON.stringify(v))}catch{return null}};
G.casos=LS('casos')||{};G.notas=LS('notas')||[];
const donde=()=>{$$('.donde').forEach(x=>x.textContent=G.col?'Se guarda en tu cuenta de Claude, solo tú lo ves.':'Se guarda solo en este navegador y se puede borrar. Copia tu lista de vez en cuando.')};
(async()=>{try{const cl=window.claude;if(!cl?.use)return;const[db,u]=await Promise.all([cl.use('db'),cl.use('user')]);const id=db&&u?await u.id():null;if(!id)return;
 const col=db.collection('data/users/'+id),doc=db.doc('correcciones/'+id);
 col.onSnapshot(s=>{G.col=G.col||col;s.docs.forEach(d=>{G.casos[d.id]=d.data()});if(!s.metadata.fromCache){const v=s.docs.map(d=>d.id);for(const k in G.casos)if(G.casos[k].sync&&!v.includes(k))delete G.casos[k]}LS('casos',G.casos);punteria();donde()},()=>{G.col=null;donde()});
 doc.onSnapshot(s=>{if(s.metadata.fromCache||G.doc)return;const v=s.exists&&s.data().notas||[],ya=new Set(v.map(n=>n.id)),mias=G.notas.filter(n=>!ya.has(n.id));G.doc=doc;G.notas=[...v,...mias];notas()},()=>{});}catch{}})();
async function guarda(k,v){G.casos[k]=v;LS('casos',G.casos);punteria();if(G.col)try{await G.col.doc(k).set({...v,sync:1});G.casos[k]={...v,sync:1};LS('casos',G.casos)}catch{G.col=null;donde()}}
async function borra(k){delete G.casos[k];LS('casos',G.casos);punteria();if(G.col)try{await G.col.doc(k).delete()}catch{}}
async function guardaNotas(){LS('notas',G.notas);notas();if(G.doc)try{await G.doc.set({notas:G.notas})}catch{G.doc=null}}
const hoy=(m=0)=>{const d=new Date();d.setMonth(d.getMonth()+m);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const fecha=f=>{const[a,m,d]=f.split('-').map(Number);return new Date(a,m-1,d).toLocaleDateString('es-MX',{day:'numeric',month:'long'})};

/* MI PUNTERÍA */
function punteria(){
 const L=Object.entries(G.casos).filter(([,c])=>TAB[c.t]).sort((a,b)=>b[1].f<a[1].f?-1:1),ya=L.filter(([,c])=>c.fin),pen=L.filter(([,c])=>!c.fin);
 const nom=(c,id)=>id==='x'?'alguien que no estaba en el tablero':es(TAB[c.t].S[id]?.n||id),on=c=>(c.on||[]).includes(c.fin)&&c.fin!=='x';
 $('#vacio').hidden=!!L.length;$('#lleno').hidden=!L.length;if(!L.length)return;
 const ac=v=>v.filter(([,c])=>c.fin===c.ap).length,al=ya.filter(([,c])=>c.seg>=8),ba=ya.filter(([,c])=>c.seg<8),vio=ya.filter(([,c])=>on(c)).length;
 const bar=(tx,a,b)=>`<div class="bar"><p>${tx}<b>${b?`${a} de ${b}`:'sin casos'}</b></p><i><u style="width:${b?Math.round(a/b*100):0}%"></u></i></div>`;
 $('#stats').innerHTML=bar('Le atinaste, cuando dijiste 8 o más',ac(al),al.length)+bar('Le atinaste, cuando dijiste 7 o menos',ac(ba),ba.length)+bar('El tablero dejó prendida la respuesta correcta',vio,ya.length)+(ya.length<5?`<p class="nota">Con ${ya.length} ${ya.length===1?'caso resuelto':'casos resueltos'} esto todavía no dice nada. A partir de cinco empieza a servir.</p>`:'');
 $('#guard').innerHTML=[...pen,...ya].map(([k,c])=>[es(k),c]).map(([k,c])=>`<li><div><b>${es(c.clave||'Sin clave')}</b><span>${TAB[c.t].t}. Tu apuesta, ${nom(c,c.ap)}, ${+c.seg} de 10.</span><span>${c.fin?`Al final, ${nom(c,c.fin)}. ${c.fin===c.ap?'Le atinaste.':on(c)?'El tablero sí la tenía prendida.':'El tablero tampoco la vio, hay que corregirlo.'}`:`Se revisa el ${es(fecha(c.rev))}.${(c.pend||[]).length?` Falta ver ${c.pend.map(x=>es(min(x).replace(/^(tSH|sTOP|pHQ)/,m=>m.toUpperCase()))).join(', ')}.`:''}`}</span></div>${c.fin?'':`<label class="sr" for="f-${k}">Qué era</label><select id="f-${k}" data-fin="${k}"><option value="">Ya sé qué era</option>${Object.entries(TAB[c.t].S).filter(([,s])=>!s.nunca).map(([id,s])=>`<option value="${id}">${s.n}</option>`).join('')}<option value="x">Alguien que no está</option></select>`}<span class="acc"><button class="lig" data-abre="${k}">Abrir</button><button class="lig" data-borra="${k}">Borrar</button></span></li>`).join('')}

/* CORRECCIONES */
function notas(){$('#cuantas').textContent=G.notas.length?`${G.notas.length} ${G.notas.length===1?'corrección guardada':'correcciones guardadas'}`:'Todavía no hay correcciones';$('#notas').innerHTML=G.notas.map(n=>`<li><b>${es(n.de)}</b><span>${es(n.x)}</span><button class="lig" data-qn="${es(n.id)}">Quitar</button></li>`).join('');$('#copian').hidden=!G.notas.length}

/* EL EXPEDIENTE DE CADA SOSPECHOSO */
const dl=$('#dlg');
function abre(id){const s=S()[id],off=apagada(id),L={1:[],'-1':[]};
 Object.entries(T().Q).forEach(([q,Q])=>Q.o.forEach((o,i)=>{const p=o[1][id];if(p)L[Math.sign(p)].push([Math.abs(p),corta(q,i)])}));
 T().R.forEach(r=>{const p=r[2][id];if(p)L[1].push([p,min(r[0])])});if(T().RN[id])L['-1'].push([-T().RN[id],'sin señales de alarma']);
 const li=k=>L[k].sort((a,b)=>b[0]-a[0]).slice(0,7).map(([p,x])=>`<li><i>${'●'.repeat(p>4?4:p)}</i>${es(x)}</li>`).join('');
 dl.innerHTML=`<div class="dcab"><span class="dcara">${cara(s)}</span><div><h2 tabindex="-1">${s.n}</h2><p>${s.a}</p></div><button class="eq" data-cierra aria-label="Cerrar">×</button></div>${s.base?`<p class="base">${s.base}.</p>`:''}<p>${s.q}</p><p><b>Para confirmar.</b> ${s.c}</p>${s.serio?`<p class="nt">${I.tri} No se apaga con un solo no.</p>`:s.lab?`<p class="nt">${I.tubo} Platicando no se apaga, solo con un análisis.</p>`:''}
 ${L[1].length||L['-1'].length?`<div class="reg"><div><b>Le sube la luz</b><ul>${li(1)}</ul></div><div><b>Se la baja</b><ul>${li('-1')}</ul></div></div>`:''}
 <p class="fu">${s.f.length?`Fuentes, ${s.f.map(f=>`<a href="${F[f][1]}">${F[f][0].split(',')[0]}</a>`).join(', ')}`:s.nunca?'':'Regla general, todavía sin fuente. Le toca a Bro.'}</p>
 <div class="fila">${s.nunca?'':`<button class="btn" data-apuesta="${id}">${C().ap===id?'Quitar mi apuesta':'Apostar a esta'}</button><button class="btn c" data-man="${id}">${off?'Volver a prenderla':'Apagarla a mano'}</button>`}<button class="btn c" data-nota="s:${id}">Corregir</button></div>`;
 dl.showModal()}
function nota(k){const[c,id]=k.split(':'),de=c==='q'?T().Q[id].q:S()[id].n;
 dl.innerHTML=`<h2 tabindex="-1">Corregir</h2><p>${es(de)}</p><label for="tx">¿Qué le cambias, le quitas o le agregas?</label><textarea id="tx" rows="4" placeholder="Esto lo preguntaría de otra forma, porque"></textarea><p class="err" id="err" role="alert"></p><div class="fila"><button class="btn" data-gn="${k}">Guardar corrección</button><button class="lig" data-cierra>Cancelar</button></div>`;if(!dl.open)dl.showModal();$('#tx').focus()}

/* TODO LO QUE SE TOCA */
const pinta=()=>{fachada();tarjeta();cierre();document.body.classList.toggle('disc',disc);$('#disc').textContent=disc?'Volver al tablero':'Con paciente enfrente';$('#volver').hidden=!antes;guardaAhora();$('#lem').textContent=C().ej?`${T().E.n}. Caso inventado`:T().caso;$('#ejem').textContent=`Ver el ejemplo de ${T().E.n.split(',')[0]}`};
const cambia=()=>{arma();pinta()};
const alaTarjeta=()=>{const x=$('#carta'),r=x.getBoundingClientRect();$('h2',x)?.focus({preventScroll:true});if(r.top<0||r.top>innerHeight-160)x.scrollIntoView({block:'start'})};
const guardaAntes=()=>{const c=C();antes=!c.ej&&(Object.keys(c.r).length||c.ap)?{t,c}:antes};
const dice=(b,x)=>{const a=b.textContent;b.textContent=x;setTimeout(()=>b.textContent=a,2400)};
const copia=async(b,x,sel)=>{try{await navigator.clipboard.writeText(x);dice(b,'Copiado')}catch{const r=document.createRange();r.selectNodeContents(sel);const s=getSelection();s.removeAllRanges();s.addRange(r);dice(b,'Ya está seleccionado, cópialo')}};
const elige=q=>{const c=C();c.q=q;c.sal=c.sal.filter(x=>x!==q);c.otra=0;if(c.paso<2)c.paso=2;pinta();alaTarjeta()};
$('#todo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,c=C();
 if(d.t){t=d.t;cambia()}
 else if(d.rojo!=null){const i=+d.rojo;c.rojo=c.rojo.includes(i)?c.rojo.filter(x=>x!==i):[...c.rojo,i];tarjeta();cierre()}
 else if(d.ir){if(b.getAttribute('aria-disabled')){dice(b,'Escoge a alguien');return}if(!c.paso)T().R.forEach((r,i)=>Object.assign(c.r,r[c.rojo.includes(i)?3:4]));c.paso=+d.ir;pinta();alaTarjeta()}
 else if('sin'in d){c.ap=null;c.paso=2;pinta();alaTarjeta()}
 else if(d.q){c.r[d.q]=+d.i;c.q=null;pinta();alaTarjeta()}
 else if(d.salta){c.sal.push(d.salta);c.q=null;pinta();alaTarjeta()}
 else if(d.quita){const q=d.quita,i=c.rojo.find(i=>q in(T().R[i][3]||{}));if(i!=null)c.rojo=c.rojo.filter(x=>x!==i);delete c.r[q];pinta()}
 else if(d.qr){c.rojo=c.rojo.filter(x=>x!==+d.qr);pinta()}
 else if(d.elige)elige(d.elige);
 else if(d.id){if(c.paso===1&&!S()[d.id].nunca){c.ap=c.ap===d.id?null:d.id;pinta()}else abre(d.id)}
 else if(d.apuesta){c.ap=c.ap===d.apuesta?null:d.apuesta;if(c.paso===1)c.paso=2;dl.close();pinta()}
 else if(d.man){const id=d.man;if(c.man[id])delete c.man[id];else c.man[id]=apagada(id)?'si':'no';dl.close();pinta()}
 else if(d.nota)nota(d.nota);
 else if(d.gn){const x=$('#tx').value.trim();if(!x){$('#err').textContent='Escribe qué le cambias.';return}const[k,id]=d.gn.split(':');G.notas.push({id:Date.now().toString(36),f:hoy(),t,de:`${T().t}. ${k==='q'?T().Q[id].q:S()[id].n}`,x});guardaNotas();dl.close()}
 else if(d.qn){G.notas=G.notas.filter(n=>n.id!==d.qn);guardaNotas()}
 else if('cierra'in d)dl.close();
 else if(d.borra){if(b.dataset.ya)borra(d.borra);else{b.dataset.ya=1;b.textContent='¿Seguro?';setTimeout(()=>{delete b.dataset.ya;b.textContent='Borrar'},3000)}}
 else if(d.abre){const k=d.abre,g=G.casos[k];if(!g)return;guardaAntes();t=g.t;casos[t]={...nuevo(),paso:2,id:k,f:g.f,ap:g.ap,seg:+g.seg||0,clave:g.clave,fin:g.fin,r:{...g.r},rojo:[...g.rojo||[]],man:{...g.man}};cambia();scrollTo({top:0})}
 else if(b.id==='volver'){t=antes.t;casos[t]=antes.c;antes=null;cambia()}
 else if(b.id==='nuevo'){guardaAntes();casos[t]=nuevo();pinta();scrollTo({top:0})}
 else if(b.id==='ejem'){guardaAntes();const E=T().E;casos[t]={...nuevo(),ej:1,paso:2,ap:E.ap,seg:E.seg,r:{...E.r}};pinta();$('#mesa').scrollIntoView()}
 else if(b.id==='disc'){disc=!disc;pinta()}
 else if(b.id==='chh')copia(b,hoja(),$('#hoja'));
 else if(b.id==='copian')copia(b,'Correcciones a Sospechosos\n'+G.notas.map(n=>`- ${n.de} ${n.x}`).join('\n'),$('#notas'));
 else if(b.id==='copl')copia(b,Object.values(G.casos).map(c=>`${c.f}, ${c.clave||'sin clave'}, ${TAB[c.t].t}, apuesta ${c.ap} con ${c.seg}, ${c.fin?'era '+c.fin:'pendiente'}`).join('\n'),$('#guard'));
 else if(b.id==='gua'){const er=$('#gerr');if(!c.ap){er.textContent='Falta tu apuesta. Toca una ventana.';return}if(c.ej){er.textContent='Este es el caso inventado, no se guarda. Empieza un caso nuevo.';return}er.textContent='';c.id=c.id||Date.now().toString(36);guarda(c.id,{t,ap:c.ap,seg:c.seg,on:prendidas(),f:c.f||(c.f=hoy()),rev:hoy(3),clave:(c.clave||'').trim().slice(0,40),fin:c.fin||null,r:c.r,rojo:c.rojo,man:c.man,pend:estudios().map(p=>p.n)});cierre();dice(b,'Guardado')}});
$('#todo').addEventListener('change',e=>{const x=e.target;if(x.id==='sel'){C().ap=x.value||null;fachada();cierre();const b=$('[data-ir="2"]');C().ap?b.removeAttribute('aria-disabled'):b.setAttribute('aria-disabled','true')}else if(x.id==='fin')C().fin=x.value||null;else if(x.dataset.fin&&x.value){const k=x.dataset.fin;guarda(k,{...G.casos[k],fin:x.value,finF:hoy()})}});
$('#todo').addEventListener('input',e=>{if(e.target.id==='clave')C().clave=e.target.value;if(e.target.id==='seg'){C().seg=+e.target.value;$('#segv').textContent=e.target.value}});
dl.addEventListener('click',e=>{if(e.target===dl)dl.close()});
$('#fue').innerHTML=Object.values(F).map(([a,b])=>`<li><a href="${b}">${a}</a></li>`).join('');

const guardaAhora=()=>LS('ahora',{h:Date.now(),t,casos,disc});
{const x=LS('ahora');if(x&&Date.now()-x.h<72e5&&TAB[x.t]&&x.casos?.[x.t]){t=x.t;casos={...casos,...x.casos};disc=!!x.disc}}
cambia();punteria();notas();donde();
const h=window.claude?.hot;h?.snapshot?.(()=>({t,casos,disc}));h?.ready?.(d=>{if(d&&d.casos&&TAB[d.t]){t=d.t;casos=d.casos;disc=!!d.disc;cambia()}});
}
