/* Mazmorras de las Fracciones · UD5 Matemáticas 4.º (Vicens Vives) */
const tx = (es,en,ar) => ({es,en,ar});
const URL_HOF = 'https://script.google.com/macros/s/AKfycbxYNz7wXhyUFzbEMoS1023ubcqPYrs1FDnlfAw8mFzd2JPIh52FZedik_oZNGkP4LaE/exec';
const HOJA = n => 'Fracciones_Mazmorra'+n;
const APP = {
  id:'mazmorras-fracciones',
  nombre:tx('Mazmorras de Fracciones','Fraction Dungeons','مغارات الكسور'),
  logo:[tx('Mazmorras','Dungeons','مغارات'),tx('Fracciones','Fractions','الكسور')],
  lema:tx('Derrota a los monstruos con fracciones','Beat the monsters with fractions','غلب الوحوش بالكسور'),
  frases:[tx('¡A la aventura! ⚔️','Adventure time! ⚔️','يلاه للمغامرة! ⚔️'),tx('Parte en partes iguales 🍕','Cut into equal parts 🍕','قسم أجزاء متساوية 🍕')],
  usuarios:false, abiertas:1, palabra:tx('Mazmorra','Dungeon','المغارة'), unaPalabra:tx('una mazmorra','a dungeon','مغارة'),
  botones:[{t:tx('Salón','Hall of Fame','قاعة الأبطال'),p:'salon',emoji:'🏆',cls:'btn-oro'}],
  secciones:[
    {nombre:tx('Cueva de las Porciones','Cave of Slices','كهف الأجزاء'),concepto:tx('Leer y escribir fracciones','Read and write fractions','قراءة وكتابة الكسور'),tema:'volcan',emoji:'🍕',retos:5,
     intro:tx('El ogro Trocito ha partido el Cristal del Reino y lo ha escondido en su cueva. Supera cuatro pruebas y véncelo para recuperarlo.','Chop the ogre has broken the Kingdom Crystal and hidden it in his cave. Pass four trials and beat him to get it back.','الغول قطيطع هرس بلورة المملكة وخباها فالكهف ديالو. دوز ربعة د الامتحانات وغلبو باش ترجعها.')},
    {nombre:tx('Bosque de los Duelos','Duel Forest','غابة المبارزات'),concepto:tx('Comparar fracciones','Compare fractions','مقارنة الكسور'),tema:'selva',emoji:'🌲',retos:5,
     intro:tx('En el bosque todos discuten quién tiene el trozo más grande. El lobo Colmillo guarda la segunda pieza del Cristal. Aprende a comparar y véncelo.','Everyone in the forest argues about who has the biggest piece. Fang the wolf guards the second shard of the Crystal. Learn to compare and beat him.','فالغابة كلشي كيتخاصم على شكون عندو الطرف الكبير. الذيب نياب عندو الطرف الثاني من البلورة. تعلم تقارن وغلبو.')},
    {nombre:tx('Templo de los Gemelos','Twin Temple','معبد التوأم'),concepto:tx('Fracciones equivalentes','Equivalent fractions','الكسور المتكافئة'),tema:'desierto',emoji:'🏛️',retos:5,
     intro:tx('En el templo hay fracciones que parecen distintas pero valen lo mismo. La momia Vendas esconde la tercera pieza. Encuentra las gemelas.','In the temple some fractions look different but are worth the same. Wraps the mummy hides the third shard. Find the twins.','فالمعبد كاينين كسور كيبانو مختلفين ولكن عندهم نفس القيمة. المومياء فاصمة مخبية الطرف الثالث. قلب على التوأم.')},
    {nombre:tx('Torre de Hielo','Ice Tower','برج الجليد'),concepto:tx('Sumar y restar','Add and subtract','الجمع والطرح'),tema:'hielo',emoji:'❄️',retos:5,
     intro:tx('La torre se derrite y se congela por partes. El yeti Carámbano tiene la cuarta pieza en la cima. Sube sumando y restando fracciones.','The tower melts and freezes in parts. Icicle the yeti keeps the fourth shard at the top. Climb by adding and subtracting fractions.','البرج كيدوب وكيتجمد طرف طرف. اليتي تلجان عندو الطرف الرابع فالقمة. طلع وانت كتجمع وكتطرح الكسور.')},
    {nombre:tx('Castillo del Tesoro','Treasure Castle','قصر الكنز'),concepto:tx('Fracción de un número y decimales','Fraction of a number and decimals','كسر من عدد والأعداد العشرية'),tema:'galaxia',emoji:'💎',retos:5,
     intro:tx('Solo falta una pieza. El dragón Avaro duerme sobre ella en su castillo, rodeado de monedas. Reparte el tesoro y derrótalo.','Only one shard is left. Greed the dragon sleeps on it in his castle, surrounded by coins. Share out the treasure and beat him.','بقا غير طرف واحد. التنين الطماع ناعس فوقو فالقصر ديالو، دايرين بيه الفلوس. قسم الكنز وغلبو.')}
  ]
};

