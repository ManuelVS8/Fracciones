/* Tema 8 · Masa y capacidad · se calcula en gramos o mililitros */
const APP=APPT('mazmorras-masa',tx('Mazmorras de Masa','Mass Dungeons','مغارات الكتلة'),
 [tx('Masa y','Mass and','الكتلة'),tx('Capacidad','Capacity','والسعة')],tx('Salva el Árbol Gigante','Save the Giant Tree','نقد الشجرة العملاقة'),[
 S3(tx('Raíces de Piedra','Stone Roots','جدور الحجر'),tx('Gramo, kilo y tonelada','Gram, kilo and tonne','الغرام والكيلو والطن'),'selva','⚖️',tx('El Árbol Gigante se está secando y necesita cinco gotas de savia dorada. La primera está entre sus raíces, donde el gólem lo pesa todo.','The Giant Tree is drying up and needs five drops of golden sap. The first is among its roots, where the golem weighs everything.','الشجرة العملاقة كتيبس ومحتاجة خمسة قطرات ديال الصمغ الذهبي. اللولة بين الجدور، فين الغول كيوزن كلشي.')),
 S3(tx('Panadería del Duende','The Elf’s Bakery','مخبزة العفريت'),tx('Medio y cuarto de kilo','Half and quarter kilo','نص وربع كيلو'),'desierto','🍞',tx('Un duende panadero esconde la segunda gota. Solo la entrega a quien pese con medios y cuartos de kilo sin equivocarse.','A baker elf hides the second drop. He only gives it to whoever weighs halves and quarters of a kilo without mistakes.','عفريت خباز مخبي القطرة الثانية. كيعطيها غير للي كيوزن النص والربع بلا غلط.')),
 S3(tx('Fuente de la Savia','Sap Spring','عين الصمغ'),tx('L, dL, cL y mL','L, dL, cL and mL','ل، دسل، سل، ملل'),'oceano','🧪',tx('La tercera gota está en el fondo de una fuente. El fantasma solo deja beber a quien sabe medir líquidos.','The third drop is at the bottom of a spring. The ghost only lets those who can measure liquids drink.','القطرة الثالثة فقاع العين. الشبح كيخلي يشرب غير اللي كيعرف يقيس السوائل.')),
 S3(tx('Laboratorio del Búho','The Owl’s Lab','مختبر البومة'),tx('Medio y cuarto de litro','Half and quarter litre','نص وربع ليترو'),'ciudad','🫙',tx('El búho alquimista mezcla pociones para curar el árbol. Llena botellas y vasos para ganar la cuarta gota.','The alchemist owl mixes potions to heal the tree. Fill bottles and glasses to win the fourth drop.','البومة كتخلط الدوا باش تداوي الشجرة. عمر القراعي والكيسان باش تربح القطرة الرابعة.')),
 S3(tx('Copa del Árbol','The Treetop','راس الشجرة'),tx('Decimales y problemas','Decimals and problems','الأعداد العشرية والمسائل'),'volcan','🌳',tx('En lo más alto, el yeti tiene la última gota. Usa decimales, precios y sumas para devolver la vida al árbol.','At the very top, the yeti holds the last drop. Use decimals, prices and sums to bring the tree back to life.','فالفوق بزاف، الييتي عندو القطرة الأخيرة. استعمل الأعداد العشرية والأثمنة باش ترجع الحياة للشجرة.'))
]);
const TEMA={hoja:'Masa'};
const med=(v,u)=>`<b dir="ltr">${num(v)} ${u}</b>`;
const cuenta=(txt,campos,pista,vis)=>escribe(`<span dir="ltr">${txt} =</span>`,campos,pista,vis);
const gramos=g=>g>=1000&&g%1000===0?g/1000+' kg':g+' g';
const P_M=tx('1 kg = 1.000 g · 1 t = 1.000 kg.','1 kg = 1,000 g · 1 t = 1,000 kg.','1 كلغ = 1000 غ · 1 طن = 1000 كلغ.');
const COSAS_M=[['g','🪶',tx('Una pluma pesa 1','A feather weighs 1','الريشة فيها 1')],['g','🍓',tx('Una fresa pesa 20','A strawberry weighs 20','التوتة فيها 20')],['g','✏️',tx('Un lápiz pesa 6','A pencil weighs 6','القلم فيه 6')],['kg','🍉',tx('Una sandía pesa 5','A watermelon weighs 5','الدلاحة فيها 5')],['kg','🐶',tx('Un perro pesa 20','A dog weighs 20','الكلب فيه 20')],['kg','🎒',tx('Una mochila llena pesa 4','A full schoolbag weighs 4','المحفظة العامرة فيها 4')],['t','🐘',tx('Un elefante pesa 5','An elephant weighs 5','الفيل فيه 5')],['t','🚚',tx('Un camión cargado pesa 12','A loaded lorry weighs 12','الكاميو المعمر فيه 12')]];
const COSAS_C=[['mL','🥄',tx('En una cuchara caben 5','A spoon holds 5','المعلقة كتهز 5')],['mL','💧',tx('En un frasco de colirio caben 10','An eye drop bottle holds 10','قرعة القطرة كتهز 10')],['cL','🥤',tx('En una lata caben 33','A can holds 33','الكانيطة فيها 33')],['cL','🧃',tx('En un brik pequeño caben 20','A small juice box holds 20','عصير صغير فيه 20')],['dL','🥛',tx('En un vaso caben 2','A glass holds 2','الكاس كيهز 2')],['L','🪣',tx('En un cubo caben 10','A bucket holds 10','السطل كيهز 10')],['L','🛁',tx('En una bañera caben 150','A bathtub holds 150','البانيو كيهز 150')],['L','🫙',tx('En una garrafa caben 8','A large jug holds 8','البيدو كيهز 8')]];
const unidadDe=(tabla,us,pista)=>({nuevo(){ return {i:azar(tabla.length)}; }, ver:q=>{ const x=tabla[q.i]; return elige(`${esc(T(x[2]))} <span class="hueco">?</span>`,us.map(u=>({h:`<b dir="ltr">${u}</b>`,ok:u===x[0]})),pista,`<div class="objeto">${x[1]}</div>`); }});
TIPOS.u_masa=unidadDe(COSAS_M,['g','kg','t'],tx('Gramo: muy ligero. Kilo: lo que pesa un litro de agua. Tonelada: muy pesado.','Gram: very light. Kilo: like a litre of water. Tonne: very heavy.','الغرام: خفيف بزاف. الكيلو: بحال ليترو ديال الما. الطن: ثقيل بزاف.'));
/* la unidad de 3 opciones necesita .tres */
{ const v0=TIPOS.u_masa.ver; TIPOS.u_masa.ver=q=>Object.assign(v0(q),{cols:'tres'}); }
TIPOS.kg_g={nuevo(){ return {n:ent(2,9),inv:!!azar(2),t:!azar(3)}; },
  ver:q=>{ const [a,b]=q.t?['t','kg']:['kg','g']; return q.inv?cuenta(`${q.n*1000} ${b}`,[{v:q.n,suf:a}],P_M):cuenta(`${q.n} ${a}`,[{v:q.n*1000,suf:b}],P_M); }};
