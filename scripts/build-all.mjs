import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

// El repo mezcla una app principal (Vite, raíz + MediaPipe Lab) con
// sub-proyectos independientes: algunos tienen su propio build de Vite
// (budget-planner-tdah), otros son HTML/CSS estático plano (lsm, KYN
// Design System). Vite solo empaqueta lo que está en rollupOptions.input,
// así que este script arma un dist/ completo copiando/compilando todo lo
// que el sitio realmente enlaza, para que Netlify y GitHub Pages sirvan
// exactamente lo mismo.

const root = process.cwd();
const dist = path.join(root, 'dist');
const run = (cmd) => execSync(cmd, { stdio: 'inherit', cwd: root });

const copy = (from, to) => {
  mkdirSync(path.dirname(to), { recursive: true });
  cpSync(from, to, { recursive: true });
};

console.log('▶ Regenerando proyectos/projects.json desde projects.config.json');
run('npm run projects:manifest');

console.log('▶ Build principal (raíz + MediaPipe Lab)');
rmSync(dist, { recursive: true, force: true });
run('npx vite build');

// Nota: lo que vive en public/ (favicons, visitas.js y visitas.html) lo copia
// Vite solo a la raíz de dist/. Por eso no aparece en las copias de abajo.
console.log('▶ Copiando styles.css plano (lo referencian lsm/rescate directo, sin bundle)');
copy(path.join(root, 'styles.css'), path.join(dist, 'styles.css'));

// _redirects: reescribe /api/notion → la función de Netlify (el sync de Cuentas
// Claras). Debe vivir en la raíz de dist/ para que Netlify lo procese.
console.log('▶ Copiando _redirects (mapea /api/notion a la función de Netlify)');
copy(path.join(root, 'netlify/_redirects'), path.join(dist, '_redirects'));

console.log('▶ Build de budget-planner-tdah (Vite propio, base relativa)');
const budgetOut = path.join(dist, 'proyectos', 'budget-planner-tdah');
run(`npx vite build proyectos/budget-planner-tdah --base ./ --outDir "${budgetOut}" --emptyOutDir`);

console.log('▶ Copiando sub-proyectos estáticos (lsm, KYN Design System, libro de agility) y projects.json');
copy(path.join(root, 'proyectos/mediapipe-lab/libro-agility.html'), path.join(dist, 'proyectos/mediapipe-lab/libro-agility.html'));

copy(path.join(root, 'proyectos/medicina-funcional/index.html'), path.join(dist, 'proyectos/medicina-funcional/index.html'));
copy(path.join(root, 'proyectos/medicina-funcional/miniatura.jpg'), path.join(dist, 'proyectos/medicina-funcional/miniatura.jpg'));

// Portafolio de Kenna: carpeta completa, con sus img/.
copy(path.join(root, 'proyectos/kenna'), path.join(dist, 'proyectos/kenna'));

// Sospechosos (MVP para que Bro lo pruebe): carpeta completa, con sus img/.
copy(path.join(root, 'proyectos/sospechosos'), path.join(dist, 'proyectos/sospechosos'));

// Casas perrunas: test de fan para amigos. Oculto en el portafolio, se abre con link.
copy(path.join(root, 'proyectos/casas-perrunas'), path.join(dist, 'proyectos/casas-perrunas'));