/* ---------- misiones: 4 pruebas y un monstruo final por mazmorra ---------- */
const M = (n,h,tipos,total,bicho,jefe) => ({n:V(n),h:V(h),tipos,total,bicho,jefe});
const MUNDOS = [
 [
  M(tx('El puente roto','The broken bridge','القنطرة المكسورة'),tx('El trol Pedrusco se ha comido tablas del puente. Enciende justo las partes que dice la fracción para arreglarlo.','Boulder the troll has eaten planks from the bridge. Light up exactly the parts the fraction says to fix it.','الغول حجيرة كلا لواح من القنطرة. شعل غير الأجزاء اللي كيقول الكسر باش تصلحها.'),['pintar'],5,'troll'),
  M(tx('La puerta de las runas','The rune door','باب الرموز'),tx('Un guardián de piedra cierra la puerta. Solo se abre si escribes la fracción que está pintada.','A stone guard blocks the door. It only opens if you write the painted fraction.','حارس من الحجر ساد الباب. ما كيتحل حتى تكتب الكسر المصبوغ.'),['escribir'],5,'golem'),
  M(tx('El mercader duende','The goblin trader','التاجر القزم'),tx('El duende Monedas te vende una antorcha, pero solo habla en fracciones. Léelas bien para que no te engañe.','Penny the goblin sells you a torch, but he only speaks in fractions. Read them well so he cannot trick you.','القزم فلوس غادي يبيع ليك شعلة، ولكن كيهضر غير بالكسور. قراهم مزيان باش ما يغلطكش.'),['leer'],5,'duende'),
  M(tx('El río de lava','The lava river','واد اللافا'),tx('La serpiente Brasa vigila el río. Elige la roca cortada en partes iguales y enciende la fracción para cruzar.','Ember the snake guards the river. Choose the rock cut into equal parts and light the fraction to cross.','الحية جمرة كتعس الواد. ختار الحجرة المقسومة أجزاء متساوية وشعل الكسر باش تقطع.'),['partir'],4,'serpiente'),
  M(tx('¡Trocito, el ogro!','Chop the ogre!','الغول قطيطع!'),tx('¡Por fin, Trocito! Cada acierto le quita fuerza. Cada fallo te quita un corazón. Recupera el Cristal.','Chop at last! Each right answer weakens him. Each mistake costs you a heart. Get the Crystal back.','أخيرا قطيطع! كل جواب صحيح كينقص ليه القوة. كل غلطة كتنقص ليك قلب. رجع البلورة.'),['pintar','escribir','leer'],8,'ogro',true)
 ],[
  M(tx('El duelo de las arañas','The spider duel','مبارزة الرتيلات'),tx('La araña Tejedora reta a todo el que pasa. Mira las dos fracciones y elige el signo correcto.','Weaver the spider challenges everyone. Look at both fractions and choose the right sign.','الرتيلة النساجة كتحدى كل واحد داز. شوف جوج كسور وختار العلامة الصحيحة.'),['duelo'],5,'arana'),
  M(tx('La fruta más grande','The biggest fruit','أكبر فاكهة'),tx('El duende Bellota reparte fruta. Coge la fracción que te pida: la mayor o la menor.','Acorn the goblin hands out fruit. Take the fraction he asks for: the greatest or the smallest.','القزم بلوطة كيفرق الفاكهة. خد الكسر اللي طلب منك: الكبير ولا الصغير.'),['mayor'],5,'duende'),
  M(tx('Las piedras del arroyo','The stepping stones','حجر الساقية'),tx('Para cruzar el arroyo pisa las piedras en orden: de la fracción menor a la mayor.','To cross the stream, step on the stones in order: from the smallest fraction to the greatest.','باش تقطع الساقية عفس على الحجر بالترتيب: من الكسر الصغير حتى للكبير.'),['orden'],3,'serpiente'),
  M(tx('El árbol de la unidad','The tree of one whole','شجرة الوحدة'),tx('El búho pregunta: ¿esta fracción es menor que la unidad, igual o mayor? Mira bien los dibujos.','The owl asks: is this fraction less than one whole, equal or greater? Look at the pictures.','البومة كتسول: واش هاد الكسر صغر من الوحدة ولا قدها ولا كبر؟ شوف الرسوم مزيان.'),['unidad'],5,'buho'),
  M(tx('¡Colmillo, el lobo!','Fang the wolf!','الذيب نياب!'),tx('El lobo Colmillo salta del bosque. Compara sin equivocarte o te quitará los corazones.','Fang the wolf jumps out of the forest. Compare carefully or he will take your hearts.','الذيب نياب نقز من الغابة. قارن بلا ما تغلط ولا غادي ياخد ليك القلوب.'),['duelo','unidad','mayor','orden'],8,'lobo',true)
 ],[
  M(tx('Los guardianes gemelos','The twin guards','الحراس التوأم'),tx('Dos estatuas te enseñan dos fracciones. ¿Valen lo mismo?','Two statues show you two fractions. Are they worth the same?','جوج تماثيل كيوريوك جوج كسور. واش عندهم نفس القيمة؟'),['gemelas'],5,'golem'),
  M(tx('El mosaico mágico','The magic mosaic','الفسيفساء السحرية'),tx('Enciende en la segunda tira un trozo igual de grande que en la primera.','Light up on the second strip a piece just as big as on the first one.','شعل فالشريط الثاني طرف قد اللي فالأول.'),['gemela'],5,'fantasma'),
  M(tx('La balanza de oro','The golden scales','ميزان الذهب'),tx('La balanza solo se equilibra si completas la fracción equivalente. Multiplica arriba y abajo por el mismo número.','The scales only balance if you complete the equivalent fraction. Multiply top and bottom by the same number.','الميزان ما كيتعادل حتى تكمل الكسر المكافئ. ضرب الفوق والتحت فنفس العدد.'),['completar'],5,'duende'),
  M(tx('El pasadizo oscuro','The dark passage','الممر المظلم'),tx('Los murciélagos tapan la salida. Elige la fracción equivalente para espantarlos.','Bats block the way out. Choose the equivalent fraction to scare them off.','الخفافيش سادين المخرج. ختار الكسر المكافئ باش تهربهم.'),['elegir'],5,'murcielago'),
  M(tx('¡Vendas, la momia!','Wraps the mummy!','المومياء فاصمة!'),tx('La momia Vendas despierta. Solo las fracciones gemelas pueden vencerla.','Wraps the mummy wakes up. Only twin fractions can beat her.','المومياء فاصمة فاقت. غير الكسور التوأم اللي تقدر تغلبها.'),['gemelas','completar','elegir'],8,'momia',true)
 ],[
  M(tx('La escalera helada','The frozen stairs','الدروج المجمدة'),tx('Cada escalón es una suma. Las partes se suman arriba y el número de abajo no cambia.','Each step is an addition. Add the top numbers; the bottom number stays the same.','كل درجة هي جمع. كنجمعو اللي الفوق واللي التحت ما كيتبدلش.'),['suma'],5,'fantasma'),
  M(tx('El bloque que se derrite','The melting block','التلجة اللي كتدوب'),tx('El hielo se derrite. Resta las partes que desaparecen.','The ice is melting. Subtract the parts that disappear.','التلج كيدوب. طرح الأجزاء اللي مشات.'),['resta'],5,'golem'),
  M(tx('El puente de cristal','The crystal bridge','قنطرة الكريستال'),tx('Al puente le faltan trozos. Averigua cuánto falta para completar la unidad.','The bridge has pieces missing. Find out how much is needed to make one whole.','القنطرة ناقصين منها طراف. عرف شحال خاص باش تكمل الوحدة.'),['falta'],5,'troll'),
  M(tx('La cena del explorador','The explorer\'s supper','عشا المستكشف'),tx('En la torre hay que repartir la comida. Lee cada problema y piensa: ¿sumas o restas?','Food must be shared in the tower. Read each problem and think: add or subtract?','فالبرج خاصنا نقسمو الماكلة. قرا كل مسألة وفكر: تجمع ولا تطرح؟'),['problema'],4,'murcielago'),
  M(tx('¡Carámbano, el yeti!','Icicle the yeti!','اليتي تلجان!'),tx('El yeti Carámbano ruge en la cima. Suma y resta sin fallar.','Icicle the yeti roars at the top. Add and subtract without mistakes.','اليتي تلجان كيزهر فالقمة. جمع وطرح بلا ما تغلط.'),['suma','resta','falta','problema'],8,'yeti',true)
 ],[
  M(tx('Los cofres de monedas','The coin chests','صنادق الفلوس'),tx('Las monedas están repartidas en grupos iguales. Calcula la fracción del tesoro.','The coins are shared into equal groups. Work out the fraction of the treasure.','الفلوس مقسومين مجموعات متساوية. حسب الكسر من الكنز.'),['grupos'],5,'duende'),
  M(tx('El guardia de la puerta','The gate guard','عساس الباب'),tx('Sin dibujos: divide entre el número de abajo y multiplica por el de arriba.','No pictures now: divide by the bottom number and multiply by the top one.','بلا رسوم: قسم على العدد اللي التحت وضرب فالعدد اللي الفوق.'),['denum'],5,'golem'),
  M(tx('El espejo decimal','The decimal mirror','مراية الأعداد العشرية'),tx('El espejo convierte fracciones de diez o de cien en números decimales.','The mirror turns tenths and hundredths into decimal numbers.','المراية كتحول كسور العشرة والمية لأعداد عشرية.'),['decimal'],5,'fantasma'),
  M(tx('La biblioteca secreta','The secret library','المكتبة السرية'),tx('Ahora al revés: busca la fracción decimal que vale lo mismo que el número.','Now the other way round: find the decimal fraction worth the same as the number.','دابا بالعكس: قلب على الكسر العشري اللي قد العدد.'),['alreves'],5,'buho'),
  M(tx('¡Avaro, el dragón!','Greed the dragon!','التنين الطماع!'),tx('El dragón Avaro abre los ojos. Es la última batalla: recupera el Cristal entero.','Greed the dragon opens his eyes. This is the last battle: get the whole Crystal back.','التنين الطماع حل عينيه. هادي آخر معركة: رجع البلورة كاملة.'),['grupos','denum','decimal','alreves'],8,'dragon',true)
 ]
];
const mision = g => MUNDOS[g.n-1][g.idx];

/* ---------- lectura de fracciones ---------- */
const NUM_ES=['','un','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once'];
const DEN_ES={2:'medio',3:'tercio',4:'cuarto',5:'quinto',6:'sexto',7:'séptimo',8:'octavo',9:'noveno',10:'décimo',11:'onceavo',12:'doceavo'};
const NUM_EN=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven'];
const DEN_EN={2:'half',3:'third',4:'quarter',5:'fifth',6:'sixth',7:'seventh',8:'eighth',9:'ninth',10:'tenth',11:'eleventh',12:'twelfth'};
const NUM_AR=['','','','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة'];
const UNO_AR={2:'نصف',3:'ثلث',4:'ربع',5:'خمس',6:'سدس',7:'سبع',8:'ثمن',9:'تسع',10:'عشر'};
const DOS_AR={3:'ثلثان',4:'ربعان',5:'خمسان',6:'سدسان',7:'سبعان',8:'ثمنان',9:'تسعان',10:'عشران'};
const VAR_AR={2:'أنصاف',3:'أثلاث',4:'أرباع',5:'أخماس',6:'أسداس',7:'أسباع',8:'أثمان',9:'أتساع',10:'أعشار'};
function palabras(n,d){
  return { es:NUM_ES[n]+' '+DEN_ES[d]+(n>1?'s':''), en:NUM_EN[n]+' '+(n>1?(d===2?'halves':DEN_EN[d]+'s'):DEN_EN[d]),
    ar:d>10||n>9?n+' على '+d : n===1?UNO_AR[d] : n===2?(DOS_AR[d]||n+' على '+d) : NUM_AR[n]+' '+VAR_AR[d] };
}
const fr = (n,d) => `<span class="frac" role="img" aria-label="${n}/${d}"><b>${n}</b><b>${d}</b></span>`;

/* ---------- figuras ---------- */
function figura(d,on,tipo,pulsable){
  const acc = i => pulsable?` data-acc="trozo" data-v="${i}" role="button" aria-label="${i+1}" aria-pressed="${on.includes(i)}"`:'';
  const cl = i => 'pz'+(on.includes(i)?' on':'');
  if(tipo==='pizza'){
    let h=''; const P=a=>[(100+92*Math.cos(a)).toFixed(2),(100+92*Math.sin(a)).toFixed(2)];
    for(let i=0;i<d;i++){ const a=i/d*2*Math.PI-Math.PI/2,b=(i+1)/d*2*Math.PI-Math.PI/2;
      h+=`<path class="${cl(i)}"${acc(i)} d="M100 100L${P(a)}A92 92 0 ${d===1?1:0} 1 ${P(b)}Z"/>`; }
    return `<svg class="figura" viewBox="0 0 200 200">${h}</svg>`;
  }
  const c=d>6?Math.ceil(d/2):d, f=d>6&&d%2===0?2:1, cols=f===2?c:d, w=360/cols; let h='';
  for(let i=0;i<d;i++) h+=`<rect class="${cl(i)}"${acc(i)} x="${4+(i%cols)*w}" y="${4+Math.floor(i/cols)*62}" width="${w}" height="62"/>`;
  return `<svg class="figura barra-f" viewBox="0 0 368 ${8+62*f}">${h}</svg>`;
}
function barraCortes(anchos){ let x=4,h=''; for(const a of anchos){ h+=`<rect class="pz" x="${x}" y="4" width="${a}" height="44"/>`; x+=a; } return `<svg viewBox="0 0 368 52" aria-hidden="true">${h}</svg>`; }