const RESTO=()=>azar(3)?ent(1,19)*50:ent(1,9)*5;
TIPOS.kgg={nuevo(){ return {k:ent(1,9),g:RESTO(),inv:!!azar(2)}; },
  ver:q=>q.inv?cuenta(`${q.k*1000+q.g} g`,[{v:q.k,suf:'kg'},{v:q.g,suf:'g'}],P_M):cuenta(`${q.k} kg ${q.g} g`,[{v:q.k*1000+q.g,suf:'g'}],P_M)};
TIPOS.cmp_masa={nuevo(){ const k=ent(1,8), g=ent(1,9)*(azar(2)?5:50); return {k,g,x:uno([k*1000+g,k*1000+g*10,k*100+g,(k+1)*1000,k*1000+g-1])}; },
  ver:q=>duelo(q.k*1000+q.g,q.x,`<b>${q.k} kg ${q.g} g</b>`,med(q.x,'g'),P_M)};

const P_F=tx('Medio kilo = 500 g. Un cuarto = 250 g. Tres cuartos = 750 g.','Half a kilo = 500 g. A quarter = 250 g. Three quarters = 750 g.','نص كيلو = 500 غ. ربع = 250 غ. ثلاثة أرباع = 750 غ.');
const PESAS=[1000,500,250,100,50];
TIPOS.pesas={nuevo(){ return {g:uno([250,500,750,1250,1500,1750,2250,300,650,900,1100,1350,1600,2050])}; },
  ver:q=>({titulo:`${t('Pon en la balanza','Put on the scales','حط فالميزان')} <b dir="ltr">${q.g} g</b>`,vis:'<div class="objeto">⚖️</div>',piezas:PESAS.map(v=>({v,h:gramos(v)})),meta:q.g,pista:P_M})};
