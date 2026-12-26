/* Tema 4 · La división (libro Vicens Vives 4.º, «Los telesillas») */
const APP=APPT('mazmorras-division',tx('Mazmorras de la División','Division Dungeons','مغارات القسمة'),
 [tx('Mazmorras','Dungeons','مغارات'),tx('de la División','of Division','القسمة')],tx('Arregla el Telesilla Mágico','Fix the Magic Chairlift','صلح التيليفيريك السحري'),[
 S3(tx('Huerto del Reparto','Sharing Orchard','عرصة التفريق'),tx('División exacta y entera','Exact and with remainder','القسمة المضبوطة وبالباقي'),'selva','🍊',tx('El Telesilla Mágico de la montaña se ha parado. Faltan cinco engranajes. El primero está en el huerto, donde todo se reparte en partes iguales.','The Magic Chairlift on the mountain has stopped. Five gears are missing. The first is in the orchard, where everything is shared equally.','التيليفيريك السحري ديال الجبل وقف. ناقصين خمسة ديال الدواليب. اللول فالعرصة، فين كلشي كيتفرق بالتساوي.')),
 S3(tx('Puente de la Prueba','Bridge of Proof','قنطرة التحقق'),tx('La prueba de la división','Checking a division','التحقق من القسمة'),'ciudad','⚖️',tx('El guardián del puente solo deja pasar a quien demuestra que su división está bien hecha.','The bridge guard only lets through those who prove their division is right.','حارس القنطرة كيدوز غير اللي كيبين بلي القسمة ديالو صحيحة.')),
 S3(tx('Mina de los Miles','Mine of Thousands','منجم الآلاف'),tx('Tres cifras y ceros en el cociente','Big numbers and zeros','أعداد كبيرة والأصفار فالخارج'),'desierto','⛏️',tx('En la mina hay montones enormes de cristales. Repártelos cifra a cifra y no olvides los ceros.','The mine has huge piles of crystals. Share them digit by digit and do not forget the zeros.','فالمنجم كاينين كوديات كبار ديال الكريستال. فرقهم رقم برقم وما تنساش الأصفار.')),
 S3(tx('Volcán de las Dos Cifras','Two-Digit Volcano','بركان الرقمين'),tx('Divisor de dos cifras','Two-digit divisor','المقسوم عليه برقمين'),'volcan','🌋',tx('En el volcán los divisores son gigantes: tienen dos cifras. Aproxima bien y no te pases.','In the volcano the divisors are giants: they have two digits. Estimate well and do not go over.','فالبركان المقسوم عليه كبير: فيه جوج أرقام. قرب مزيان وما تفوتش.')),
 S3(tx('Cumbre de las Operaciones','Summit of Operations','قمة العمليات'),tx('Operaciones combinadas y problemas','Order of operations and problems','العمليات المركبة والمسائل'),'oceano','🚡',tx('El último engranaje está en la cumbre. Haz cada operación en su orden y el telesilla volverá a moverse.','The last gear is at the summit. Do each operation in order and the chairlift will move again.','الدولاب الأخير فالقمة. دير كل عملية فالترتيب ديالها والتيليفيريك غادي يرجع يمشي.'))
]);
const TEMA={hoja:'Division'};
const NOMD={D:tx('el dividendo','the dividend','المقسوم'),d:tx('el divisor','the divisor','المقسوم عليه'),c:tx('el cociente','the quotient','الخارج'),r:tx('el resto','the remainder','الباقي')};
const nf=v=>v>=10000?String(v).replace(/\B(?=(\d{3})+$)/g,L==='en'?',':'.'):String(v);
const cifra=(x,y,s,c)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:30px;font-weight:900;fill:${c||'#27435e'}">${s}</text>`;
/* la «caja» de la división */
const caja=(D,d,c,r,extra)=>svg(260,140,`<rect x="4" y="4" width="252" height="132" rx="14" fill="#fff" stroke="#c9bfff" stroke-width="3"/>`+cifra(78,48,D)+cifra(188,48,d)+cifra(188,104,c,'#6d4aff')+(r===null?'':cifra(78,112,r,'#d7263d'))+lin(138,16,138,122)+lin(138,66,242,66)+(extra||''),300);
const divi=(dmin,dmax,cmin,cmax,conResto)=>{ const d=ent(dmin,dmax), c=ent(cmin,cmax), r=conResto===false?0:conResto===true?ent(1,d-1):ent(0,d-1); return {D:d*c+r,d,c,r}; };
const op=s=>`<b dir="ltr">${s}</b>`;
const siNo=(titulo,si,pista,vis)=>elige(titulo,[{h:t('Sí','Yes','إيه'),ok:si},{h:t('No','No','لا'),ok:!si}],pista,vis);
/* opciones numéricas: la buena + distractores distintos */
const nums=(titulo,bueno,malos,o,pista,vis)=>{ const l=[bueno]; for(const m of [...malos,bueno+1,bueno+2,bueno+10,bueno+3]) if(l.length<4&&m>=0&&!l.includes(m)) l.push(m);
  return elige(titulo,o.map(k=>({h:op(nf(l[k])),ok:k===0})),pista,vis); };