const ojos=(x1,x2,y,c='#2b1a0a')=>`<circle cx="${x1}" cy="${y}" r="7" fill="#fff"/><circle cx="${x2}" cy="${y}" r="7" fill="#fff"/><circle cx="${x1-2}" cy="${y+1}" r="3.5" fill="${c}"/><circle cx="${x2-2}" cy="${y+1}" r="3.5" fill="${c}"/>`;
const BICHOS={
 troll:`<ellipse cx="320" cy="112" rx="48" ry="44" fill="#8d97ad"/><circle cx="320" cy="68" r="32" fill="#a3adc2"/><path d="M294 44l-8-22 22 12zM346 44l8-22-22 12z" fill="#6d768c"/>${ojos(309,331,64)}<path d="M304 86q16 8 32 0l-4 10-6-6-6 8-6-8-6 6z" fill="#fff"/><ellipse cx="270" cy="124" rx="14" ry="22" fill="#8d97ad"/><ellipse cx="370" cy="124" rx="14" ry="22" fill="#8d97ad"/>`,
 golem:`<path d="M270 160V60q50-52 100 0v100z" fill="#6b5b8a" stroke="#3d2f5c" stroke-width="6"/><path d="M320 24v136" stroke="#3d2f5c" stroke-width="4"/>${ojos(302,338,76,'#0ff')}<path d="M296 108h48" stroke="#7df9ff" stroke-width="6" stroke-linecap="round"/><g fill="#7df9ff"><path d="M290 126l8 12-8 12-8-12zM350 126l8 12-8 12-8-12z"/></g>`,
 duende:`<path d="M296 160l8-60h32l8 60z" fill="#8b4a9e"/><circle cx="320" cy="78" r="30" fill="#7ed957"/><path d="M292 72l-30-18 24 34zM348 72l30-18-24 34z" fill="#7ed957"/><path d="M290 58q30-44 60 0z" fill="#d7263d"/>${ojos(309,331,76)}<path d="M306 94q14 12 28 0" stroke="#1f5c16" stroke-width="4" fill="none"/><circle cx="360" cy="130" r="18" fill="#ffd23f" stroke="#b7791f" stroke-width="4"/><circle cx="268" cy="146" r="12" fill="#ffd23f" stroke="#b7791f" stroke-width="3"/>`,
 serpiente:`<path d="M262 160q10-40 50-30t46-24q8-30-24-40" fill="none" stroke="#e8481c" stroke-width="30" stroke-linecap="round"/><path d="M262 160q10-40 50-30t46-24q8-30-24-40" fill="none" stroke="#ffb02e" stroke-width="8" stroke-dasharray="6 16" stroke-linecap="round"/><ellipse cx="322" cy="60" rx="34" ry="26" fill="#ff5a2f"/>${ojos(308,330,52,'#600')}<path d="M290 70l-22 6 12 2-8 10 22-12z" fill="#ff2d55"/>`,
 ogro:`<path d="M262 162q0-78 58-78t58 78z" fill="#4f9e6a"/><circle cx="320" cy="64" r="44" fill="#66bd80"/><path d="M286 36l-20-30 36 16zM354 36l20-30-36 16z" fill="#fff0c2"/>${ojos(305,335,56,'#900')}<path d="M294 40l24 10M346 40l-24 10" stroke="#1d4a2c" stroke-width="6" stroke-linecap="round"/><path d="M296 84q24 14 48 0" stroke="#1d4a2c" stroke-width="7" fill="none"/><path d="M304 88l5-14 6 16zM336 88l-5-14-6 16z" fill="#fff"/><rect x="268" y="118" width="104" height="14" fill="#6b3f1d"/><path d="M320 108l18 18-18 20-18-20z" fill="#7df9ff" stroke="#fff" stroke-width="3"/>`
};

Object.assign(BICHOS,{
 arana:`<g stroke="#2a1b3d" stroke-width="7" fill="none" stroke-linecap="round"><path d="M290 110l-30-26-10 30M290 124l-34-4-6 34M350 110l30-26 10 30M350 124l34-4 6 34"/></g><path d="M320 0v60" stroke="#cfd3ff" stroke-width="2"/><ellipse cx="320" cy="112" rx="44" ry="40" fill="#6b3fa0"/><circle cx="320" cy="78" r="28" fill="#7d4bb8"/>${ojos(309,331,74,'#900')}<path d="M308 92l4 12M332 92l-4 12" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M320 100l12 14-12 14-12-14z" fill="#ffd23f"/>`,
 buho:`<ellipse cx="320" cy="108" rx="44" ry="52" fill="#9b6a3c"/><path d="M282 70l-6-30 30 16zM358 70l6-30-30 16z" fill="#7b4f28"/><circle cx="302" cy="84" r="18" fill="#ffe9a8"/><circle cx="338" cy="84" r="18" fill="#ffe9a8"/><circle cx="302" cy="84" r="7" fill="#2b1a0a"/><circle cx="338" cy="84" r="7" fill="#2b1a0a"/><path d="M312 98h16l-8 14z" fill="#ff9f1a"/><ellipse cx="320" cy="134" rx="24" ry="20" fill="#d9b483"/>`,
 lobo:`<path d="M262 162q4-60 58-64t58 64z" fill="#64708a"/><path d="M282 74l-4-52 30 30zM358 74l4-52-30 30z" fill="#4a5470"/><path d="M274 66q46-36 92 0l-20 40-26 22-26-22z" fill="#7b87a3"/>${ojos(302,338,72,'#a00')}<path d="M308 104h24l-12 10z" fill="#222"/><path d="M298 114q22 20 44 0z" fill="#7a1020"/><path d="M304 115l4 11 5-10zM336 115l-4 11-5-10z" fill="#fff"/>`,
 fantasma:`<path d="M276 158V80q0-44 44-44t44 44v78l-15-14-14 14-15-14-15 14-14-14z" fill="#e8f0ff" opacity=".94"/>${ojos(307,333,78,'#336')}<ellipse cx="320" cy="108" rx="9" ry="13" fill="#3b4670"/>`,
 murcielago:`<path d="M300 90q-40-44-68-8 18-2 22 16 16-10 22 10 14-8 24 4zM340 90q40-44 68-8-18-2-22 16-16-10-22 10-14-8-24 4z" fill="#4b2d6b"/><ellipse cx="320" cy="96" rx="28" ry="32" fill="#5c3a80"/><path d="M298 74l-4-26 20 16zM342 74l4-26-20 16z" fill="#5c3a80"/>${ojos(309,331,90,'#900')}<path d="M310 112l4 10 4-9 4 0 4 9 4-10z" fill="#fff"/>`,
 momia:`<path d="M284 162V92h72v70z" fill="#d8cfb4"/><circle cx="320" cy="66" r="36" fill="#e6dec6"/><g stroke="#a89c7a" stroke-width="4"><path d="M288 46l64 10M284 70l70 6M290 88l62-6M284 106l72 10M284 130l72-8M284 144l72 8"/></g><rect x="294" y="54" width="52" height="16" rx="8" fill="#2b1a0a"/><circle cx="308" cy="62" r="5" fill="#7df9ff"/><circle cx="332" cy="62" r="5" fill="#7df9ff"/><path d="M284 100l-30 12M356 100l-24 26" stroke="#d8cfb4" stroke-width="13" stroke-linecap="round"/>`,
 yeti:`<ellipse cx="320" cy="112" rx="54" ry="50" fill="#eef6ff"/><circle cx="320" cy="62" r="36" fill="#f7fbff"/><ellipse cx="320" cy="68" rx="24" ry="24" fill="#8fc4ea"/>${ojos(311,329,60)}<path d="M304 78q16 16 32 0z" fill="#27435e"/><path d="M308 79l4 7 4-6zM332 79l-4 7-4-6z" fill="#fff"/><path d="M292 32l-10-22 24 14zM348 32l10-22-24 14z" fill="#8fc4ea"/><ellipse cx="260" cy="120" rx="16" ry="30" fill="#e2eefb"/><ellipse cx="380" cy="120" rx="16" ry="30" fill="#e2eefb"/>`,
 dragon:`<path d="M300 96q-56-66-72-14 22-8 28 12 18-10 24 14z" fill="#8e1f3f"/><path d="M284 162q-2-66 44-72t50 72z" fill="#c92a4b"/><path d="M308 162q0-44 20-48t22 48z" fill="#ffc857"/><path d="M292 56q30-40 68-10l26 24q4 18-18 20l-54 6q-26-6-22-40z" fill="#e0355a"/><path d="M306 34l-4-28 22 22zM344 32l14-24 4 30z" fill="#ffe3a3"/>${ojos(322,346,54,'#600')}<circle cx="374" cy="74" r="3" fill="#400"/><path d="M340 90l5 10 6-11 6 9 5-10z" fill="#fff"/><g fill="#ffd23f" stroke="#b7791f" stroke-width="2"><circle cx="270" cy="154" r="9"/><circle cx="286" cy="160" r="9"/><circle cx="386" cy="156" r="9"/></g>`
});
const CUEVAS=[['#241a4a','#150f30','#4a3a2c'],['#14432f','#0a2a1d','#5a4527'],['#6b4a1f','#4a3012','#a8814a'],['#1f4a73','#123252','#cfe6fb'],['#2b1650','#170a33','#5b4a86']];
function escena(n,bicho,clase){
  const [f1,f2,suelo]=CUEVAS[n-1], lava=bicho==='serpiente'&&n===1, puente=bicho==='troll';
  return `<div class="escena ${clase||''}"><svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <rect width="400" height="170" fill="${f1}"/><path d="M0 0h400v30l-24 22-20-30-30 40-26-44-34 26-30-24-40 32-28-28-36 36-26-40-30 28-26-22-28 34L0 26z" fill="${f2}"/>
  <g>${[[120,70],[222,58]].map(([x,y])=>`<rect x="${x-3}" y="${y}" width="6" height="24" fill="#7a4321"/><path d="M${x} ${y-22}q14 16 0 26q-14-10 0-26z" fill="#ffb02e"/><circle cx="${x}" cy="${y-6}" r="24" fill="#ffb02e" opacity=".14"/>`).join('')}</g>
  <path d="M0 150h400v20H0z" fill="${lava?'#ff6a1f':suelo}"/>${puente?'<g fill="#a86b32">'+[0,1,2,3,5,6,8].map(i=>`<rect x="${90+i*20}" y="148" width="17" height="10"/>`).join('')+'</g>':''}
  <image class="yo" href="${HEROE}" x="14" y="62" width="96" height="96"/>
  <path class="rayo" d="M100 100l26 4-10 6 22 6-40 2z" fill="#7df9ff"/>
  <g class="bicho">${BICHOS[bicho]}</g></svg></div>`;
}