const FRAC=[[tx('medio kilo','half a kilo','نص كيلو'),500],[tx('un cuarto de kilo','a quarter of a kilo','ربع كيلو'),250],[tx('tres cuartos de kilo','three quarters of a kilo','ثلاثة أرباع ديال الكيلو'),750],[tx('un kilo y medio','a kilo and a half','كيلو ونص'),1500],[tx('dos kilos y cuarto','two and a quarter kilos','جوج كيلو وربع'),2250],[tx('un kilo y cuarto','a kilo and a quarter','كيلو وربع'),1250]];
TIPOS.medios={nuevo(){ return {i:azar(6)}; }, ver:q=>escribe(`${esc(T(FRAC[q.i][0]))} =`,[{v:FRAC[q.i][1],suf:'g'}],P_F)};
TIPOS.balanza={nuevo(){ return {m:rango(0,ent(3,5)).map(()=>uno([500,250,250,100,50])).sort((a,b)=>b-a)}; },
  ver:q=>escribe(t('¿Cuántos gramos marca?','How many grams is it?','شحال من غرام؟'),[{v:q.m.reduce((a,b)=>a+b),suf:'g'}],tx('Suma todas las pesas.','Add all the weights.','جمع الأوزان كاملين.'),`<div class="puestas" dir="ltr">${q.m.map(v=>`<span>${v} g</span>`).join('')}</div>`)};
TIPOS.paquetes={nuevo(){ return {g:uno([100,200,250,500]),kg:ent(1,3),inv:!!azar(2),n:ent(2,8)}; },
  ver:q=>q.inv?escribe(`${t('Cada paquete pesa','Each packet weighs','كل باكية فيها')} <b dir="ltr">${q.g} g</b>. ${t('¿Cuántos paquetes hacen','How many packets make','شحال من باكية كتعطي')} <b dir="ltr">${q.kg} kg</b>?`,[{v:q.kg*1000/q.g}],tx('Mira cuántos hacen 1 kg.','See how many make 1 kg.','شوف شحال كيعطيو 1 كلغ.'),'<div class="objeto">📦</div>')
    :escribe(`<b dir="ltr">${q.n}</b> ${t('paquetes de','packets of','باكيات ديال')} <b dir="ltr">${q.g} g</b>. ${t('¿Cuántos gramos son?','How many grams?','شحال من غرام؟')}`,[{v:q.n*q.g,suf:'g'}],tx('Multiplica.','Multiply.','ضرب.'),'<div class="objeto">📦</div>')};

