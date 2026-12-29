// Vista "Mi 2027": paseo mes a mes, rueda, manada, temas, pelota y mini juego.
if(!MI.demo){
const $=i=>document.getElementById(i),V='\uFE0E',M='Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split(' ');
const T=Array.from({length:37},(_,m)=>{const o=Cielo.carta(Date.UTC(2027,0,1+10*m,18));delete o.Mo;return o}),C=MI.C,N=MI.N,quiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G={Su:'☉',Mo:'☽',Me:'☿',Ve:'♀',Ma:'♂',Ju:'♃',Sa:'♄',Ur:'♅',Ne:'♆',Pl:'♇'},NO={Su:'Sol',Mo:'Luna',Me:'Mercurio',Ve:'Venus',Ma:'Marte',Ju:'Júpiter',Sa:'Saturno',Ur:'Urano',Ne:'Neptuno',Pl:'Plutón',AC:'tu puerta de entrada',MC:'lo más alto de tu carta',Vx:'tu punto del destino'};
const X=MI.X;
const cor=(n,k)=>`<svg viewBox="0 0 112 22" role="img" aria-label="${n} de 4">${[0,1,2,3].map(i=>{const x=i*28+4,o=i<n?k:'#E4E2E6';return`<g fill="${o}"><ellipse cx="${x+10}" cy="15" rx="7" ry="5.500"/><circle cx="${x+3}" cy="8" r="2.600"/><circle cx="${x+8}" cy="4.500" r="2.700"/><circle cx="${x+13}" cy="4.500" r="2.700"/><circle cx="${x+18}" cy="8" r="2.600"/></g>`}).join('')}</svg>`;
$('car').innerHTML=X.map((x,i)=>`<article class="mes"><div class="m">${M[i]}</div><div class="f">${x[0]}</div><p>${x[1]}</p><div class="med"><span>Amor</span>${cor(x[3][0],'#E85DA0')}<span>Trabajo</span>${cor(x[3][1],'#8795D2')}<span>Emoción</span>${cor(x[3][2],'#E9B44C')}</div><p class="tip">${x[2]}</p><details><summary>Fechas para guardar</summary><ul>${x[4].map(d=>`<li>${d}</li>`).join('')}</ul></details></article>`).join('');
$('tags').innerHTML=M.map((m,i)=>`<button data-i="${i}" aria-label="${m}" aria-pressed="${!i}">${m.slice(0,3)}</button>`).join('');
$('arb').innerHTML=Array.from({length:16},(_,i)=>{const x=60+i*165,h=40+(i*37%30);return`<rect x="${x-4}" y="${158-h/2}" width="8" height="${h/2+6}" fill="#5562A4"/><ellipse cx="${x}" cy="${140-h/2}" rx="${20+i%3*5}" ry="${h/1.6}" fill="${['#CFE8DA','#6B7AC1','#F6D2DD'][i%3]}"/>`}).join('');
let mes=0,quieto;const car=$('car'),arts=[...car.children],ir=i=>{i=Math.max(0,Math.min(11,i));const a=arts[i];car.scrollTo({left:a.offsetLeft-car.offsetLeft-(car.clientWidth-a.offsetWidth)/2,behavior:quiet?'auto':'smooth'})};
car.addEventListener('scroll',()=>{const f=car.scrollLeft/(car.scrollWidth-car.clientWidth||1);$('lomas').style.transform=`translateX(${-f*(2600-Math.min(innerWidth,2500))}px)`;$('esc').classList.add('anda');clearTimeout(quieto);quieto=setTimeout(()=>$('esc').classList.remove('anda'),220);
const i=Math.round(f*11);if(i!=mes){mes=i;[...$('tags').children].forEach((b,j)=>b.setAttribute('aria-pressed',j==i));$('sol').style.transform=`translateY(${[30,24,34,18,10,-4,-2,0,10,14,24,28][i]}px) rotate(${i*30}deg)`;$('sig').textContent=i==11?'Volver a enero':'Seguir paseando'}},{passive:true});
$('perra').onclick=()=>{const c=$('esc').classList;c.remove('salta');void $('perra').offsetWidth;c.add('salta')};$('perra').addEventListener('animationend',()=>$('esc').classList.remove('salta'));$('ant').onclick=()=>ir(mes-1);$('sig').onclick=()=>ir(mes==11?0:mes+1);$('tags').onclick=e=>{const b=e.target.closest('button');if(b)ir(+b.dataset.i)};
car.addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();ir(mes+(e.key=='ArrowRight'?1:-1))}});