/* tira de una sola fila: para comparar y ver equivalencias (todas miden lo mismo) */
function tira(d,on,extra){ const w=360/d; let h='';
  for(let i=0;i<d;i++) h+=`<rect class="pz${on.includes(i)?' on':''}${extra&&extra.q&&extra.q.includes(i)?' quita':''}${extra&&extra.o&&extra.o.includes(i)?' on2':''}"${extra&&extra.toca?` data-acc="trozo" data-v="${i}" role="button" aria-label="${i+1}" aria-pressed="${on.includes(i)}"`:''} x="${4+i*w}" y="4" width="${w}" height="54"/>`;
  return `<svg class="figura tira" viewBox="0 0 368 62">${h}</svg>`;
}
const rango=(a,b)=>[...Array(Math.max(0,b-a)).keys()].map(i=>a+i);

/* ---------- ayuda ---------- */
function teoria(n){
  const t=o=>esc(T(o)), p=(es,en,ar)=>`<p>${t(tx(es,en,ar))}</p>`, h=(es,en,ar)=>`<h4>${t(tx(es,en,ar))}</h4>`, ej=x=>`<p class="ej" dir="ltr">${x}</p>`;
  if(n===1) return p('Una fracción son partes de una unidad. La unidad se corta en partes IGUALES.','A fraction is parts of a whole. The whole is cut into EQUAL parts.','الكسر هو أجزاء من الوحدة. الوحدة كتقسم أجزاء متساوية.')+figura(8,[0,1,2],'pizza')+ej(fr(3,8))+
    p('3 es el numerador: las partes que coges. 8 es el denominador: las partes iguales en total.','3 is the numerator: the parts you take. 8 is the denominator: all the equal parts.','3 هو البسط: الأجزاء اللي خديتي. 8 هو المقام: جميع الأجزاء المتساوية.')+
    h('¿Cómo se lee?','How do you read it?','كيفاش كنقراوها؟')+p('Primero el número de arriba. Después, según el de abajo:','First the top number. Then, for the bottom one:','أولا العدد اللي الفوق، ومن بعد اللي التحت:')+
    `<table class="hof-t">${rango(2,13).map(d=>`<tr><td dir="ltr"><b>${d}</b></td><td>${esc(palabras(1,d)[L])}</td></tr>`).join('')}</table>`+p('Ejemplo: 3/8 se lee «tres octavos».','Example: 3/8 is “three eighths”.','مثال: 3/8 كتقرا «ثلاثة أثمان».');
  if(n===2) return p('Si tienen el mismo denominador, es mayor la que tiene el numerador mayor.','With the same denominator, the one with the greater numerator is greater.','إلا كان عندهم نفس المقام، الكبير هو اللي عندو البسط كبر.')+tira(5,[0,1,2])+tira(5,[0])+ej(`${fr(3,5)} &gt; ${fr(1,5)}`)+
    p('El pico abierto del signo mira a la fracción mayor.','The open side of the sign faces the greater fraction.','الجهة المحلولة ديال العلامة كتشوف فالكسر الكبير.')+h('La unidad','One whole','الوحدة')+
    p('Numerador menor que denominador: menor que 1.','Numerator less than denominator: less than 1.','البسط صغر من المقام: الكسر صغر من 1.')+ej(`${fr(3,4)} &lt; 1`)+
    p('Numerador igual que denominador: igual a 1.','Numerator equal to denominator: equal to 1.','البسط قد المقام: الكسر كيساوي 1.')+ej(`${fr(4,4)} = 1`)+
    p('Numerador mayor que denominador: mayor que 1.','Numerator greater than denominator: greater than 1.','البسط كبر من المقام: الكسر كبر من 1.')+ej(`${fr(5,4)} &gt; 1`);
  if(n===3) return p('Dos fracciones son equivalentes si representan la misma parte de la unidad.','Two fractions are equivalent if they show the same part of the whole.','جوج كسور متكافئين إلا كانو كيمثلو نفس الجزء من الوحدة.')+tira(2,[0])+tira(4,[0,1])+ej(`${fr(1,2)} = ${fr(2,4)}`)+
    p('Para conseguir una, multiplica el numerador y el denominador por el mismo número.','To get one, multiply numerator and denominator by the same number.','باش تلقى واحد، ضرب البسط والمقام فنفس العدد.')+ej(`${fr(2,3)} <small>×4</small> = ${fr(8,12)}`)+
    p('Ojo: sumar el mismo número NO sirve.','Careful: adding the same number does NOT work.','رد بالك: زيادة نفس العدد ما كتنفعش.');
  if(n===4) return p('Con el mismo denominador: se suman o restan los numeradores. El denominador NO cambia.','With the same denominator: add or subtract the numerators. The denominator does NOT change.','مع نفس المقام: كنجمعو ولا كنطرحو البسط. المقام ما كيتبدلش.')+tira(7,[0,1],{o:[2,3,4]})+ej(`${fr(2,7)} + ${fr(3,7)} = ${fr(5,7)}`)+ej(`${fr(5,7)} − ${fr(3,7)} = ${fr(2,7)}`)+
    h('La unidad entera','The whole','الوحدة كاملة')+p('La unidad es una fracción con el numerador igual que el denominador. Sirve para saber cuánto falta.','One whole is a fraction with the same numerator and denominator. It helps you find what is missing.','الوحدة هي كسر البسط ديالو قد المقام. كتعاونك تعرف شحال خاص.')+ej(`${fr(7,7)} − ${fr(3,7)} = ${fr(4,7)}`);
  return h('Fracción de un número','Fraction of a number','كسر من عدد')+p('Divide el número entre el denominador y multiplica por el numerador.','Divide the number by the denominator and multiply by the numerator.','قسم العدد على المقام وضرب فالبسط.')+
    ej(`${fr(2,3)} × 12`)+ej('12 : 3 = 4')+ej('4 × 2 = 8')+h('Fracciones decimales','Decimal fractions','الكسور العشرية')+p('Tienen 10, 100… abajo. Con 10 hay una cifra después de la coma; con 100, dos.','They have 10, 100… below. With 10 there is one digit after the point; with 100, two.','فالتحت عندهم 10 ولا 100. مع 10 كاين رقم واحد من بعد الفاصلة، ومع 100 جوج.')+
    ej(`${fr(3,10)} = ${dec(3,10)}`)+ej(`${fr(3,100)} = ${dec(3,100)}`)+ej(`${fr(45,100)} = ${dec(45,100)}`);
}
function ayuda(n){ ventana({titulo:esc(T(tx('Libro mágico','Magic book','كتاب السحر'))),html:`<div class="teoria" dir="${L==='ar'?'rtl':'ltr'}">${teoria(n)}</div>`}); }

