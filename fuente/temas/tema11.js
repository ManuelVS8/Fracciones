/* Tema 11 · Cuerpos geométricos */
const APP=APPT('mazmorras-cuerpos',tx('Mazmorras de Cuerpos','Solid Dungeons','مغارات المجسمات'),
 [tx('Mazmorras','Dungeons','مغارات'),tx('de Cuerpos','of Solids','المجسمات')],tx('Despierta a los Gigantes','Wake the Giants','فيق العمالقة'),[
 S3(tx('Ciudad de los Prismas','Prism City','مدينة المواشير'),tx('Los prismas','Prisms','المواشير'),'ciudad','🧊',tx('Los gigantes de piedra duermen. Para despertarlos hacen falta cinco cristales. El primero está en la ciudad de los prismas.','The stone giants are asleep. Five crystals are needed to wake them. The first is in Prism City.','عمالقة الحجر ناعسين. باش يفيقو خاصنا خمسة ديال البلورات. اللولة فمدينة المواشير.')),
 S3(tx('Valle de las Pirámides','Pyramid Valley','واد الأهرامات'),tx('Las pirámides','Pyramids','الأهرامات'),'desierto','🔺',tx('En el valle todo acaba en punta. La segunda luz está dentro de una pirámide.','In the valley everything ends in a point. The second light is inside a pyramid.','فالواد كلشي كيسالي بالراس. الضو الثاني وسط هرم.')),
 S3(tx('Feria Redonda','Round Fair','السوق المدور'),tx('Cilindro, cono y esfera','Cylinder, cone and sphere','الأسطوانة والمخروط والكرة'),'galaxia','🎪',tx('En la feria los cuerpos ruedan. Atrapa el tercer cristal antes de que se escape.','At the fair the solids roll. Catch the third crystal before it gets away.','فالسوق المجسمات كيتگركبو. شد البلورة الثالثة قبل ما تهرب.')),
 S3(tx('Taller de Cajas','Box Workshop','ورشة الصنادق'),tx('Desarrollos y volumen','Nets and volume','النشر والحجم'),'selva','📦',tx('El carpintero monta y desmonta cajas. Ayúdale a calcular su volumen y ganarás el cuarto cristal.','The carpenter builds and unfolds boxes. Help him work out their volume to win the fourth crystal.','النجار كيركب ويفك الصنادق. عاونو يحسب الحجم وتربح البلورة الرابعة.')),
 S3(tx('Mercado del Robot','Robot Market','سوق الروبو'),tx('Patrones, instrucciones y dinero','Patterns, instructions and money','الأنماط والتعليمات والفلوس'),'volcan','🤖',tx('Un robot vende el último cristal. Sigue patrones, dale instrucciones y paga lo justo.','A robot sells the last crystal. Follow patterns, give it instructions and pay the exact price.','روبو كيبيع البلورة الأخيرة. تبع الأنماط، عطيه التعليمات وخلص الثمن بالضبط.'))
]);
const TEMA={hoja:'Cuerpos'};
const PRI={3:tx('Prisma triangular','Triangular prism','موشور ثلاثي'),4:tx('Prisma cuadrangular','Square prism','موشور رباعي'),5:tx('Prisma pentagonal','Pentagonal prism','موشور خماسي'),6:tx('Prisma hexagonal','Hexagonal prism','موشور سداسي')};
const PIR={3:tx('Pirámide triangular','Triangular pyramid','هرم ثلاثي'),4:tx('Pirámide cuadrangular','Square pyramid','هرم رباعي'),5:tx('Pirámide pentagonal','Pentagonal pyramid','هرم خماسي'),6:tx('Pirámide hexagonal','Hexagonal pyramid','هرم سداسي')};
const RED={cil:tx('Cilindro','Cylinder','أسطوانة'),cono:tx('Cono','Cone','مخروط'),esf:tx('Esfera','Sphere','كرة')};
const aplast=(n,cy)=>[...Array(n).keys()].map(i=>{ const a=(i*360/n+(n===4?30:n===6?10:105))*Math.PI/180; return [+(100+70*Math.cos(a)).toFixed(1),+(cy+24*Math.sin(a)).toFixed(1)]; });
const poli=(P,f,extra)=>`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="${f}" stroke="#8a4b12" stroke-width="2.5" stroke-linejoin="round" ${extra||''}/>`;
/* cuerpos transparentes: se ve la base entera; las aristas de detrás van en discontinuo */
const cara3=(P,f,o)=>`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="${f}" fill-opacity="${o}"/>`;
const arista=(a,b,vista,c)=>`<path d="M${a}L${b}" fill="none" stroke="${c||'#8a4b12'}" stroke-width="${vista?3:2.2}" stroke-linecap="round" ${vista?'':'stroke-dasharray="5 6"'}/>`;
const BASE='#3f8cff';
const prisma=n=>{ const A=aplast(n,45), B=aplast(n,135), del=A.map((a,i)=>a[1]+A[(i+1)%n][1]>=89); let f=cara3(B,BASE,.4), l='';
  A.forEach((a,i)=>{ const j=(i+1)%n; f+=cara3([A[i],A[j],B[j],B[i]],i%2?'#f2a04f':'#ffc98a',.22); });
  A.forEach((a,i)=>{ const j=(i+1)%n; l+=arista(B[i],B[j],del[i])+arista(A[i],B[i],del[i]||del[(i+n-1)%n])+arista(A[i],A[j],true); });
  return f+cara3(A,BASE,.22)+l; };