const cara=(c,o,e,x='')=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${e=='c'?'M18 34Q2 40 10 72Q22 76 28 56ZM82 34Q98 40 90 72Q78 76 72 56Z':'M22 44L20 10L46 28ZM78 44L80 10L54 28Z'}" fill="${o}"/><ellipse cx="50" cy="52" rx="32" ry="34" fill="${c}"/><ellipse cx="50" cy="67" rx="17" ry="14" fill="#fff"/>${x}<circle cx="38" cy="48" r="4" fill="#2A2933"/><circle cx="62" cy="48" r="4" fill="#2A2933"/><ellipse cx="50" cy="60" rx="6" ry="4.500" fill="#2A2933"/><path d="M50 64V69M42 70Q50 78 58 70" fill="none" stroke="#2A2933" stroke-width="2.500" stroke-linecap="round"/></svg>`;
const cl='<path d="M50 18Q58 36 55 56H45Q42 36 50 18Z" fill="#fff"/>',co=c=>`<path d="M27 80Q50 96 73 80" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
const CARAS={
Su:'<img src="cara.webp" alt="" style="width:126px;display:block;margin:0 auto 8px;border-radius:50%;background:#C9D0ED">',
Mo:cara('#C9D0ED','#8795D2','c'),
Me:cara('#F8DCC9','#b57a4e','c'),
Ve:cara('#F6D2DD','#E85DA0','c',co('#B23A76')),
Ma:cara('#b57a4e','#2A2933','p'),
Ju:cara('#E9B44C','#D9A441','c'),
Sa:cara('#75737F','#4A4955','p',co('#E9B44C')),
Ur:cara('#CFE0F2','#5562A4','p'),
Ne:cara('#CFE8DA','#4FA47A','c'),
Pl:cara('#434D80','#2F3658','p')},PE=MI.PE.map(p=>[...p,CARAS[p[0]]]);
$('per').innerHTML=PE.map(p=>`<article class="can">${p[4]}<h3>${NO[p[0]]}</h3><span class="r">${p[1]}</span><p>${p[2]}</p><p style="background:var(--p50);border-radius:14px;padding:10px 12px;margin:0"><b>2027.</b> ${p[3]}</p></article>`).join('');
const ME=[['Planeta','El perro. Quién está actuando.',PE[5][4]],['Signo','Su pechera. El estilo que trae puesto.','<svg viewBox="0 0 100 100"><path d="M22 30Q50 12 78 30L70 82H30Z" fill="none" stroke="#5562A4" stroke-width="10" stroke-linejoin="round"/><path d="M50 22V80M27 52H73" stroke="#8795D2" stroke-width="9"/><circle cx="50" cy="52" r="8" fill="#E9B44C"/></svg>'],['Casa','La calle por donde pasea. Amor, trabajo, familia.','<svg viewBox="0 0 100 100"><path d="M12 48L50 14L88 48V88H12Z" fill="#F6D2DD"/><path d="M8 50L50 12L92 50" fill="none" stroke="#5562A4" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 88V66Q50 50 62 66V88Z" fill="#5562A4"/></svg>'],['Retrógrado','Regresa a oler algo que pasó muy rápido.','<svg viewBox="0 0 100 100"><path d="M78 30A34 34 0 1 0 84 56" fill="none" stroke="#8795D2" stroke-width="10" stroke-linecap="round"/><path d="M84 12V36H60" fill="none" stroke="#5562A4" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>']];
const abre=new Set();function meta(j){$('meta').innerHTML=ME.map((m,i)=>`<button data-i="${i}" class="${i===j?'pop':''}" style="background:${abre.has(i)?'#F6EBC4':'#E2E6F5'}">${abre.has(i)?`<b>${m[0]}</b><span>${m[1]}</span>`:`${m[2]}<b>${m[0]}</b>`}</button>`).join('')}
$('meta').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;abre.has(i)?abre.delete(i):abre.add(i);meta(i);$('meta').children[i].focus({preventScroll:true})}};meta();

const A=C[0],xy=(l,r)=>{const a=(180+l-A)*Math.PI/180;return[300+r*Math.cos(a),300-r*Math.sin(a)]},di=(a,b)=>((a-b)%360+540)%360-180;
const ln=(l,a,b,s,w)=>{const p=xy(l,a),q=xy(l,b);return`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${s}" stroke-width="${w}"/>`},tx=(l,r,t,s,c)=>{const p=xy(l,r);return`<text x="${p[0]}" y="${p[1]}" text-anchor="middle" dominant-baseline="central" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`};
const sep=(o,g)=>{const k=Object.keys(o).sort((a,b)=>o[a]-o[b]),r={...o};for(let n=0;n<40;n++)k.forEach((a,i)=>{const b=k[(i+1)%k.length],d=di(r[b],r[a]);if(Math.abs(d)<g){const m=(g-d)/2;r[a]-=m;r[b]+=m}});return r};
const CA=['Tú','Dinero','Voz','Hogar','Crear','Rutina','Pareja','Fondo','Visión','Carrera','Amigos','Descanso'],nat=sep(N,13);
let base='<circle cx="300" cy="300" r="296" fill="#434D80"/><circle cx="300" cy="300" r="238" fill="#8795D2"/><circle cx="300" cy="300" r="176" fill="#F0F2FB"/>';
C.forEach((c,i)=>{const d=((C[(i+1)%12]-c)%360+360)%360;base+=ln(c,70,238,'#5562A4',i%3?1.5:4)+tx(c+d/2,206,CA[i],15,'#2A2933')});
base+='<circle cx="300" cy="300" r="66" fill="#fff"/><path d="M300 334C254 306 258 270 279 267C292 265 298 276 300 285C303 273 313 263 326 268C346 276 342 307 300 334Z" fill="none" stroke="#E85DA0" stroke-width="8" stroke-linejoin="round"/><g id="din"></g>';
$('rueda').innerHTML=base;
const PUN={...N,AC:C[0],MC:C[9],Vx:MI.Vx};let t=15.7,vivo=0,ant=0;
function pinta(){const i=Math.min(35,Math.floor(t)),f=t-i,o={};for(const k in T[0])o[k]=T[i][k]+di(T[i+1][k],T[i][k])*f;
const v=[];for(const k in o)for(const n in PUN){const d=Math.abs(di(o[k],PUN[n]));if(d<({Pl:.9,Ne:.9,Ur:.9,Sa:1.5,Ju:1.5}[k]||3.5))v.push([k,n,d])}v.sort((a,b)=>a[2]-b[2]);const on=new Set(v.map(x=>x[1])),oo=new Set(v.map(x=>x[0]));
const s=sep(o,11);let h='';for(const x of v){const a=xy(s[x[0]],250),b=xy(nat[x[1]]??PUN[x[1]],nat[x[1]]==null?180:150);h+=`<line class="late" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#E85DA0" stroke-width="7" stroke-linecap="round"/>`}
for(const k in nat){const p=xy(nat[k],138);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${on.has(k)?27:20}" fill="${on.has(k)?'#F6EBC4':'#fff'}" stroke="#5562A4" stroke-width="3"/>`+tx(nat[k],138,G[k]+V,26,'#2F3658')}
for(const k in s){const p=xy(s[k],267);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${oo.has(k)?26:21}" fill="#E9B44C"/>`+tx(s[k],267,G[k]+V,27,'#2A2933')}
$('din').innerHTML=h;const d=new Date(2027,0,1+Math.round(t*10));$('fecha').textContent=d.getDate()+' de '+M[d.getMonth()].toLowerCase();
$('vis').innerHTML=v.length?v.slice(0,3).map(x=>`<div><b>${NO[x[0]]}</b> visita ${x[1].length==2&&G[x[1]]?'a tu '+NO[x[1]]:NO[x[1]]}</div>`).join(''):'Paseo tranquilo, nadie de visita en este momento.'}
const paso=n=>{if(!vivo)return;t+=Math.min(60,n-ant)/1000*1.5;ant=n;if(t>=36){t=36;para()}$('t').value=t;pinta();if(vivo)requestAnimationFrame(paso)},para=()=>{vivo=0;$('play').textContent='Play'};
$('play').onclick=()=>{if(vivo)return para();if(t>=36)t=0;vivo=1;ant=performance.now();$('play').textContent='Pausa';requestAnimationFrame(paso)};
$('t').oninput=e=>{para();t=+e.target.value;pinta()};pinta();

const TE=MI.TE;
function tema(j){const x=TE[j],m=Math.max(...x[1]);$('tb').innerHTML=TE.map((q,i)=>`<button data-i="${i}" aria-pressed="${i==j}">${q[0]}</button>`).join('');$('tema').innerHTML=`<div class="pop"><h3>${x[2]}</h3><div class="bar" role="img" aria-label="Intensidad por mes">${x[1].map((v,i)=>`<i class="${v==m?'x':''}" style="height:${v*20}%;animation-delay:${i*35}ms"></i>`).join('')}</div><div class="let">${[...'EFMAMJJASOND'].map(l=>`<span>${l}</span>`).join('')}</div><p>${x[3]}</p><p class="tip">${x[4]}</p></div>`}
$('tb').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;tema(i);$('tb').children[i].focus({preventScroll:true})}};tema(0);