/* ---------- preguntas ---------- */
const azar=n=>Math.floor(Math.random()*n);
const dec=(n,d)=>{ const s=(n/d).toFixed(d===10?1:d===100?2:3); return L==='en'?s:s.replace('.',','); };
/* cuatro opciones distintas; la buena es la primera antes de barajar */
function cuatro(lista,clave){ const o=[]; for(const c of lista){ if(o.length<4&&!o.some(x=>clave(x)===clave(c))) o.push(c); } return barajar(o); }
function crea(tipo,usados){
  let q,k,v=0;
  do{ q=nuevaQ(tipo); k=tipo+[q.n,q.d,q.a1,q.b1,q.k,q.nums].join(); }while(usados.includes(k)&&++v<30);
  usados.push(k); return q;
}
function nuevaQ(tipo){
  const q={tipo,forma:azar(2)?'pizza':'barra'};
  if(['pintar','escribir','leer','partir'].includes(tipo)){ q.d=tipo==='leer'?2+azar(11):tipo==='partir'?2+azar(5):2+azar(7); q.n=1+azar(q.d-1); }
  if(tipo==='pintar'||tipo==='partir') q.on=[];
  if(tipo==='escribir'){ q.a=1; q.b=1; q.pint=barajar(rango(0,q.d)).slice(0,q.n); }
  if(tipo==='partir'){
    q.forma='barra'; q.paso=0; const igual=Array(q.d).fill(360/q.d);
    const desigual=mal=>{ const p=[...Array(q.d)].map((_,i)=>1+((i+mal)%2)*(1.2+mal*.3)); const s=p.reduce((x,y)=>x+y); return p.map(v=>v/s*360); };
    q.rocas=barajar([{ok:1,a:igual},{a:desigual(0)},{a:desigual(1)}]);
  }
  if(tipo==='leer'){
    const {n,d}=q; q.alReves=!!azar(2);
    q.o=cuatro([[n,d],...barajar([[d-n||n+1,d],[n,d+1],[n+1,d],[n,d-1],[d,n],[n+1,d+1],[n+2,d+2],[n,d+2],[n-1,d],[n-1,d-1],[n,d-2]]).filter(([a,b])=>a>=1&&a<=11&&b>=2&&b<=12)],x=>x.join());
  }
  if(tipo==='duelo'){ q.d=3+azar(7); q.a1=1+azar(q.d); q.b1=azar(6)?1+(q.a1-1+1+azar(q.d-1))%q.d:q.a1; q.dib=!azar(3)||q.d<7; }
  if(tipo==='mayor'){ q.d=5+azar(8); q.nums=barajar(rango(1,q.d+1)).slice(0,4); q.max=!!azar(2); }
  if(tipo==='orden'){ q.d=5+azar(8); q.nums=barajar(rango(1,q.d+1)).slice(0,4); q.hechos=[]; }
  if(tipo==='unidad'){ q.d=2+azar(5); const c=azar(3); q.n=c===0?1+azar(q.d-1):c===1?q.d:q.d+1+azar(q.d); }
  if(tipo==='gemelas'){ q.d=2+azar(3); q.n=1+azar(q.d-1); q.k=2+azar(q.d<4?3:2); q.si=!!azar(2); q.m=q.n*q.k+(q.si?0:(q.n*q.k>1&&azar(2)?-1:1)); }
  if(tipo==='gemela'){ q.d=2+azar(5); q.n=1+azar(q.d-1); q.k=q.d<5?2+azar(12/q.d-1|0):2; q.on=[]; }
  if(tipo==='completar'){ q.d=2+azar(4); q.n=1+azar(q.d-1); q.k=2+azar(q.d<5?2:1); q.hueco=azar(3)?'num':'den'; q.a=0; }
  if(tipo==='elegir'){ q.d=2+azar(5); q.n=1+azar(q.d-1); q.k=2+azar(3); const {n,d,k}=q;
    q.o=cuatro([[n*k,d*k],...barajar([[n+k,d+k],[n*k,d],[n,d*k],[n*k+1,d*k],[n*k,d*k+1],[d,n]]).filter(([a,b])=>a*d!==b*n)],x=>x.join()); }
  if(tipo==='suma'){ q.d=3+azar(10); q.a1=1+azar(q.d-2); q.b1=1+azar(q.d-q.a1); q.a=1; q.b=1; }
  if(tipo==='resta'){ q.d=3+azar(10); q.a1=2+azar(q.d-1); q.b1=1+azar(q.a1-1); q.a=1; q.b=1; }
  if(tipo==='falta'){ q.d=3+azar(10); q.a1=1+azar(q.d-1); q.a=0; }
  if(tipo==='problema'){ q.caso=azar(4); q.d=4+azar(6);
    if(q.caso<2){ q.a1=1+azar(q.d-2); q.b1=1+azar(q.d-q.a1); } else { q.a1=2+azar(q.d-1); q.b1=1+azar(q.a1-1); } q.a=1; q.b=1; }
  if(tipo==='grupos'||tipo==='denum'){ q.d=tipo==='grupos'?2+azar(4):2+azar(9); q.k=tipo==='grupos'?2+azar(4):2+azar(8); q.n=1+azar(q.d-1); const r=q.n*q.k, tot=q.d*q.k;
    q.o=cuatro([r,...barajar([q.k,tot-r,r+q.k,r+1,r-1,q.n*q.d,r+q.d,r+2]).filter(x=>x>0)],x=>x); }
  if(tipo==='decimal'||tipo==='alreves'){ q.d=azar(2)?10:100; q.n=q.d===10?1+azar(9):azar(3)?1+azar(99):1+azar(9);
    const {n,d}=q, val=(a,b)=>Math.round(a/b*1000);
    q.o=tipo==='decimal'?cuatro([[n,d],[n,d===10?100:10],[n,1000],[n*10,d],[n+1,d],[n*100,d]],x=>val(...x))
      :cuatro([[n,d],[n,d===10?100:10],[n,1000],[n+1,d],[n*10,d],[n+2,d]],x=>val(...x)); }
  return q;
}
/* problemas de la torre: 0-1 suman, 2-3 restan */
const PROBLEMA=[
  (a,b)=>tx(`Ana se come ${a} de una pizza y Leo ${b}. ¿Cuánto comen entre los dos?`,`Ana eats ${a} of a pizza and Leo ${b}. How much do they eat altogether?`,`آنا كلات ${a} من بيتزا وليو ${b}. شحال كلاو بجوج؟`),
  (a,b)=>tx(`Por la mañana subes ${a} de la torre y por la tarde ${b}. ¿Cuánto has subido?`,`In the morning you climb ${a} of the tower and in the afternoon ${b}. How far have you climbed?`,`فالصباح طلعتي ${a} من البرج وفالعشية ${b}. شحال طلعتي؟`),
  (a,b)=>tx(`Quedan ${a} de una tarta y te comes ${b}. ¿Cuánto queda?`,`There is ${a} of a cake left and you eat ${b}. How much is left?`,`بقا ${a} من الحلوى وكليتي ${b}. شحال بقا؟`),
  (a,b)=>tx(`Tu cantimplora tiene ${a} de agua y bebes ${b}. ¿Cuánto queda?`,`Your bottle has ${a} of water and you drink ${b}. How much is left?`,`القرعة ديالك فيها ${a} د الما وشربتي ${b}. شحال بقا؟`)
];
/* los dos números que hay que escribir (null = ese no se pide) */
function solucion(q){
  if(q.tipo==='escribir') return {a:q.n,b:q.d};
  if(q.tipo==='suma') return {a:q.a1+q.b1,b:q.d};
  if(q.tipo==='resta') return {a:q.a1-q.b1,b:q.d};
  if(q.tipo==='problema') return {a:q.caso<2?q.a1+q.b1:q.a1-q.b1,b:q.d};
  if(q.tipo==='falta') return {a:q.d-q.a1};
  if(q.tipo==='completar') return {a:q.hueco==='num'?q.n*q.k:q.d*q.k};
  return null;
}
const signo=(a,b)=>a<b?'<':a>b?'>':'=';
/* preguntas de elegir: opciones como {h: botón, ok, pista} */
function opciones(q){
  const t=o=>esc(T(o));
  if(q.tipo==='duelo') return ['<','=','>'].map(s=>({h:`<b class="signo" dir="ltr">${esc(s)}</b>`,ok:s===signo(q.a1,q.b1),pista:tx('Mira los numeradores: ¿cuál es mayor?','Look at the numerators: which is greater?','شوف البسط: شمن واحد كبر؟')}));
  if(q.tipo==='mayor'){ const bueno=(q.max?Math.max:Math.min)(...q.nums); return q.nums.map(n=>({h:fr(n,q.d),ok:n===bueno,pista:tx('Mismo denominador: compara los numeradores.','Same denominator: compare the numerators.','نفس المقام: قارن البسط.')})); }
  if(q.tipo==='unidad'){ const s=signo(q.n,q.d); return [['<',tx('Menor que 1','Less than 1','صغر من 1')],['=',tx('Igual a 1','Equal to 1','كيساوي 1')],['>',tx('Mayor que 1','Greater than 1','كبر من 1')]].map(([x,l])=>({h:t(l),ok:x===s,pista:tx('Compara el numerador con el denominador.','Compare the numerator with the denominator.','قارن البسط مع المقام.')})); }
  if(q.tipo==='gemelas') return [[true,tx('Sí','Yes','إيه')],[false,tx('No','No','لا')]].map(([x,l])=>({h:t(l),ok:x===q.si,pista:tx('Mira las tiras: ¿lo naranja mide lo mismo?','Look at the strips: is the orange part the same length?','شوف الشرايط: واش الجزء البرتقالي قد قد؟')}));
  if(q.tipo==='elegir') return q.o.map(([a,b])=>({h:fr(a,b),ok:a*q.d===b*q.n,pista:tx('Multiplica arriba y abajo por el mismo número.','Multiply top and bottom by the same number.','ضرب الفوق والتحت فنفس العدد.')}));
  if(q.tipo==='grupos'||q.tipo==='denum') return q.o.map(x=>({h:`<b dir="ltr">${x}</b>`,ok:x===q.n*q.k,pista:tx(`Primero ${q.d*q.k} : ${q.d}. Después multiplica por ${q.n}.`,`First ${q.d*q.k} ÷ ${q.d}. Then multiply by ${q.n}.`,`أولا ${q.d*q.k} : ${q.d}. من بعد ضرب ف ${q.n}.`)}));
  const pista=tx('Con 10, una cifra tras la coma. Con 100, dos.','With 10, one digit after the point. With 100, two.','مع 10 رقم واحد من بعد الفاصلة. مع 100 جوج.');
  if(q.tipo==='decimal') return q.o.map(([a,b])=>({h:`<b dir="ltr">${dec(a,b)}</b>`,ok:a===q.n&&b===q.d,pista}));
  if(q.tipo==='alreves') return q.o.map(([a,b])=>({h:fr(a,b),ok:a===q.n&&b===q.d,pista}));
  if(q.tipo==='leer') return q.o.map(([a,b])=>({h:q.alReves?fr(a,b):t(palabras(a,b)),ok:a===q.n&&b===q.d,pista:tx(`Esa es ${a}/${b}, «${palabras(a,b).es}».`,`That one is ${a}/${b}, “${palabras(a,b).en}”.`,`هادي ${a}/${b}، «${palabras(a,b).ar}».`)}));
}
function enunciado(q){
  const t=o=>esc(T(o)), tit=h=>`<p class="reto-t">${h}</p>`;
  if(q.tipo==='leer') return q.alReves?tit(`«${t(palabras(q.n,q.d))}»`):`<p class="reto-t grandote">${fr(q.n,q.d)}</p>`;
  if(q.tipo==='duelo') return (q.dib?tira(q.d,rango(0,q.a1))+tira(q.d,rango(0,q.b1)):'')+`<p class="reto-t grandote" dir="ltr">${fr(q.a1,q.d)} <span class="hueco">?</span> ${fr(q.b1,q.d)}</p>`;
  if(q.tipo==='mayor') return tit(t(q.max?tx('Toca la fracción MAYOR','Tap the GREATEST fraction','ورك على الكسر الكبير'):tx('Toca la fracción MENOR','Tap the SMALLEST fraction','ورك على الكسر الصغير')));
  if(q.tipo==='unidad') return `<p class="reto-t grandote">${fr(q.n,q.d)}</p>`+tira(q.d,rango(0,Math.min(q.n,q.d)))+tira(q.d,rango(0,Math.max(0,q.n-q.d)));
  if(q.tipo==='gemelas') return tira(q.d,rango(0,q.n))+tira(q.d*q.k,rango(0,q.m))+`<p class="reto-t" dir="ltr">${fr(q.n,q.d)} = ${fr(q.m,q.d*q.k)} <span>?</span></p>`;
  if(q.tipo==='elegir') return tit(`${t(tx('¿Cuál es equivalente a','Which is equivalent to','شمن كسر مكافئ ل'))} ${fr(q.n,q.d)}?`)+tira(q.d,rango(0,q.n));
  if(q.tipo==='grupos') return tit(`${fr(q.n,q.d)} ${t(tx('de','of','من'))} ${q.d*q.k} ${t(tx('monedas','coins','فلوس'))}`)+`<div class="cofres" dir="ltr">${rango(0,q.d).map(()=>`<span>${'<i></i>'.repeat(q.k)}</span>`).join('')}</div>`;
  if(q.tipo==='denum') return tit(`<span class="grandote">${fr(q.n,q.d)} ${t(tx('de','of','من'))} ${q.d*q.k}</span>`);
  if(q.tipo==='decimal') return `<p class="reto-t grandote" dir="ltr">${fr(q.n,q.d)} = ?</p>`;
  if(q.tipo==='alreves') return `<p class="reto-t grandote" dir="ltr">${dec(q.n,q.d)} = ?</p>`;
  return '';
}