const piramide=n=>{ const B=aplast(n,135), v=[100,14], del=B.map((a,i)=>a[1]+B[(i+1)%n][1]>=269); let f=cara3(B,BASE,.45), l='';
  B.forEach((a,i)=>{ const j=(i+1)%n; f+=cara3([B[i],B[j],v],i%2?'#f2a04f':'#ffc98a',.22); });
  B.forEach((a,i)=>{ const j=(i+1)%n; l+=arista(B[i],B[j],del[i])+arista(B[i],v,del[i]||del[(i+n-1)%n]); });
  return f+l; };
const redondo=k=>k==='cil'?'<ellipse cx="100" cy="130" rx="60" ry="20" fill="#3f8cff" fill-opacity=".4"/><path d="M40 40v90a60 20 0 0 0 120 0V40z" fill="#9fd3ff" fill-opacity=".25"/><path d="M40 130a60 20 0 0 1 120 0" fill="none" stroke="#27435e" stroke-width="2.2" stroke-dasharray="5 6"/><path d="M40 40v90a60 20 0 0 0 120 0V40" fill="none" stroke="#27435e" stroke-width="3"/><ellipse cx="100" cy="40" rx="60" ry="20" fill="#3f8cff" fill-opacity=".22" stroke="#27435e" stroke-width="3"/>':k==='cono'?'<ellipse cx="100" cy="132" rx="60" ry="20" fill="#3f8cff" fill-opacity=".4"/><path d="M100 15L40 132a60 20 0 0 0 120 0z" fill="#ffc36b" fill-opacity=".25"/><path d="M40 132a60 20 0 0 1 120 0" fill="none" stroke="#8a4b12" stroke-width="2.2" stroke-dasharray="5 6"/><path d="M100 15L40 132a60 20 0 0 0 120 0z" fill="none" stroke="#8a4b12" stroke-width="3" stroke-linejoin="round"/>':'<circle cx="100" cy="82" r="68" fill="#b7e38a" fill-opacity=".35" stroke="#3f7a1f" stroke-width="3"/><path d="M32 82a68 20 0 0 1 136 0" fill="none" stroke="#3f7a1f" stroke-width="2.2" stroke-dasharray="5 6"/><path d="M32 82a68 20 0 0 0 136 0" fill="none" stroke="#3f7a1f" stroke-width="3"/><circle cx="76" cy="54" r="12" fill="#fff" opacity=".6"/>';
const cuerpo=s=>svg(200,166,s,230);
const nombres=(tabla,dib,pista)=>({nuevo(){ const n=ent(3,6); return {n,o:barajar([n,...barajar([3,4,5,6].filter(x=>x!==n)).slice(0,3)])}; }, ver:q=>elige(t('¿Cómo se llama?','What is it called?','شنو سميتو؟'),q.o.map(n=>({h:esc(T(tabla[n])),ok:n===q.n})),pista,cuerpo(dib(q.n)),'una')});
const CUE=[tx('¿Cuántas caras tiene en total?','How many faces in total?','شحال من وجه فالمجموع؟'),tx('¿Cuántos vértices tiene?','How many vertices?','شحال من رأس؟'),tx('¿Cuántas aristas tiene?','How many edges?','شحال من حرف؟')];
const cuentas=(dib,f,pista,tabla)=>({nuevo(){ return {n:ent(3,6),c:azar(3)}; }, ver:q=>escribe(`${esc(T(tabla[q.n]))}. ${esc(T(CUE[q.c]))}`,[{v:f(q.n)[q.c]}],pista,svg(200,166,dib(q.n),300,' cpo'))});
const P_PR=tx('Prisma: 2 bases iguales y caras laterales rectangulares (paralelogramos). El nombre lo da la base.','Prism: 2 equal bases and parallelogram side faces. The base gives the name.','الموشور: جوج قواعد قد قد والأوجه الجانبية متوازيات أضلاع. السمية من القاعدة.');
const P_PI=tx('Pirámide: 1 base y caras laterales triangulares que se juntan en la punta.','Pyramid: 1 base and triangular side faces meeting at the top.','الهرم: قاعدة وحدة وأوجه جانبية مثلثة كتلاقى فالراس.');