/* 1 · exacta y entera */
const P_EE=tx('Exacta: el resto es 0. Entera: sobra algo (resto distinto de 0).','Exact: the remainder is 0. With remainder: something is left over.','المضبوطة: الباقي 0. اللي بالباقي: كيشيط شي حاجة.');
const P_PT=tx('Dividendo: lo que repartes. Divisor: entre cuántos. Cociente: lo que toca. Resto: lo que sobra.','Dividend: what you share. Divisor: among how many. Quotient: what each gets. Remainder: what is left.','المقسوم: اللي كتفرق. المقسوم عليه: على شحال. الخارج: شحال كيوصل لكل واحد. الباقي: اللي شاط.');
TIPOS.partes={nuevo(){ const x=divi(3,9,11,19,true); return {x,k:uno(['D','d','c','r'])}; }, ver:q=>{ const x=q.x;
  return {titulo:`${t('Toca','Tap','ورك على')} ${esc(T(NOMD[q.k]))}`,vis:caja(x.D,x.d,x.c,x.r,zona(0,78,38,27)+zona(1,188,38,27)+zona(2,188,94,27)+zona(3,78,102,27)),ok:['D','d','c','r'].indexOf(q.k),pista:P_PT}; }};
TIPOS.exacta={nuevo(){ return {x:divi(3,9,8,19,!!azar(2)),o:mezcla(2)}; }, ver:q=>{ const x=q.x, ks=x.r?['ent','exa']:['exa','ent'], n={exa:tx('Exacta','Exact','مضبوطة'),ent:tx('Entera (sobra)','With remainder','بالباقي')};
  return opciones(t('¿Es exacta o entera?','Exact or with remainder?','مضبوطة ولا بالباقي؟'),ks.map(k=>esc(T(n[k]))),q.o,P_EE,caja(x.D,x.d,x.c,x.r)); }};
TIPOS.reparte={nuevo(){ return divi(3,9,6,19); }, ver:q=>escribe(`${op(q.D+' : '+q.d)}<br><small>${t('Escribe el cociente y el resto','Write the quotient and remainder','كتب الخارج والباقي')}</small>`,[{v:q.c},{v:q.r}],
  tx('Busca en la tabla del divisor el número que más se acerque sin pasarse.','Find the closest number in the divisor’s times table without going over.','قلب فجدول الضرب على أقرب عدد بلا ما تفوت.'),caja(q.D,q.d,'?','?'))};
TIPOS.bolsas={nuevo(){ return {x:divi(3,8,9,24),s:azar(3)}; }, ver:q=>{ const x=q.x, F=[
  [`Con ${x.D} naranjas hacemos bolsas de ${x.d}. ¿Cuántas bolsas llenas salen?`,`We pack ${x.D} oranges in bags of ${x.d}. How many full bags?`,`عندنا ${x.D} برتقالة وكنديرو خناشي فيهم ${x.d}. شحال من خنشة عامرة؟`,x.c],
  [`Repartimos ${x.D} cartas entre ${x.d} amigos. ¿Cuántas cartas sobran?`,`We deal ${x.D} cards among ${x.d} friends. How many are left over?`,`فرقنا ${x.D} كارطة على ${x.d} صحاب. شحال شاط؟`,x.r],
  [`Ponemos ${x.D} flores en ${x.d} floreros iguales. ¿Cuántas van en cada florero?`,`We put ${x.D} flowers in ${x.d} equal vases. How many go in each?`,`حطينا ${x.D} وردة ف ${x.d} مزهريات بالتساوي. شحال فكل وحدة؟`,x.c]][q.s];
  return escribe(t(F[0],F[1],F[2]),[{v:F[3]}],tx('Divide. El cociente es lo que toca y el resto lo que sobra.','Divide. The quotient is the share, the remainder is what is left.','قسم. الخارج هو النصيب والباقي هو اللي شاط.'),`<div class="objeto">${['🍊','🃏','🌷'][q.s]}</div>`); }};
