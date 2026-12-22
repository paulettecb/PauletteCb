/* LOS TABLEROS. Aquí vive todo lo médico, separado del motor que está en app.js.
   Para corregir una regla se cambia un número. Para agregar un tablero se copia uno y se llena.

   Cada sospechoso:  n nombre, a apodo, img retrato, q qué es, c cómo se confirma, f fuentes, base qué tan común es
                     serio 1   no se apaga con un solo "no"
                     lab 1     platicando no se apaga nunca, solo con un análisis
                     nunca 1   siempre queda prendido
   Cada pregunta:    q cómo se pregunta, tipo p (preguntar) o m (mirar), y para qué sirve,
                     o respuestas, cada una con lo que le suma o le resta a cada sospechoso
   Señales de alarma (R): texto, qué hacer, puntos, y qué pregunta queda contestada si está o si no está.
   Decir que no hay ninguna (RN) resta un poquito.
   Los números van de -5 a 5. Más es más luz. */

var DOI='https://doi.org/',PM='https://pubmed.ncbi.nlm.nih.gov/';
var F={
 kat:['Katoulis 2025, algoritmo de tres pasos para alopecia',DOI+'10.3390/jcm14041195'],
 shr:['Shrivastava 2009, caída difusa en mujeres',DOI+'10.4103/0378-6323.45215'],
 dak:['Dakkak 2024, diagnóstico y tratamiento de la caída',PM+'39283847/'],
 phi:['Phillips 2017, causas comunes de caída',PM+'28925637/'],
 vano:['Vañó-Galván 2014, 355 casos de alopecia frontal fibrosante',DOI+'10.1016/j.jaad.2013.12.003'],
 bil:['Billero 2018, alopecia por tracción',DOI+'10.2147/CCID.S137296'],
 sam:['Samrao 2011, el signo del fleco',PM+'22136857/'],
 pom:['Pomsoong 2022, alopecia sifilítica',DOI+'10.3389/fmed.2022.890206'],
 her:['Hernández-Bel 2013, alopecia sifilítica',DOI+'10.1016/j.ad.2012.02.009'],
 udo:['Udompanich 2018, pelo y lupus',DOI+'10.1007/s40257-018-0363-8'],
 alh:['Alhanshali 2023, medicinas que tiran el pelo',DOI+'10.1016/j.jaad.2023.04.022'],
 gup:['Gupta 2026, GLP-1 y caída del pelo',DOI+'10.1177/00368504261444578'],
 guo:['Guo y Katta 2017, dieta, suplementos y pelo',DOI+'10.5826/dpc.0701a01'],
 car:['Carlé 2014, síntomas de hipotiroidismo',DOI+'10.1530/EJE-14-0481'],
 zha:['Zhang 2020, biotina y análisis de tiroides',DOI+'10.1097/MD.0000000000019232'],
 sta:['Stadje 2016, qué hay detrás del cansancio',DOI+'10.1186/s12875-016-0545-5'],
 lat:['Latimer 2023, cansancio en adultos',PM+'37440739/'],
 koc:['Koch 2009, análisis de sangre en cansancio',DOI+'10.3399/bjgp09X420310'],
 lev:['Levis 2020, las dos preguntas del PHQ-2',DOI+'10.1001/jama.2020.6504'],
 piv:['Pivetta 2021, STOP-Bang',DOI+'10.1001/jamanetworkopen.2021.1009'],
 vau:['Vaucher 2012, hierro en mujeres cansadas sin anemia',DOI+'10.1503/cmaj.110950'],
 hic:['Hickie 2006, cansancio después de una infección',DOI+'10.1136/bmj.38933.585764.AE'],
 nic:['Nicholson 2018, bajar de peso y cáncer',DOI+'10.3399/bjgp18X695801'],
 cad:['Cadegiani 2016, la fatiga suprarrenal',DOI+'10.1186/s12902-016-0128-4'],
 igg:['Carr 2012, pruebas de IgG a alimentos',DOI+'10.1186/1710-1492-8-12']
};

