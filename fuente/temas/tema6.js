/* Tema 6 · Números decimales · los valores se guardan en centésimas (enteros) */
const APP=APPT('mazmorras-decimales',tx('Mazmorras de Decimales','Decimal Dungeons','مغارات الأعداد العشرية'),
 [tx('Mazmorras','Dungeons','مغارات'),tx('Decimales','Decimals','العشرية')],tx('Calma el terremoto con decimales','Calm the earthquake with decimals','هدي الزلزال بالأعداد العشرية'),[
 S3(tx('Gruta de las Décimas','Cave of Tenths','كهف الأعشار'),tx('Décimas y centésimas','Tenths and hundredths','الأعشار والأجزاء من المية'),'volcan','🟧',tx('La tierra tiembla y el Sismógrafo Real se ha roto en cinco piezas. El gólem Seísmo guarda la primera. Aprende a partir la unidad y recupérala.','The ground is shaking and the Royal Seismograph has broken into five pieces. Quake the golem keeps the first one. Learn to split the whole and get it back.','الأرض كتزعزع وآلة الزلازل ديال الملك تهرسات خمسة طراف. الغول زلزال عندو الطرف اللول. تعلم تقسم الوحدة ورجعو.')),
 S3(tx('Torre de los Mensajes','Message Tower','برج الرسائل'),tx('Leer y escribir decimales','Read and write decimals','قراءة وكتابة الأعداد العشرية'),'ciudad','📜',tx('Los vigías envían las medidas del temblor en clave. El búho Archivero ha escondido la segunda pieza. Lee y escribe decimales sin fallar.','The watchmen send the quake readings in code. Archivist the owl has hidden the second piece. Read and write decimals without mistakes.','العساسة كيصيفطو قياسات الزلزال بالشيفرة. البومة خبات الطرف الثاني. قرا وكتب الأعداد العشرية بلا غلط.')),
 S3(tx('Sendero de Richter','Richter Path','طريق ريشتر'),tx('La recta numérica','The number line','المستقيم العددي'),'selva','📏',tx('Un sendero marcado como una regla lleva hasta la tercera pieza. La serpiente Grieta lo vigila. Coloca cada número en su sitio.','A path marked like a ruler leads to the third piece. Crack the snake guards it. Put each number in its place.','طريق مسطر بحال المسطرة كيدي للطرف الثالث. الحية شقوق كتعسو. حط كل عدد فبلاصتو.')),
 S3(tx('Puerto del Tsunami','Tsunami Harbour','ميناء تسونامي'),tx('Comparar y redondear','Compare and round','المقارنة والتقريب'),'oceano','🌊',tx('Las olas crecen. El dragón marino Marejada tiene la cuarta pieza. Solo quien compara y redondea bien puede pararlo.','The waves are growing. Surge the sea dragon has the fourth piece. Only good comparing and rounding can stop him.','الموجات كيكبرو. تنين البحر موجة عندو الطرف الرابع. غير اللي كيقارن ويقرب مزيان يقدر يوقفو.')),
 S3(tx('Mercado Reconstruido','Rebuilt Market','السوق الجديد'),tx('Dinero con decimales','Money with decimals','الفلوس بالأعداد العشرية'),'desierto','💶',tx('El pueblo vuelve a abrir el mercado. El ogro Escombro cobra lo que no debe y guarda la última pieza. Paga y cuenta con cuidado.','The town opens the market again. Rubble the ogre overcharges and keeps the last piece. Pay and count carefully.','البلاد عاودات حلات السوق. الغول ردم كيزيد فالثمن ومخبي الطرف الأخير. خلص وحسب بشوية.'))
]);
const TEMA={hoja:'Decimales'};