TIPOS.def_div=banco(tx('Mira la ayuda: los nombres de la división.','Check the help: the parts of a division.','شوف المساعدة.'),[
 [tx('Dividir es…','To divide is to…','القسمة هي…'),tx('Repartir en partes iguales','Share into equal parts','التفريق بالتساوي'),tx('Juntar cantidades','Join amounts','نجمعو'),tx('Repetir sumando','Add again and again','نزيدو مرات')],
 [tx('El número que se reparte es el…','The number being shared is the…','العدد اللي كنفرقو هو…'),NOMD.D,NOMD.d,NOMD.c,NOMD.r],
 [tx('El número entre el que repartimos es el…','The number we divide by is the…','العدد اللي كنقسمو عليه هو…'),NOMD.d,NOMD.D,NOMD.c,NOMD.r],
 [tx('Una división es exacta cuando el resto es…','A division is exact when the remainder is…','القسمة مضبوطة ملي الباقي…'),'0','1','2','10'],
 [tx('El resto siempre es … que el divisor','The remainder is always … than the divisor','الباقي ديما … من المقسوم عليه'),tx('menor','smaller','صغر'),tx('mayor','bigger','كبر'),tx('el doble','double','الضعف')],
 [tx('Lo que sobra al dividir se llama…','What is left over is the…','اللي كيشيط سميتو…'),NOMD.r,NOMD.c,NOMD.d,NOMD.D]]);

/* 2 · la prueba */
const P_PR=tx('Prueba: divisor × cociente + resto = dividendo.','Check: divisor × quotient + remainder = dividend.','التحقق: المقسوم عليه × الخارج + الباقي = المقسوم.');
TIPOS.halla_D={nuevo(){ return divi(3,9,11,25); }, ver:q=>escribe(t('¿Cuál es el dividendo?','What is the dividend?','شحال هو المقسوم؟'),[{v:q.D}],P_PR,caja('?',q.d,q.c,q.r))};
TIPOS.bien={nuevo(){ const x=divi(3,9,11,25), e=azar(3); if(e===1) x.c+=uno([-1,1]); if(e===2){ x.c-=1; x.r+=x.d; } return {x,si:e===0}; }, ver:q=>{ const x=q.x;
  return siNo(t('¿Está bien hecha esta división?','Is this division correct?','واش هاد القسمة صحيحة؟'),q.si,tx('Haz la prueba y mira que el resto sea menor que el divisor.','Check it, and the remainder must be smaller than the divisor.','دير التحقق، وخاص الباقي يكون صغر من المقسوم عليه.'),caja(x.D,x.d,x.c,x.r)); }};
TIPOS.resto_posible={nuevo(){ const d=ent(3,9); return {d,r:ent(0,d-1),o:mezcla(4)}; }, ver:q=>nums(`${t('Si divides entre','If you divide by','إلا قسمتي على')} ${op(q.d)}, ${t('¿qué resto puede salir?','which remainder is possible?','شمن باقي يقدر يخرج؟')}`,q.r,[q.d,q.d+1,q.d+3],q.o,tx('El resto siempre es menor que el divisor.','The remainder is always smaller than the divisor.','الباقي ديما صغر من المقسوم عليه.'),'<div class="objeto">⚖️</div>')};
TIPOS.resto_max={nuevo(){ return {d:ent(3,30)}; }, ver:q=>escribe(`${t('Al dividir entre','Dividing by','ملي تقسم على')} ${op(q.d)}, ${t('¿cuál es el resto MÁS GRANDE posible?','what is the BIGGEST possible remainder?','شنو هو أكبر باقي ممكن؟')}`,[{v:q.d-1}],tx('Uno menos que el divisor.','One less than the divisor.','المقسوم عليه ناقص واحد.'),'<div class="objeto">🔟</div>')};
TIPOS.cual_prueba={nuevo(){ return {x:divi(3,9,12,29,true),o:mezcla(4)}; }, ver:q=>{ const x=q.x, ks=[`${x.c} × ${x.d} + ${x.r}`,`${x.c} × ${x.d}`,`${x.c} × ${x.r} + ${x.d}`,`${x.D} × ${x.d} + ${x.r}`];
  return opciones(t('¿Cuál es la prueba de esta división?','Which one checks this division?','شمن وحدة هي التحقق ديال هاد القسمة؟'),ks.map(op),q.o,P_PR,caja(x.D,x.d,x.c,x.r),'una'); }};
TIPOS.halla_r={nuevo(){ return divi(4,9,11,25,true); }, ver:q=>escribe(t('Usa la prueba: ¿cuál es el resto?','Use the check: what is the remainder?','استعمل التحقق: شحال هو الباقي؟'),[{v:q.r}],tx('Resto = dividendo − divisor × cociente.','Remainder = dividend − divisor × quotient.','الباقي = المقسوم − المقسوم عليه × الخارج.'),caja(q.D,q.d,q.c,'?'))};