const P_L=tx('1 L = 10 dL = 100 cL = 1.000 mL.','1 L = 10 dL = 100 cL = 1,000 mL.','1 ل = 10 دسل = 100 سل = 1000 ملل.');
const CAP={L:1000,dL:100,cL:10,mL:1};
const PARES_C=[['L','dL'],['L','cL'],['L','mL'],['dL','cL'],['dL','mL'],['cL','mL']];
TIPOS.conv_cap={nuevo(){ return {p:azar(6),n:ent(2,9),inv:!azar(3)}; },
  ver:q=>{ const [a,b]=PARES_C[q.p], k=CAP[a]/CAP[b]; return q.inv?cuenta(`${q.n*k} ${b}`,[{v:q.n,suf:a}],P_L):cuenta(`${q.n} ${a}`,[{v:q.n*k,suf:b}],P_L); }};
TIPOS.u_cap=unidadDe(COSAS_C,['L','dL','cL','mL'],tx('El litro para lo grande; el mililitro para unas gotas.','Litres for big things; millilitres for a few drops.','الليترو للحوايج الكبار، والمليلتر للقطرات.'));
const jarra=ml=>{ const h=Math.min(100,ml/20); let s=`<rect x="20" y="${108-h}" width="80" height="${h}" fill="#4fc3f7"/><path d="M18 4v106h84V4" fill="none" stroke="#27435e" stroke-width="4"/>`; for(let i=1;i<=4;i++) s+=`<line x1="20" x2="34" y1="${108-i*25}" y2="${108-i*25}" stroke="#27435e" stroke-width="2"/><text x="124" y="${113-i*25}">${i*500} mL</text>`; return `<svg class="vis" viewBox="0 0 160 114" style="max-width:220px">${s}</svg>`; };
const VASOS=[[1000,'1 L'],[500,'500 mL'],[250,'250 mL'],[100,'1 dL'],[10,'1 cL']];
TIPOS.jarra={nuevo(){ return {ml:ent(1,3)*500-500+ent(1,4)*100+uno([0,0,10,20,30,250])}; },
  ver:q=>{ const puesto=q.puestas.reduce((a,i)=>a+VASOS[i][0],0); return {titulo:`${t('Llena la jarra con','Fill the jug with','عمر البراد بـ')} <b dir="ltr">${q.ml} mL</b>`,vis:jarra(puesto),piezas:VASOS.map(([v,h])=>({v,h})),meta:q.ml,pista:P_L}; }};
TIPOS.orden_cap={nuevo(){ const o=distintas([[ent(1,3),'L'],[ent(11,39),'dL'],[ent(101,399),'cL'],[ent(11,79)*50,'mL']],d=>d[0]*CAP[d[1]]); return {o:o.length<4?[[1,'L'],[12,'dL'],[150,'cL'],[1800,'mL']]:o}; },
  ver:q=>({titulo:t('De MENOR a MAYOR','From SMALLEST to GREATEST','من الصغير للكبير'),vis:'',items:q.o.map(d=>({v:d[0]*CAP[d[1]],h:med(...d)})),pista:tx('Pásalo todo a mililitros y compara.','Turn everything into millilitres and compare.','حول كلشي للمليلتر وقارن.')})};

