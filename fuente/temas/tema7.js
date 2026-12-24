/* Tema 7 · Longitud y tiempo */
const APP=APPT('mazmorras-longitud',tx('Mazmorras de Longitud','Length Dungeons','مغارات الطول'),
 [tx('Longitud','Length','الطول'),tx('y Tiempo','and Time','والوقت')],tx('Recupera el Reloj de Coral','Get back the Coral Clock','رجع ساعة المرجان'),[
 S3(tx('Arrecife de las Reglas','Ruler Reef','شعاب المسطرة'),tx('m, dm, cm y mm','m, dm, cm and mm','م، دسم، سم، ملم'),'oceano','📏',tx('El tiburón Colmillo se ha tragado el Reloj de Coral y sus piezas han caído por el mar. La primera está en el arrecife. Mide bien para encontrarla.','Fang the shark has swallowed the Coral Clock and its parts fell into the sea. The first one is in the reef. Measure well to find it.','القرش ناب بلع ساعة المرجان وطاحو الطراف ديالها فالبحر. اللول فالشعاب. قيس مزيان باش تلقاه.')),
 S3(tx('Gran Travesía','The Long Voyage','الرحلة الكبيرة'),tx('km, hm y dam','km, hm and dam','كلم، هم، دكم'),'pradera','🧭',tx('La segunda pieza viaja muy lejos. El lobo de mar solo deja pasar a quien sabe medir grandes distancias.','The second piece has travelled far. The sea wolf only lets through those who can measure long distances.','الطرف الثاني مشا بعيد. ذيب البحر كيخلي يدوز غير اللي كيعرف يقيس المسافات الكبيرة.')),
 S3(tx('Cueva de las Dos Medidas','Cave of Two Measures','كهف القياسين'),tx('Forma compleja e incompleja','Two units or one','الشكل المركب والبسيط'),'selva','🔗',tx('En esta cueva unas medidas usan dos unidades y otras solo una. La araña las ha enredado. Desenreda la red y coge la tercera pieza.','In this cave some measures use two units and some only one. The spider has tangled them. Untangle the web and take the third piece.','فهاد الكهف شي قياسات بجوج وحدات وشي بوحدة. الرتيلة خلطاتهم. حل الشبكة وخود الطرف الثالث.')),
 S3(tx('Templo del Tiempo','Temple of Time','معبد الوقت'),tx('Unidades de tiempo','Units of time','وحدات الوقت'),'desierto','⏳',tx('La momia del templo guarda la cuarta pieza desde hace siglos. Domina horas, minutos, segundos, años y siglos.','The temple mummy has guarded the fourth piece for centuries. Master hours, minutes, seconds, years and centuries.','مومياء المعبد كتعس الطرف الرابع من قرون. تمكن من السوايع والدقايق والثواني والسنين والقرون.')),
 S3(tx('Vientre del Tiburón','Inside the Shark','كرش القرش'),tx('Relojes y duraciones','Clocks and durations','الساعة والمدة'),'galaxia','🕒',tx('La última pieza está junto a Colmillo, el gran tiburón. Lee los relojes y calcula cuánto tiempo pasa antes de que cierre la boca.','The last piece is next to Fang, the great shark. Read the clocks and work out how much time passes before he shuts his mouth.','الطرف الأخير حدا ناب، القرش الكبير. قرا الساعة وحسب شحال من الوقت كيدوز قبل ما يسد فمو.'))
]);
const TEMA={hoja:'Longitud'};
const LONG={mm:1,cm:10,dm:100,m:1000,dam:10000,hm:100000,km:1000000};
const med=(v,u)=>`<b dir="ltr">${num(v)} ${u}</b>`;
const opcU=(ok,us,pista,titulo,vis)=>elige(titulo,us.map(u=>({h:`<b dir="ltr">${u}</b>`,ok:u===ok})),pista,vis);
const cuenta=(txt,campos,pista,vis)=>escribe(`<span dir="ltr">${txt} =</span>`,campos,pista,vis);