/* 3 · tres o más cifras y ceros en el cociente */
const primeras=(D,d)=>{ const s=String(D); let n=1; while(Number(s.slice(0,n))<d) n++; return n; };
TIPOS.separa={nuevo(){ const d=ent(3,9); let D; do D=ent(100,999); while(azar(2)!==(Number(String(D)[0])<d?1:0)); return {D,d,o:mezcla(2)}; }, ver:q=>{ const n=primeras(q.D,q.d), ks=[n,n===1?2:1];
  return opciones(t('Para empezar a dividir, ¿cuántas cifras separas?','To start dividing, how many digits do you take?','باش تبدا القسمة، شحال من رقم كتفرز؟'),ks.map(k=>`${k} ${t(k===1?'cifra':'cifras',k===1?'digit':'digits',k===1?'رقم':'أرقام')}`),q.o,tx('Si la primera cifra es menor que el divisor, separa dos.','If the first digit is smaller than the divisor, take two.','إلا كان الرقم اللول صغر من المقسوم عليه، فرز جوج.'),caja(q.D,q.d,'',null)); }};
TIPOS.cuantas={nuevo(){ const d=ent(3,9), D=azar(2)?ent(100,999):ent(1000,9999); return {D,d,o:mezcla(4)}; }, ver:q=>{ const n=String(Math.floor(q.D/q.d)).length;
  return nums(`${t('Sin dividir: ¿cuántas cifras tendrá el cociente de','Without dividing: how many digits will the quotient have in','بلا ما تقسم: شحال من رقم غادي يكون فالخارج ديال')} ${op(q.D+' : '+q.d)}?`,n,[1,2,3,4,5],q.o,tx('Separa las primeras cifras. Cada cifra que quede por bajar da una cifra más.','Take the first digits. Each remaining digit gives one more.','فرز الأرقام اللولين. كل رقم باقي كيعطي رقم فالخارج.'),'<div class="objeto">🔢</div>'); }};
TIPOS.div3={nuevo(){ return divi(3,9,34,199); }, ver:q=>escribe(`${op(q.D+' : '+q.d)}<br><small>${t('Cociente y resto','Quotient and remainder','الخارج والباقي')}</small>`,[{v:q.c},{v:q.r}],tx('Divide cifra a cifra, de izquierda a derecha.','Divide digit by digit, left to right.','قسم رقم برقم، من اليسر لليمين.'),caja(q.D,q.d,'?','?'))};
const conCero=()=>{ const d=ent(3,9), c=uno([ent(1,9)*100+ent(1,9), ent(1,9)*10, ent(11,99)*10]), r=ent(0,d-1); return {D:d*c+r,d,c,r}; };
TIPOS.cero={nuevo(){ return conCero(); }, ver:q=>escribe(`${op(q.D+' : '+q.d)}<br><small>${t('¡Ojo al cero! Escribe el cociente','Watch the zero! Write the quotient','رد البال للصفر! كتب الخارج')}</small>`,[{v:q.c}],tx('Si al bajar una cifra no se puede repartir, pon un 0 en el cociente.','If you bring a digit down and cannot share it, write a 0 in the quotient.','إلا هبطتي رقم وما قدرتيش تقسم، دير 0 فالخارج.'),caja(q.D,q.d,'?',null))};
TIPOS.elige_cero={nuevo(){ return {x:conCero(),o:mezcla(4)}; }, ver:q=>{ const x=q.x, s=String(x.c), sin=Number(s.replace('0',''))||x.c+1;
  return nums(t('¿Cuál es el cociente correcto?','Which is the right quotient?','شمن خارج هو الصحيح؟'),x.c,[sin,x.c*10,x.c+10,x.c+100],q.o,tx('Estima: cociente × divisor debe acercarse al dividendo.','Estimate: quotient × divisor should be close to the dividend.','قدر: الخارج × المقسوم عليه خاصو يقرب للمقسوم.'),caja(x.D,x.d,'?',null)); }};

