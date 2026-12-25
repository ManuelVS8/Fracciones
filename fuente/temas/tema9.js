/* Tema 9 · Ángulos y movimientos */
const APP=APPT('mazmorras-angulos',tx('Mazmorras de Ángulos','Angle Dungeons','مغارات الزوايا'),
 [tx('Mazmorras','Dungeons','مغارات'),tx('de Ángulos','of Angles','الزوايا')],tx('Arregla el Puente del Reino','Fix the Kingdom Bridge','صلح قنطرة المملكة'),[
 S3(tx('Cruce de Caminos','Crossroads','مفترق الطرق'),tx('Rectas y ángulos','Lines and angles','المستقيمات والزوايا'),'ciudad','🛤️',tx('El gran Puente del Reino se ha roto. Faltan cinco vigas mágicas. La primera está donde se cruzan los caminos.','The great Kingdom Bridge is broken. Five magic beams are missing. The first is where the paths cross.','قنطرة المملكة تهرسات. خاصها خمسة عوارض سحرية. اللولة فين كيتلاقاو الطرق.')),
 S3(tx('Torre de los Ángulos','Tower of Angles','برج الزوايا'),tx('Agudo, recto, obtuso, llano','Acute, right, obtuse, straight','حادة، قائمة، منفرجة، مستقيمة'),'volcan','📐',tx('En la torre cada escalón tiene un ángulo distinto. Reconócelos para subir hasta la segunda viga.','Every step in the tower has a different angle. Recognise them to climb to the second beam.','فالبرج كل درجة عندها زاوية. عرفهم باش تطلع للعارضة الثانية.')),
 S3(tx('Mina del Transportador','Protractor Mine','منجم المنقلة'),tx('Medir en grados','Measuring in degrees','القياس بالدرجات'),'desierto','⛏️',tx('En la mina solo se abre la puerta a quien mide bien los grados. Allí brilla la tercera viga.','In the mine the door only opens to those who measure degrees well. The third beam shines there.','فالمنجم الباب كيتحل غير للي كيقيس الدرجات مزيان. تما العارضة الثالثة.')),
 S3(tx('Bosque de las Parejas','Forest of Pairs','غابة الأزواج'),tx('Parejas de ángulos','Pairs of angles','أزواج الزوايا'),'selva','✂️',tx('En este bosque los ángulos van de dos en dos. Descubre sus secretos y gana la cuarta viga.','In this forest angles come in pairs. Discover their secrets and win the fourth beam.','فهاد الغابة الزوايا كيمشيو جوج جوج. عرف السر ديالهم وربح العارضة الرابعة.')),
 S3(tx('Lago del Espejo','Mirror Lake','بحيرة المراية'),tx('Simetría, traslación y coordenadas','Symmetry, translation and coordinates','التماثل والإزاحة والإحداثيات'),'oceano','🪞',tx('La última viga se refleja en el lago. Usa la simetría y las coordenadas para pescarla.','The last beam is reflected in the lake. Use symmetry and coordinates to fish it out.','العارضة الأخيرة باينة فالبحيرة. استعمل التماثل والإحداثيات باش تجبدها.'))
]);
const TEMA={hoja:'Angulos'};
const NOM={agudo:tx('Agudo','Acute','حادة'),recto:tx('Recto','Right','قائمة'),obtuso:tx('Obtuso','Obtuse','منفرجة'),llano:tx('Llano','Straight','مستقيمة'),completo:tx('Completo','Full','كاملة')};
const P_CL=tx('Recto 90°. Agudo, menos de 90°. Obtuso, entre 90° y 180°. Llano 180°. Completo 360°.','Right 90°. Acute, less than 90°. Obtuse, between 90° and 180°. Straight 180°. Full 360°.','القائمة 90°. الحادة قل من 90°. المنفرجة بين 90° و180°. المستقيمة 180°. الكاملة 360°.');
const tipoDe=a=>a<90?'agudo':a===90?'recto':a<180?'obtuso':a===180?'llano':'completo';
const pol=(cx,cy,r,a)=>[+(cx+r*Math.cos(a*Math.PI/180)).toFixed(1),+(cy-r*Math.sin(a*Math.PI/180)).toFixed(1)];
const rayo=(cx,cy,r,a,c,g)=>lin(cx,cy,...pol(cx,cy,r,a),c,g);
const arco=(cx,cy,r,a,b,c)=>{ if(b-a>=360) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" fill-opacity=".35"/>`; const [x1,y1]=pol(cx,cy,r,a), [x2,y2]=pol(cx,cy,r,b); return `<path d="M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${b-a>180?1:0} 0 ${x2} ${y2}Z" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="2"/>`; };
/* ángulo de a grados girado gi */
const angulo=(a,gi,cx,cy,r)=>arco(cx,cy,r*.38,gi,gi+a,'#ff7a2f')+(a===90?`<path d="M${pol(cx,cy,r*.22,gi)}L${pol(cx,cy,r*.311,gi+45)}L${pol(cx,cy,r*.22,gi+90)}" fill="none" stroke="#27435e" stroke-width="2"/>`:'')+rayo(cx,cy,r,gi)+(a===360?'':rayo(cx,cy,r,gi+a))+pto(cx,cy);

/* 1 · rectas y partes */
const REL={par:tx('Paralelas','Parallel','متوازية'),per:tx('Perpendiculares','Perpendicular','متعامدة'),sec:tx('Secantes (no perpendiculares)','Intersecting (not perpendicular)','متقاطعة (ماشي متعامدة)')};
TIPOS.rectas={nuevo(){ return {k:uno(['par','per','sec']),g:ent(-20,20),o:mezcla(3)}; }, ver:q=>{ const ks=[q.k,...['par','per','sec'].filter(x=>x!==q.k)];
  const dos=q.k==='par'?lin(20,45,240,45)+lin(20,105,240,105,'#7c5cff'):q.k==='per'?lin(20,75,240,75)+lin(130,8,130,142,'#7c5cff'):lin(20,100,240,50)+lin(60,15,200,135,'#7c5cff');
  return opciones(t('¿Cómo son estas rectas?','What are these lines like?','كيفاش هاد المستقيمات؟'),ks.map(k=>esc(T(REL[k]))),q.o,tx('Paralelas: nunca se cortan. Perpendiculares: forman 4 ángulos rectos. Secantes: se cortan.','Parallel: never meet. Perpendicular: 4 right angles. Intersecting: they cross.','المتوازية ما كتلاقاش. المتعامدة كتدير 4 زوايا قائمة. المتقاطعة كتقطع.'),svg(260,150,`<g transform="rotate(${q.g} 130 75)">${dos}</g>`,300),'una'); }};
const PARTES=[tx('el vértice','the vertex','الرأس'),tx('un lado','a side','ضلع'),tx('la amplitud','the amplitude','فتحة الزاوية')];
TIPOS.partes={nuevo(){ return {p:azar(3),a:ent(40,75),g:ent(0,25)}; }, ver:q=>{
  return {titulo:`${t('Toca','Tap','ورك على')} ${esc(T(PARTES[q.p]))}`,vis:svg(260,170,angulo(q.a,q.g,50,150,170)+zona(0,50,150)+zona(1,...pol(50,150,140,q.g))+zona(2,...pol(50,150,66,q.g+q.a/2)),300),ok:q.p,pista:tx('Vértice: la esquina. Lados: las dos líneas. Amplitud: la abertura.','Vertex: the corner. Sides: the two lines. Amplitude: the opening.','الرأس: الركنة. الأضلاع: الخطين. الفتحة: المسافة بيناتهم.')}; }};
TIPOS.def_recta=banco(tx('Mira la ayuda: rectas y partes del ángulo.','Check the help: lines and parts of an angle.','شوف المساعدة.'),[
 [tx('Dos rectas que nunca se cortan son…','Two lines that never meet are…','جوج مستقيمات ما كيتلاقاو عمرهم هوما…'),REL.par,REL.per,tx('Secantes','Intersecting','متقاطعة')],
 [tx('Dos rectas que forman 4 ángulos rectos son…','Two lines that make 4 right angles are…','جوج مستقيمات كيديرو 4 زوايا قائمة هوما…'),REL.per,REL.par,tx('Curvas','Curved','منحنية')],
 [tx('El punto donde se juntan los lados es el…','The point where the sides meet is the…','النقطة فين كيتلاقاو الأضلاع هي…'),tx('Vértice','Vertex','الرأس'),tx('Lado','Side','الضلع'),tx('Grado','Degree','الدرجة')],
 [tx('¿Cuántos lados tiene un ángulo?','How many sides does an angle have?','شحال من ضلع عند الزاوية؟'),'2','1','3','4'],
 [tx('Las vías del tren son rectas…','Train tracks are lines that are…','السكة ديال التران مستقيمات…'),REL.par,REL.per,tx('Secantes','Intersecting','متقاطعة')],
 [tx('Las dos líneas del signo + son…','The two lines of the + sign are…','الخطين ديال + هوما…'),REL.per,REL.par,tx('Curvas','Curved','منحنية')]]);

/* 2 · clases de ángulos */
const AMP={agudo:()=>ent(4,14)*5,recto:()=>90,obtuso:()=>ent(22,32)*5,llano:()=>180,completo:()=>360};
TIPOS.clase={nuevo(){ const k=uno(Object.keys(AMP)); return {k,a:AMP[k](),g:ent(0,11)*15,o:mezcla(4)}; }, ver:q=>{ const ks=[q.k,...Object.keys(AMP).filter(x=>x!==q.k).slice(0,3)];
  return opciones(t('¿Qué ángulo es?','What angle is it?','شمن زاوية هادي؟'),ks.map(k=>esc(T(NOM[k]))),q.o,P_CL,svg(260,170,angulo(q.a,q.g,130,85,80),260)); }};
TIPOS.toca_clase={nuevo(){ const o=barajar(['agudo','recto','obtuso','llano']); return {o,a:o.map(k=>AMP[k]()),k:uno(o),g:o.map(k=>k==='llano'?0:ent(0,3)*5)}; }, ver:q=>({
  titulo:`${t('Toca el ángulo','Tap the angle','ورك على الزاوية')} <b>${esc(T(NOM[q.k])).toLowerCase()}</b>`,
  vis:svg(320,200,q.o.map((k,i)=>{ const x=(i%2)*160, y=Math.floor(i/2)*100, a=q.a[i], cx=x+(k==='llano'?80:k==='obtuso'?92:55), cy=y+78;
    return `<rect data-acc="toca" data-v="${i}" x="${x+4}" y="${y+4}" width="152" height="92" rx="12" fill="#fff" stroke="#c9bfff" stroke-width="3"/><g style="pointer-events:none">${angulo(a,q.g[i],cx,cy,62)}</g>`; }).join(''),340),ok:q.o.indexOf(q.k),pista:P_CL})};
TIPOS.grado_clase={nuevo(){ const k=uno(Object.keys(AMP)); return {k,a:AMP[k](),o:mezcla(4)}; }, ver:q=>{ const ks=[q.k,...Object.keys(AMP).filter(x=>x!==q.k).slice(0,3)];
  return opciones(`<b dir="ltr">${q.a}°</b> ${t('es un ángulo…','is a … angle','هي زاوية…')}`,ks.map(k=>esc(T(NOM[k]))),q.o,P_CL,'<div class="objeto">📐</div>'); }};
TIPOS.orden_ang={nuevo(){ return {a:barajar([ent(2,8)*5,90,ent(20,34)*5,uno([180,360])])}; }, ver:q=>({titulo:t('De MENOR a MAYOR','From SMALLEST to GREATEST','من الصغير للكبير'),vis:'',
  items:q.a.map(a=>({v:a,h:svg(90,70,angulo(a,0,a>90?45:20,a>180?35:58,a>180?30:a>90?40:55),90)})),pista:tx('Cuanto más abierto, mayor es el ángulo.','The wider it opens, the bigger the angle.','كلما تحلات كتر، كلما كبرات الزاوية.')})};
TIPOS.reloj_ang={nuevo(){ return {h:uno([1,2,3,4,5,6]),o:mezcla(4)}; }, ver:q=>{ const a=q.h*30, k=tipoDe(a), ks=[k,...Object.keys(AMP).filter(x=>x!==k).slice(0,3)];
  return opciones(t('¿Qué ángulo forman las agujas?','What angle do the hands make?','شمن زاوية كيديرو العقارب؟'),ks.map(k=>esc(T(NOM[k]))),q.o,P_CL,
   svg(170,170,`<circle cx="85" cy="85" r="78" fill="#fff" stroke="#27435e" stroke-width="5"/>`+rot(85,28,12)+rot(150,91,3)+rot(85,155,6)+rot(20,91,9)+rayo(85,85,52,90,'#27435e',5)+rayo(85,85,42,90-a,'#ff7a2f',7)+pto(85,85),190)); }};

/* 3 · transportador */
const transportador=a=>{ let s=`<path d="M20 170A140 140 0 0 1 300 170Z" fill="#dff2ff" stroke="#27435e" stroke-width="2"/>`;
  for(let g=0;g<=180;g+=10) s+=lin(...pol(160,170,128,g),...pol(160,170,140,g),'#27435e',2);
  for(let g=0;g<=180;g+=30){ const [x,y]=pol(160,170,112,g); s+=rot(x,y+(g%180?5:-4),g); }
  return svg(320,184,s+rayo(160,170,150,0,'#d7263d',4)+rayo(160,170,150,a,'#d7263d',4)+pto(160,170),400,'rej'); };
const P_TR=tx('Empieza en 0 y cuenta las rayas de 10 en 10.','Start at 0 and count the marks in tens.','بدا من 0 وعد الشرطات بـ 10.');
TIPOS.leer={nuevo(){ return {a:ent(2,16)*10}; }, ver:q=>escribe(t('¿Cuántos grados mide?','How many degrees?','شحال من درجة؟'),[{v:q.a,suf:'°'}],P_TR,transportador(q.a))};
TIPOS.elige_tr={nuevo(){ const a=ent(2,16)*10; const malos=[...new Set(barajar([180-a,a+30,a-30,a+10,a-10].filter(x=>x>0&&x<180&&x!==a)))].slice(0,3); return {a,o:barajar([a,...malos])}; },
  ver:q=>elige(t('¿Cuántos grados mide?','How many degrees?','شحال من درجة؟'),q.o.map(x=>({h:`<b dir="ltr">${x}°</b>`,ok:x===q.a})),P_TR,transportador(q.a))};
TIPOS.toca_grados={nuevo(){ const o=barajar([30,60,90,120,150]).slice(0,4); return {o,k:uno(o)}; }, ver:q=>({
  titulo:`${t('Toca el ángulo de','Tap the angle of','ورك على الزاوية ديال')} <b dir="ltr">${q.k}°</b>`,
  vis:svg(320,200,q.o.map((a,i)=>{ const x=(i%2)*160, y=Math.floor(i/2)*100;
    return `<rect data-acc="toca" data-v="${i}" x="${x+4}" y="${y+4}" width="152" height="92" rx="12" fill="#fff" stroke="#c9bfff" stroke-width="3"/><g style="pointer-events:none">${angulo(a,0,x+(a>90?92:55),y+80,66)}</g>`; }).join(''),340),ok:q.o.indexOf(q.k),pista:tx('90° es la esquina de un folio. Compara con ella.','90° is the corner of a sheet of paper. Compare with it.','90° هي ركنة الورقة. قارن معاها.')})};
const P_CO=tx('Recto = 90°, llano = 180°, completo = 360°. Resta lo que ya tienes.','Right = 90°, straight = 180°, full = 360°. Subtract what you have.','القائمة 90°، المستقيمة 180°، الكاملة 360°. نقص اللي عندك.');
TIPOS.falta_ang={nuevo(){ const k=uno([['recto',90],['llano',180],['completo',360]]); return {k:k[0],t:k[1],a:ent(2,k[1]/5-2)*5}; },
  ver:q=>escribe(`<span dir="ltr">${q.a}° + <span class="hueco">?</span> = ${q.t}°</span><br><small>${t('para un ángulo','to make an angle: ','باش تكمل زاوية')} ${esc(T(NOM[q.k])).toLowerCase()}</small>`,[{v:q.t-q.a,suf:'°'}],P_CO,'<div class="objeto">📐</div>')};

/* 4 · parejas */
const PAR={con:tx('Consecutivos','Consecutive','متتالية'),ady:tx('Adyacentes','Adjacent (on a line)','متجاورة (كتعطي 180°)'),opu:tx('Opuestos por el vértice','Vertically opposite','متقابلة بالرأس')};
const P_PA=tx('Consecutivos: comparten vértice y un lado. Adyacentes: además suman 180°. Opuestos por el vértice: miden igual, frente a frente.','Consecutive: share vertex and a side. Adjacent: also add up to 180°. Vertically opposite: equal, facing each other.','المتتالية: نفس الرأس وضلع. المتجاورة: كتعطي 180°. المتقابلة: قد قد ووجه لوجه.');
const parDib=(k,a,l1,l2)=>{ const cx=150, cy=k==='opu'?85:130, et=(g,r,s)=>rot(...pol(cx,cy+0,r,g),s);
  let s;
  if(k==='con') s=arco(cx,cy,42,20,20+a*.6,'#ff7a2f')+arco(cx,cy,42,20+a*.6,150,'#7c5cff')+rayo(cx,cy,120,20)+rayo(cx,cy,115,20+a*.6)+rayo(cx,cy,120,150);
  else if(k==='ady') s=arco(cx,cy,42,0,a,'#ff7a2f')+arco(cx,cy,42,a,180,'#7c5cff')+lin(15,cy,285,cy)+rayo(cx,cy,118,a)+(l1?et(a/2,66,l1)+et((a+180)/2,66,l2):'');
  else s=arco(cx,cy,40,0,a,'#ff7a2f')+arco(cx,cy,40,180,180+a,'#7c5cff')+lin(20,cy,280,cy)+lin(...pol(cx,cy,105,a),...pol(cx,cy,105,a+180))+(l1?et(a/2,62,l1)+et(a/2+180,62,l2):'');
  return svg(300,k==='opu'?170:145,s+pto(cx,cy),340); };
TIPOS.pareja={nuevo(){ return {k:uno(['con','ady','opu']),a:ent(10,26)*5,o:mezcla(3)}; }, ver:q=>{ const ks=[q.k,...['con','ady','opu'].filter(x=>x!==q.k)];
  return opciones(t('Los ángulos naranja y morado son…','The orange and purple angles are…','الزاوية الليمونية والموفية هوما…'),ks.map(k=>esc(T(PAR[k]))),q.o,P_PA,parDib(q.k,q.a),'una'); }};
TIPOS.ady={nuevo(){ return {a:ent(8,28)*5}; }, ver:q=>escribe(t('Son adyacentes. ¿Cuánto mide el morado?','They are adjacent. How big is the purple one?','هوما متجاورين. شحال فيها الموفية؟'),[{v:180-q.a,suf:'°'}],tx('Juntos suman 180°.','Together they add up to 180°.','بجوج كيعطيو 180°.'),parDib('ady',q.a,q.a+'°','?'))};
TIPOS.opu={nuevo(){ return {a:ent(8,28)*5}; }, ver:q=>escribe(t('Son opuestos por el vértice. ¿Cuánto mide el morado?','They are vertically opposite. How big is the purple one?','هوما متقابلين بالرأس. شحال فيها الموفية؟'),[{v:q.a,suf:'°'}],tx('Los opuestos por el vértice miden lo mismo.','Opposite angles are equal.','المتقابلين بالرأس قد قد.'),parDib('opu',q.a,q.a+'°','?'))};

/* 5 · simetría, traslación y coordenadas · rejilla 0–5 */
const GX=x=>40+x*40, GY=y=>220-y*40;
const rejilla=(extra)=>{ let s=''; for(let i=0;i<=5;i++) s+=lin(GX(i),GY(0),GX(i),GY(5),'#c9d6ea',2)+lin(GX(0),GY(i),GX(5),GY(i),'#c9d6ea',2)+rot(GX(i),242,i)+rot(18,GY(i)+5,i);
  return svg(260,250,s+lin(GX(0),GY(0),GX(5)+12,GY(0))+lin(GX(0),GY(0),GX(0),GY(5)-12)+(extra||''),300,'rej'); };
const zonas=()=>{ let s=''; for(let x=0;x<=5;x++) for(let y=0;y<=5;y++) s+=`<circle data-acc="toca" data-v="${x*10+y}" cx="${GX(x)}" cy="${GY(y)}" r="18" fill="#fff" fill-opacity="0"/>`; return s; };
const P_XY=tx('Primero a la derecha (x) y después hacia arriba (y).','First go right (x), then up (y).','اللول لليمين (x) ومن بعد للفوق (y).');
TIPOS.toca_xy={nuevo(){ return {x:ent(0,5),y:ent(0,5)}; }, ver:q=>({titulo:`${t('Toca el punto','Tap the point','ورك على النقطة')} <b dir="ltr">(${q.x}, ${q.y})</b>`,vis:rejilla(zonas()),ok:q.x*10+q.y,pista:P_XY})};
TIPOS.lee_xy={nuevo(){ return {x:ent(0,5),y:ent(0,5)}; }, ver:q=>escribe(t('Escribe las coordenadas de la estrella (x e y)','Write the star’s coordinates (x and y)','كتب إحداثيات النجمة (x و y)'),[{v:q.x},{v:q.y}],P_XY,rejilla(rot(GX(q.x),GY(q.y)+8,'⭐')))};
TIPOS.traslada={nuevo(){ const x=ent(0,5), y=ent(0,5); let dx,dy; do{ dx=ent(-3,3); dy=ent(-3,3); }while((!dx&&!dy)||x+dx<0||x+dx>5||y+dy<0||y+dy>5); return {x,y,dx,dy}; }, ver:q=>{
  const paso=(n,a,b)=>n?`${Math.abs(n)} ${n>0?a:b}`:'';
  const orden=[paso(q.dx,t('a la derecha','right','لليمين'),t('a la izquierda','left','لليسر')),paso(q.dy,t('hacia arriba','up','للفوق'),t('hacia abajo','down','للتحت'))].filter(Boolean).join(t(' y ',' and ',' و '));
  return {titulo:`${t('Traslada el punto','Move the point','زيح النقطة')}: <span dir="auto">${orden}</span>`,vis:rejilla(pto(GX(q.x),GY(q.y),'#d7263d',10)+zonas()),ok:(q.x+q.dx)*10+q.y+q.dy,pista:tx('Cuenta los cuadros uno a uno.','Count the squares one by one.','عد المربعات واحد بواحد.')}; }};
TIPOS.simetrico={nuevo(){ const e=uno([2,3]); return {x:e===3?1:ent(0,1),y:ent(0,5),e}; }, ver:q=>{ const ox=2*q.e-q.x;
  return {titulo:t('Toca el punto simétrico respecto al eje morado','Tap the mirror point across the purple axis','ورك على النقطة المتماثلة بالنسبة للمحور الموفي'),
  vis:rejilla(lin(GX(q.e),GY(0),GX(q.e),GY(5)-8,'#7c5cff',5,'stroke-dasharray="9 7"')+pto(GX(q.x),GY(q.y),'#d7263d',10)+zonas()),ok:ox*10+q.y,pista:tx('A la misma distancia del eje, pero al otro lado y a la misma altura.','Same distance from the axis, on the other side, same height.','نفس البعد على المحور، من الجهة لخرى، ونفس العلو.')}; }};
const FIGS=[['<path d="M50 8L92 88H8Z"/>',true],['<rect x="14" y="14" width="72" height="72"/>',true],['<path d="M50 88C-10 48 14 4 50 30C86 4 110 48 50 88Z"/>',true],['<path d="M12 40L50 8l38 32v48H12Z"/>',true],['<path d="M20 10h30v55h38v24H20Z"/>',false],['<path d="M10 80L34 20h56L66 80Z"/>',false],['<path d="M10 85h80L10 20Z"/>',false],['<path d="M12 12h70v26H42v16h30v24H42v12H12Z"/>',false]];
TIPOS.eje={nuevo(){ const si=!!azar(2), b=FIGS.map((f,i)=>i).filter(i=>FIGS[i][1]===si); return {i:uno(b)}; }, ver:q=>{ const si=FIGS[q.i][1];
  return elige(t('¿La línea morada es un eje de simetría?','Is the purple line an axis of symmetry?','واش الخط الموفي محور التماثل؟'),[{h:t('Sí','Yes','إيه'),ok:si},{h:'No',ok:!si}],tx('Si doblas por el eje, las dos mitades coinciden.','If you fold on the axis, both halves match.','إلا طويتي من المحور، النصين كيتطابقو.'),
   svg(100,100,`<g fill="#ffd9a8" stroke="#8a4b12" stroke-width="3">${FIGS[q.i][0]}</g>`+lin(50,2,50,98,'#7c5cff',3,'stroke-dasharray="7 5"'),190)); }};

TEMA.teoria=[
 ()=>p('Un ángulo es la zona entre dos semirrectas que salen del mismo punto.','An angle is the space between two rays from the same point.','الزاوية هي المساحة بين جوج أنصاف مستقيمات خارجين من نفس النقطة.')+svg(260,150,angulo(55,0,50,130,170)+rot(40,148,'V'))+h('Partes','Parts','الأجزاء')+p('Vértice, dos lados y amplitud (abertura).','Vertex, two sides and amplitude (opening).','الرأس، جوج أضلاع والفتحة.')+h('Rectas','Lines','المستقيمات')+p('Paralelas: nunca se cortan. Secantes: se cortan. Perpendiculares: se cortan formando 4 ángulos rectos.','Parallel: never meet. Intersecting: they cross. Perpendicular: they cross making 4 right angles.','المتوازية ما كتلاقاش. المتقاطعة كتقطع. المتعامدة كتدير 4 زوايا قائمة.'),
 ()=>['agudo','recto','obtuso','llano','completo'].map(k=>`<h4>${esc(T(NOM[k]))}</h4>`+svg(120,90,angulo({agudo:45,recto:90,obtuso:135,llano:180,completo:360}[k],0,k==='agudo'||k==='recto'?35:60,k==='completo'?45:75,k==='completo'?38:52),120)).join('')+p('Recto = 90°. Agudo, menos. Obtuso, más. Llano = 2 rectos. Completo = 4 rectos.','Right = 90°. Acute is less. Obtuse is more. Straight = 2 right angles. Full = 4.','القائمة 90°. الحادة قل. المنفرجة كتر. المستقيمة جوج قائمين. الكاملة ربعة.'),
 ()=>p('Los ángulos se miden en grados (°) con el transportador.','Angles are measured in degrees (°) with a protractor.','الزوايا كتتقاس بالدرجات (°) بالمنقلة.')+transportador(60)+p('1) Centro en el vértice. 2) Un lado en el 0. 3) Lee dónde cae el otro lado. Este mide 60°.','1) Centre on the vertex. 2) One side on 0. 3) Read where the other side falls. This one is 60°.','1) المركز فوق الرأس. 2) ضلع فوق 0. 3) قرا فين جا الضلع الآخر. هادي 60°.'),
 ()=>h('Consecutivos','Consecutive','المتتالية')+parDib('con',100)+h('Adyacentes (suman 180°)','Adjacent (add to 180°)','المتجاورة (180°)')+parDib('ady',60,'60°','120°')+h('Opuestos por el vértice (iguales)','Vertically opposite (equal)','المتقابلة بالرأس (قد قد)')+parDib('opu',50,'50°','50°'),
 ()=>p('Simetría: al doblar por el eje las dos mitades coinciden. Traslación: la figura se mueve sin girar.','Symmetry: folding on the axis, halves match. Translation: the shape slides without turning.','التماثل: ملي تطوي من المحور النصين كيتطابقو. الإزاحة: الشكل كيتحرك بلا ما يدور.')+h('Coordenadas','Coordinates','الإحداثيات')+rejilla(pto(GX(3),GY(2),'#d7263d',9))+p('El punto rojo es (3, 2): 3 a la derecha y 2 arriba.','The red point is (3, 2): 3 right and 2 up.','النقطة الحمرا هي (3, 2): 3 لليمين و2 للفوق.')
];
const BOSS=(n,h,tipos,b)=>M(n,h,tipos,8,b,true);
TEMA.mundos=[
 [M(tx('Los tres caminos','The three paths','الطرق الثلاثة'),tx('Mira cómo se cruzan las rectas.','Look how the lines cross.','شوف كيفاش كيتقاطعو المستقيمات.'),['rectas'],5,'duende'),
  M(tx('El mapa roto','The torn map','الخريطة المقطعة'),tx('Toca la parte del ángulo que te pido.','Tap the part of the angle I ask for.','ورك على الجزء ديال الزاوية اللي طلبت.'),['partes'],5,'murcielago'),
  M(tx('El acertijo del troll','The troll’s riddle','لغز الغول'),tx('Responde sobre rectas y ángulos.','Answer about lines and angles.','جاوب على المستقيمات والزوايا.'),['def_recta'],5,'troll'),
  M(tx('El puente viejo','The old bridge','القنطرة القديمة'),tx('Rectas y partes, todo mezclado.','Lines and parts, all mixed.','المستقيمات والأجزاء مخلطين.'),['rectas','partes'],6,'arana'),
  BOSS(tx('¡El gólem del cruce!','The crossroads golem!','غول المفترق!'),tx('El gólem corta los caminos. Cada fallo te quita un corazón.','The golem cuts the paths. Each mistake costs a heart.','الغول كيقطع الطرق. كل غلطة كتنقص قلب.'),['rectas','partes','def_recta'],'golem')],
 [M(tx('Escalones','The steps','الدروج'),tx('Di qué clase de ángulo es cada escalón.','Say what kind of angle each step is.','قول شمن زاوية فكل درجة.'),['clase'],6,'murcielago'),
  M(tx('Las ventanas','The windows','الشراجم'),tx('Toca la ventana con el ángulo pedido.','Tap the window with the right angle.','ورك على الشرجم اللي فيه الزاوية المطلوبة.'),['toca_clase'],5,'duende'),
  M(tx('El reloj de la torre','The tower clock','ماگانة البرج'),tx('Mira las agujas y los grados.','Look at the hands and the degrees.','شوف العقارب والدرجات.'),['reloj_ang','grado_clase'],6,'buho'),
  M(tx('Las antorchas','The torches','المشاعل'),tx('Ordena los ángulos del menor al mayor.','Order the angles from smallest to greatest.','رتب الزوايا من الصغيرة للكبيرة.'),['orden_ang'],3,'lobo'),
  BOSS(tx('¡El dragón de la torre!','The tower dragon!','تنين البرج!'),tx('El dragón abre sus fauces en ángulo. ¿Sabes cuál es?','The dragon opens its jaws at an angle. Do you know which?','التنين كيحل فمو بزاوية. عرفتي شمن وحدة؟'),['clase','toca_clase','grado_clase','reloj_ang'],'dragon')],
 [M(tx('El transportador','The protractor','المنقلة'),tx('Lee los grados y elige.','Read the degrees and choose.','قرا الدرجات وختار.'),['elige_tr'],5,'troll'),
  M(tx('Las vagonetas','The mine carts','العربات'),tx('Lee el transportador y escribe los grados.','Read the protractor and write the degrees.','قرا المنقلة وكتب الدرجات.'),['leer'],5,'murcielago'),
  M(tx('Las llaves','The keys','السوارت'),tx('Toca el ángulo que mide lo que te digo.','Tap the angle with that measure.','ورك على الزاوية اللي فيها هاد القياس.'),['toca_grados'],5,'duende'),
  M(tx('Lo que falta','What is missing','اللي خاص'),tx('Completa el ángulo recto, llano o completo.','Complete the right, straight or full angle.','كمل الزاوية القائمة ولا المستقيمة ولا الكاملة.'),['falta_ang'],5,'momia'),
  BOSS(tx('¡La momia de la mina!','The mine mummy!','مومياء المنجم!'),tx('La momia guarda la viga. Mide sin fallar.','The mummy guards the beam. Measure without mistakes.','المومياء حاضية العارضة. قيس بلا غلط.'),['leer','toca_grados','falta_ang','elige_tr'],'momia')],
 [M(tx('Las parejas','The pairs','الأزواج'),tx('Descubre qué pareja forman.','Find what pair they make.','عرف شمن زوج كيكونو.'),['pareja'],5,'duende'),
  M(tx('El tronco partido','The split log','العود المقسوم'),tx('Los adyacentes suman 180 grados.','Adjacent angles add up to 180 degrees.','المتجاورين كيعطيو 180 درجة.'),['ady'],5,'arana'),
  M(tx('Las tijeras','The scissors','المقص'),tx('Los opuestos por el vértice miden igual.','Vertically opposite angles are equal.','المتقابلين بالرأس قد قد.'),['opu'],5,'troll'),
  M(tx('Las lianas','The vines','الحبال'),tx('Mezcla de parejas. Fíjate bien.','Mixed pairs. Look carefully.','أزواج مخلطين. رد البال.'),['pareja','ady','opu'],6,'lobo'),
  BOSS(tx('¡El lobo del bosque!','The forest wolf!','ديب الغابة!'),tx('El lobo solo huye de quien domina las parejas.','The wolf only flees from those who master the pairs.','الديب كيهرب غير من اللي كيعرف الأزواج.'),['pareja','ady','opu','falta_ang'],'lobo')],
 [M(tx('El reflejo','The reflection','الخيال'),tx('¿Es un eje de simetría?','Is it an axis of symmetry?','واش هو محور التماثل؟'),['eje'],6,'fantasma'),
  M(tx('Las boyas','The buoys','العوامات'),tx('Toca el punto con sus coordenadas.','Tap the point using its coordinates.','ورك على النقطة بالإحداثيات.'),['toca_xy','lee_xy'],6,'tiburon'),
  M(tx('El barco','The boat','الفلوكة'),tx('Traslada el punto por la cuadrícula.','Move the point across the grid.','زيح النقطة فالكوادرياج.'),['traslada'],5,'serpiente'),
  M(tx('Agua de espejo','Mirror water','الما بحال المراية'),tx('Busca el punto simétrico.','Find the mirror point.','قلب على النقطة المتماثلة.'),['simetrico'],5,'fantasma'),
  BOSS(tx('¡El tiburón del lago!','The lake shark!','قرش البحيرة!'),tx('El tiburón tiene la última viga. ¡A por ella!','The shark has the last beam. Get it!','القرش عندو العارضة الأخيرة. جيبها!'),['eje','toca_xy','traslada','simetrico','lee_xy'],'tiburon')]
];