/* 1 · prismas */
TIPOS.pri_nom=nombres(PRI,prisma,P_PR);
TIPOS.pri_cuenta=cuentas(prisma,n=>[n+2,2*n,3*n],tx('Base de n lados: n + 2 caras, 2 × n vértices y 3 × n aristas.','Base with n sides: n + 2 faces, 2 × n vertices and 3 × n edges.','قاعدة فيها n أضلاع: n + 2 أوجه، 2 × n رؤوس، 3 × n أحرف.'),PRI);
TIPOS.pri_toca={nuevo(){ return {q:uno(['base','lat','ari','ver'])}; }, ver:q=>{ const NOM4={base:tx('la base','the base','القاعدة'),lat:tx('una cara lateral','a side face','وجه جانبي'),ari:tx('una arista','an edge','حرف'),ver:tx('un vértice','a vertex','رأس')};
  const orden=['base','lat','ari','ver'];
  return {titulo:`${t('Toca','Tap','ورك على')} ${esc(T(NOM4[q.q]))}`,vis:svg(200,170,cara3([[40,55],[130,55],[130,140],[40,140]],'#ffc98a',.22)+cara3([[40,55],[75,22],[165,22],[130,55]],'#3f8cff',.3)+cara3([[130,55],[165,22],[165,107],[130,140]],'#f2a04f',.3)+[[[75,107],[40,140]],[[75,107],[165,107]],[[75,107],[75,22]]].map(([a,b])=>arista(a,b,false)).join('')+[[[40,55],[130,55]],[[130,55],[130,140]],[[130,140],[40,140]],[[40,140],[40,55]],[[40,55],[75,22]],[[75,22],[165,22]],[[165,22],[130,55]],[[165,22],[165,107]],[[165,107],[130,140]]].map(([a,b])=>arista(a,b,true)).join('')+zona(0,103,38,15)+zona(1,85,97,15)+zona(2,40,100,13)+zona(3,130,140,13),300),ok:orden.indexOf(q.q),pista:tx('Cara: superficie. Arista: línea donde se juntan dos caras. Vértice: esquina. La base de arriba es una tapa.','Face: a surface. Edge: the line where two faces meet. Vertex: a corner. The base is the top lid.','الوجه: المساحة. الحرف: الخط بين جوج أوجه. الرأس: الركنة. القاعدة هي الغطا.')}; }};
TIPOS.pri_def=banco(P_PR,[
 [tx('¿Cuántas bases tiene un prisma?','How many bases does a prism have?','شحال من قاعدة عند الموشور؟'),'2','1','3','0'],
 [tx('Un prisma con todas las caras cuadradas es un…','A prism with all square faces is a…','موشور الأوجه ديالو كلها مربعة هو…'),tx('Cubo','Cube','مكعب'),tx('Cono','Cone','مخروط'),tx('Cilindro','Cylinder','أسطوانة')],
 [tx('¿Cuántas caras tiene un cubo?','How many faces does a cube have?','شحال من وجه عند المكعب؟'),'6','4','8','12'],
 [tx('La línea donde se juntan dos caras es una…','The line where two faces meet is an…','الخط فين كيتلاقاو جوج أوجه هو…'),tx('Arista','Edge','حرف'),tx('Base','Base','قاعدة'),tx('Diagonal','Diagonal','قطر')],
 [tx('Las bases de un prisma son…','The bases of a prism are…','القواعد ديال الموشور…'),tx('Iguales y paralelas','Equal and parallel','قد قد ومتوازيين'),tx('Distintas','Different','مختلفين'),tx('Redondas','Round','مدورين')],
 [tx('¿Qué objeto es un prisma?','Which object is a prism?','شمن حاجة هي موشور؟'),tx('Una caja de zapatos','A shoe box','كرطونة ديال الصباط'),tx('Un balón','A ball','كرة'),tx('Un cucurucho','An ice-cream cone','كورني ديال لاگلاص')]]);

/* 2 · pirámides */
TIPOS.pir_nom=nombres(PIR,piramide,P_PI);
TIPOS.pir_cuenta=cuentas(piramide,n=>[n+1,n+1,2*n],tx('Base de n lados: n + 1 caras, n + 1 vértices y 2 × n aristas.','Base with n sides: n + 1 faces, n + 1 vertices and 2 × n edges.','قاعدة فيها n أضلاع: n + 1 أوجه، n + 1 رؤوس، 2 × n أحرف.'),PIR);
TIPOS.pri_o_pir={nuevo(){ return {p:!!azar(2),n:ent(3,6)}; }, ver:q=>elige(t('¿Prisma o pirámide?','Prism or pyramid?','موشور ولا هرم؟'),[{h:t('Prisma','Prism','موشور'),ok:q.p},{h:t('Pirámide','Pyramid','هرم'),ok:!q.p}],P_PI,cuerpo((q.p?prisma:piramide)(q.n)))};
TIPOS.pir_def=banco(P_PI,[
 [tx('Las caras laterales de una pirámide son…','The side faces of a pyramid are…','الأوجه الجانبية ديال الهرم…'),tx('Triángulos','Triangles','مثلثات'),tx('Rectángulos','Rectangles','مستطيلات'),tx('Círculos','Circles','أقراص')],
 [tx('¿Cuántas bases tiene una pirámide?','How many bases does a pyramid have?','شحال من قاعدة عند الهرم؟'),'1','2','0','3'],
 [tx('La base es un cuadrado. ¿Cuántas caras laterales hay?','The base is a square. How many side faces?','القاعدة مربعة. شحال من وجه جانبي؟'),'4','3','5','6'],
 [tx('Las caras laterales se juntan en…','The side faces meet at…','الأوجه الجانبية كتلاقى ف…'),tx('Un vértice','One vertex','رأس واحد'),tx('Otra base','Another base','قاعدة أخرى'),tx('Un círculo','A circle','قرص')]]);