/* 4 · divisor de dos cifras */
const P_D2=tx('Fíjate en la tabla del divisor y no te pases.','Use the divisor’s multiples and do not go over.','استعمل مضاعفات المقسوم عليه وما تفوتش.');
const tabla=d=>`<table class="tabla picto" dir="ltr"><tr>${[1,2,3,4,5].map(i=>`<td>${d}×${i}</td>`).join('')}</tr><tr>${[1,2,3,4,5].map(i=>`<th>${d*i}</th>`).join('')}</tr></table><table class="tabla picto" dir="ltr"><tr>${[6,7,8,9].map(i=>`<td>${d}×${i}</td>`).join('')}</tr><tr>${[6,7,8,9].map(i=>`<th>${d*i}</th>`).join('')}</tr></table>`;
TIPOS.cabe={nuevo(){ const d=ent(12,39), c=ent(2,9), r=ent(1,d-1); return {d,c,n:d*c+r,o:mezcla(4)}; }, ver:q=>nums(`${t('¿Cuántas veces cabe','How many times does','شحال من مرة كيدخل')} ${op(q.d)} ${t('en','fit in','ف')} ${op(q.n)}?`,q.c,[q.c+1,q.c-1,q.c+2],q.o,P_D2,tabla(q.d))};
TIPOS.separa2={nuevo(){ const d=ent(12,49); let D; do D=ent(1000,9999); while(azar(2)!==(Number(String(D).slice(0,2))<d?1:0)); return {D,d,o:mezcla(2)}; }, ver:q=>{ const n=primeras(q.D,q.d), ks=[n,n===2?3:2];
  return opciones(t('Para empezar a dividir, ¿cuántas cifras separas?','To start dividing, how many digits do you take?','باش تبدا القسمة، شحال من رقم كتفرز؟'),ks.map(k=>`${k} ${t('cifras','digits','أرقام')}`),q.o,tx('Si las dos primeras cifras son menores que el divisor, separa tres.','If the first two digits are smaller than the divisor, take three.','إلا كانو جوج أرقام اللولين صغر من المقسوم عليه، فرز تلاتة.'),caja(q.D,q.d,'',null)); }};
TIPOS.div2={nuevo(){ return divi(11,25,12,59); }, ver:q=>escribe(`${op(q.D+' : '+q.d)}<br><small>${t('Cociente y resto','Quotient and remainder','الخارج والباقي')}</small>`,[{v:q.c},{v:q.r}],P_D2,tabla(q.d))};
TIPOS.elige2={nuevo(){ return {x:divi(12,48,13,89),o:mezcla(4)}; }, ver:q=>{ const x=q.x;
  return nums(t('¿Cuál es el cociente?','What is the quotient?','شحال هو الخارج؟'),x.c,[x.c+1,x.c-1,x.c+10,x.c-10],q.o,tx('Prueba: cociente × divisor no puede pasar del dividendo.','Check: quotient × divisor cannot be more than the dividend.','التحقق: الخارج × المقسوم عليه ما يفوتش المقسوم.'),caja(x.D,x.d,'?',x.r)); }};
TIPOS.docenas={nuevo(){ return {s:azar(3),c:ent(12,48)}; }, ver:q=>{ const F=[[12,`¿Cuántas docenas de huevos son ${q.c*12} huevos?`,`How many dozens are ${q.c*12} eggs?`,`شحال من طزينة فيهم ${q.c*12} بيضة؟`,'🥚'],
  [25,`Hacemos collares de 25 bolitas con ${q.c*25} bolitas. ¿Cuántos collares salen?`,`We make necklaces of 25 beads with ${q.c*25} beads. How many necklaces?`,`كنصاوبو سناسل فيها 25 حبة، وعندنا ${q.c*25} حبة. شحال من سنسلة؟`,'📿'],
  [36,`Guardamos ${q.c*36} botellas en cajas de 36. ¿Cuántas cajas se llenan?`,`We put ${q.c*36} bottles in boxes of 36. How many boxes?`,`حطينا ${q.c*36} قرعة فصناديق فيهم 36. شحال من صندوق؟`,'📦']][q.s];
  return escribe(t(F[1],F[2],F[3]),[{v:q.c}],tx('Divide el total entre lo que cabe en cada uno.','Divide the total by how many fit in each.','قسم المجموع على شحال كيدخل فكل واحد.'),`<div class="objeto">${F[4]}</div>`); }};

/* 5 · operaciones combinadas y problemas */
const P_OR=tx('Primero paréntesis; después × y :; al final + y −.','First brackets; then × and ÷; last + and −.','اللول الأقواس، من بعد × و :، وفالاخير + و −.');
const comb=k=>{ const a=ent(2,9), b=ent(2,9), c=ent(2,9);
  if(k===0) return {s:`${a} + ${b} × ${c}`,v:a+b*c,pri:`${b} × ${c}`,otra:`${a} + ${b}`,mal:(a+b)*c};
  if(k===1) return {s:`(${a} + ${b}) × ${c}`,v:(a+b)*c,pri:`${a} + ${b}`,otra:`${b} × ${c}`,mal:a+b*c};
  if(k===2) return {s:`${a*b+c} − ${a*b} : ${b}`,v:a*b+c-a,pri:`${a*b} : ${b}`,otra:`${a*b+c} − ${a*b}`,mal:Math.round(c/b)};
  if(k===3){ const e=ent(2,9); return {s:`${(b+c)*e} : (${b} + ${c})`,v:e,pri:`${b} + ${c}`,otra:`${(b+c)*e} : ${b}`,mal:e*(b+c)}; }
  return {s:`${a*c} : ${c} + ${b}`,v:a+b,pri:`${a*c} : ${c}`,otra:`${c} + ${b}`,mal:a*c}; };