const MS=MI.MS;
let ul=-1;$('bola').onclick=()=>{const b=$('bola'),q=b.firstElementChild;if(q.classList.contains('vuela'))return;q.classList.add('vuela');$('pel').classList.remove('ya');$('msj').textContent='Va por ella';setTimeout(()=>{q.classList.remove('vuela');$('pel').classList.add('ya');let i;do i=Math.floor(Math.random()*MS.length);while(i==ul);ul=i;$('msj').innerHTML=`<div class="pop">${MS[i]}</div>`;
if(!quiet)for(let n=0;n<14;n++){const c=document.createElement('div');c.className='cz';c.style.cssText=`--x:${(Math.random()-.5)*320}px;--y:${-40-Math.random()*130}px;--r:${(Math.random()-.5)*200}deg`;c.innerHTML=`<svg viewBox="0 0 100 100"><path d="M50 88C4 58 8 22 30 18C43 16 49 28 50 38C53 25 64 14 78 20C98 30 94 60 50 88Z" fill="${['#E85DA0','#8795D2','#E9B44C'][n%3]}"/></svg>`;$('pel').append(c);setTimeout(()=>c.remove(),1150)}},quiet?0:950)};

const Q=MI.Q;
let qi=0,pts=0;function quiz(){if(qi==Q.length){$('quiz').innerHTML=`<div class="pop"><h3>${pts} de ${Q.length}</h3><p>${pts>3?'Ya puedes leerle la carta a tus amigas.':'Otra vuelta al parque y lo tienes.'}</p><button id="otra" class="go">Jugar otra vez</button></div>`;$('otra').onclick=()=>{qi=pts=0;quiz()};return}
const q=Q[qi];$('quiz').innerHTML=`<div class="pop"><p>Pregunta ${qi+1} de ${Q.length}</p><h3>${q[0]}</h3><div style="display:grid;gap:10px;margin:14px 0" id="ops">${q[1].map((o,i)=>`<button data-i="${i}" style="min-height:54px">${o}</button>`).join('')}</div><div id="res"></div></div>`;
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=+b.dataset.i==q[2];pts+=ok;[...$('ops').children].forEach((c,i)=>{c.disabled=true;c.style.background=i==q[2]?'#CFE8DA':c==b?'#F6D2DD':''});$('res').innerHTML=`<p class="tip pop">${ok?'¡Eso!':'Casi.'} ${q[3]}</p><button id="sq" class="go" style="margin-top:12px">Siguiente</button>`;$('sq').onclick=()=>{qi++;quiz()}}}quiz();
}
if(!MI.demo){document.getElementById('cie0').textContent=MI.cierre[0];document.getElementById('cie1').textContent=MI.cierre[1]}