function regla(largo){
  let s=`<rect x="14" y="10" width="${largo*3.6}" height="18" rx="6" fill="#ff7a2f" stroke="#8a3d0a" stroke-width="2"/><rect x="4" y="34" width="392" height="42" rx="6" fill="#ffe9a8" stroke="#8a4b12" stroke-width="2"/>`;
  for(let i=0;i<=100;i++){ const x=14+i*3.6; s+=`<line x1="${x}" y1="34" x2="${x}" y2="${i%10===0?54:i%5===0?48:42}" stroke="#5a300a" stroke-width="${i%10===0?1.6:.8}"/>`; if(i%10===0) s+=`<text x="${x}" y="70">${i/10}</text>`; }
  return `<svg class="vis" viewBox="0 0 400 80">${s}</svg>`;
}
TIPOS.regla={nuevo(){ return {mm:ent(12,98)}; }, ver:q=>escribe(t('¿Cuánto mide el pez? (en mm)','How long is the fish? (in mm)','شحال كيقيس الحوت؟ (ب ملم)'),[{v:q.mm,suf:'mm'}],tx('Cada número es 1 cm, que son 10 mm. Cada rayita, 1 mm.','Each number is 1 cm, which is 10 mm. Each small line, 1 mm.','كل رقم هو 1 سم، يعني 10 ملم. كل خط صغير 1 ملم.'),regla(q.mm))};

const PEQ=[['mm','🐜',tx('Una hormiga mide 5','An ant is 5','النملة فيها 5')],['mm','🪙',tx('Una moneda tiene de grosor 2','A coin is this thick: 2','الغلظ ديال الريال 2')],['cm','✏️',tx('Un lápiz mide 15','A pencil is 15','القلم فيه 15')],['cm','🖐️',tx('Tu dedo mide 6','Your finger is 6','صبعك فيه 6')],['dm','📒',tx('Un cuaderno mide de alto 3','A notebook is 3 tall','الدفتر طالع 3')],['dm','🥖',tx('Una barra de pan mide 5','A loaf of bread is 5','الخبزة الطويلة فيها 5')],['m','🚪',tx('Una puerta mide de alto 2','A door is 2 tall','الباب طالع 2')],['m','🚌',tx('Un autobús mide de largo 12','A bus is 12 long','الطوبيس طويل 12')]];
const GRA=[['m','🏫',tx('El aula mide de largo 8','The classroom is 8 long','القسم طويل 8')],['dam','🏊',tx('Una piscina olímpica mide 5','An Olympic pool is 5','المسبح الأولمبي فيه 5')],['hm','⚽',tx('Un campo de fútbol mide de largo 1','A football pitch is 1 long','ملعب الكرة طويل 1')],['hm','🗼',tx('Una torre muy alta mide 3','A very tall tower is 3','برج عالي بزاف فيه 3')],['km','🚗',tx('Entre dos ciudades hay 90','Between two cities there are 90','بين جوج مدن 90')],['km','🏃',tx('Una maratón son 42','A marathon is 42','الماراطون فيه 42')],['m','🐋',tx('Una ballena azul mide 25','A blue whale is 25','الحوت الأزرق فيه 25')]];
const unidadDe=(tabla,us)=>({nuevo(){ return {i:azar(tabla.length)}; }, ver:q=>{ const x=tabla[q.i]; return opcU(x[0],us,tx('Imagina el objeto y compáralo con tu regla o con tus pasos.','Picture it and compare with your ruler or your steps.','تخيل الشيء وقارنو بالمسطرة ولا بالخطوات.'),`${esc(T(x[2]))} <span class="hueco">?</span>`,`<div class="objeto">${x[1]}</div>`); }});
TIPOS.u_peq=unidadDe(PEQ,['mm','cm','dm','m']);
TIPOS.u_gr=unidadDe(GRA,['m','dam','hm','km']);