const cartel=s=>`<div class="cadena"><span>${s}</span></div>`;
TIPOS.calcula={nuevo(){ return comb(azar(5)); }, ver:q=>escribe(t('Calcula en orden','Calculate in order','حسب بالترتيب'),[{v:q.v}],P_OR,cartel(q.s))};
TIPOS.primero={nuevo(){ return {x:comb(azar(5)),o:mezcla(2)}; }, ver:q=>opciones(t('¿Qué operación haces PRIMERO?','Which operation comes FIRST?','شمن عملية كتدير هي اللولة؟'),[op(q.x.pri),op(q.x.otra)],q.o,P_OR,cartel(q.x.s))};
TIPOS.elige_comb={nuevo(){ return {x:comb(azar(5)),o:mezcla(4)}; }, ver:q=>nums(t('¿Cuál es el resultado?','What is the result?','شنو هي النتيجة؟'),q.x.v,[q.x.mal,q.x.v-1,q.x.v+5],q.o,P_OR,cartel(q.x.s))};
TIPOS.orden_res={nuevo(){ const l=[]; while(l.length<4){ const x=comb(azar(5)); if(!l.some(y=>y.v===x.v)) l.push(x); } return {l}; }, ver:q=>({titulo:t('Ordena los resultados de MENOR a MAYOR','Order the results from SMALLEST to GREATEST','رتب النتائج من الصغيرة للكبيرة'),vis:'',items:q.l.map(x=>({v:x.v,h:op(x.s)})),pista:P_OR})};
TIPOS.minimo={nuevo(){ return {x:divi(4,9,6,24,true),s:azar(3),o:mezcla(4)}; }, ver:q=>{ const x=q.x, F=[
  [`En cada telesilla caben ${x.d} personas. Somos ${x.D}. ¿Cuántas sillas necesitamos como mínimo?`,`Each chair holds ${x.d} people. There are ${x.D} of us. What is the minimum number of chairs?`,`كل كرسي فيه ${x.d} ديال الناس. حنا ${x.D}. شحال من كرسي خاصنا على الأقل؟`,'🚡'],
  [`En cada tienda duermen ${x.d} montañeros. Van ${x.D}. ¿Cuántas tiendas necesitan como mínimo?`,`Each tent sleeps ${x.d} hikers. There are ${x.D}. What is the minimum number of tents?`,`كل خيمة كينعسو فيها ${x.d}. هوما ${x.D}. شحال من خيمة خاصهم على الأقل؟`,'⛺'],
  [`Un funicular lleva ${x.d} personas. Esperan ${x.D}. ¿Cuántos viajes hará como mínimo?`,`A funicular carries ${x.d} people. ${x.D} are waiting. What is the minimum number of trips?`,`فونيكولير كيهز ${x.d}. كيتسناو ${x.D}. شحال من دورة على الأقل؟`,'🚞']][q.s];
  return nums(t(F[0],F[1],F[2]),x.c+1,[x.c,x.r,x.c+2],q.o,tx('Si sobra gente, hace falta uno más.','If someone is left over, you need one more.','إلا بقا شي واحد، خاصك واحد زايد.'),`<div class="objeto">${F[3]}</div>`); }};
TIPOS.dos_pasos={nuevo(){ const s=azar(2), d=ent(3,8), c=ent(8,25); return {s,d,c,k:ent(2,6)}; }, ver:q=>{ const T2=q.d*q.c;
  const F=q.s===0?[`En ${q.d} autobuses iguales caben ${T2} personas. ¿Cuántas caben en ${q.k} autobuses?`,`${q.d} equal buses hold ${T2} people. How many fit in ${q.k} buses?`,`${q.d} طوبيسات بحال بحال كيهزو ${T2}. شحال كيهزو ${q.k} طوبيسات؟`,q.c*q.k,'🚌']
   :[`Tenemos ${q.k} sacos de ${q.d*10} kg de patatas. Hacemos bolsas de ${q.d} kg. ¿Cuántas bolsas salen?`,`We have ${q.k} sacks of ${q.d*10} kg of potatoes. We make ${q.d} kg bags. How many bags?`,`عندنا ${q.k} خناشي ديال ${q.d*10} كيلو بطاطا. كنديرو صاشيات ديال ${q.d} كيلو. شحال من صاشية؟`,q.k*10,'🥔'];
  return escribe(t(F[0],F[1],F[2]),[{v:F[3]}],tx('Dos pasos: primero una operación y con ese resultado, la otra.','Two steps: one operation first, then use that result.','جوج خطوات: دير عملية، ومن بعد بالنتيجة دير الأخرى.'),`<div class="objeto">${F[4]}</div>`); }};