// CENEVAL: solo los HTML (hub + mini libros por área). NUNCA copiar material/
// (guía, libros con derechos y exámenes) — es local y gitignored.
copy(path.join(root, 'proyectos/ceneval/index.html'), path.join(dist, 'proyectos/ceneval/index.html'));
copy(path.join(root, 'proyectos/ceneval/mapa-estudio.html'), path.join(dist, 'proyectos/ceneval/mapa-estudio.html'));
copy(path.join(root, 'proyectos/ceneval/mapa-dsm5-ciclo-vital.html'), path.join(dist, 'proyectos/ceneval/mapa-dsm5-ciclo-vital.html'));
copy(path.join(root, 'proyectos/ceneval/mapa-proyectivas-contextos.html'), path.join(dist, 'proyectos/ceneval/mapa-proyectivas-contextos.html'));
// Sub-mapa "Instrumentos y propiedades" (Área 1): índice + los 4 capítulos.
copy(path.join(root, 'proyectos/ceneval/area1-instrumentos-indice.html'), path.join(dist, 'proyectos/ceneval/area1-instrumentos-indice.html'));
copy(path.join(root, 'proyectos/ceneval/area1-instrumentos-1-propiedades.html'), path.join(dist, 'proyectos/ceneval/area1-instrumentos-1-propiedades.html'));
copy(path.join(root, 'proyectos/ceneval/area1-instrumentos-2-instrumentos.html'), path.join(dist, 'proyectos/ceneval/area1-instrumentos-2-instrumentos.html'));
copy(path.join(root, 'proyectos/ceneval/area1-instrumentos-3-escalas.html'), path.join(dist, 'proyectos/ceneval/area1-instrumentos-3-escalas.html'));
copy(path.join(root, 'proyectos/ceneval/area1-instrumentos-4-uso.html'), path.join(dist, 'proyectos/ceneval/area1-instrumentos-4-uso.html'));
// Mapa estático "43 pruebas de un vistazo" (Área 1): overview sin JavaScript.
copy(path.join(root, 'proyectos/ceneval/pruebas-inteligencia.html'), path.join(dist, 'proyectos/ceneval/pruebas-inteligencia.html'));
// Vistas interactivas "una prueba, una vista" (Área 1): catálogos con medidores por categoría.
copy(path.join(root, 'proyectos/ceneval/area1-inteligencia-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-inteligencia-interactiva.html'));
copy(path.join(root, 'proyectos/ceneval/area1-neuropsicologicas-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-neuropsicologicas-interactiva.html'));
copy(path.join(root, 'proyectos/ceneval/area1-proyectivas-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-proyectivas-interactiva.html'));
copy(path.join(root, 'proyectos/ceneval/area1-ansiedad-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-ansiedad-interactiva.html'));
copy(path.join(root, 'proyectos/ceneval/area1-depresion-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-depresion-interactiva.html'));
copy(path.join(root, 'proyectos/ceneval/area1-personalidad-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-personalidad-interactiva.html'));
copy(path.join(root, 'proyectos/ceneval/area1-calidadvida-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-calidadvida-interactiva.html'));
copy(path.join(root, 'proyectos/ceneval/area1-funcionalidad-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-funcionalidad-interactiva.html'));
copy(path.join(root, 'proyectos/ceneval/area1-desarrollo-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-desarrollo-interactiva.html'));
copy(path.join(root, 'proyectos/ceneval/area1-vocacional-interactiva.html'), path.join(dist, 'proyectos/ceneval/area1-vocacional-interactiva.html'));
// Herramienta de decisión "Encuentra tu prueba" (Área 3): el árbol de estadística, contestando.
copy(path.join(root, 'proyectos/ceneval/area3-que-prueba-interactiva.html'), path.join(dist, 'proyectos/ceneval/area3-que-prueba-interactiva.html'));
// Complemento "Cerebro interactivo" (Área 1): hotspots sobre un corte sagital + su imagen.
copy(path.join(root, 'proyectos/ceneval/area1-cerebro-interactivo.html'), path.join(dist, 'proyectos/ceneval/area1-cerebro-interactivo.html'));
copy(path.join(root, 'proyectos/ceneval/assets'), path.join(dist, 'proyectos/ceneval/assets'));
copy(path.join(root, 'proyectos/ceneval/libro-area1-diagnostico.html'), path.join(dist, 'proyectos/ceneval/libro-area1-diagnostico.html'));
copy(path.join(root, 'proyectos/ceneval/libro-area2-intervencion.html'), path.join(dist, 'proyectos/ceneval/libro-area2-intervencion.html'));
copy(path.join(root, 'proyectos/ceneval/area2-enfoques.html'), path.join(dist, 'proyectos/ceneval/area2-enfoques.html'));
copy(path.join(root, 'proyectos/ceneval/sketchnote-enfoques.html'), path.join(dist, 'proyectos/ceneval/sketchnote-enfoques.html'));
// Láminas "scribe" estilo graphic recording: 1 por tema, con su palabra clave disparadora.
copy(path.join(root, 'proyectos/ceneval/scribe-enfoques-terapeuticos.html'), path.join(dist, 'proyectos/ceneval/scribe-enfoques-terapeuticos.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-confiabilidad-validez.html'), path.join(dist, 'proyectos/ceneval/scribe-confiabilidad-validez.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-que-prueba-psicologica.html'), path.join(dist, 'proyectos/ceneval/scribe-que-prueba-psicologica.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-que-prueba-estadistica.html'), path.join(dist, 'proyectos/ceneval/scribe-que-prueba-estadistica.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-clasificacion-hipotesis.html'), path.join(dist, 'proyectos/ceneval/scribe-clasificacion-hipotesis.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-disenos-investigacion.html'), path.join(dist, 'proyectos/ceneval/scribe-disenos-investigacion.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-dsm5.html'), path.join(dist, 'proyectos/ceneval/scribe-dsm5.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-ciclo-vital.html'), path.join(dist, 'proyectos/ceneval/scribe-ciclo-vital.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-lectura-redaccion.html'), path.join(dist, 'proyectos/ceneval/scribe-lectura-redaccion.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-etica-profesional.html'), path.join(dist, 'proyectos/ceneval/scribe-etica-profesional.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-ambitos-intervencion.html'), path.join(dist, 'proyectos/ceneval/scribe-ambitos-intervencion.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-teorias-desarrollo.html'), path.join(dist, 'proyectos/ceneval/scribe-teorias-desarrollo.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-mecanismos-defensa.html'), path.join(dist, 'proyectos/ceneval/scribe-mecanismos-defensa.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-psicoanalisis.html'), path.join(dist, 'proyectos/ceneval/scribe-psicoanalisis.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-aprendizaje.html'), path.join(dist, 'proyectos/ceneval/scribe-aprendizaje.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-muestreo.html'), path.join(dist, 'proyectos/ceneval/scribe-muestreo.html'));
copy(path.join(root, 'proyectos/ceneval/scribe-estadistica-inferencial.html'), path.join(dist, 'proyectos/ceneval/scribe-estadistica-inferencial.html'));
copy(path.join(root, 'proyectos/ceneval/mapa-aprendizaje-profundo.html'), path.join(dist, 'proyectos/ceneval/mapa-aprendizaje-profundo.html'));
copy(path.join(root, 'proyectos/ceneval/libro-area3-investigacion.html'), path.join(dist, 'proyectos/ceneval/libro-area3-investigacion.html'));
copy(path.join(root, 'proyectos/ceneval/simulacro.html'), path.join(dist, 'proyectos/ceneval/simulacro.html'));
copy(path.join(root, 'proyectos/ceneval/flashcards.html'), path.join(dist, 'proyectos/ceneval/flashcards.html'));
copy(path.join(root, 'proyectos/ceneval/chuletas.html'), path.join(dist, 'proyectos/ceneval/chuletas.html'));
copy(path.join(root, 'proyectos/ceneval/plan-10-dias.html'), path.join(dist, 'proyectos/ceneval/plan-10-dias.html'));
// Los CSV de flashcards SÍ se publican: son contenido propio destilado de los libros KYN.
copy(path.join(root, 'proyectos/ceneval/flashcards'), path.join(dist, 'proyectos/ceneval/flashcards'));
copy(path.join(root, 'proyectos/lsm/index.html'), path.join(dist, 'proyectos/lsm/index.html'));
copy(path.join(root, 'proyectos/lsm/rescate'), path.join(dist, 'proyectos/lsm/rescate'));
copy(path.join(root, 'proyectos/KYN Design System'), path.join(dist, 'proyectos/KYN Design System'));