/* ---------- progreso propio ---------- */
const datos = n => (S.extra.d&&S.extra.d['m'+n])||[];
const puntos = n => datos(n).slice(0,5).reduce((s,x)=>s+(x?Math.max(4,20-2*x.f):0),0);
const tiempo = n => datos(n).slice(0,5).reduce((s,x)=>s+(x?x.s:0),0);
const hecho5 = n => [0,1,2,3,4].every(i=>datos(n)[i]);
const reloj = s => Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const nivel = () => 1+SECC.reduce((s,m)=>s+S.prog[m.id].s.filter(v=>v>0).length,0);
const botonAyuda = () => `<button class="btn btn-oro" data-acc="ayuda">📖 ${esc(T(tx('Ayuda','Help','مساعدة')))}</button>`;
const estrellas = f => f===0?3:f<3?2:1;
/* si salen de la pantalla de victoria con Atrás, la mazmorra queda superada igualmente */
function repasar(){ for(const m of SECC){ const d=datos(m.id)[4], p=S.prog[m.id]; if(d&&hecho5(m.id)&&!p.s[4]){ p.s[4]=estrellas(d.f); guardarPerfil(); } } }

/* ---------- retos ---------- */
const RETO = {
  nuevo(g){ g.msg=mision(g).h; return {fase:'historia',i:0,fallos:0,vidas:5,usados:[],fx:'',t0:0,q:null,nom:'',ape:'',env:''}; },
  resuelve(g){
    const s=g.st, q=s.q, b=a=>`#retoCaja [data-acc="${a}"]`, v=(a,x)=>`${b(a)}[data-v="${x}"]`;
    if(s.fase==='historia') return b('empezar'); if(s.fase==='victoria') return b('seguirV');
    const sol=solucion(q);
    if(sol){ for(const k of ['a','b']) if(sol[k]!==undefined&&q[k]!==sol[k]) return `${b('paso')}[data-k="${k}"][data-v="${sol[k]>q[k]?1:-1}"]`; return b('atacar'); }
    if(q.tipo==='orden') return v('orden',q.nums.indexOf(Math.min(...q.nums.filter(x=>!q.hechos.includes(x)))));
    if(q.tipo==='partir'&&q.paso===0) return v('roca',q.rocas.findIndex(r=>r.ok));
    if(['pintar','partir','gemela'].includes(q.tipo)){
      const meta=q.tipo==='gemela'?q.n*q.k:q.n, total=q.tipo==='gemela'?q.d*q.k:q.d;
      if(q.on.length<meta) return v('trozo',rango(0,total).find(i=>!q.on.includes(i)));
      if(q.on.length>meta) return v('trozo',q.on[0]);
      return b('atacar');
    }
    return v('elige',opciones(q).findIndex(o=>o.ok));
  },
  pinta(caja,g){
    const s=g.st, m=mision(g), t=o=>esc(T(o));
    if(s.fase==='historia'){
      caja.innerHTML=escena(g.n,m.bicho)+`<p class="reto-t">${t(m.n)}</p><div class="fila-b"><button class="btn btn-ok grande" data-acc="empezar">⚔️ ${t(tx('Empezar','Start','بدا'))}</button>${botonAyuda()}</div>`; return; }
    if(s.fase==='victoria'){
      caja.innerHTML=`<p class="reto-t">💎 ${t(g.n===5?tx('¡El Cristal está entero! Has salvado el Reino.','The Crystal is whole! You saved the Kingdom.','البلورة ولات كاملة! نقدتي المملكة.'):tx('¡Pieza del Cristal recuperada!','Crystal shard recovered!','رجعتي طرف من البلورة!'))}</p>
      <div class="fila-b"><span class="nivel">${puntos(g.n)} ${t(tx('puntos','points','نقطة'))} · ${reloj(tiempo(g.n))}</span></div>
      ${s.env==='ok'?`<p class="reto-t">✅ ${t(tx('Enviado al Salón','Sent to the Hall','تصيفط للقاعة'))}</p>`:`<div class="guardar" style="margin-top:14px">
      <input id="hn" maxlength="20" autocomplete="off" data-c="nom" placeholder="${t(tx('Nombre','Name','السمية'))}" value="${esc(s.nom)}">
      <input id="ha" maxlength="30" autocomplete="off" data-c="ape" placeholder="${t(tx('Apellido','Surname','النسب'))}" value="${esc(s.ape)}">
      <button class="btn btn-oro" data-acc="enviar"${s.env==='si'?' disabled':''}>🏆 ${t(tx('Guardar','Save','سجل'))}</button></div>`}
      <div class="fila-b"><button class="btn btn-ok" data-acc="seguirV">${t(tx('Continuar','Continue','كمل'))}</button></div>`;
      $$('[data-c]',caja).forEach(i=>i.oninput=()=>{ s[i.dataset.c]=i.value; }); return; }
    const q=s.q;
    const marcas=`<div class="marcas">`+(m.jefe?`<span aria-label="${t(tx('Corazones','Hearts','القلوب'))}" dir="ltr">${'❤️'.repeat(s.vidas)}${'🖤'.repeat(5-s.vidas)}</span>`:`<span dir="ltr">${s.i+1} / ${m.total}</span>`)+`<span class="vida"><i style="width:${(1-s.i/m.total)*100}%"></i></span></div>`;
    const dibujo=escena(g.n,m.bicho,s.fx); s.fx='';
    const atacar=`<div class="fila-b"><button class="btn btn-ok" data-acc="atacar">⚡ ${t(tx('¡Atacar!','Attack!','هجم!'))}</button>${botonAyuda()}</div>`;
    const soloAyuda=`<div class="fila-b">${botonAyuda()}</div>`;
    const paso=(k,n)=>`<div class="paso" dir="ltr"><button class="btn btn-gris" data-acc="paso" data-k="${k}" data-v="-1" aria-label="${t(n)} −">−</button><output aria-label="${t(n)}">${q[k]}</output><button class="btn btn-pri" data-acc="paso" data-k="${k}" data-v="1" aria-label="${t(n)} +">+</button></div>`;
    const dos=()=>paso('a',tx('Numerador','Numerator','البسط'))+`<div class="raya"></div>`+paso('b',tx('Denominador','Denominator','المقام'));
    let h='';
    if(q.tipo==='pintar') h=`<p class="reto-t">${t(tx('Enciende','Light up','شعل'))} ${fr(q.n,q.d)}</p>${figura(q.d,q.on,q.forma,true)}${atacar}`;
    else if(q.tipo==='partir') h=q.paso===0?`<p class="reto-t">${t(tx('¿Qué roca tiene partes iguales?','Which rock has equal parts?','شمن حجرة عندها أجزاء متساوية؟'))}</p><div class="barras">${q.rocas.map((r,i)=>`<button data-acc="roca" data-v="${i}" aria-label="${i+1}">${barraCortes(r.a)}</button>`).join('')}</div>${soloAyuda}`
      :`<p class="reto-t">${t(tx('Ahora enciende','Now light up','دابا شعل'))} ${fr(q.n,q.d)}</p>${figura(q.d,q.on,'barra',true)}${atacar}`;
    else if(q.tipo==='gemela') h=`<p class="reto-t">${t(tx('Haz una gemela de','Make a twin of','صاوب التوأم ديال'))} ${fr(q.n,q.d)}</p>${tira(q.d,rango(0,q.n))}${tira(q.d*q.k,q.on,{toca:1})}${atacar}`;
    else if(q.tipo==='escribir') h=`<p class="reto-t">${t(tx('Escribe la fracción','Write the fraction','كتب الكسر'))}</p>${figura(q.d,q.pint,q.forma)}${dos()}${atacar}`;
    else if(q.tipo==='suma') h=`<p class="reto-t grandote" dir="ltr">${fr(q.a1,q.d)} + ${fr(q.b1,q.d)} =</p>${tira(q.d,rango(0,q.a1),{o:rango(q.a1,q.a1+q.b1)})}${dos()}${atacar}`;
    else if(q.tipo==='resta') h=`<p class="reto-t grandote" dir="ltr">${fr(q.a1,q.d)} − ${fr(q.b1,q.d)} =</p>${tira(q.d,rango(0,q.a1),{q:rango(q.a1-q.b1,q.a1)})}${dos()}${atacar}`;
    else if(q.tipo==='problema'){ const f=x=>x+'/'+q.d; h=`<p class="reto-t problema">${t(PROBLEMA[q.caso](f(q.a1),f(q.b1))).replace(/(\d+)\/(\d+)/g,(x,a,b)=>fr(a,b))}</p>${dos()}${atacar}`; }
    else if(q.tipo==='falta') h=`<p class="reto-t">${t(tx('¿Cuánto falta para la unidad?','How much is missing to make one?','شحال خاص باش تكمل الوحدة؟'))}</p>${tira(q.d,rango(0,q.a1))}<p class="reto-t" dir="ltr">${fr(q.a1,q.d)} + ${fr('?',q.d)} = 1</p>${paso('a',tx('Numerador','Numerator','البسط'))}${atacar}`;
    else if(q.tipo==='completar') h=`<p class="reto-t">${t(tx('Completa la gemela','Complete the twin','كمل التوأم'))}</p><p class="reto-t grandote" dir="ltr">${fr(q.n,q.d)} = ${q.hueco==='num'?fr('?',q.d*q.k):fr(q.n*q.k,'?')}</p>${paso('a',tx('Número que falta','Missing number','العدد الناقص'))}${atacar}`;
    else if(q.tipo==='orden') h=`<p class="reto-t">${t(tx('De MENOR a MAYOR','From SMALLEST to GREATEST','من الصغير للكبير'))}</p><div class="opc">${q.nums.map((n,i)=>{ const p=q.hechos.indexOf(n); return `<button class="btn ${p<0?'btn-pri':'btn-ok'}" data-acc="orden" data-v="${i}"${p<0?'':' disabled'}>${p<0?'':`<small>${p+1}.º</small> `}${fr(n,q.d)}</button>`; }).join('')}</div>${soloAyuda}`;
    else h=enunciado(q)+`<div class="opc${q.tipo==='duelo'||q.tipo==='unidad'?' tres':''}"${q.tipo==='duelo'?' dir="ltr"':''}>${opciones(q).map((o,i)=>`<button class="btn btn-pri" data-acc="elige" data-v="${i}">${o.h}</button>`).join('')}</div>${soloAyuda}`;
    caja.innerHTML=marcas+`<div class="dos">${dibujo}<div class="tarea">${h}</div></div>`;
  }
};
const repinta=()=>RETO.pinta($('#retoCaja'),G);
function siguienteQ(){ const s=G.st, m=mision(G); s.q=crea(m.tipos[s.i%m.tipos.length],s.usados); }
function acierto(){
  const s=G.st, m=mision(G), n=G.n; s.i++; s.fx='golpe'; SND.fx('estrella',s.i%3);
  if(s.i<m.total){ siguienteQ(); decir(tx('¡Golpe certero!','Great hit!','ضربة مزيانة!'),'bien'); repinta(); return; }
  const d=datos(n).slice(), v={f:s.fallos,s:Math.round((Date.now()-s.t0)/1000)}, a=d[G.idx];
  if(!a||v.f<a.f||(v.f===a.f&&v.s<a.s)) d[G.idx]=v;
  for(let i=0;i<5;i++) if(d[i]===undefined) d[i]=null;
  guardarExtra(Object.assign({},S.extra.d,{['m'+n]:d}));
  s.est=estrellas(s.fallos);
  if(m.jefe&&hecho5(n)){ s.fase='victoria'; G.medias=false; decir(tx('¡Monstruo vencido! Escribe tu nombre para el Salón.','Monster beaten! Write your name for the Hall.','غلبتي الوحش! كتب سميتك فالقاعة.'),'bien'); CONFETI.lanzar(200); SND.fx('logro'); repinta(); }
  else fin(s.est);
}
function fallo(pista){
  const s=G.st, m=mision(G); s.fallos++; s.fx='dano'; SND.fx('error'); vibrar();
  if(m.jefe&&--s.vidas<=0){ s.fase='historia'; s.i=0; s.fallos=0; s.vidas=5; s.usados=[]; G.medias=false;
    decir(tx('El monstruo te ha vencido. Mira la ayuda y vuelve a intentarlo.','The monster beat you. Check the help and try again.','الوحش غلبك. شوف المساعدة وعاود.'),'mal'); }
  else decir(pista,'mal');
  repinta();
}
const ACCIONES = {
  ayuda(){ SND.fx('tap'); ayuda(act.p==='reto'?G.n:act.params.n); },
  empezar(){ const s=G.st; G.medias=true; s.fase='juego'; s.t0=Date.now(); siguienteQ(); SND.fx('pop'); decir(mision(G).n); repinta(); },
  trozo(b){ const q=G.st.q, i=+b.dataset.v; q.on=q.on.includes(i)?q.on.filter(x=>x!==i):[...q.on,i]; G.medias=true; SND.fx('pop'); repinta(); },
  paso(b){ const q=G.st.q, k=b.dataset.k; q[k]=clamp(q[k]+ +b.dataset.v,0,20); SND.fx('tap'); repinta(); },
  atacar(){
    const q=G.st.q, sol=solucion(q);
    if(sol){
      if(q.a===sol.a&&(sol.b===undefined||q.b===sol.b)) return acierto();
      if(q.tipo==='escribir') return fallo(q.b!==q.d?tx('Abajo van todas las partes iguales. Cuéntalas.','The bottom number is all the equal parts. Count them.','التحت هو جميع الأجزاء. حسبهم.'):tx('Arriba van las partes pintadas. Cuéntalas.','The top number is the painted parts. Count them.','الفوق هو الأجزاء المصبوغة. حسبهم.'));
      if(q.tipo==='completar') return fallo(tx('Multiplica arriba y abajo por el mismo número.','Multiply top and bottom by the same number.','ضرب الفوق والتحت فنفس العدد.'));
      if(q.tipo==='falta') return fallo(tx(`La unidad es ${q.d}/${q.d}. Cuenta las partes blancas.`,`One whole is ${q.d}/${q.d}. Count the white parts.`,`الوحدة هي ${q.d}/${q.d}. حسب الأجزاء البيضا.`));
      if(q.b!==q.d) return fallo(tx('El denominador no cambia.','The denominator does not change.','المقام ما كيتبدلش.'));
      return fallo(q.tipo==='problema'?tx('¿Se juntan o se quitan? Mira la ayuda.','Are they joined or taken away? Check the help.','واش كيتجمعو ولا كيتنقصو؟ شوف المساعدة.'):tx('Revisa el numerador.','Check the numerator.','عاود شوف البسط.'));
    }
    const meta=q.tipo==='gemela'?q.n*q.k:q.n, x=q.on.length; if(x===meta) return acierto();
    fallo(q.tipo==='gemela'?tx('Lo naranja tiene que medir lo mismo en las dos tiras.','The orange part must be the same length on both strips.','الجزء البرتقالي خاصو يكون قد قد فالشريطين.')
      :tx(`Has encendido ${x} y hacen falta ${q.n} de ${q.d}.`,`You lit ${x}, but you need ${q.n} of ${q.d}.`,`شعلتي ${x} وخاصك ${q.n} من ${q.d}.`));
  },
  elige(b){ const o=opciones(G.st.q)[+b.dataset.v]; if(o.ok) return acierto(); fallo(o.pista); },
  orden(b){ const q=G.st.q, n=q.nums[+b.dataset.v]; if(q.hechos.includes(n)) return;
    if(n!==Math.min(...q.nums.filter(x=>!q.hechos.includes(x)))) return fallo(tx('Busca el numerador más pequeño de los que quedan.','Find the smallest numerator left.','قلب على أصغر بسط من اللي بقاو.'));
    q.hechos.push(n); G.medias=true; if(q.hechos.length===4) return acierto(); SND.fx('pop'); repinta(); },
  roca(b){ const q=G.st.q; if(q.rocas[+b.dataset.v].ok){ q.paso=1; SND.fx('estrella',1); decir(tx('¡Partes iguales!','Equal parts!','أجزاء متساوية!'),'bien'); repinta(); }
    else fallo(tx('Esas partes no son iguales. Fíjate en su tamaño.','Those parts are not equal. Look at their size.','هاد الأجزاء ماشي متساوية. شوف القد ديالهم.')); },
  seguirV(){ G.st.fase='juego'; fin(G.st.est); },
  async enviar(){
    const s=G.st, name=s.nom.trim(), surname=s.ape.trim();
    if(!name||!surname){ SND.fx('error'); toast(T(tx('Escribe nombre y apellido','Write name and surname','كتب السمية والنسب'))); return; }
    if(s.env) return; s.env='si'; repinta(); const g=G;
    try{ await fetch(URL_HOF,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({sheet:HOJA(g.n),action:'write',data:{score:puntos(g.n),time:tiempo(g.n),name,surname}})}); s.env='ok'; SND.fx('logro'); }
    catch(e){ s.env=''; toast(T(tx('No se ha podido enviar','Could not send','ما تصيفطش'))); }
    if(G===g&&s.fase==='victoria') repinta();
  },
  /* el monstruo final solo se abre con las cuatro pruebas hechas */
  reto(b){ const n=+b.dataset.n, i=+b.dataset.i;
    if(i===4&&!S.prog[n].s.slice(0,4).every(v=>v>0)){ SND.fx('error'); toast(T(tx('Antes supera las 4 pruebas','Pass the 4 trials first','دوز 4 الامتحانات هوما الأولين'))); return; }
    SND.fx('pop'); ir('reto',{n,idx:i}); },
  salonN(b){ SND.fx('tap'); ir('salon',{n:+b.dataset.n},true); },
  /* Chromebook compartidos: empezar de cero sin heredar el progreso de otro */
  nueva(){ ventana({titulo:esc(T(tx('¿Nueva partida?','New game?','لعبة جديدة؟'))),html:`<p>${esc(T(tx('Se borra el progreso de este equipo.','This erases the progress on this device.','غادي يتمسح التقدم من هاد الجهاز.')))}</p>`,
    botones:[{txt:esc(T(tx('No','No','لا'))),cls:'btn-gris'},{txt:esc(T(tx('Sí, borrar','Yes, erase','إيه، مسح'))),cls:'btn-rojo',fn:()=>{ S.prog=normalizarProg({}); S.extra={t:0,d:{}}; guardarPerfil(); vMapa(); }}]}); },
  leerH(){ VOZ.decir(SECC[act.params.n-1].intro); }
};