/* 3 · cuerpos redondos */
const P_RE=tx('Cilindro: 2 bases circulares. Cono: 1 base circular y un vértice. Esfera: sin bases ni vértices.','Cylinder: 2 circular bases. Cone: 1 circular base and a vertex. Sphere: no bases or vertices.','الأسطوانة: جوج قواعد مدورة. المخروط: قاعدة وحدة ورأس. الكرة: بلا قواعد ولا رؤوس.');
TIPOS.red_nom={nuevo(){ return {k:uno(Object.keys(RED)),o:mezcla(3)}; }, ver:q=>{ const ks=[q.k,...Object.keys(RED).filter(x=>x!==q.k)];
  return opciones(t('¿Qué cuerpo es?','Which solid is it?','شمن مجسم هذا؟'),ks.map(k=>esc(T(RED[k]))),q.o,P_RE,cuerpo(redondo(q.k)),'una'); }};
const OBJ=[['🥫','cil'],['🥁','cil'],['🔋','cil'],['🕯️','cil'],['⚽','esf'],['🏀','esf'],['🌍','esf'],['🎱','esf'],['🍦','cono'],['🥳','cono'],['📯','cono']];
TIPOS.red_obj={nuevo(){ return {i:azar(8),o:mezcla(3)}; }, ver:q=>{ const k=OBJ[q.i][1], ks=[k,...Object.keys(RED).filter(x=>x!==k)];
  return opciones(t('¿A qué cuerpo se parece?','Which solid does it look like?','لشمن مجسم كتشبه؟'),ks.map(k=>esc(T(RED[k]))),q.o,P_RE,`<div class="objeto">${OBJ[q.i][0]}</div>`,'una'); }};
TIPOS.red_toca={nuevo(){ const o=barajar(['cil','cono','esf','pri']); return {o,k:uno(['cil','cono','esf'])}; }, ver:q=>({titulo:`${t('Toca','Tap','ورك على')}: <b>${esc(T(RED[q.k]))}</b>`,
  vis:svg(320,200,q.o.map((k,i)=>`<rect data-acc="toca" data-v="${i}" x="${(i%2)*160+4}" y="${Math.floor(i/2)*100+4}" width="152" height="92" rx="12" fill="#fff" stroke="#c9bfff" stroke-width="3"/><g transform="translate(${(i%2)*160+53} ${Math.floor(i/2)*100+6}) scale(.53)" style="pointer-events:none">${k==='pri'?prisma(4):redondo(k)}</g>`).join(''),340),ok:q.o.indexOf(q.k),pista:P_RE})};
TIPOS.rueda=banco(P_RE,[
 [tx('¿Cuál no tiene ninguna base?','Which one has no base?','شمن واحد بلا قاعدة؟'),RED.esf,RED.cono,RED.cil],
 [tx('¿Cuál tiene 2 bases circulares?','Which one has 2 circular bases?','شمن واحد عندو جوج قواعد مدورة؟'),RED.cil,RED.cono,RED.esf],
 [tx('¿Cuál tiene 1 base y 1 vértice?','Which one has 1 base and 1 vertex?','شمن واحد عندو قاعدة ورأس؟'),RED.cono,RED.cil,RED.esf],
 [tx('¿Cuál rueda en todas las direcciones?','Which one rolls in every direction?','شمن واحد كيتگركب فكاع الجيهات؟'),RED.esf,RED.cil,tx('Cubo','Cube','مكعب')],
 [tx('¿Cuál no puede rodar?','Which one cannot roll?','شمن واحد ما كيتگركبش؟'),tx('Cubo','Cube','مكعب'),RED.cil,RED.esf],
 [tx('La base del cono es un…','The base of a cone is a…','القاعدة ديال المخروط…'),tx('Círculo','Circle','قرص'),tx('Cuadrado','Square','مربع'),tx('Triángulo','Triangle','مثلث')]]);