const UN_ES=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const DE_ES={3:'treinta',4:'cuarenta',5:'cincuenta',6:'sesenta',7:'setenta',8:'ochenta',9:'noventa'};
const esN=n=>n<30?UN_ES[n]:DE_ES[n/10|0]+(n%10?' y '+UN_ES[n%10]:'');
const UN_EN=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const enN=n=>n<20?UN_EN[n]:['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][n/10|0]+(n%10?'-'+UN_EN[n%10]:'');
/* c = centésimas; si es múltiplo de 10 se dice en décimas */
function palabrasDec(c){
  const u=c/100|0, r=c%100, dec=r%10===0, x=dec?r/10:r;
  const fem=s=>s.replace(/uno$/,'una').replace(/veintiún$/,'veintiuna');
  const es=(u?(u===1?'una unidad':fem(esN(u))+' unidades')+' y ':'')+(x===1?'una':fem(esN(x)))+' '+(dec?'décima':'centésima')+(x===1?'':'s');
  const en=(u?enN(u)+(u===1?' unit':' units')+' and ':'')+enN(x)+' '+(dec?'tenth':'hundredth')+(x===1?'':'s');
  const ar=(u?(u===1?'وحدة و ':u+' وحدات و '):'')+x+(dec?' أجزاء من عشرة':' أجزاء من مية');
  return t(es,en,ar);
}
const d2=c=>num(c/100,c%10?2:c%100?1:0);
const frac=(n,d)=>`<span class="frac" role="img" aria-label="${n}/${d}"><b>${n}</b><b>${d}</b></span>`;
/* cuadrados de la unidad partidos en 100 */
function rejilla(c,minimo){
  const n=Math.max(minimo||1,Math.ceil(c/100)); let s='';
  for(let k=0;k<n;k++){ const x0=4+k*114; for(let i=0;i<100;i++) s+=`<rect x="${x0+(i/10|0)*10}" y="${4+(i%10)*10}" width="10" height="10" fill="${k*100+i<c?'#ff7a2f':'#fff3d6'}" stroke="#a8641e" stroke-width=".6"/>`; s+=`<rect x="${x0}" y="4" width="100" height="100" fill="none" stroke="#7a430c" stroke-width="2"/>`; }
  return `<svg class="vis" viewBox="0 0 ${n*114-6} 108" style="max-width:${n*150}px">${s}</svg>`;
}
/* recta numérica: desde a, 10 saltos de tamaño paso (en centésimas) */
function recta(a,paso,o){
  o=o||{}; let s='<line x1="14" y1="44" x2="386" y2="44" stroke="#4527c9" stroke-width="4"/>';
  for(let i=0;i<=10;i++){ const x=20+i*36, v=a+i*paso;
    s+=`<line x1="${x}" y1="34" x2="${x}" y2="54" stroke="#4527c9" stroke-width="3"/>`;
    if(i===0||i===10||i===o.media) s+=`<text x="${x}" y="74">${d2(v)}</text>`;
    if(i===o.letra) s+=`<path d="M${x} 32l-9-14h18z" fill="#ff5a2f"/><text x="${x}" y="14">A</text>`;
    if(o.toca&&i>0&&i<10) s+=`<circle data-acc="toca" data-v="${i}" role="button" tabindex="0" aria-label="${i}" cx="${x}" cy="44" r="17" fill="#ffd23f" stroke="#b7791f" stroke-width="3"/>`;
  }
  return `<svg class="vis recta" viewBox="0 0 400 82">${s}</svg>`;
}
const P_REJ=tx('Cada columna es una décima; cada cuadradito, una centésima.','Each column is a tenth; each little square, a hundredth.','كل عمود هو عشر، وكل مربع صغير هو جزء من مية.');
const conDec=()=>azar(2)?ent(1,9)*10:azar(3)?ent(1,99):ent(1,9);

TIPOS.rej_opc={nuevo(){ const c=conDec()+(azar(4)?0:100); return {c,o:distintas([c,c%10===0?c/10:c*10,c+10,c+1,c+100,Math.abs(c-10)].filter(x=>x>0),x=>x)}; },
  ver:q=>elige(t('¿Qué número es?','Which number is it?','شمن عدد هو؟'),q.o.map(v=>({h:`<b dir="ltr">${d2(v)}</b>`,ok:v===q.c})),P_REJ,rejilla(q.c))};
TIPOS.rej_tec={nuevo(){ return {c:conDec()+(azar(3)?0:100)}; }, ver:q=>escribe(t('Escribe el número decimal','Write the decimal number','كتب العدد العشري'),[{v:q.c/100}],P_REJ,rejilla(q.c))};
TIPOS.bloques={nuevo(){ return {c:ent(0,1)*100+ent(1,6)*10+ent(0,6)}; },
  ver:q=>{ const val=[100,10,1], suma=q.puestas.reduce((a,i)=>a+val[i],0);
    return {titulo:`${t('Construye','Build','ركب')} <b dir="ltr">${num(q.c/100,2)}</b>`,vis:rejilla(Math.min(suma,300),q.c>99?2:1),piezas:val.map(v=>({v,h:`<b>${num(v/100)}</b>`})),meta:q.c,
      pista:tx('1 es un cuadrado entero, 0,1 una columna y 0,01 un cuadradito.','1 is a whole square, 0.1 a column and 0.01 a little square.','1 مربع كامل، 0,1 عمود و 0,01 مربع صغير.')}; }};
TIPOS.frac_dec={nuevo(){ const d=azar(2)?10:100; return {d,n:d===10?ent(1,9):ent(1,99)}; },
  ver:q=>escribe(`<span class="par" dir="ltr">${frac(q.n,q.d)} =</span>`,[{v:q.n/q.d}],tx('Con 10 abajo, una cifra tras la coma. Con 100, dos.','With 10 below, one digit after the point. With 100, two.','مع 10 رقم واحد من بعد الفاصلة، ومع 100 جوج.'))};

TIPOS.palabras={nuevo(){ return {c:ent(0,12)*100+conDec()}; }, ver:q=>escribe(t('Escribe con cifras','Write it in digits','كتبو بالأرقام'),[{v:q.c/100}],tx('Las décimas van justo tras la coma; las centésimas, en segundo lugar.','Tenths go right after the point; hundredths second.','الأعشار من بعد الفاصلة مباشرة، والأجزاء من مية فالبلاصة الثانية.'),`<p class="reto-t">«${palabrasDec(q.c)}»</p>`)};
TIPOS.leer_dec={nuevo(){ const c=ent(0,9)*100+conDec(), r=c%100, u=c-r; return {c,o:distintas([c,u+(r%10===0?r/10:(r%10)*10+(r/10|0)),c+100,u+(r<10?r*10:r+1),c+10,c+200,c-2].filter(x=>x>0&&x%100),x=>x)}; },
  ver:q=>elige(`<span class="par" dir="ltr">${num(q.c/100,q.c%10?2:1)}</span>`,q.o.map(v=>({h:palabrasDec(v),ok:v===q.c})),tx('Fíjate en la posición de cada cifra.','Look at the place of each digit.','شوف بلاصة كل رقم.'))};
TIPOS.desc={nuevo(){ return {u:ent(1,9),d:ent(0,9),c:ent(1,9)}; },
  ver:q=>escribe(`<span class="par" dir="ltr">${[q.u,q.d?num(q.d/10):null,num(q.c/100)].filter(Boolean).join(' + ')} =</span>`,[{v:(q.u*100+q.d*10+q.c)/100}],tx('Coloca cada cifra: unidades, coma, décimas, centésimas.','Place each digit: units, point, tenths, hundredths.','حط كل رقم فبلاصتو: الوحدات، الفاصلة، الأعشار، الأجزاء من مية.'))};
const POS=[tx('Unidades','Units','الوحدات'),tx('Décimas','Tenths','الأعشار'),tx('Centésimas','Hundredths','أجزاء من مية')];
TIPOS.cifra={nuevo(){ const x=barajar(rango(1,10)).slice(0,3); return {x,i:azar(3)}; },
  ver:q=>elige(`<span dir="ltr">${q.x[0]}${L==='en'?'.':','}${q.x[1]}${q.x[2]}</span> · ${t('¿Qué es el','What is the','شنو هو')} <b dir="ltr">${q.x[q.i]}</b>?`,POS.map((n,i)=>({h:esc(T(n)),ok:i===q.i})),tx('Tras la coma: primero décimas, luego centésimas.','After the point: tenths first, then hundredths.','من بعد الفاصلة: الأعشار، ومن بعد الأجزاء من مية.'),'','tres')};

const tramo=()=>azar(2)?{a:ent(0,8)*100,paso:10}:{a:ent(1,80)*10,paso:1};
const P_RECTA=tx('Mira los extremos y averigua cuánto vale cada salto.','Look at both ends and work out the size of each jump.','شوف الطراف وعرف شحال كتسوى كل نقزة.');
TIPOS.r_toca={nuevo(){ return Object.assign(tramo(),{i:ent(1,9)}); }, ver:q=>({titulo:`${t('Toca el','Tap','ورك على')} <b dir="ltr">${d2(q.a+q.i*q.paso)}</b>`,vis:recta(q.a,q.paso,{toca:1}),ok:q.i,pista:P_RECTA})};
TIPOS.r_letra={nuevo(){ return Object.assign(tramo(),{i:ent(1,9)}); }, ver:q=>escribe(t('¿Qué número es A?','Which number is A?','شمن عدد هو A؟'),[{v:(q.a+q.i*q.paso)/100}],P_RECTA,recta(q.a,q.paso,{letra:q.i}))};
TIPOS.entre={nuevo(){ const a=ent(1,89), m=a*10+ent(1,9); return {a,o:distintas([m,m+10,m-10,a*10+10+ent(1,9),m+100].filter(x=>x>0&&(x===m||x<a*10||x>a*10+10)),x=>x)}; },
  ver:q=>elige(`${t('¿Cuál está entre','Which is between','شمن عدد بين')} <span dir="ltr">${num(q.a/10,1)}</span> ${t('y','and','و')} <span dir="ltr">${num((q.a+1)/10,1)}</span>?`,q.o.map(v=>({h:`<b dir="ltr">${num(v/100,2)}</b>`,ok:v>q.a*10&&v<q.a*10+10})),tx('Añade un cero: 0,3 es 0,30.','Add a zero: 0.3 is 0.30.','زيد صفر: 0,3 هي 0,30.'))};
TIPOS.serie={nuevo(){ const paso=uno([1,2,5,10,20]); return {paso,a:ent(1,60)*(paso>=5?5:1)+ent(0,3)*100}; },
  ver:q=>escribe(t('Continúa la serie','Continue the sequence','كمل السلسلة'),[{v:(q.a+3*q.paso)/100}],tx('¿Cuánto crece cada vez?','How much does it grow each time?','شحال كتزيد كل مرة؟'),`<p class="reto-t" dir="ltr">${[0,1,2].map(i=>d2(q.a+i*q.paso)).join('  ·  ')}  ·  ?</p>`)};

const par=()=>{ const u=ent(0,8)*100, a=u+(azar(2)?ent(1,9)*10:ent(1,99)); let b=uno([u+ent(1,9)*10,u+ent(1,99),a,a+100,u+((a%100)*10)%100||a+10]); return [a,b]; };
TIPOS.cmp={nuevo(){ const [a,b]=par(); return {a,b}; }, ver:q=>duelo(q.a,q.b,`<b>${d2(q.a)}</b>`,`<b>${d2(q.b)}</b>`,tx('Primero la parte entera. Si es igual, iguala las cifras con ceros.','First the whole part. If equal, add zeros to match the digits.','أولا الجزء الصحيح. إلا كان بحال بحال، زيد الأصفار.'))};
TIPOS.orden_dec={nuevo(){ const u=ent(1,8)*100; return {nums:distintas([u+ent(1,9)*10,u+ent(1,99),u+ent(1,9),u+100+ent(1,99),u+ent(1,99),u+55,u+5,u+50],x=>x)}; },
  ver:q=>({titulo:t('De MENOR a MAYOR','From SMALLEST to GREATEST','من الصغير للكبير'),vis:'',items:q.nums.map(v=>({v,h:`<b dir="ltr">${d2(v)}</b>`})),pista:tx('Iguala las cifras con ceros y compara.','Add zeros to match the digits and compare.','زيد الأصفار وقارن.')})};
TIPOS.redondeo={nuevo(){ return {c:ent(1,29)*100+ent(1,19)*5}; }, ver:q=>escribe(`${t('Redondea a la unidad','Round to the nearest unit','قرب للوحدة')}: <b dir="ltr">${d2(q.c)}</b>`,[{v:Math.round(q.c/100)}],tx('Si las décimas son 5 o más, sube. Si no, se queda.','If the tenths are 5 or more, round up. If not, stay.','إلا كانو الأعشار 5 ولا كثر، طلع. إلا لا، بقى.'))};
TIPOS.mayor_dec={nuevo(){ const u=ent(0,8)*100, a=ent(1,8); return {o:distintas([u+a*10,u+a,u+a*10+ent(1,9),u+(a+1)*10,u+ent(1,99)].filter(x=>x>0),x=>x),max:!!azar(2)}; },
  ver:q=>{ const m=(q.max?Math.max:Math.min)(...q.o); return elige(q.max?t('Toca el MAYOR','Tap the GREATEST','ورك على الكبير'):t('Toca el MENOR','Tap the SMALLEST','ورك على الصغير'),q.o.map(v=>({h:`<b dir="ltr">${d2(v)}</b>`,ok:v===m})),tx('0,5 es mayor que 0,05.','0.5 is greater than 0.05.','0,5 كبر من 0,05.')); }};

const MONEDAS=[200,100,50,20,10,5,2,1], mon=v=>v>=100?v/100+' €':v+' c';
const eur=c=>num(c/100,2)+' €';
TIPOS.pagar={nuevo(){ return {c:ent(21,599)}; }, ver:q=>({titulo:`${t('Paga justo','Pay exactly','خلص بالضبط')} <b dir="ltr">${eur(q.c)}</b>`,vis:'',piezas:MONEDAS.map(v=>({v,h:mon(v)})),meta:q.c,pista:tx('100 céntimos son 1 €. Empieza por las monedas grandes.','100 cents make €1. Start with the big coins.','100 سنتيم هي 1 أورو. بدا بالكبار.')})};
TIPOS.contar={nuevo(){ return {m:rango(0,ent(3,6)).map(()=>uno([200,100,50,20,10,5])).sort((a,b)=>b-a)}; },
  ver:q=>escribe(t('¿Cuántos euros hay?','How many euros are there?','شحال من أورو كاين؟'),[{v:q.m.reduce((a,b)=>a+b)/100,suf:'€'}],tx('Suma primero los euros y después los céntimos.','Add the euros first, then the cents.','جمع الأورو أولا ومن بعد السنتيم.'),`<div class="puestas" dir="ltr">${q.m.map(v=>`<span>${mon(v)}</span>`).join('')}</div>`)};
TIPOS.euros={nuevo(){ return {e:ent(1,19),c:azar(2)?ent(1,9):ent(10,95)}; }, ver:q=>escribe(`${q.e} € ${t('y','and','و')} ${q.c} ${t('céntimos','cents','سنتيم')}`,[{v:(q.e*100+q.c)/100,suf:'€'}],tx('Los céntimos ocupan dos cifras: 5 céntimos es 0,05.','Cents use two digits: 5 cents is 0.05.','السنتيم كياخد جوج أرقام: 5 سنتيم هي 0,05.'))};
const COSAS=[['🥖',tx('Pan','Bread','خبز')],['🍎',tx('Manzanas','Apples','تفاح')],['🧃',tx('Zumo','Juice','عصير')],['✏️',tx('Lápiz','Pencil','قلم')],['📒',tx('Cuaderno','Notebook','دفتر')],['🧀',tx('Queso','Cheese','فرماج')]];
TIPOS.compra={nuevo(){ const [i,j]=barajar(rango(0,6)).slice(0,2); return {i,j,a:ent(5,49)*5,b:ent(5,49)*5,vuelta:!!azar(2)}; },
  ver:q=>{ const x=COSAS[q.i], y=COSAS[q.j], item=(c,v)=>`${c[0]} ${esc(T(c[1]))}: <b dir="ltr">${eur(v)}</b>`;
    return q.vuelta?escribe(t('Pagas con 5 €. ¿Cuánto te devuelven?','You pay with €5. What is your change?','خلصتي ب 5 أورو. شحال غيرجعو ليك؟'),[{v:(500-q.a)/100,suf:'€'}],tx('Resta el precio a 5,00.','Take the price away from 5.00.','طرح الثمن من 5,00.'),`<p class="reto-t">${item(x,q.a)}</p>`)
      :escribe(t('¿Cuánto cuesta todo?','How much is it all?','شحال كيسوى كلشي؟'),[{v:(q.a+q.b)/100,suf:'€'}],tx('Coloca las comas una debajo de otra y suma.','Line up the points and add.','حط الفواصل تحت بعضياتهم وجمع.'),`<p class="reto-t">${item(x,q.a)}<br>${item(y,q.b)}</p>`); }};

TEMA.teoria=[
 ()=>p('Si partes la unidad en 10 partes iguales, cada una es una décima.','If you cut the whole into 10 equal parts, each one is a tenth.','إلا قسمتي الوحدة 10 أجزاء متساوية، كل جزء هو عشر.')+ej(`${frac(1,10)} = ${num(.1)}`)+rejilla(10)+p('En 100 partes, cada una es una centésima.','In 100 parts, each one is a hundredth.','فـ 100 جزء، كل واحد هو جزء من مية.')+ej(`${frac(1,100)} = ${num(.01)}`)+rejilla(1)+p('10 décimas son 1 unidad. 10 centésimas son 1 décima.','10 tenths make 1 unit. 10 hundredths make 1 tenth.','10 د الأعشار هي وحدة. 10 د الأجزاء من مية هي عشر.'),
 ()=>p('Un número decimal tiene parte entera y parte decimal, separadas por la coma.','A decimal has a whole part and a decimal part, separated by the point.','العدد العشري فيه جزء صحيح وجزء عشري، بيناتهم الفاصلة.')+ej(`${num(1.53)} = 1 + ${num(.5)} + ${num(.03)}`)+p('1 unidad, 5 décimas y 3 centésimas. Se lee «uno coma cincuenta y tres».','1 unit, 5 tenths and 3 hundredths. Read “one point five three”.','1 وحدة، 5 أعشار و3 أجزاء من مية.')+p('4,08 son 4 unidades y 8 centésimas. No olvides el cero.','4.08 is 4 units and 8 hundredths. Do not forget the zero.','4,08 هي 4 وحدات و8 أجزاء من مية. ما تنساش الصفر.'),
 ()=>p('En la recta, entre dos números hay 10 saltos iguales.','On the line, there are 10 equal jumps between two numbers.','فالمستقيم، بين جوج أعداد كاينين 10 نقزات متساوية.')+recta(100,10,{media:5})+p('Aquí cada salto es una décima.','Here each jump is a tenth.','هنا كل نقزة هي عشر.')+recta(150,1,{media:5})+p('Aquí cada salto es una centésima.','Here each jump is a hundredth.','هنا كل نقزة هي جزء من مية.'),
 ()=>p('Compara primero la parte entera. Si es igual, iguala las cifras decimales con ceros.','Compare the whole part first. If equal, add zeros so both have the same digits.','قارن الجزء الصحيح أولا. إلا كان بحال بحال، زيد الأصفار.')+ej(`${num(1.25,2)} &lt; ${num(1.5,2)}`)+h('Redondear','Rounding','التقريب')+p('Mira las décimas: de 0 a 4 se queda; de 5 a 9 sube.','Look at the tenths: 0 to 4 stays; 5 to 9 goes up.','شوف الأعشار: من 0 ل 4 كيبقى، من 5 ل 9 كيطلع.')+ej(`${num(4.8)} → 5`)+ej(`${num(3.2)} → 3`),
 ()=>p('1 euro son 100 céntimos.','1 euro is 100 cents.','1 أورو هو 100 سنتيم.')+ej(`1 € ${L==='en'?'and':'y'} 25 c = ${num(1.25,2)} €`)+ej(`50 c = ${num(.5,2)} €`)+ej(`5 c = ${num(.05,2)} €`)+p('Para sumar precios, coloca las comas una debajo de otra.','To add prices, line up the points.','باش تجمع الأثمنة، حط الفواصل تحت بعضياتهم.')
];
TEMA.mundos=[
 [M(tx('La grieta naranja','The orange crack','الشق البرتقالي'),tx('Mira el cuadrado y elige qué número decimal está coloreado.','Look at the square and choose the decimal that is coloured.','شوف المربع وختار العدد العشري الملون.'),['rej_opc'],5,'duende'),
  M(tx('Las losas rotas','The broken slabs','البلاط المهرس'),tx('Ahora escribe tú el número que está coloreado.','Now write the coloured number yourself.','دابا كتب نتا العدد الملون.'),['rej_tec'],5,'troll'),
  M(tx('El muro de bloques','The block wall','الحيط ديال البلوكات'),tx('Reconstruye el muro con unidades, décimas y centésimas.','Rebuild the wall with units, tenths and hundredths.','عاود بني الحيط بالوحدات والأعشار والأجزاء من مية.'),['bloques'],4,'golem'),
  M(tx('El puente de fracciones','The fraction bridge','قنطرة الكسور'),tx('Convierte cada fracción decimal en un número con coma.','Turn each decimal fraction into a number with a point.','حول كل كسر عشري لعدد بالفاصلة.'),['frac_dec'],5,'murcielago'),
  M(tx('¡Seísmo, el gólem!','Quake the golem!','الغول زلزال!'),tx('El gólem Seísmo sacude la gruta. Cada fallo te quita un corazón.','Quake the golem shakes the cave. Each mistake costs you a heart.','الغول زلزال كيهز الكهف. كل غلطة كتنقص ليك قلب.'),['rej_opc','rej_tec','bloques','frac_dec'],8,'golem',true)],
 [M(tx('El mensaje en clave','The coded message','الرسالة السرية'),tx('El vigía dice el número con palabras. Escríbelo con cifras.','The watchman says the number in words. Write it in digits.','العساس كيقول العدد بالكلمات. كتبو بالأرقام.'),['palabras'],5,'fantasma'),
  M(tx('El pregonero','The town crier','البراح'),tx('Lee el número y elige cómo se dice.','Read the number and choose how to say it.','قرا العدد وختار كيفاش كيتقال.'),['leer_dec'],5,'duende'),
  M(tx('El cofre de piezas','The chest of parts','صندوق الطراف'),tx('Junta las piezas sueltas en un solo número.','Join the loose parts into one number.','جمع الطراف فعدد واحد.'),['desc'],5,'troll'),
  M(tx('La llave de las cifras','The digit key','ساروت الأرقام'),tx('Cada cifra vale según su posición. Di cuál es.','Each digit is worth what its place says. Name it.','كل رقم كيسوى على حساب بلاصتو.'),['cifra'],5,'arana'),
  M(tx('¡El búho Archivero!','Archivist the owl!','البومة الأرشيفية!'),tx('El búho Archivero te pone a prueba con todos sus mensajes.','Archivist the owl tests you with all his messages.','البومة كتمتحنك بالرسائل ديالها كاملين.'),['palabras','leer_dec','desc','cifra'],8,'buho',true)],
 [M(tx('Las huellas','The footprints','الأثر'),tx('Toca en la recta el número que te piden.','Tap the number you are asked for on the line.','ورك فالمستقيم على العدد المطلوب.'),['r_toca'],5,'lobo'),
  M(tx('El cartel borrado','The faded sign','اللوحة الممسوحة'),tx('Averigua qué número señala la letra A.','Find the number the letter A points to.','عرف شمن عدد كيشير ليه A.'),['r_letra'],5,'fantasma'),
  M(tx('Entre dos piedras','Between two stones','بين جوج حجرات'),tx('Busca el número que queda en medio.','Find the number that lies in between.','قلب على العدد اللي فالوسط.'),['entre'],5,'arana'),
  M(tx('Los saltos','The jumps','النقزات'),tx('Sigue la serie para cruzar el barranco.','Continue the sequence to cross the gorge.','كمل السلسلة باش تقطع.'),['serie'],5,'murcielago'),
  M(tx('¡Grieta, la serpiente!','Crack the snake!','الحية شقوق!'),tx('La serpiente Grieta se estira como una recta. Vence sus trampas.','Crack the snake stretches like a line. Beat her tricks.','الحية شقوق كتمد بحال المستقيم. غلبها.'),['r_toca','r_letra','entre','serie'],8,'serpiente',true)],
 [M(tx('Las olas gemelas','The twin waves','الموجات التوأم'),tx('Compara la altura de dos olas y elige el signo.','Compare two wave heights and choose the sign.','قارن علو جوج موجات وختار العلامة.'),['cmp'],5,'serpiente'),
  M(tx('Las barcas en fila','Boats in line','الفلايك فالصف'),tx('Amarra las barcas de menor a mayor.','Tie up the boats from smallest to greatest.','ربط الفلايك من الصغير للكبير.'),['orden_dec'],3,'troll'),
  M(tx('El faro','The lighthouse','المنارة'),tx('El farero solo quiere números enteros. Redondea.','The keeper only wants whole numbers. Round them.','مول المنارة بغا غير الأعداد الصحيحة. قرب.'),['redondeo'],5,'buho'),
  M(tx('La ola gigante','The giant wave','الموجة الكبيرة'),tx('Señala el mayor o el menor antes de que rompa.','Point to the greatest or smallest before it breaks.','ورك على الكبير ولا الصغير قبل ما تتهرس.'),['mayor_dec'],5,'fantasma'),
  M(tx('¡Marejada, el dragón!','Surge the dragon!','التنين موجة!'),tx('El dragón Marejada levanta el mar. Compara y redondea sin fallar.','Surge the dragon lifts the sea. Compare and round without mistakes.','التنين موجة كيطلع البحر. قارن وقرب بلا غلط.'),['cmp','redondeo','mayor_dec','orden_dec'],8,'dragon',true)],
 [M(tx('La caja','The till','الصندوق'),tx('Junta las monedas justas para pagar.','Put together the exact coins to pay.','جمع الفلوس بالضبط باش تخلص.'),['pagar'],4,'duende'),
  M(tx('La hucha rota','The broken money box','الحصالة المهرسة'),tx('Cuenta las monedas que se han caído.','Count the coins that fell out.','حسب الفلوس اللي طاحو.'),['contar'],5,'troll'),
  M(tx('Las etiquetas','The price tags','التيكيات'),tx('Escribe cada precio con coma.','Write each price with a point.','كتب كل ثمن بالفاصلة.'),['euros'],5,'arana'),
  M(tx('La compra','The shopping','التقضية'),tx('Suma precios o calcula la vuelta.','Add prices or work out the change.','جمع الأثمنة ولا حسب الصرف.'),['compra'],4,'lobo'),
  M(tx('¡Escombro, el ogro!','Rubble the ogre!','الغول ردم!'),tx('El ogro Escombro quiere engañarte con las cuentas. No le dejes.','Rubble the ogre wants to cheat you. Do not let him.','الغول ردم باغي يقولبك فالحساب. ما تخليهش.'),['pagar','contar','euros','compra'],8,'ogro',true)]
];