const P_PEQ=tx('1 m = 10 dm = 100 cm = 1.000 mm. 1 cm = 10 mm.','1 m = 10 dm = 100 cm = 1,000 mm. 1 cm = 10 mm.','1 م = 10 دسم = 100 سم = 1000 ملم. 1 سم = 10 ملم.');
const PARES_P=[['m','dm'],['m','cm'],['m','mm'],['dm','cm'],['dm','mm'],['cm','mm']];
TIPOS.conv_peq={nuevo(){ return {p:azar(6),n:ent(2,9),inv:!azar(3)}; },
  ver:q=>{ const [a,b]=PARES_P[q.p], k=LONG[a]/LONG[b]; return q.inv?cuenta(`${q.n*k} ${b}`,[{v:q.n,suf:a}],P_PEQ):cuenta(`${q.n} ${a}`,[{v:q.n*k,suf:b}],P_PEQ); }};
TIPOS.cmp_peq={nuevo(){ const p=azar(6), k=LONG[PARES_P[p][0]]/LONG[PARES_P[p][1]], n=ent(2,8); return {p,n,m:uno([n*k,n*k+k/2|0||n*k+1,n*k-ent(1,k-1),n*k+ent(1,9)])}; },
  ver:q=>{ const [a,b]=PARES_P[q.p]; return duelo(q.n*LONG[a]/LONG[b],q.m,med(q.n,a),med(q.m,b),P_PEQ); }};

const P_GR=tx('1 km = 10 hm = 100 dam = 1.000 m.','1 km = 10 hm = 100 dam = 1,000 m.','1 كلم = 10 هم = 100 دكم = 1000 م.');
const PARES_G=[['km','m'],['hm','m'],['dam','m'],['km','hm'],['km','dam'],['hm','dam']];
TIPOS.conv_gr={nuevo(){ return {p:azar(6),n:ent(2,9),inv:!azar(3)}; },
  ver:q=>{ const [a,b]=PARES_G[q.p], k=LONG[a]/LONG[b]; return q.inv?cuenta(`${q.n*k} ${b}`,[{v:q.n,suf:a}],P_GR):cuenta(`${q.n} ${a}`,[{v:q.n*k,suf:b}],P_GR); }};
TIPOS.dist={nuevo(){ return {k:ent(1,3),h:ent(0,4),d:ent(0,4),m:ent(0,3)}; },
  ver:q=>{ const meta=q.k*1000+q.h*100+q.d*10+q.m; return {titulo:`${t('Nada exactamente','Swim exactly','عوم بالضبط')} <b dir="ltr">${meta} m</b>`,vis:'<div class="objeto">🏊 ➡️ 🏝️</div>',piezas:[[1000,'1 km'],[100,'1 hm'],[10,'1 dam'],[1,'1 m']].map(([v,h])=>({v,h})),meta,pista:P_GR}; }};
const enM=(v,u)=>v*LONG[u]/1000;
TIPOS.orden_dist={nuevo(){ const x=[[ent(1,4),'km'],[ent(11,49),'hm'],[ent(101,499),'dam'],[ent(11,99)*50,'m']], o=distintas(x,d=>enM(...d)); return {o:o.length<4?[[1,'km'],[12,'hm'],[150,'dam'],[1800,'m']]:o}; },
  ver:q=>({titulo:t('De MENOR a MAYOR','From SHORTEST to LONGEST','من القصير للطويل'),vis:'',items:q.o.map(d=>({v:enM(...d),h:med(...d)})),pista:tx('Pásalo todo a metros y compara.','Turn everything into metres and compare.','حول كلشي للمتر وقارن.')})};