/* 4 · desarrollos y volumen */
const tapa=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd9a8" stroke="#8a4b12" stroke-width="2"/>`;
const NETS={cubo:[tapa(80,10,40,40)+[0,1,2,3].map(i=>tapa(40+i*40,50,40,40)).join('')+tapa(80,90,40,40),tx('Cubo','Cube','مكعب')],
 pir4:[tapa(70,50,60,60)+poli([[70,50],[130,50],[100,4]],'#ffecd0')+poli([[130,50],[130,110],[176,80]],'#ffecd0')+poli([[130,110],[70,110],[100,156]],'#ffecd0')+poli([[70,110],[70,50],[24,80]],'#ffecd0'),PIR[4]],
 pri3:[[0,1,2].map(i=>tapa(55+i*40,45,40,70)).join('')+poli([[95,45],[135,45],[115,10]],'#ffecd0')+poli([[95,115],[135,115],[115,150]],'#ffecd0'),PRI[3]],
 cil:[tapa(42,50,116,60)+'<circle cx="100" cy="32" r="18" fill="#ffecd0" stroke="#8a4b12" stroke-width="2"/><circle cx="100" cy="128" r="18" fill="#ffecd0" stroke="#8a4b12" stroke-width="2"/>',RED.cil],
 cono:['<path d="M100 15L40 100Q100 135 160 100Z" fill="#ffd9a8" stroke="#8a4b12" stroke-width="2"/><circle cx="100" cy="140" r="22" fill="#ffecd0" stroke="#8a4b12" stroke-width="2"/>',RED.cono]};
TIPOS.desa={nuevo(){ const k=uno(Object.keys(NETS)); return {k,o:barajar([k,...barajar(Object.keys(NETS).filter(x=>x!==k)).slice(0,3)])}; }, ver:q=>elige(t('Si lo doblas, ¿qué cuerpo sale?','If you fold it, which solid do you get?','إلا طويتيه، شمن مجسم كيخرج؟'),q.o.map(k=>({h:esc(T(NETS[k][1])),ok:k===q.k})),tx('Fíjate en la forma de las caras y cuántas bases hay.','Look at the shape of the faces and how many bases there are.','شوف الشكل ديال الأوجه وشحال من قاعدة كاينة.'),cuerpo(NETS[q.k][0]),'una')};
/* torres de cubos en vista isométrica: alturas[fila][columna] */
const torres=h=>{ let s=''; const u=26; h.forEach((fila,f)=>fila.forEach((n,c)=>{ for(let z=0;z<n;z++){ const x=100+(c-f)*u*.87, y=80+(c+f)*u*.5-z*u;
  s+=poli([[x,y-0],[x+u*.87,y+u*.5],[x,y+u],[x-u*.87,y+u*.5]].map(p=>[p[0],p[1]-u*.5]),'#ffecd0')+poli([[x-u*.87,y],[x,y+u*.5],[x,y+u*1.5],[x-u*.87,y+u]],'#ffd9a8')+poli([[x,y+u*.5],[x+u*.87,y],[x+u*.87,y+u],[x,y+u*1.5]],'#f2b96f'); } })); return svg(200,180,s,260,'rej'); };
const P_VO=tx('El volumen es cuántos cubos caben. No olvides los que están debajo.','Volume is how many cubes fit. Do not forget the ones underneath.','الحجم هو شحال من مكعب كاين. ما تنساش اللي لتحت.');
TIPOS.cubos={nuevo(){ return {h:[[ent(2,3),ent(1,2)],[ent(1,2),1]]}; }, ver:q=>escribe(t('Cada cubo es 1 cm³. ¿Qué volumen tiene?','Each cube is 1 cm³. What is the volume?','كل مكعب فيه 1 سم³. شحال الحجم؟'),[{v:q.h.flat().reduce((a,b)=>a+b),suf:'cm³'}],P_VO,torres(q.h))};
TIPOS.bloque={nuevo(){ return {a:ent(2,6),b:ent(2,5),c:ent(2,4)}; }, ver:q=>escribe(`${t('Una caja tiene','A box has','صندوق فيه')} <b dir="ltr">${q.c}</b> ${t('pisos. En cada piso hay','layers. Each layer has','طبقات. فكل طبقة كاين')} <b dir="ltr">${q.a} × ${q.b}</b> ${t('cubos de 1 cm³. ¿Volumen?','1 cm³ cubes. Volume?','مكعب ديال 1 سم³. الحجم؟')}`,[{v:q.a*q.b*q.c,suf:'cm³'}],tx('Cubos de un piso × número de pisos.','Cubes in a layer × number of layers.','مكعبات الطبقة × عدد الطبقات.'),'<div class="objeto">📦</div>')};
TIPOS.ord_vol={nuevo(){ const v=barajar([4,6,8,9,12,15,18,20,24,27]).slice(0,4); return {v}; }, ver:q=>({titulo:t('De MENOR a MAYOR volumen','From SMALLEST to GREATEST volume','من الحجم الصغير للكبير'),vis:'',items:q.v.map(v=>({v,h:`📦 <b dir="ltr">${v} cm³</b>`})),pista:tx('Cuantos más cm³, más volumen.','The more cm³, the more volume.','كلما كثرو السم³، كلما كبر الحجم.')})};