/* ---------- Salón de la fama (hoja de Matemáticas 4.º), uno por mazmorra ---------- */
const PANT = {
  salon(caja,pr){
    const t=o=>esc(T(o)), n=clamp((pr&&pr.n)|0||1,1,5);
    caja.innerHTML=barra('🏆 '+t(tx('Salón','Hall of Fame','قاعة الأبطال')))+`<div class="pestanas" dir="ltr">${SECC.map(m=>`<button class="btn ${m.id===n?'btn-oro':'btn-gris'}" data-acc="salonN" data-n="${m.id}" aria-label="${esc(T(m.nombre))}" aria-pressed="${m.id===n}">${m.emoji}</button>`).join('')}</div>
    <section class="panel"><p class="reto-t">${t(SECC[n-1].nombre)}</p><div id="salonCaja"><p class="reto-t">${t(tx('Cargando…','Loading…','كيتحمل…'))}</p></div></section>`;
    const c=new AbortController(), tm=setTimeout(()=>c.abort(),8000), el=$('#salonCaja');
    fetch(URL_HOF+'?action=read&sheet='+encodeURIComponent(HOJA(n)),{signal:c.signal}).then(r=>r.json()).then(d=>{
      if(d.status!=='success') throw 0; const f=(d.data||[]).slice(0,10);
      el.innerHTML=f.length?`<table class="hof-t">${f.map((x,i)=>`<tr><td>${['🥇','🥈','🥉'][i]||i+1}</td><td>${esc((x.name||'')+' '+(x.surname||''))}</td><td><b>${esc(x.score)}</b></td><td dir="ltr">${isFinite(+x.time)?reloj(+x.time):'–'}</td></tr>`).join('')}</table>`
        :`<p class="reto-t">${t(tx('Todavía no hay nadie','Nobody yet','ما كاين حتى واحد'))}</p>`;
    }).catch(()=>{ el.innerHTML=`<p class="reto-t">${t(tx('No se ha podido cargar','Could not load','ما تحملش'))}</p>`; }).finally(()=>clearTimeout(tm));
  }
};

/* mapa: botón de nueva partida · portada de cada mazmorra con historia, nivel y ayuda */
setTimeout(()=>{
  if(typeof tarjeta!=="function") return;
  const mapa0=vMapa; vMapa = () => { repasar(); mapa0(); const c=$('.resumen'); if(c) c.insertAdjacentHTML('beforeend',`<button class="chip nueva" data-acc="nueva">🔄 ${esc(T(tx('Nueva partida','New game','لعبة جديدة')))}</button>`); };
  const sec0=vSeccion; vSeccion = n => { repasar(); sec0(n); const c=$('.mundo-cab'); if(!c) return;
    c.insertAdjacentHTML('afterend',`<section class="panel historia-m" dir="${L==='ar'?'rtl':'ltr'}"><p>${esc(T(SECC[n-1].intro))}</p><div class="fila-b"><span class="nivel">⭐ ${esc(T(tx('Nivel','Level','المستوى')))} ${nivel()}</span><button class="btn btn-pri" data-acc="leerH">🔊 ${esc(T(tx('Escuchar','Listen','سمع')))}</button>${botonAyuda()}</div></section>`); };
},0);