const P_INC=tx('Forma compleja: dos unidades (8 km 540 m). Incompleja: una sola (8.540 m).','Two units: 8 km 540 m. One unit: 8,540 m.','مركب: جوج وحدات (8 كلم 540 م). بسيط: وحدة وحدة (8540 م).');
const METROS=()=>azar(3)?ent(1,19)*50:ent(1,9)*5;
TIPOS.a_inc={nuevo(){ return {k:ent(1,9),m:METROS()}; }, ver:q=>cuenta(`${q.k} km ${q.m} m`,[{v:q.k*1000+q.m,suf:'m'}],P_INC)};
TIPOS.a_com={nuevo(){ return {k:ent(1,9),m:METROS()}; }, ver:q=>cuenta(`${q.k*1000+q.m} m`,[{v:q.k,suf:'km'},{v:q.m,suf:'m'}],P_INC)};
TIPOS.m_cm={nuevo(){ return {m:ent(1,9),c:azar(3)?ent(10,99):ent(1,9),inv:!!azar(2)}; },
  ver:q=>q.inv?cuenta(`${q.m*100+q.c} cm`,[{v:q.m,suf:'m'},{v:q.c,suf:'cm'}],P_INC):cuenta(`${q.m} m ${q.c} cm`,[{v:q.m*100+q.c,suf:'cm'}],P_INC)};
TIPOS.cmp_com={nuevo(){ const k=ent(1,8), m=ent(1,9)*(azar(2)?5:50); return {k,m,x:uno([k*1000+m,k*1000+m*10,k*100+m,(k+1)*1000+m,k*1000+m-1])}; },
  ver:q=>duelo(q.k*1000+q.m,q.x,`<b>${q.k} km ${q.m} m</b>`,med(q.x,'m'),P_INC)};

const P_T=tx('1 día = 24 h · 1 h = 60 min · 1 min = 60 s · 1 semana = 7 días.','1 day = 24 h · 1 h = 60 min · 1 min = 60 s · 1 week = 7 days.','1 نهار = 24 ساعة · 1 ساعة = 60 دقيقة · 1 دقيقة = 60 ثانية · 1 سيمانة = 7 أيام.');
const DUR=[[tx('horas','hours','سوايع'),'min',60,2,9],[tx('minutos','minutes','دقايق'),'s',60,2,9],[tx('días','days','أيام'),'h',24,2,5],[tx('semanas','weeks','سيمانات'),tx('días','days','أيام'),7,2,9]];
const LAR=[[tx('lustros','lustrums','(5 سنين)'),5],[tx('décadas','decades','عقود'),10],[tx('siglos','centuries','قرون'),100]];
TIPOS.conv_t={nuevo(){ const p=azar(4); return {p,n:ent(DUR[p][3],DUR[p][4])}; }, ver:q=>{ const d=DUR[q.p]; return escribe(`<span>${q.n} ${esc(T(d[0]))} =</span>`,[{v:q.n*d[2],suf:T(d[1])}],P_T); }};
TIPOS.largo={nuevo(){ return {p:azar(3),n:ent(2,9),inv:!azar(3)}; },
  ver:q=>{ const [nom,k]=LAR[q.p], a=t('años','years','سنين'), pista=tx('Lustro: 5 años. Década: 10 años. Siglo: 100 años.','Lustrum: 5 years. Decade: 10 years. Century: 100 years.','اللوستر: 5 سنين. العقد: 10 سنين. القرن: 100 سنة.');
    return q.inv?escribe(`<span>${q.n*k} ${a} = <span class="hueco">?</span> ${esc(T(nom))}</span>`,[{v:q.n}],pista):escribe(`<span>${q.n} ${esc(T(nom))} =</span>`,[{v:q.n*k,suf:T(tx('años','years','سنين'))}],pista); }};
TIPOS.min_h={nuevo(){ return {h:ent(1,4),m:ent(1,11)*5}; }, ver:q=>cuenta(`${q.h*60+q.m} min`,[{v:q.h,suf:'h'},{v:q.m,suf:'min'}],tx('Cada 60 minutos son 1 hora.','Every 60 minutes make 1 hour.','كل 60 دقيقة هي ساعة.'))};
TIPOS.orden_t={nuevo(){ return {a:ent(2,3),b:ent(61,119),c:uno([3000,4000,5000,8000,9000])}; },
  ver:q=>({titulo:t('De MENOR a MAYOR','From SHORTEST to LONGEST','من القصير للطويل'),vis:'',items:[{v:q.a*3600,h:med(q.a,'h')},{v:q.b*60,h:med(q.b,'min')},{v:q.c,h:med(q.c,'s')},{v:86400,h:`<b>1 ${t('día','day','نهار')}</b>`}],pista:P_T})};