/* 5 · patrones, instrucciones y dinero */
TIPOS.serie={nuevo(){ return {a:ent(1,30),d:uno([2,3,4,5,10,25,100]),baja:!azar(3)}; }, ver:q=>{ const s=[0,1,2,3].map(i=>q.baja?q.a+q.d*(4-i):q.a+q.d*i), sig=q.baja?q.a:q.a+q.d*4;
  return escribe(t('¿Qué número sigue?','What number comes next?','شنو الرقم الموالي؟'),[{v:sig}],tx('Mira cuánto sube o baja cada vez.','Look how much it goes up or down each time.','شوف بشحال كيطلع ولا كيهبط كل مرة.'),`<div class="cadena">${s.map(x=>`<span>${x}</span>`).join('')}<span>?</span></div>`); }};
TIPOS.figuras_serie={nuevo(){ return {p:uno([[0,1],[0,0,1],[0,1,2],[0,1,1]]),f:barajar(['🔺','🟦','🟡','🟢']).slice(0,3),o:mezcla(3)}; }, ver:q=>{ const s=[...Array(7).keys()].map(i=>q.f[q.p[i%q.p.length]]), sig=q.p[7%q.p.length];
  const ks=[sig,...[0,1,2].filter(x=>x!==sig)];
  return opciones(t('¿Qué figura sigue?','Which shape comes next?','شمن شكل جاي؟'),ks.map(k=>q.f[k]),q.o,tx('Busca el trozo que se repite.','Find the part that repeats.','قلب على الجزء اللي كيتعاود.'),`<div class="cadena">${s.map(x=>`<span>${x}</span>`).join('')}<span>?</span></div>`,'tres'); }};
const BIL=[20,10,5,2,1], COSA=[['🧸',tx('El osito','The teddy','الدبدوب')],['⚽',tx('El balón','The ball','الكرة')],['📚',tx('Los libros','The books','الكتوبة')],['🎨',tx('Las pinturas','The paints','الصباغة')]];
TIPOS.paga={nuevo(){ return {i:azar(4),p:ent(6,59)}; }, ver:q=>({titulo:`${esc(T(COSA[q.i][1]))}: <b dir="ltr">${q.p} €</b>. ${t('Paga justo','Pay the exact amount','خلص بالضبط')}`,vis:`<div class="objeto">${COSA[q.i][0]}</div>`,piezas:BIL.map(v=>({v,h:`${v>=5?'💶':'🪙'} ${v} €`})),meta:q.p,pista:tx('Empieza por los billetes grandes.','Start with the big notes.','بدا بالأوراق الكبار.')})};
TIPOS.cambio={nuevo(){ const b=uno([10,20,50]); return {b,p:ent(2,b-1),i:azar(4)}; }, ver:q=>escribe(`${esc(T(COSA[q.i][1]))}: <b dir="ltr">${q.p} €</b>. ${t('Pagas con','You pay with','خلصتي بـ')} <b dir="ltr">${q.b} €</b>. ${t('¿Cuánto te devuelven?','How much change?','شحال غادي يردو ليك؟')}`,[{v:q.b-q.p,suf:'€'}],tx('Resta el precio a lo que pagas.','Take the price away from what you pay.','نقص الثمن من اللي عطيتي.'),`<div class="objeto">${COSA[q.i][0]}</div>`)};
const MAPA=(rx,ry,fx,fy)=>{ let s=''; for(let x=0;x<5;x++) for(let y=0;y<4;y++) s+=`<rect x="${x*40}" y="${y*40}" width="40" height="40" fill="#fff" stroke="#c9d6ea" stroke-width="2"/>`;
  s+=rot(rx*40+20,(3-ry)*40+28,'🤖')+(fx===undefined?'':rot(fx*40+20,(3-fy)*40+28,'🚩'))+rot(186,14,'N ↑'); return svg(200,160,s,280,'rej'); };
const prog=(dx,dy)=>[dy?`${Math.abs(dy)} ${dy>0?'N':'S'}`:'',dx?`${Math.abs(dx)} ${dx>0?'E':'O'}`:''].filter(Boolean).join(', ');
const P_RO=tx('N = arriba, S = abajo, E = derecha, O = izquierda. Cuenta las casillas.','N = up, S = down, E = right, O = left (west). Count the squares.','N = فوق، S = تحت، E = ليمن، O = ليسر. عد المربعات.');
const trayecto=()=>{ let r; do{ r={x:ent(0,4),y:ent(0,3),fx:ent(0,4),fy:ent(0,3)}; }while(r.x===r.fx||r.y===r.fy); return r; };
TIPOS.robot={nuevo(){ const r=trayecto(), dx=r.fx-r.x, dy=r.fy-r.y; const malos=barajar([...new Set([prog(-dx,dy),prog(dx,-dy),prog(dy,dx),prog(dx+Math.sign(dx),dy),prog(dx,dy+Math.sign(dy))])].filter(x=>x!==prog(dx,dy))).slice(0,3); return Object.assign(r,{o:barajar([prog(dx,dy),...malos])}); },
  ver:q=>elige(t('¿Qué programa lleva el robot a la bandera?','Which program takes the robot to the flag?','شمن برنامج كيوصل الروبو للعلم؟'),q.o.map(x=>({h:`<b dir="ltr">${x}</b>`,ok:x===prog(q.fx-q.x,q.fy-q.y)})),P_RO,MAPA(q.x,q.y,q.fx,q.fy))};