console.log('▶ Copiando Corpus Penitencia (cribado del corpus, datos y runtime del doc)');
copy(path.join(root, 'proyectos/corpus-penitencia'), path.join(dist, 'proyectos/corpus-penitencia'));
// Packages compartidos: módulos que las herramientas enlazan (hoy: lector-kyn,
// con su vendor de MediaPipe). Se copia entero para que el WASM y el bundle
// lleguen al deploy.
copy(path.join(root, 'proyectos/packages/lector-kyn'), path.join(dist, 'proyectos/packages/lector-kyn'));
// Mi cielo: carpeta completa. La carta natal NO está aquí, vive en el navegador de Paulette.
copy(path.join(root, 'proyectos/mi-cielo'), path.join(dist, 'proyectos/mi-cielo'));
// Recibo musical: solo la página y sus módulos (sin los tests).
for (const f of ['index.html', 'app.js', 'datos.js']) {
  copy(path.join(root, 'proyectos/recibo-musical', f), path.join(dist, 'proyectos/recibo-musical', f));
}
// Mapa de ideas: herramienta personal (sus datos viven en el navegador, no aquí).
for (const f of ['index.html', 'app.js', 'modelo.js']) {
  copy(path.join(root, 'proyectos/mapa-ideas', f), path.join(dist, 'proyectos/mapa-ideas', f));
}
copy(path.join(root, 'proyectos/projects.json'), path.join(dist, 'proyectos/projects.json'));

console.log('✅ dist/ unificado listo (Netlify y GitHub Pages sirven el mismo contenido).');
