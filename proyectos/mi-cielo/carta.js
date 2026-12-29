// La carta natal y los textos personales NO viven en este repo público.
// Se cargan una vez desde un archivo JSON y se quedan en localStorage de este navegador.
window.Carta=(()=>{
  const K='mi-cielo-carta',PRE='mi-cielo:';
  // Carta de relleno (1 de enero de 2000, mediodía UTC) para que el tarot funcione sin cargar nada.
  const DEMO={demo:1,N:{Su:280.4,Mo:223.3,Me:271.9,Ve:241.6,Ma:328,Ju:25.3,Sa:40.4,Ur:314.8,Ne:303.2,Pl:251.4},C:[0,30,60,90,120,150,180,210,240,270,300,330],Vx:180};
  const texto=v=>typeof v=='string'?!/[<>]/.test(v):v&&typeof v=='object'?Object.values(v).every(texto):true;
  const valida=o=>o&&o.app=='mi-cielo'&&o.N&&Object.keys(DEMO.N).every(k=>Number.isFinite(o.N[k]))&&Array.isArray(o.C)&&o.C.length==12&&['X','PE','TE','MS','Q'].every(k=>Array.isArray(o[k]))&&texto({...o,datos:0});
  let MI=DEMO;
  try{const g=JSON.parse(localStorage.getItem(K));if(valida(g))MI=g}catch(e){}
  window.MI=MI;
  const datos=()=>{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(PRE))d[k.slice(PRE.length)]=JSON.parse(localStorage.getItem(k))}return d};
  return{PRE,
    async importa(f){let o;try{o=JSON.parse(await f.text())}catch(e){throw Error('Ese archivo no se puede leer. Busca el que se llama mi-carta.json.')}
      if(!valida(o))throw Error('Ese archivo no es una carta de Mi cielo.');
      const{datos:d,...c}=o;localStorage.setItem(K,JSON.stringify(c));
      if(d&&typeof d=='object')for(const k in d)if(localStorage.getItem(PRE+k)==null)localStorage.setItem(PRE+k,JSON.stringify(d[k]))},
    exporta(){const u=URL.createObjectURL(new Blob([JSON.stringify({...MI,datos:datos()})],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='mi-cielo-copia.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)},
    quita(){Object.keys(localStorage).filter(k=>k==K||k=='mc-bor'||k=='mi-cielo-proyecto'||k.startsWith(PRE)).forEach(k=>localStorage.removeItem(k));location.reload()}}
})();