TIPOS.llega={nuevo(){ return trayecto(); }, ver:q=>{ let z=''; for(let x=0;x<5;x++) for(let y=0;y<4;y++) z+=`<rect data-acc="toca" data-v="${x*10+y}" x="${x*40}" y="${(3-y)*40}" width="40" height="40" fill="#fff" fill-opacity="0"/>`;
  return {titulo:`${t('El robot hace','The robot does','الروبو كيدير')} <b dir="ltr">${prog(q.fx-q.x,q.fy-q.y)}</b>. ${t('Toca dónde acaba','Tap where it ends','ورك فين كيوقف')}`,vis:MAPA(q.x,q.y).replace('</svg>',z+'</svg>'),ok:q.fx*10+q.fy,pista:P_RO}; }};

TEMA.teoria=[
 ()=>p('Un prisma tiene dos bases iguales y caras laterales que son paralelogramos.','A prism has two equal bases and parallelogram side faces.','الموشور عندو جوج قواعد قد قد وأوجه جانبية متوازيات أضلاع.')+cuerpo(prisma(5))+p('Tiene caras, aristas (líneas) y vértices (esquinas). El nombre lo da la base: este es pentagonal.','It has faces, edges and vertices. The base gives the name: this one is pentagonal.','عندو أوجه وأحرف ورؤوس. السمية من القاعدة: هادا خماسي.')+ej('caras = n + 2 · vértices = 2n · aristas = 3n'),
 ()=>p('Una pirámide tiene una sola base y caras laterales triangulares.','A pyramid has one base and triangular side faces.','الهرم عندو قاعدة وحدة وأوجه جانبية مثلثة.')+cuerpo(piramide(4))+ej('caras = n + 1 · vértices = n + 1 · aristas = 2n'),
 ()=>['cil','cono','esf'].map(k=>`<h4>${esc(T(RED[k]))}</h4>`+svg(200,166,redondo(k),130)).join('')+p('Son cuerpos redondos: pueden rodar. El cilindro tiene 2 bases, el cono 1 y la esfera ninguna.','They are round solids: they can roll. The cylinder has 2 bases, the cone 1, the sphere none.','مجسمات مدورة: كتگركب. الأسطوانة عندها جوج قواعد، المخروط وحدة، والكرة حتى وحدة.'),
 ()=>p('El desarrollo es el cuerpo abierto y estirado. Este es de un cubo:','A net is the solid unfolded. This is a cube’s net:','النشر هو المجسم محلول. هذا ديال مكعب:')+cuerpo(NETS.cubo[0])+p('El volumen es el espacio que ocupa. Se mide en cubos: 1 cm³ es un cubo de 1 cm de lado.','Volume is the space it takes. Measured in cubes: 1 cm³ is a cube with 1 cm sides.','الحجم هو البلاصة اللي كياخد. كيتقاس بالمكعبات: 1 سم³ مكعب ضلعو 1 سم.')+torres([[2,1],[1,1]])+ej('5 cm³'),
 ()=>p('En una serie hay una regla que se repite.','A series follows a repeating rule.','فالمتتالية كاينة قاعدة كتعاود.')+ej('5, 10, 15, 20, 25')+p('Instrucciones del robot: N arriba, S abajo, E derecha, O izquierda.','Robot instructions: N up, S down, E right, O left.','تعليمات الروبو: N فوق، S تحت، E ليمن، O ليسر.')+MAPA(0,0,2,1)+ej('1 N, 2 E')+p('Cambio = lo que pagas − precio.','Change = what you pay − price.','الصرف = اللي عطيتي − الثمن.')
];
const BOSS=(n,h,tipos,b)=>M(n,h,tipos,8,b,true);
TEMA.mundos=[
 [M(tx('Los rascacielos','The skyscrapers','ناطحات السحاب'),tx('Di el nombre de cada prisma.','Name each prism.','سمي كل موشور.'),['pri_nom'],5,'duende'),
  M(tx('El cubo mágico','The magic cube','المكعب السحري'),tx('Toca caras, aristas y vértices.','Tap faces, edges and vertices.','ورك على الأوجه والأحرف والرؤوس.'),['pri_toca'],5,'murcielago'),
  M(tx('Los planos','The blueprints','التصاميم'),tx('Cuenta caras, aristas y vértices.','Count faces, edges and vertices.','عد الأوجه والأحرف والرؤوس.'),['pri_cuenta'],5,'arana'),
  M(tx('El arquitecto','The architect','المهندس'),tx('Demuestra lo que sabes de prismas.','Show what you know about prisms.','بين شنو كتعرف على المواشير.'),['pri_def'],5,'buho'),
  BOSS(tx('¡El gólem de bloques!','The block golem!','غول البلوكات!'),tx('El gólem está hecho de prismas. Desmóntalo.','The golem is made of prisms. Take it apart.','الغول مصاوب بالمواشير. فككو.'),['pri_nom','pri_cuenta','pri_toca','pri_def'],'golem')],
 [M(tx('Las puntas','The peaks','الروس'),tx('¿Prisma o pirámide?','Prism or pyramid?','موشور ولا هرم؟'),['pri_o_pir'],6,'serpiente'),
  M(tx('Las tumbas','The tombs','القبور'),tx('Di el nombre de cada pirámide.','Name each pyramid.','سمي كل هرم.'),['pir_nom'],5,'murcielago'),
  M(tx('El recuento','The count','الحساب'),tx('Cuenta caras, aristas y vértices.','Count faces, edges and vertices.','عد الأوجه والأحرف والرؤوس.'),['pir_cuenta'],5,'arana'),
  M(tx('El jeroglífico','The hieroglyph','الهيروغليفية'),tx('Responde al enigma.','Answer the riddle.','جاوب على اللغز.'),['pir_def'],4,'momia'),
  BOSS(tx('¡La momia de la punta!','The peak mummy!','مومياء الراس!'),tx('La momia protege la pirámide mayor.','The mummy protects the great pyramid.','المومياء حاضية الهرم الكبير.'),['pir_nom','pir_cuenta','pri_o_pir','pir_def'],'momia')],
 [M(tx('Las casetas','The stalls','الحوانت'),tx('Cilindro, cono o esfera.','Cylinder, cone or sphere.','أسطوانة، مخروط ولا كرة.'),['red_nom'],5,'duende'),
  M(tx('Los premios','The prizes','الجوائز'),tx('¿A qué cuerpo se parece cada objeto?','Which solid is each object like?','لشمن مجسم كتشبه كل حاجة؟'),['red_obj'],6,'fantasma'),
  M(tx('La tómbola','The raffle','الطومبولا'),tx('Toca el cuerpo que te pido.','Tap the solid I ask for.','ورك على المجسم المطلوب.'),['red_toca'],5,'lobo'),
  M(tx('La noria','The big wheel','الناعورة'),tx('Bases, vértices y quién rueda.','Bases, vertices and what rolls.','القواعد، الرؤوس وشكون كيتگركب.'),['rueda'],5,'buho'),
  BOSS(tx('¡El ogro de la feria!','The fair ogre!','عفريت السوق!'),tx('El ogro hace malabares con esferas y conos.','The ogre juggles spheres and cones.','العفريت كيلعب بالكور والمخاريط.'),['red_nom','red_obj','red_toca','rueda'],'ogro')],
 [M(tx('Cajas abiertas','Open boxes','صنادق محلولة'),tx('¿Qué cuerpo sale al doblar?','Which solid do you get by folding?','شمن مجسم كيخرج منين تطوي؟'),['desa'],5,'duende'),
  M(tx('Las pilas','The stacks','الكدسات'),tx('Cuenta los cubos.','Count the cubes.','عد المكعبات.'),['cubos'],5,'troll'),
  M(tx('El almacén','The store','المخزن'),tx('Calcula el volumen de las cajas.','Work out the volume of the boxes.','حسب الحجم ديال الصنادق.'),['bloque'],5,'arana'),
  M(tx('El reparto','The delivery','التوصيل'),tx('Ordena las cajas por volumen.','Order the boxes by volume.','رتب الصنادق على حسب الحجم.'),['ord_vol'],4,'lobo'),
  BOSS(tx('¡El troll carpintero!','The carpenter troll!','الغول النجار!'),tx('El troll ha desmontado todas las cajas.','The troll has unfolded all the boxes.','الغول فك گاع الصنادق.'),['desa','cubos','bloque','ord_vol'],'troll')],
 [M(tx('La cinta sin fin','The endless belt','السمطة اللي ما كتساليش'),tx('Sigue los patrones.','Follow the patterns.','تبع الأنماط.'),['serie','figuras_serie'],6,'fantasma'),
  M(tx('El recadero','The errand robot','روبو التسخار'),tx('Programa al robot.','Program the robot.','برمج الروبو.'),['robot'],5,'duende'),
  M(tx('El camino','The path','الطريق'),tx('¿Dónde acaba el robot?','Where does the robot end up?','فين كيوقف الروبو؟'),['llega'],5,'murcielago'),
  M(tx('La caja registradora','The till','الصندوق'),tx('Paga y calcula el cambio.','Pay and work out the change.','خلص وحسب الصرف.'),['paga','cambio'],6,'duende'),
  BOSS(tx('¡El dragón avaro!','The greedy dragon!','التنين الطماع!'),tx('El dragón quiere quedarse el último cristal.','The dragon wants to keep the last crystal.','التنين باغي يخلي ليه البلورة الأخيرة.'),['serie','robot','paga','llega','cambio'],'dragon')]
];