const P_FL=tx('Medio litro = 500 mL = 50 cL. Un cuarto = 250 mL = 25 cL.','Half a litre = 500 mL = 50 cL. A quarter = 250 mL = 25 cL.','نص ليترو = 500 ملل = 50 سل. ربع = 250 ملل = 25 سل.');
const FRL=[[tx('medio litro','half a litre','نص ليترو'),500],[tx('un cuarto de litro','a quarter of a litre','ربع ليترو'),250],[tx('tres cuartos de litro','three quarters of a litre','ثلاثة أرباع ديال الليترو'),750],[tx('un litro y medio','a litre and a half','ليترو ونص'),1500],[tx('dos litros y cuarto','two and a quarter litres','جوج ليترو وربع'),2250]];
TIPOS.medios_l={nuevo(){ return {i:azar(5),u:azar(3)?'mL':'cL'}; }, ver:q=>escribe(`${esc(T(FRL[q.i][0]))} =`,[{v:FRL[q.i][1]/CAP[q.u],suf:q.u}],P_FL)};
const ENV=[[tx('vasos de 250 mL','250 mL glasses','كيسان ديال 250 ملل'),250,'🥛'],[tx('botellas de medio litro','half litre bottles','قراعي ديال نص ليترو'),500,'🍼','Cuántas'],[tx('vasos de 20 cL','20 cL glasses','كيسان ديال 20 سل'),200,'🥛'],[tx('vasitos de 1 dL','1 dL cups','كويسات ديال 1 دسل'),100,'☕']];
TIPOS.envases={nuevo(){ return {i:azar(4),l:ent(1,4)}; }, ver:q=>{ const [nom,ml,ic,fem]=ENV[q.i]; return escribe(`${t('¿'+(fem||'Cuántos'),'How many','شحال من')} ${esc(T(nom))} ${t('se llenan con','can you fill with','كيتعمرو بـ')} <b dir="ltr">${q.l} L</b>?`,[{v:q.l*1000/ml}],tx('Primero mira cuántos salen de 1 litro.','First see how many come from 1 litre.','أولا شوف شحال كيخرجو من ليترو.'),`<div class="objeto">${ic}</div>`); }};
TIPOS.cmp_cap={nuevo(){ const i=azar(5); return {i,x:uno([FRL[i][1],FRL[i][1]+uno([-50,50,100]),uno([200,300,400,600,800,1200,2000])])}; },
  ver:q=>duelo(FRL[q.i][1],q.x,`<b>${esc(T(FRL[q.i][0]))}</b>`,med(q.x,'mL'),P_FL)};
TIPOS.mezcla={nuevo(){ return {a:ent(1,9)*50,b:ent(1,9)*50}; },
  ver:q=>escribe(`${t('Mezclas','You mix','خلطتي')} <b dir="ltr">${q.a} mL</b> ${t('y','and','و')} <b dir="ltr">${q.b} mL</b>. ${t('¿Cuánto falta para 1 litro?','How much is missing to make 1 litre?','شحال خاص باش تكمل ليترو؟')}`,[{v:1000-q.a-q.b,suf:'mL'}],tx('Suma lo que hay y resta a 1.000.','Add what you have and take it from 1,000.','جمع اللي عندك ونقصو من 1000.'),'<div class="objeto">🧪</div>')};

const DECS=[[.5,500],[.25,250],[.75,750],[1.5,1500],[2.25,2250],[1.25,1250],[.1,100],[.2,200],[2.5,2500]];
const P_DEC=tx('0,5 es un medio; 0,25 un cuarto; 0,75 tres cuartos.','0.5 is one half; 0.25 a quarter; 0.75 three quarters.','0,5 هو النص، 0,25 الربع، 0,75 ثلاثة أرباع.');
TIPOS.dec={nuevo(){ return {i:azar(9),l:!!azar(2),inv:!!azar(2)}; },
  ver:q=>{ const [d,x]=DECS[q.i], [a,b]=q.l?['L','mL']:['kg','g']; return q.inv?cuenta(`${x} ${b}`,[{v:d,suf:a}],P_DEC):cuenta(`${num(d)} ${a}`,[{v:x,suf:b}],P_DEC); }};