const hm=(h,m)=>h+':'+String(m).padStart(2,'0');
function esfera(h,m){
  let s='<circle cx="60" cy="60" r="56" fill="#fff" stroke="#4527c9" stroke-width="5"/>';
  for(let i=1;i<=12;i++){ const a=i*Math.PI/6; s+=`<text x="${60+44*Math.sin(a)}" y="${65-44*Math.cos(a)}">${i}</text>`; }
  const ag=(ang,l,w,c)=>`<line x1="60" y1="60" x2="${60+l*Math.sin(ang)}" y2="${60-l*Math.cos(ang)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  s+=ag((h%12+m/60)*Math.PI/6,24,6,'#2b2150')+ag(m*Math.PI/30,36,4,'#ff5a2f')+'<circle cx="60" cy="60" r="4" fill="#2b2150"/>';
  return `<svg class="vis" viewBox="0 0 120 120" style="max-width:190px">${s}</svg>`;
}
const gira=(h,d)=>(h-1+d+12)%12+1;
TIPOS.reloj={nuevo(){ const h=ent(1,12), m=ent(0,11)*5; const mal=[[gira(h,1),m],[gira(h,-1),m],[gira(Math.round(m/5)||12,0),(h%12)*5],[h,(m+30)%60],[h,(m+15)%60]]; return {h,m,o:distintas([[h,m],...barajar(mal)],x=>hm(...x))}; },
  ver:q=>elige(t('¿Qué hora es?','What time is it?','شحال فالساعة؟'),q.o.map(x=>({h:`<b dir="ltr">${hm(...x)}</b>`,ok:x[0]===q.h&&x[1]===q.m})),tx('La aguja corta marca las horas; la larga, los minutos (de 5 en 5).','The short hand shows hours; the long one, minutes (in fives).','العقرب القصير كيبين السوايع، والطويل الدقايق (خمسة بخمسة).'),esfera(q.h,q.m))};
const P_24=tx('Por la tarde y la noche se suman 12: las 9 de la noche son las 21:00.','In the afternoon and evening add 12: 9 at night is 21:00.','فالعشية والليل كنزيدو 12: التسعة ديال الليل هي 21:00.');
TIPOS.h24={nuevo(){ return {h:ent(1,11),m:uno([0,15,30,45]),inv:!!azar(2)}; },
  ver:q=>{ const momento=q.h<=7?t('de la tarde','in the afternoon','ديال العشية'):t('de la noche','at night','ديال الليل');
    return q.inv?escribe(`<span dir="ltr">${hm(q.h+12,q.m)}</span> → ${t('en el reloj de agujas','on a clock with hands','فالساعة ديال العقارب')}`,[{v:q.h,suf:'h'},{v:q.m,suf:'min'}],P_24)
      :escribe(`<span dir="ltr">${hm(q.h,q.m)}</span> ${momento} → ${t('reloj digital (24 h)','digital clock (24 h)','الساعة الرقمية (24)')}`,[{v:q.h+12,suf:'h'},{v:q.m,suf:'min'}],P_24); }};
const suma=(h,m,d)=>{ const x=h*60+m+d; return [Math.floor(x/60)%24,x%60]; };
const P_D=tx('Avanza primero hasta la hora en punto y sigue desde ahí.','Jump first to the next full hour, then carry on.','طلع أولا حتى للساعة المضبوطة وكمل من تما.');
TIPOS.duracion={nuevo(){ return {h:ent(9,19),m:ent(0,11)*5,d:ent(3,23)*5}; },
  ver:q=>escribe(`${t('Empieza','It starts','كيبدا')} <b dir="ltr">${hm(q.h,q.m)}</b> · ${t('acaba','it ends','كيسالي')} <b dir="ltr">${hm(...suma(q.h,q.m,q.d))}</b><br>${t('¿Cuántos minutos dura?','How many minutes does it last?','شحال من دقيقة كيدوم؟')}`,[{v:q.d,suf:'min'}],P_D)};
TIPOS.despues={nuevo(){ const h=ent(9,19), m=ent(0,11)*5, d=uno([15,30,45,50,75,90]); const ok=suma(h,m,d); return {h,m,d,o:distintas([ok,suma(h,m,d+10),suma(h,m,d-10),suma(h,m,d+60),suma(h,m,d+5)],x=>hm(...x))}; },
  ver:q=>{ const ok=hm(...suma(q.h,q.m,q.d)); return elige(`${t('Son las','It is','الساعة')} <b dir="ltr">${hm(q.h,q.m)}</b>. ${t('¿Qué hora será dentro de','What time will it be in','شحال غتكون من بعد')} ${q.d} min?`,q.o.map(x=>({h:`<b dir="ltr">${hm(...x)}</b>`,ok:hm(...x)===ok})),P_D); }};

const escala=us=>`<p class="ej" dir="ltr">${us}</p>`;
TEMA.teoria=[
 ()=>p('El metro (m) es la unidad principal de longitud. Para medir cosas pequeñas usamos sus partes.','The metre (m) is the main unit of length. For small things we use its parts.','المتر (م) هو الوحدة الأساسية ديال الطول. للحوايج الصغار كنستعملو الأجزاء ديالو.')+escala('1 m = 10 dm')+escala('1 dm = 10 cm')+escala('1 cm = 10 mm')+escala('1 m = 100 cm = 1000 mm')+p('Para pasar a una unidad más pequeña se multiplica por 10; a una más grande se divide entre 10.','To go to a smaller unit multiply by 10; to a bigger one divide by 10.','باش تدوز لوحدة صغر ضرب ف10، ولوحدة كبر قسم على 10.')+regla(35)+p('Ese pez mide 3 cm y 5 mm: 35 mm.','That fish is 3 cm and 5 mm: 35 mm.','هاد الحوت فيه 3 سم و5 ملم: 35 ملم.'),
 ()=>p('Para distancias grandes usamos múltiplos del metro.','For long distances we use bigger units.','للمسافات الكبيرة كنستعملو مضاعفات المتر.')+escala('1 dam = 10 m')+escala('1 hm = 100 m')+escala('1 km = 1000 m')+escala('1 km = 10 hm = 100 dam')+p('El decámetro es dam, el hectómetro hm y el kilómetro km.','Decametre is dam, hectometre hm and kilometre km.','الديكامتر دكم، الهكتومتر هم، والكيلومتر كلم.'),
 ()=>p('Forma compleja: se usan dos o más unidades.','A measure can use two units.','الشكل المركب: كنستعملو جوج وحدات ولا كثر.')+escala('8 km 540 m = 8000 m + 540 m = 8540 m')+p('Forma incompleja: una sola unidad.','Or just one unit.','الشكل البسيط: وحدة وحدة.')+escala('105 cm = 1 m 5 cm')+p('Para comparar, pasa las dos medidas a la misma unidad.','To compare, write both in the same unit.','باش تقارن، حول بجوج لنفس الوحدة.'),
 ()=>p('Para medir el tiempo:','To measure time:','باش نقيسو الوقت:')+p('1 minuto = 60 segundos · 1 hora = 60 minutos · 1 día = 24 horas · 1 semana = 7 días','1 minute = 60 seconds · 1 hour = 60 minutes · 1 day = 24 hours · 1 week = 7 days','1 دقيقة = 60 ثانية · 1 ساعة = 60 دقيقة · 1 نهار = 24 ساعة · 1 سيمانة = 7 أيام')+p('1 lustro = 5 años · 1 década = 10 años · 1 siglo = 100 años','1 lustrum = 5 years · 1 decade = 10 years · 1 century = 100 years','1 لوستر = 5 سنين · 1 عقد = 10 سنين · 1 قرن = 100 سنة')+escala('135 min = 2 h 15 min'),
 ()=>p('La aguja corta marca las horas y la larga los minutos. Cada número son 5 minutos.','The short hand shows hours and the long one minutes. Each number is 5 minutes.','العقرب القصير كيبين السوايع والطويل الدقايق. كل رقم هو 5 دقايق.')+esfera(3,15)+escala('3:15')+p('El reloj digital puede usar 24 horas. Después del mediodía se suman 12.','A digital clock can use 24 hours. After midday add 12.','الساعة الرقمية كتستعمل 24 ساعة. من بعد نص النهار كنزيدو 12.')+escala('5 + 12 = 17:00')+p('Para saber cuánto dura algo, avanza hasta la hora en punto y sigue.','To find how long something lasts, jump to the full hour and carry on.','باش تعرف شحال دامت شي حاجة، طلع للساعة المضبوطة وكمل.')
];
TEMA.mundos=[
 [M(tx('Los peces regla','Ruler fish','الحوت والمسطرة'),tx('Mide cada pez con la regla. Escribe los milímetros.','Measure each fish with the ruler. Write the millimetres.','قيس كل حوتة بالمسطرة. كتب المليمترات.'),['regla'],5,'fantasma'),
  M(tx('El cofre de unidades','The unit chest','صندوق الوحدات'),tx('Cada objeto pide su unidad. Elígela bien.','Each thing needs its unit. Choose well.','كل حاجة عندها وحدتها. ختار مزيان.'),['u_peq'],5,'duende'),
  M(tx('La máquina de cambiar','The changing machine','ماكينة التحويل'),tx('Convierte metros, decímetros, centímetros y milímetros.','Convert metres, decimetres, centimetres and millimetres.','حول المتر والديسيمتر والسنتيمتر والمليمتر.'),['conv_peq'],5,'troll'),
  M(tx('El coral gemelo','Twin corals','المرجان التوأم'),tx('Compara dos medidas y elige el signo.','Compare two measures and choose the sign.','قارن جوج قياسات وختار العلامة.'),['cmp_peq'],5,'arana'),
  M(tx('¡La morena!','The moray eel!','السنور ديال البحر!'),tx('La gran morena protege la primera pieza. Cada fallo te quita un corazón.','The great moray guards the first piece. Each mistake costs a heart.','الحية ديال البحر كتحمي الطرف اللول. كل غلطة كتنقص قلب.'),['regla','u_peq','conv_peq','cmp_peq'],8,'serpiente',true)],
 [M(tx('Las millas del mar','Sea miles','أميال البحر'),tx('Convierte kilómetros, hectómetros y decámetros.','Convert kilometres, hectometres and decametres.','حول الكيلومتر والهكتومتر والديكامتر.'),['conv_gr'],5,'troll'),
  M(tx('El mapa del capitán','The captain’s map','خريطة القبطان'),tx('Elige la unidad de cada distancia.','Choose the unit for each distance.','ختار الوحدة ديال كل مسافة.'),['u_gr'],5,'duende'),
  M(tx('Nadando a la isla','Swim to the island','العومان للجزيرة'),tx('Suma tramos hasta llegar a la distancia exacta.','Add stretches until you reach the exact distance.','زيد المسافات حتى توصل للمسافة المطلوبة.'),['dist'],4,'murcielago'),
  M(tx('Las boyas','The buoys','العلامات'),tx('Ordena las distancias de la más corta a la más larga.','Order the distances from shortest to longest.','رتب المسافات من القصيرة للطويلة.'),['orden_dist'],3,'fantasma'),
  M(tx('¡El lobo de mar!','The sea wolf!','ذيب البحر!'),tx('El lobo de mar quiere pruebas de que eres buen navegante.','The sea wolf wants proof that you are a good sailor.','ذيب البحر باغي يتأكد بلي نتا بحار مزيان.'),['conv_gr','u_gr','dist','orden_dist'],8,'lobo',true)],
 [M(tx('Juntar la cuerda','Join the rope','جمع الحبل'),tx('Pasa kilómetros y metros a solo metros.','Turn kilometres and metres into just metres.','حول الكيلومتر والمتر للمتر بوحدو.'),['a_inc'],5,'duende'),
  M(tx('Separar la cuerda','Split the rope','فرق الحبل'),tx('Separa los metros en kilómetros y metros.','Split the metres into kilometres and metres.','فرق المتر لكيلومتر ومتر.'),['a_com'],5,'troll'),
  M(tx('El telar','The loom','المنسج'),tx('Ahora con metros y centímetros, en los dos sentidos.','Now metres and centimetres, both ways.','دابا المتر والسنتيمتر، فالجهتين.'),['m_cm'],5,'murcielago'),
  M(tx('La red tramposa','The tricky net','الشبكة الغدارة'),tx('Compara una medida compleja con otra incompleja.','Compare a two unit measure with a one unit measure.','قارن قياس مركب مع قياس بسيط.'),['cmp_com'],5,'fantasma'),
  M(tx('¡La araña marina!','The sea spider!','رتيلة البحر!'),tx('La araña marina lanza medidas enredadas. Desenrédalas todas.','The sea spider throws tangled measures. Untangle them all.','رتيلة البحر كترمي قياسات مخلطين. حلهم كاملين.'),['a_inc','a_com','m_cm','cmp_com'],8,'arana',true)],
 [M(tx('Los relojes de arena','Sand timers','الرملية'),tx('Convierte horas, minutos, días y semanas.','Convert hours, minutes, days and weeks.','حول السوايع والدقايق والأيام والسيمانات.'),['conv_t'],5,'duende'),
  M(tx('Las estatuas antiguas','Ancient statues','التماثيل القديمة'),tx('Cuenta lustros, décadas y siglos.','Count lustrums, decades and centuries.','حسب اللوستر والعقود والقرون.'),['largo'],5,'golem'),
  M(tx('El acertijo de los minutos','The minute riddle','لغز الدقايق'),tx('Separa los minutos en horas y minutos.','Split the minutes into hours and minutes.','فرق الدقايق لسوايع ودقايق.'),['min_h'],5,'murcielago'),
  M(tx('Las puertas del templo','Temple doors','بيبان المعبد'),tx('Ordena los tiempos del más corto al más largo.','Order the times from shortest to longest.','رتب الأوقات من القصير للطويل.'),['orden_t'],3,'troll'),
  M(tx('¡La momia!','The mummy!','المومياء!'),tx('La momia lleva siglos esperando. Demuestra que dominas el tiempo.','The mummy has waited for centuries. Show that you master time.','المومياء كتسنى من قرون. بين بلي كتعرف الوقت.'),['conv_t','largo','min_h','orden_t'],8,'momia',true)],
 [M(tx('El reloj de agujas','The clock face','ساعة العقارب'),tx('Lee la hora en el reloj de agujas.','Read the time on the clock face.','قرا الوقت فساعة العقارب.'),['reloj'],5,'fantasma'),
  M(tx('El reloj digital','The digital clock','الساعة الرقمية'),tx('Cambia entre el reloj de agujas y el de 24 horas.','Switch between the clock face and the 24 hour clock.','بدل بين ساعة العقارب وساعة 24.'),['h24'],5,'duende'),
  M(tx('¿Cuánto ha durado?','How long did it last?','شحال دامت؟'),tx('Calcula los minutos que pasan entre dos horas.','Work out the minutes between two times.','حسب الدقايق اللي بين جوج أوقات.'),['duracion'],5,'troll'),
  M(tx('Dentro de un rato','In a while','من بعد شوية'),tx('Averigua qué hora será.','Find out what time it will be.','عرف شحال غتكون الساعة.'),['despues'],5,'buho'),
  M(tx('¡Colmillo, el tiburón!','Fang the shark!','القرش ناب!'),tx('Colmillo abre la boca. Acierta con los relojes antes de que la cierre.','Fang opens his mouth. Get the clocks right before he shuts it.','ناب حل فمو. جاوب على الساعة قبل ما يسدو.'),['reloj','h24','duracion','despues'],8,'tiburon',true)]
];