TEMA.teoria=[
 ()=>p('Dividir es repartir en partes iguales o hacer grupos iguales.','To divide is to share equally or make equal groups.','القسمة هي التفريق بالتساوي.')+caja(95,3,31,2)+p('Arriba a la izquierda, el dividendo (95). A la derecha, el divisor (3). Debajo, el cociente (31). En rojo, el resto (2).','Top left: dividend (95). Right: divisor (3). Below it: quotient (31). In red: remainder (2).','فوق على اليسر المقسوم (95). على اليمين المقسوم عليه (3). تحتو الخارج (31). بالحمر الباقي (2).')+h('Exacta o entera','Exact or with remainder','مضبوطة ولا بالباقي')+p('Exacta: resto 0. Entera: resto distinto de 0.','Exact: remainder 0. Otherwise it has a remainder.','المضبوطة: الباقي 0. وإلا فهي بالباقي.'),
 ()=>p('La prueba de la división:','Checking a division:','التحقق من القسمة:')+ej('divisor × cociente + resto = dividendo')+caja(79,6,13,1)+ej('6 × 13 + 1 = 79')+p('Además, el resto debe ser menor que el divisor.','Also, the remainder must be smaller than the divisor.','وزيد على هادشي، الباقي خاصو يكون صغر من المقسوم عليه.'),
 ()=>p('Se divide de izquierda a derecha. Si la primera cifra es menor que el divisor, separamos dos.','Divide from left to right. If the first digit is smaller than the divisor, take two.','كنقسمو من اليسر لليمين. إلا كان الرقم اللول صغر من المقسوم عليه، كنفرزو جوج.')+ej('275 : 3 = 91, resto 2')+h('Ceros en el cociente','Zeros in the quotient','الأصفار فالخارج')+p('Si al bajar una cifra no se puede hacer ningún grupo, se escribe 0 en el cociente.','If you bring down a digit and no group can be made, write 0 in the quotient.','إلا هبطنا رقم وما قدرنا نديرو حتى مجموعة، كنكتبو 0.')+ej('824 : 8 = 103'),
 ()=>p('Con dos cifras en el divisor, separamos dos cifras del dividendo (o tres si son menores que el divisor).','With a two-digit divisor, take two digits (or three if they are smaller than the divisor).','ملي المقسوم عليه فيه جوج أرقام، كنفرزو جوج (ولا تلاتة إلا كانو صغر).')+ej('912 : 12 = 76')+ej('12 × 7 = 84 → 91 − 84 = 7')+ej('12 × 6 = 72 → 72 − 72 = 0')+ej('1356 : 23 = 58, resto 22'),
 ()=>h('El orden','The order','الترتيب')+p('1) Paréntesis. 2) Multiplicaciones y divisiones. 3) Sumas y restas.','1) Brackets. 2) Multiplication and division. 3) Addition and subtraction.','1) الأقواس. 2) الضرب والقسمة. 3) الجمع والطرح.')+ej('7 + 18 : 2 = 7 + 9 = 16')+ej('60 : (8 + 2) = 60 : 10 = 6')+h('Problemas','Problems','المسائل')+p('Si sobran personas, hace falta un viaje o una silla más.','If people are left over, you need one more trip or chair.','إلا بقاو الناس، خاص دورة ولا كرسي زايد.')
];
const BOSS=(n,h,tipos,b)=>M(n,h,tipos,8,b,true);
TEMA.mundos=[
 [M(tx('El árbol de naranjas','The orange tree','شجرة البرتقال'),tx('Toca la parte de la división que te pido.','Tap the part of the division I ask for.','ورك على الجزء ديال القسمة اللي طلبت.'),['partes'],5,'duende'),
  M(tx('Las cestas','The baskets','السلالي'),tx('¿Sobra algo o no sobra nada?','Is anything left over?','واش شاط شي حاجة ولا لا؟'),['exacta'],6,'murcielago'),
  M(tx('El acertijo del troll','The troll’s riddle','لغز الغول'),tx('Responde sobre la división.','Answer about division.','جاوب على القسمة.'),['def_div'],5,'troll'),
  M(tx('La cooperativa','The cooperative','التعاونية'),tx('Reparte y escribe el resultado.','Share and write the result.','فرق وكتب النتيجة.'),['reparte','bolsas'],6,'arana'),
  BOSS(tx('¡El gólem del huerto!','The orchard golem!','غول العرصة!'),tx('El gólem quiere todas las naranjas para él. Repártelas bien.','The golem wants all the oranges. Share them well.','الغول بغا البرتقال كامل ليه. فرقو مزيان.'),['partes','exacta','reparte','bolsas'],'golem')],
 [M(tx('El peaje','The toll','الخلاص'),tx('Halla el dividendo con la prueba.','Find the dividend with the check.','قلب على المقسوم بالتحقق.'),['halla_D'],5,'duende'),
  M(tx('Las balanzas','The scales','الميزان'),tx('¿Está bien o está mal?','Right or wrong?','صحيحة ولا غالطة؟'),['bien'],6,'buho'),
  M(tx('Las sobras','The leftovers','اللي شاط'),tx('El resto nunca puede ser grande.','The remainder can never be big.','الباقي عمرو ما يكون كبير.'),['resto_posible','resto_max'],6,'murcielago'),
  M(tx('Los tablones','The planks','اللواح'),tx('Elige la prueba y busca el resto.','Choose the check and find the remainder.','ختار التحقق وقلب على الباقي.'),['cual_prueba','halla_r'],5,'arana'),
  BOSS(tx('¡El lobo del puente!','The bridge wolf!','ديب القنطرة!'),tx('El lobo no se fía. Demuéstrale que tu división está bien.','The wolf does not trust you. Prove your division is right.','الديب ما كيتيقش. بين ليه بلي القسمة صحيحة.'),['halla_D','bien','resto_posible','cual_prueba','halla_r'],'lobo')],
 [M(tx('La entrada','The entrance','المدخل'),tx('¿Cuántas cifras separas?','How many digits do you take?','شحال من رقم كتفرز؟'),['separa','cuantas'],6,'murcielago'),
  M(tx('Las vagonetas','The mine carts','العربات'),tx('Divide números de tres cifras.','Divide big numbers.','قسم أعداد كبيرة.'),['div3'],4,'troll'),
  M(tx('El pozo sin fondo','The bottomless well','البير'),tx('¡No te comas el cero!','Do not skip the zero!','ما تنساش الصفر!'),['elige_cero'],5,'fantasma'),
  M(tx('Los cristales','The crystals','الكريستال'),tx('Divide con ceros en el cociente.','Divide with zeros in the quotient.','قسم مع الأصفار فالخارج.'),['cero'],4,'duende'),
  BOSS(tx('¡La momia de la mina!','The mine mummy!','مومياء المنجم!'),tx('La momia guarda el engranaje entre miles de cristales.','The mummy guards the gear among thousands of crystals.','المومياء حاضية الدولاب وسط آلاف الكريستال.'),['separa','elige_cero','cero','div3','cuantas'],'momia')],
 [M(tx('Las rocas','The rocks','الحجر'),tx('¿Cuántas veces cabe el divisor?','How many times does the divisor fit?','شحال من مرة كيدخل المقسوم عليه؟'),['cabe'],6,'murcielago'),
  M(tx('La grieta','The crack','الشق'),tx('Separa las cifras que hagan falta.','Take the digits you need.','فرز الأرقام اللي خاصك.'),['separa2','elige2'],6,'serpiente'),
  M(tx('La lava','The lava','الحمم'),tx('Divide entre dos cifras.','Divide by two digits.','قسم على رقمين.'),['div2'],4,'arana'),
  M(tx('El almacén','The store','المخزن'),tx('Problemas de cajas y docenas.','Box and dozen problems.','مسائل الصناديق والطزينة.'),['docenas'],5,'duende'),
  BOSS(tx('¡El dragón del volcán!','The volcano dragon!','تنين البركان!'),tx('El dragón escupe divisores de dos cifras. ¡Apaga su fuego!','The dragon spits two-digit divisors. Put out its fire!','التنين كيرمي مقسومات برقمين. طفي العافية ديالو!'),['cabe','separa2','elige2','div2','docenas'],'dragon')],
 [M(tx('El cartel','The sign','اللوحة'),tx('Di qué operación va primero.','Say which operation goes first.','قول شمن عملية هي اللولة.'),['primero'],6,'buho'),
  M(tx('Las poleas','The pulleys','الجرارات'),tx('Calcula respetando el orden.','Calculate in the right order.','حسب مع احترام الترتيب.'),['calcula','elige_comb'],6,'murcielago'),
  M(tx('Las torres','The towers','الأبراج'),tx('Ordena los resultados.','Order the results.','رتب النتائج.'),['orden_res'],3,'fantasma'),
  M(tx('La cola de esquiadores','The skiers’ queue','الصف'),tx('Problemas de la estación.','Problems at the station.','مسائل المحطة.'),['minimo','dos_pasos'],6,'troll'),
  BOSS(tx('¡El tiburón de la cumbre!','The summit shark!','قرش القمة!'),tx('Sí, un tiburón en la nieve. Tiene el último engranaje. ¡A por él!','Yes, a shark in the snow. It has the last gear. Get it!','إيه، قرش فالثلج. عندو الدولاب الأخير. جيبو!'),['primero','calcula','elige_comb','minimo','dos_pasos'],'tiburon')]
];