const PROD=[['🍎',tx('manzanas','apples','التفاح')],['🧀',tx('queso','cheese','الفرماج')],['🍒',tx('cerezas','cherries','حب الملوك')],['🥜',tx('nueces','walnuts','الكركاع')]];
TIPOS.precio={nuevo(){ return {i:azar(4),e:ent(1,5)*4,f:azar(3)}; },
  ver:q=>{ const [ic,nom]=PROD[q.i], [fr,g]=FRAC[q.f]; return escribe(`${t('1 kg de','1 kg of','1 كلغ ديال')} ${esc(T(nom))}: <b dir="ltr">${q.e} €</b>. ${t('¿Cuánto cuesta','How much is','بشحال')} ${esc(T(fr))}?`,[{v:q.e*g/1000,suf:'€'}],tx('Medio kilo cuesta la mitad; un cuarto, la cuarta parte.','Half a kilo costs half; a quarter, a fourth.','نص كيلو بنص الثمن، والربع بربعو.'),`<div class="objeto">${ic}</div>`); }};
TIPOS.falta={nuevo(){ return {g:ent(1,19)*50,l:!!azar(2)}; },
  ver:q=>{ const [a,b]=q.l?['L','mL']:['kg','g']; return escribe(`<span dir="ltr">${q.g} ${b} + <span class="hueco">?</span> = 1 ${a}</span>`,[{v:1000-q.g,suf:b}],tx('1 kg son 1.000 g y 1 L son 1.000 mL.','1 kg is 1,000 g and 1 L is 1,000 mL.','1 كلغ هو 1000 غ و 1 ل هو 1000 ملل.')); }};
TIPOS.suma_dec={nuevo(){ return {a:ent(2,45),b:ent(2,45),l:!!azar(2)}; },
  ver:q=>{ const u=q.l?'L':'kg'; return escribe(`${q.l?'🧃':'🛍️'} <span dir="ltr">${num(q.a/10)} ${u} + ${num(q.b/10)} ${u} =</span>`,[{v:(q.a+q.b)/10,suf:u}],tx('Suma las décimas y lleva 1 si pasan de 9.','Add the tenths and carry 1 if over 9.','جمع الأعشار وهز 1 إلا فاتو 9.')); }};