var TAB={
pelo:{
 t:'Se le cae el pelo',caso:'¿Quién está tirando el techo?',
 S:{
  te:{n:'Efluvio telógeno',a:'El que llega tarde',img:'calendario',q:'Un golpe al cuerpo manda a descansar a muchos pelos al mismo tiempo. Se caen juntos, dos o tres meses después.',c:'Es por descarte. Se busca el evento y se revisan hierro y tiroides. Suele ceder en tres a seis meses si el disparador ya se fue.',f:['shr','kat']},
  ce:{n:'Efluvio crónico',a:'El que no se acaba',img:'carrete',q:'Caída abundante por meses, en una cabeza que se ve normal y sin causa a la vista.',c:'Por descarte. Se confunde con la androgenética y a veces hace falta biopsia para separarlas.',f:['shr']},
  ag:{n:'Androgenética',a:'La de familia',img:'sw_si',base:'La más común de todas',q:'El folículo se va haciendo chiquito con los años, sobre todo en la raya y la coronilla.',c:'En el dermatoscopio, más de 20% de los pelos con grosor distinto.',f:['dak','kat','shr']},
  aa:{n:'Alopecia areata',a:'La policía en la casa equivocada',img:'guardia_error',q:'El sistema inmune ataca al folículo sin destruirlo. Salen parches lisos, casi siempre rápido.',c:'En el dermatoscopio, pelos en signo de exclamación, puntos negros o amarillos.',f:['kat','phi']},
  ti:{n:'Tiña',a:'El hongo',img:'hongos',q:'Hongo que rompe el pelo desde adentro. Parches con escama, a veces rojos.',c:'Raspado o cultivo. Se trata con antimicótico tomado, la crema no alcanza.',f:['phi','kat']},
  tr:{n:'Tracción',a:'El chongo',img:'cuerda',q:'Peinados apretados que jalan todos los días. Al principio regresa. Si sigue por años, puede cicatrizar.',c:'Signo del fleco, quedan pelitos cortos en la orilla. En el dermatoscopio, cilindros que se recorren por el pelo.',f:['bil','sam','kat']},
  ci:{n:'Cicatricial',a:'La que no regresa',img:'flama_suelta',serio:1,q:'La inflamación destruye el folículo y lo cierra. Incluye liquen plano pilar, frontal fibrosante y lupus discoide.',c:'Piel lisa y brillosa, sin orificios. Dermatología pronto y casi siempre biopsia.',f:['kat','vano','phi']},
  tt:{n:'Tricotilomanía',a:'La mano inquieta',img:'cerebro',q:'Jalarse el pelo, a veces sin darse cuenta. Tiene nombre y tiene tratamiento.',c:'Pelos rotos de distintos largos en la misma zona. Se pregunta sin regaño.',f:['kat','phi']},
  ro:{n:'Se rompe',a:'La plancha',img:'bidon',q:'El pelo se quiebra por calor, químicos o maltrato. La raíz está bien.',c:'Se ve el pelo roto, sin bolita en la punta.',f:['phi']},
  fe:{n:'Falta de hierro',a:'La pila baja',img:'bat_baja',lab:1,q:'La reserva de hierro se vacía mucho antes de que haya anemia. Casi nunca da una señal clara.',c:'Ferritina y biometría.',f:['shr','guo']},
  th:{n:'Tiroides',a:'El termostato',img:'perilla',lab:1,q:'Por arriba o por abajo, la tiroides mueve el ciclo del pelo.',c:'TSH. Ningún síntoma solo alcanza para descartarla.',f:['car','shr','zha']},
  me:{n:'Medicina',a:'La repisa',img:'frasco',q:'Muchas medicinas pueden tirar el pelo. Entre las nuevas están las inyecciones para bajar de peso.',c:'Cuadrar la fecha en que empezó con la fecha de la caída. No se suspende nada sin hablarlo.',f:['alh','gup']},
  si:{n:'Sífilis',a:'La gran imitadora',img:'mapache_disfraz',serio:1,q:'Rara, y se disfraza de cualquiera de las demás. Suele dejar huecos como de polilla, y a veces tira el pelo parejo.',c:'Prueba de sangre. Con antibiótico el pelo regresa.',f:['pom','her','kat']},
  lu:{n:'Lupus',a:'Los bomberos sin freno',img:'defensa',serio:1,q:'Puede tirar el pelo parejo, por la enfermedad misma, o dejar cicatriz.',c:'Anticuerpos antinucleares y orina si hay otras señales. Reumatología.',f:['udo']},
  x:{n:'Alguien que no está aquí',a:'Siempre puede ser otro',img:'detective',nunca:1,q:'Un tablero solo adivina a quien está en el tablero. Esta ventana no se apaga para que nadie lo olvide.',c:'Si nada cuadra, esa es la respuesta. Toca volver a preguntar o pedir otra opinión.',f:[]}
 },
 R:[
  ['Piel lisa y brillosa, sin orificios','Dermatología pronto. Lo que cicatriza no regresa.',{},{ori:1}],
  ['Pus, dolor fuerte o fiebre','Puede ser infección del cuero cabelludo. Se ve hoy.',{ti:2,ci:2}],
  ['Ronchas o llagas en el cuerpo','Pide pruebas de sífilis y lupus esta semana.',{lu:2},{pie:0}]
 ],
 RN:{ci:-1,si:-1,lu:-1},
 Q:{
  don:{q:'¿Dónde falta pelo?',y:'Es el primer paso de los algoritmos. Parejo, en patrón o en parches son familias distintas.',b:2,o:[
   ['Parejo, en toda la cabeza',{te:2,ce:1,me:1,ag:-2,aa:-2,ti:-3,tr:-3,ci:-3,tt:-3},'parejo'],
   ['La raya o la coronilla',{ag:3,ci:1,te:-1,ce:-1,aa:-2,ti:-2,tr:-2,tt:-1,si:-2},'en la raya'],
   ['En parches',{aa:3,ti:2,tt:2,ci:2,si:2,lu:1,tr:1,te:-3,ce:-3,ag:-3,me:-2,ro:-1},'en parches'],
   ['En la orilla de la frente o las sienes',{tr:3,ci:3,ag:1,aa:1,te:-2,ce:-2,ti:-2,tt:-1,me:-2,si:-1},'en la orilla'],
   ['No se nota menos, nada más se cae mucho',{ce:3,te:2,me:1,ag:-1,aa:-3,ti:-3,tr:-3,ci:-3,tt:-3,si:-2,lu:-1},'no se nota menos']]},
  ini:{q:'¿Empezó de golpe o poco a poco?',y:'Lo que empieza de golpe suele tener un disparador. Lo lento suele ser patrón.',b:1,o:[
   ['De golpe',{te:2,aa:2,me:1,si:1,ag:-3,tr:-2,ci:-1},'empezó de golpe'],
   ['Poco a poco',{ag:2,tr:1,ci:1,te:-3,aa:-1,me:-1},'empezó poco a poco']]},
  cua:{q:'¿Hace cuánto que se cae?',y:'Pasando de seis meses, el efluvio agudo pierde fuerza y suben los de larga duración.',o:[
   ['Menos de tres meses',{te:1,aa:1,ce:-3,ag:-1}],
   ['De tres a seis meses',{te:1,ce:-2}],
   ['Más de seis meses',{ce:2,ag:1,tr:1,te:-2}]]},
  tre:{q:'¿Qué pasó dos o tres meses antes?',y:'El pelo contesta tarde. Ojo, siempre pasó algo, así que cuenta solo si la fecha cuadra.',b:1,o:[
   ['Fiebre alta, parto o cirugía',{te:4,ce:-1},'fiebre, parto o cirugía'],
   ['Bajó mucho de peso o hizo dieta dura',{te:3,fe:1,me:1},'bajó de peso'],
   ['Nada que recuerde',{te:-2,ce:1},'nada tres meses antes']]},
  med:{q:'¿Qué se toma o se inyecta? Incluye hormonas, suplementos y lo de bajar de peso',y:'Una revisión de 2026 encontró caída sobre todo con semaglutida y tirzepatida. También sale aquí la biotina, que altera el análisis de tiroides.',o:[
   ['Algo nuevo en los últimos seis meses',{me:5},'medicina nueva'],
   ['Nada nuevo',{me:-4},'sin medicinas nuevas']]},
  bol:{q:'Un pelo de los que se cayeron, ¿trae bolita en la punta o está roto?',y:'Con bolita se cayó desde la raíz. Roto, el problema está en el tallo.',o:[
   ['Trae bolita',{te:1,ce:1,ro:-3,tt:-2,ti:-2},'pelo con bolita'],
   ['Está roto',{ro:3,tt:2,ti:1,tr:1,te:-3,ce:-3},'pelo roto'],
   ['No se sabe',{},'la bolita, no se sabe']]},
  ard:{q:'¿Arde, duele o pica el cuero cabelludo?',y:'El efluvio y la androgenética no suelen molestar. Si arde o duele, hay que mirar de cerca.',o:[
   ['Sí',{ci:2,ti:1,lu:1,te:-1,ag:-1},'arde o pica'],
   ['No',{ci:-1,ti:-1},'no arde']]},
  jal:{q:'¿Hay veces que la mano se va sola al pelo y lo jala?',y:'Se pregunta sin cara de regaño. Mucha gente dice que no por pena, por eso un no pesa poquito.',o:[
   ['Sí',{tt:4},'se lo jala'],
   ['No',{tt:-1},'no se lo jala']]},
  pei:{q:'¿Trenzas, extensiones, chongo o cola muy apretada?',y:'Si se detecta a tiempo es de las pocas que se arreglan soltándose el pelo.',o:[
   ['Sí, seguido',{tr:3,ro:1},'peinado apretado'],
   ['No',{tr:-4},'sin peinado apretado']]},
  pla:{q:'¿Plancha, decoloración o alaciado?',y:'Separa el pelo que se cae del pelo que se quiebra.',o:[
   ['Sí',{ro:2},'plancha o químicos'],
   ['No',{ro:-3},'sin plancha ni químicos']]},
  fam:{q:'¿Quién en la familia tiene poco pelo?',y:'La androgenética suele venir de familia, por cualquiera de los dos lados.',o:[
   ['Mamá, papá o abuelos',{ag:2},'viene de familia'],
   ['Nadie',{ag:-1},'nadie en la familia'],
   ['No se sabe',{},'la familia, no se sabe']]},
  hie:{q:'¿Reglas muy abundantes, dona sangre o come poca carne?',y:'Dice por dónde se puede estar yendo el hierro. Un no, no lo descarta.',b:1.5,o:[
   ['Sí',{fe:3},'pierde o come poco hierro'],
   ['No',{fe:-1},'sin pérdida de hierro a la vista']]},
  cej:{q:'¿También se le cayeron las cejas o las pestañas?',y:'En la frontal fibrosante las cejas pueden ser lo primero que se va.',o:[
   ['Sí',{ci:2,aa:2,si:1,th:1,te:-1},'cejas o pestañas'],
   ['No',{ci:-1},'cejas completas']]},
  pie:{q:'¿Manchas o ronchas en el cuerpo, llagas, o pareja nueva en el último año?',y:'Da pena preguntarlo y da pena contestarlo, así que un no pesa a medias. La sífilis se cura y el pelo regresa.',o:[
   ['Sí',{si:3,lu:1},'manchas, llagas o pareja nueva'],
   ['No',{si:-3},'sin manchas ni llagas']]},
  art:{q:'¿Dolor de articulaciones, manchas con el sol o llagas en la boca?',y:'Son las señales que juntan al pelo con el resto del cuerpo.',o:[
   ['Sí',{lu:5,si:1},'articulaciones, sol o boca'],
   ['No',{lu:-4},'sin señales de lupus']]},
  esc:{tipo:'m',q:'¿Hay escamas, costras o pus?',y:'La escama con parche apunta a hongo hasta demostrar lo contrario.',o:[
   ['Sí',{ti:3,ci:2,lu:1,te:-1,ce:-1,ag:-1},'escamas o costras'],
   ['No',{ti:-3,ci:-1},'sin escamas']]},
  ori:{tipo:'m',q:'Con el dermatoscopio, ¿se ven los orificios de donde sale el pelo?',y:'Separa lo que cicatriza de lo que no. Es la mirada más importante de toda la exploración.',b:1,o:[
   ['Sí, por todos lados',{ci:-5},'orificios presentes'],
   ['No, la piel está lisa y brillosa',{ci:5,lu:2,te:-3,ce:-3,ag:-3,aa:-2,tt:-2,me:-3,ro:-3},'sin orificios']]},
  pis:{tipo:'m',q:'¿Qué más se ve con el dermatoscopio?',y:'Cada una deja su huella. Lista tomada del algoritmo de Katoulis.',b:1,o:[
   ['Pelos de grosor muy distinto',{ag:4,te:-2,ce:-2},'grosor distinto'],
   ['Signos de exclamación o puntos amarillos',{aa:4},'signos de exclamación'],
   ['Pelos en coma o en sacacorchos',{ti:4,si:1},'pelos en coma'],
   ['Rotos, de distintos largos',{tt:3,tr:1,ro:1},'rotos y disparejos'],
   ['Cilindros que se recorren',{tr:4},'cilindros sueltos'],
   ['Nada raro',{te:2,ce:2,aa:-3,ti:-2,tt:-2,ag:-2},'dermatoscopio normal']]}
 },
 P:[
  {n:'Ferritina y biometría',de:['fe'],si:'Si sale baja, se busca por dónde se pierde y se repone.'},
  {n:'TSH',de:['th'],si:'Si sale alterada, la tiroides va primero que el pelo. Antes hay que suspender la biotina, el laboratorio dice cuántos días.'},
  {n:'Raspado o cultivo para hongo',de:['ti'],si:'Si sale positivo, antimicótico tomado.'},
  {n:'Prueba de sífilis',de:['si'],si:'Si sale positiva, antibiótico. El pelo regresa.'},
  {n:'Dermatología y biopsia',de:['ci'],si:'Cambia todo el tratamiento y salva lo que queda.'},
  {n:'Antinucleares y orina',de:['lu'],si:'Con síntomas y resultado positivo, reumatología.'}
 ],
 N:[['Suplemento para el pelo sin una falta comprobada','No hay pruebas de que ayude, y algunos de más pueden empeorar la caída.','guo'],['Panel de IgG a alimentos','Sale positivo en gente sana.','igg']],
 E:{n:'Marcela, 38 años',ap:'ag',seg:7,r:{don:0,ini:0,cua:0,tre:0,bol:0,ori:0}}
},

cansancio:{
 t:'Vive con cansancio',caso:'¿Quién está bajando la luz?',
 S:{
  de:{n:'Depresión',a:'El foco que ya no prende',img:'foco_no',serio:1,base:'Unos 18 de cada 100 que consultan por cansancio',q:'A veces no llega como tristeza. Llega como cansancio y como dejar de disfrutar.',c:'Las dos preguntas del PHQ-2 y, si alguna sale en sí, el PHQ-9 completo y una plática larga.',f:['sta','lev']},
  su:{n:'Dormir poco o mal',a:'La desvelada',img:'desvelada',q:'Deuda de sueño, insomnio o turnos. El cuerpo cobra en energía.',c:'Dos semanas de diario de sueño.',f:['lat']},
  ap:{n:'Apnea del sueño',a:'El que ronca',img:'duerme',q:'Deja de respirar por ratos y se despierta sin darse cuenta. Durmió ocho horas y no descansó.',c:'STOP-Bang. Con tres puntos o más, estudio de sueño.',f:['piv']},
  so:{n:'Sobrecarga',a:'El pizarrón lleno',img:'notas',q:'Trabajo, cuidar a alguien, un duelo, dinero. No es una enfermedad y cansa igual.',c:'Se nombra y se arma un plan. También hay que mirar si debajo hay depresión.',f:['sta']},
  fe:{n:'Falta de hierro o anemia',a:'La pila baja',img:'bat_baja',lab:1,base:'Anemia, unos 3 de cada 100',q:'Puede cansar desde antes de que haya anemia.',c:'Biometría y ferritina.',f:['sta','vau']},
  th:{n:'Tiroides',a:'El termostato',img:'perilla',lab:1,q:'Con la tiroides baja todo va en cámara lenta. Casi todos sus síntomas los tiene también la gente sana.',c:'TSH. Con sospecha chica ya se pide.',f:['car','zha']},
  dm:{n:'Diabetes',a:'El azúcar atorada',img:'glucometro',lab:1,q:'El azúcar se queda en la sangre y a las células no les llega. Puede no dar ningún aviso.',c:'Glucosa en ayuno o hemoglobina glucosilada.',f:[]},
  me:{n:'Medicina o alcohol',a:'La repisa',img:'frasco',q:'Pastillas para la alergia, para dormir, para la presión, para el ánimo. Y el alcohol, que duerme y no descansa.',c:'Revisar todos los frascos y cuadrar fechas. No se suspende nada sin hablarlo.',f:[]},
  pv:{n:'Secuela de infección',a:'Los bomberos cansados',img:'bombero_cansado',base:'Después de una infección fuerte, 1 de cada 8 seguía mal a los seis meses',q:'La infección se fue y el cansancio se quedó. Pasa con covid, mononucleosis y otras.',c:'Por historia y por descarte. Casi siempre mejora con los meses.',f:['hic','lat']},
  em:{n:'Encefalomielitis miálgica',a:'La pila que no recarga',img:'bat_cable',q:'Un esfuerzo chico la deja en cama un día o más. Lleva meses y no se quita descansando.',c:'Criterios de 2015. Ojo, el ejercicio puede empeorarla.',f:['lat']},
  co:{n:'Corazón o pulmón',a:'El que se queda sin aire',img:'bauma',serio:1,q:'Lo que cansa es que no alcanza el aire o no alcanza el bombeo.',c:'Oír corazón y pulmón, oxígeno, electrocardiograma.',f:[]},
  gr:{n:'Cáncer u otra enfermedad seria',a:'El que se esconde',img:'lupa',serio:1,base:'Cáncer, menos de 1 de cada 100. Alguna enfermedad seria, unos 4',q:'Cáncer, riñón, hígado, insuficiencia suprarrenal. Es raro que el cansancio sea su única señal.',c:'Buscar baja de peso, fiebre, sangrado y bolitas. Los estudios dependen de lo que salga.',f:['sta','nic']},
  ab:{n:'Celiaca o B12 baja',a:'La despensa que no llega',img:'enterocito',q:'Come, pero no lo aprovecha. La B12 también baja con dieta sin animales, metformina u omeprazol.',c:'B12 y anticuerpos de celiaca, antes de quitar el gluten.',f:[]},
  ho:{n:'Embarazo o menopausia',a:'El calendario',img:'calendario',q:'Las hormonas cambian el sueño, la temperatura y la energía.',c:'Prueba de embarazo si hay posibilidad. En la menopausia manda la historia.',f:[]},
  x:{n:'Alguien que no está aquí',a:'Siempre puede ser otro',img:'detective',nunca:1,q:'Un tablero solo adivina a quien está en el tablero. Esta ventana no se apaga para que nadie lo olvide.',c:'Si nada cuadra, esa es la respuesta. Toca volver a preguntar o pedir otra opinión.',f:[]}
 },
 R:[
  ['Dolor de pecho o falta de aire en reposo','Urgencias hoy.',{},{air:0}],
  ['Debilidad de un lado, visión doble o confusión','Urgencias hoy.',{gr:3}],
  ['Ideas de morirse','No se va sin hablarlo. Se evalúa el riesgo hoy y se arma un plan con alguien de confianza. Línea de la Vida, 800 911 2000, las 24 horas.',{de:4}],
  ['Excremento negro o sangrado fuerte','Se ve hoy.',{},{hie:1}],
  ['Baja de peso sin querer, fiebre o sudores de noche','Estudios esta semana.',{},{pes:0},{pes:1}]
 ],
 RN:{co:-1},
 Q:{
  que:{q:'Ese cansancio, ¿es sueño, falta de fuerza o falta de ganas?',y:'La misma palabra esconde tres quejas distintas, y cada una apunta a otro cuarto.',b:3,o:[
   ['Sueño',{su:2,ap:3,me:1,ho:1,em:-1,co:-1},'es sueño'],
   ['Falta de fuerza',{fe:1,co:1,gr:1,em:1,pv:1,su:-1,ap:-1},'es falta de fuerza'],
   ['Falta de ganas',{de:3,so:1,ap:-1,co:-1},'es falta de ganas'],
   ['Todo junto',{de:1,em:1,pv:1}]]},
  ani:{q:'En estas dos semanas, ¿ha habido tristeza, o ya no se disfruta lo de antes?',y:'Salen del PHQ-2. Con dos puntos o más, ese cuestionario detecta a 9 de cada 10 personas con depresión. Por eso un no pesa mucho.',b:2,o:[
   ['Sí, cualquiera de las dos',{de:4,so:1},'tristeza o ya no disfruta'],
   ['No',{de:-4},'sigue disfrutando']]},
  des:{q:'¿Se quita en vacaciones o después de descansar?',y:'Lo que se quita descansando suele venir de cómo se está viviendo.',b:1,o:[
   ['Sí',{so:3,su:2,em:-3,gr:-2,de:-1,co:-1},'se quita descansando'],
   ['No',{so:-1,su:-1,em:1,gr:1,de:1,ap:1},'no se quita descansando']]},
  hor:{q:'¿Cuántas horas de sueño, y cómo amanece?',y:'Dormir suficiente y amanecer molido es la pista de la apnea.',b:1,o:[
   ['Menos de siete horas',{su:4,so:1,ap:-1},'duerme poco'],
   ['Siete o más, y amanece molido',{ap:2,em:2,de:1,su:-2},'amanece molido'],
   ['Duerme y amanece bien',{su:-4,ap:-3,em:-2},'amanece bien']]},
  ron:{q:'¿Hay ronquido fuerte, o alguien ha visto que deja de respirar?',y:'Quien ronca no se entera. Si se puede, que conteste quien duerme al lado.',o:[
   ['Sí',{ap:4},'ronca o deja de respirar'],
   ['No, y alguien lo confirma',{ap:-3},'no ronca'],
   ['Duerme en cuarto propio, no se sabe',{},'el ronquido, no se sabe']]},
  esf:{q:'Después de un esfuerzo chico, ¿se queda en cama uno o dos días?',y:'Es la señal más importante de la encefalomielitis miálgica. Cambia el tratamiento, porque ahí el ejercicio puede hacer daño.',o:[
   ['Sí',{em:4,pv:2,co:1,so:-1},'cae después de un esfuerzo'],
   ['No',{em:-4},'aguanta el esfuerzo']]},
  inf:{q:'¿Empezó después de una infección?',y:'Covid, influenza fuerte, mononucleosis, dengue. Cuenta si nunca volvió a estar igual.',o:[
   ['Sí',{pv:4,em:2},'después de una infección'],
   ['No',{pv:-4},'sin infección']]},
  tom:{q:'¿Qué se toma? Medicinas, alcohol, algo para dormir o la alergia, suplementos',y:'Mejor con los frascos en la mesa. La gente cuenta lo que le recetaron y se guarda lo demás.',b:1,o:[
   ['Algo que da sueño, o algo nuevo',{me:4},'medicina que cansa'],
   ['Alcohol casi todos los días',{me:3,su:1,de:1},'alcohol'],
   ['Nada',{me:-4},'no toma nada']]},
  car:{q:'¿Cuánto carga ahorita? Trabajo, cuidar a alguien, un duelo, dinero',y:'Casi nadie lo dice solo, porque no cree que sea cosa de médico.',o:[
   ['Mucho y con poca ayuda',{so:4,su:1,de:1},'carga mucho'],
   ['Lo normal',{so:-4},'carga normal']]},
  hie:{q:'¿Reglas muy abundantes, sangre al ir al baño, dona sangre o come poca carne?',y:'Dice por dónde se puede estar yendo el hierro. Sangre al ir al baño también abre otras preguntas.',o:[
   ['Reglas abundantes, dona o come poca carne',{fe:3},'pierde o come poco hierro'],
   ['Sangre al ir al baño',{fe:3,gr:3},'sangre al ir al baño'],
   ['No',{fe:-1},'sin pérdida de hierro a la vista']]},
  sed:{q:'¿Mucha sed, mucha orina o vista borrosa?',y:'Cuando el azúcar ya está alta avisa así. Cuando apenas empieza, no avisa.',o:[
   ['Sí',{dm:4},'sed y mucha orina'],
   ['No',{dm:-1},'sin sed de más']]},
  tir:{q:'¿Frío, estreñimiento, piel seca o caída de pelo?',y:'Ninguno de estos sirve solo, ni para acusar a la tiroides ni para soltarla. Juntos pesan más.',b:1.5,o:[
   ['Dos o más',{th:3,fe:1},'varios síntomas de tiroides'],
   ['Uno',{th:1},'un síntoma de tiroides'],
   ['Ninguno',{th:-1},'sin síntomas de tiroides']]},
  air:{q:'¿Falta de aire, pies hinchados o dolor de pecho?',y:'Mucha gente le dice cansancio a no alcanzar a respirar.',b:1,o:[
   ['Sí',{co:4,fe:1,gr:1},'falta de aire o pies hinchados'],
   ['No',{co:-4},'respira bien']]},
  pes:{q:'¿Ha bajado de peso sin querer, con fiebre o sudores de noche?',y:'Es la pregunta que separa un cansancio que puede esperar de uno que no.',b:1,o:[
   ['Sí',{gr:4,dm:2,de:1},'baja de peso o fiebre'],
   ['No',{gr:-4},'sin baja de peso ni fiebre']]},
  pan:{q:'¿Diarrea, panza inflamada, dieta sin animales, metformina u omeprazol?',y:'Si ya dejó el gluten, los anticuerpos de celiaca pueden salir negativos aunque la tenga.',o:[
   ['Sí',{ab:3,fe:1},'digestión, dieta u omeprazol'],
   ['No',{ab:-3},'sin datos de mala absorción']]},
  reg:{q:'¿Podría haber embarazo, o cambió la regla?',y:'Se pregunta siempre antes de recetar o de pedir radiografías.',o:[
   ['Podría haber embarazo',{ho:4},'posible embarazo'],
   ['La regla cambió o ya se fue',{ho:3,su:1},'cambió la regla'],
   ['No aplica',{ho:-4},'regla, no aplica']]}
 },
 P:[
  {n:'Biometría y ferritina',de:['fe'],si:'Si sale baja, se busca por dónde se pierde y se repone.'},
  {n:'TSH',de:['th'],si:'Si sale alterada, se trata. Preguntar antes por la biotina.'},
  {n:'Glucosa o hemoglobina glucosilada',de:['dm'],si:'Si sale alta, eso va primero.'},
  {n:'PHQ-9 completo',de:['de'],si:'Con 10 puntos o más, evaluación formal.'},
  {n:'STOP-Bang',de:['ap'],si:'Con 3 puntos o más, estudio de sueño.'},
  {n:'Oxígeno y electrocardiograma',de:['co'],si:'Si sale algo, cardiología o neumología.'},
  {n:'Riñón, hígado, orina y lo que pida la edad',de:['gr'],si:'Dirige a dónde seguir buscando.'},
  {n:'B12 y anticuerpos de celiaca',de:['ab'],si:'Decide si se repone B12 y si el gluten se va de verdad.'},
  {n:'Prueba de embarazo',de:['ho'],si:'Cambia qué se puede recetar.'}
 ],
 N:[['Cortisol en saliva para “fatiga suprarrenal”','Una revisión de 58 estudios no encontró cómo sostener ese diagnóstico. Lo que sí existe es la insuficiencia suprarrenal, y está en la ventana de enfermedad seria.','cad'],['Un panel gigante por si acaso','De 325 personas cansadas sin causa clara, 8% tenía algo que los análisis podían ver. El panel grande trajo sobre todo más falsas alarmas.','koc'],['Panel de IgG a alimentos','Sale positivo en gente sana.','igg']],
 E:{n:'Don Ernesto, 61 años',ap:'th',seg:6,r:{pes:1,que:0,ani:1,des:1,hor:1,ron:0,tom:2,air:1,car:1,esf:1,inf:1,reg:2}}
}};