TEMA.teoria=[
 ()=>p('La masa se mide en gramos (g), kilogramos (kg) y toneladas (t).','Mass is measured in grams (g), kilograms (kg) and tonnes (t).','الكتلة كتتقاس بالغرام (غ) والكيلوغرام (كلغ) والطن.')+ej('1 kg = 1000 g')+ej('1 t = 1000 kg')+ej('2 kg 300 g = 2300 g')+p('Una pluma pesa gramos, una sandía kilos y un elefante toneladas.','A feather weighs grams, a watermelon kilos and an elephant tonnes.','الريشة كتوزن بالغرام، الدلاحة بالكيلو، والفيل بالطن.'),
 ()=>p('Un kilo se puede repartir en partes iguales.','A kilo can be split into equal parts.','الكيلو كيتقسم لأجزاء متساوية.')+ej('½ kg = 500 g')+ej('¼ kg = 250 g')+ej('¾ kg = 750 g')+p('Dos medios kilos o cuatro cuartos hacen 1 kg.','Two halves or four quarters make 1 kg.','جوج أنصاص ولا ربعة أرباع كيعطيو 1 كلغ.'),
 ()=>p('La capacidad es lo que cabe en un recipiente. Se mide en litros y sus partes.','Capacity is how much a container holds. We use litres and their parts.','السعة هي شحال كيهز الإناء. كنقيسوها بالليترو والأجزاء ديالو.')+ej('1 L = 10 dL')+ej('1 L = 100 cL')+ej('1 L = 1000 mL')+jarra(1500)+p('La jarra tiene 1500 mL: un litro y medio.','The jug has 1500 mL: a litre and a half.','البراد فيه 1500 ملل: ليترو ونص.'),
 ()=>p('El litro también se parte en medios y cuartos.','A litre also splits into halves and quarters.','الليترو حتى هو كيتقسم لأنصاص وأرباع.')+ej('½ L = 500 mL = 50 cL')+ej('¼ L = 250 mL = 25 cL')+p('De 1 litro salen 4 vasos de 250 mL.','1 litre fills 4 glasses of 250 mL.','من ليترو كيخرجو 4 كيسان ديال 250 ملل.'),
 ()=>p('Medios y cuartos se pueden escribir con decimales.','Halves and quarters can be written as decimals.','الأنصاص والأرباع كيتكتبو بالأعداد العشرية.')+ej(`½ = ${num(.5)}`)+ej(`¼ = ${num(.25)}`)+ej(`¾ = ${num(.75)}`)+ej(`${num(1.5)} kg = 1500 g`)+p('Si 1 kg cuesta 8 €, medio kilo cuesta 4 € y un cuarto 2 €.','If 1 kg costs €8, half a kilo costs €4 and a quarter €2.','إلا كان 1 كلغ ب 8 أورو، النص ب 4 والربع ب 2.')
];
TEMA.mundos=[
 [M(tx('La balanza rota','The broken scales','الميزان المهرس'),tx('¿En qué unidad se pesa cada cosa?','Which unit do you use for each thing?','بشمن وحدة كتوزن كل حاجة؟'),['u_masa'],5,'duende'),
  M(tx('El puente de kilos','The kilo bridge','قنطرة الكيلو'),tx('Convierte toneladas, kilos y gramos.','Convert tonnes, kilos and grams.','حول الطن والكيلو والغرام.'),['kg_g'],5,'troll'),
  M(tx('Las rocas','The rocks','الحجر'),tx('Junta o separa kilos y gramos.','Join or split kilos and grams.','جمع ولا فرق الكيلو والغرام.'),['kgg'],5,'murcielago'),
  M(tx('¿Cuál pesa más?','Which is heavier?','شكون أثقل؟'),tx('Compara dos pesos y elige el signo.','Compare two weights and choose the sign.','قارن جوج أوزان وختار العلامة.'),['cmp_masa'],5,'arana'),
  M(tx('¡El gólem de raíces!','The root golem!','غول الجدور!'),tx('El gólem pesa todo lo que se mueve. Cada fallo te quita un corazón.','The golem weighs everything that moves. Each mistake costs a heart.','الغول كيوزن كلشي. كل غلطة كتنقص قلب.'),['u_masa','kg_g','kgg','cmp_masa'],8,'golem',true)],
 [M(tx('Las pesas','The weights','الأوزان'),tx('Pon en la balanza las pesas justas.','Put the exact weights on the scales.','حط فالميزان الأوزان بالضبط.'),['pesas'],4,'troll'),
  M(tx('Medios y cuartos','Halves and quarters','أنصاص وأرباع'),tx('Pasa medios y cuartos de kilo a gramos.','Turn halves and quarters of a kilo into grams.','حول الأنصاص والأرباع للغرام.'),['medios'],5,'fantasma'),
  M(tx('Lee la balanza','Read the scales','قرا الميزان'),tx('Suma las pesas y di cuánto marca.','Add the weights and say the total.','جمع الأوزان وقول شحال.'),['balanza'],5,'murcielago'),
  M(tx('Los paquetes de harina','Flour packets','باكيات الطحين'),tx('Calcula paquetes y gramos.','Work out packets and grams.','حسب الباكيات والغرام.'),['paquetes'],5,'arana'),
  M(tx('¡El duende panadero!','The baker elf!','العفريت الخباز!'),tx('El duende hace trampas con el peso. No te dejes engañar.','The elf cheats with the weight. Do not be fooled.','العفريت كيغش فالميزان. ما تخليهش يقولبك.'),['pesas','medios','balanza','paquetes'],8,'duende',true)],
 [M(tx('Los frascos','The flasks','القراعي الصغار'),tx('Convierte litros, decilitros, centilitros y mililitros.','Convert litres, decilitres, centilitres and millilitres.','حول الليترو والديسيلتر والسنتيلتر والمليلتر.'),['conv_cap'],5,'duende'),
  M(tx('¿Cuánto cabe?','How much fits?','شحال كيهز؟'),tx('Elige la unidad de cada recipiente.','Choose the unit for each container.','ختار الوحدة ديال كل إناء.'),['u_cap'],5,'troll'),
  M(tx('La jarra mágica','The magic jug','البراد السحري'),tx('Llena la jarra con la cantidad exacta.','Fill the jug with the exact amount.','عمر البراد بالقدر المطلوب.'),['jarra'],4,'murcielago'),
  M(tx('Las fuentes','The springs','العيون'),tx('Ordena de la menor a la mayor cantidad.','Order from the smallest to the greatest amount.','رتب من القليل للكثير.'),['orden_cap'],3,'arana'),
  M(tx('¡El fantasma de la fuente!','The spring ghost!','شبح العين!'),tx('El fantasma bebe todo lo que mides mal. Ten cuidado.','The ghost drinks everything you measure wrong. Be careful.','الشبح كيشرب كاع اللي قستيه غلط. رد البال.'),['conv_cap','u_cap','jarra','orden_cap'],8,'fantasma',true)],
 [M(tx('Las pociones','The potions','الدوايات'),tx('Pasa medios y cuartos de litro a mililitros y centilitros.','Turn halves and quarters of a litre into millilitres and centilitres.','حول أنصاص وأرباع الليترو للمليلتر والسنتيلتر.'),['medios_l'],5,'duende'),
  M(tx('Llenar vasos','Filling glasses','تعمار الكيسان'),tx('¿Cuántos vasos o botellas puedes llenar?','How many glasses or bottles can you fill?','شحال من كاس ولا قرعة تقدر تعمر؟'),['envases'],5,'troll'),
  M(tx('Las dos copas','The two cups','الجوج كيسان'),tx('Compara las pociones y elige el signo.','Compare the potions and choose the sign.','قارن الدوايات وختار العلامة.'),['cmp_cap'],5,'fantasma'),
  M(tx('El caldero','The cauldron','الكدرة'),tx('Calcula cuánto falta para completar un litro.','Work out how much is missing to make a litre.','حسب شحال خاص باش تكمل ليترو.'),['mezcla'],5,'arana'),
  M(tx('¡El búho alquimista!','The alchemist owl!','البومة الكيميائية!'),tx('El búho quiere saber si dominas las medidas de sus pociones.','The owl wants to know if you master the potion measures.','البومة باغية تعرف واش كتعرف تقيس الدوا.'),['medios_l','envases','cmp_cap','mezcla'],8,'buho',true)],
 [M(tx('Las hojas decimales','Decimal leaves','الوراق العشرية'),tx('Cambia entre decimales, gramos y mililitros.','Switch between decimals, grams and millilitres.','بدل بين الأعداد العشرية والغرام والمليلتر.'),['dec'],5,'murcielago'),
  M(tx('El mercado de la copa','The treetop market','سوق راس الشجرة'),tx('Calcula el precio de medios y cuartos de kilo.','Work out the price of halves and quarters of a kilo.','حسب ثمن النص والربع.'),['precio'],5,'duende'),
  M(tx('Lo que falta','What is missing','اللي خاص'),tx('Completa el kilo o el litro.','Complete the kilo or the litre.','كمل الكيلو ولا الليترو.'),['falta'],5,'troll'),
  M(tx('Las ramas','The branches','العروش'),tx('Suma medidas con decimales.','Add measures with decimals.','جمع القياسات بالأعداد العشرية.'),['suma_dec'],5,'arana'),
  M(tx('¡El yeti de la copa!','The treetop yeti!','الييتي ديال الشجرة!'),tx('El yeti no quiere soltar la última gota. Vence sus problemas.','The yeti will not let go of the last drop. Beat his problems.','الييتي ما بغاش يطلق القطرة الأخيرة. حل المسائل ديالو.'),['dec','precio','falta','suma_dec'],8,'yeti',true)]
];
