const ojos=(x1,x2,y,c='#2b1a0a')=>`<circle cx="${x1}" cy="${y}" r="7" fill="#fff"/><circle cx="${x2}" cy="${y}" r="7" fill="#fff"/><circle cx="${x1-2}" cy="${y+1}" r="3.5" fill="${c}"/><circle cx="${x2-2}" cy="${y+1}" r="3.5" fill="${c}"/>`;
const BICHOS={
 troll:`<ellipse cx="320" cy="112" rx="48" ry="44" fill="#8d97ad"/><circle cx="320" cy="68" r="32" fill="#a3adc2"/><path d="M294 44l-8-22 22 12zM346 44l8-22-22 12z" fill="#6d768c"/>${ojos(309,331,64)}<path d="M304 86q16 8 32 0l-4 10-6-6-6 8-6-8-6 6z" fill="#fff"/><ellipse cx="270" cy="124" rx="14" ry="22" fill="#8d97ad"/><ellipse cx="370" cy="124" rx="14" ry="22" fill="#8d97ad"/>`,
 golem:`<path d="M270 160V60q50-52 100 0v100z" fill="#6b5b8a" stroke="#3d2f5c" stroke-width="6"/><path d="M320 24v136" stroke="#3d2f5c" stroke-width="4"/>${ojos(302,338,76,'#0ff')}<path d="M296 108h48" stroke="#7df9ff" stroke-width="6" stroke-linecap="round"/><g fill="#7df9ff"><path d="M290 126l8 12-8 12-8-12zM350 126l8 12-8 12-8-12z"/></g>`,
 duende:`<path d="M296 160l8-60h32l8 60z" fill="#8b4a9e"/><circle cx="320" cy="78" r="30" fill="#7ed957"/><path d="M292 72l-30-18 24 34zM348 72l30-18-24 34z" fill="#7ed957"/><path d="M290 58q30-44 60 0z" fill="#d7263d"/>${ojos(309,331,76)}<path d="M306 94q14 12 28 0" stroke="#1f5c16" stroke-width="4" fill="none"/><circle cx="360" cy="130" r="18" fill="#ffd23f" stroke="#b7791f" stroke-width="4"/><circle cx="268" cy="146" r="12" fill="#ffd23f" stroke="#b7791f" stroke-width="3"/>`,
 serpiente:`<path d="M262 160q10-40 50-30t46-24q8-30-24-40" fill="none" stroke="#e8481c" stroke-width="30" stroke-linecap="round"/><path d="M262 160q10-40 50-30t46-24q8-30-24-40" fill="none" stroke="#ffb02e" stroke-width="8" stroke-dasharray="6 16" stroke-linecap="round"/><ellipse cx="322" cy="60" rx="34" ry="26" fill="#ff5a2f"/>${ojos(308,330,52,'#600')}<path d="M290 70l-22 6 12 2-8 10 22-12z" fill="#ff2d55"/>`,
 ogro:`<path d="M262 162q0-78 58-78t58 78z" fill="#4f9e6a"/><circle cx="320" cy="64" r="44" fill="#66bd80"/><path d="M286 36l-20-30 36 16zM354 36l20-30-36 16z" fill="#fff0c2"/>${ojos(305,335,56,'#900')}<path d="M294 40l24 10M346 40l-24 10" stroke="#1d4a2c" stroke-width="6" stroke-linecap="round"/><path d="M296 84q24 14 48 0" stroke="#1d4a2c" stroke-width="7" fill="none"/><path d="M304 88l5-14 6 16zM336 88l-5-14-6 16z" fill="#fff"/><rect x="268" y="118" width="104" height="14" fill="#6b3f1d"/><path d="M320 108l18 18-18 20-18-20z" fill="#7df9ff" stroke="#fff" stroke-width="3"/>`
};

Object.assign(BICHOS,{
 tiburon:`<path d="M262 162q-4-92 62-112q56 20 56 112z" fill="#7c8ca3"/><path d="M318 52q4-34 40-44-14 24-4 54z" fill="#65748c"/><path d="M268 120l-30 26 34 4zM376 118l20 30-26 0z" fill="#65748c"/>${ojos(300,348,88,'#600')}<path d="M286 110q38 62 74 0q-37 18-74 0z" fill="#7a1020"/><path d="M290 112l7 14 6-10 7 15 7-12 7 14 7-14 6 12 7-15 6 10 7-14q-33 14-67 0z" fill="#fff"/>`,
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


/* ====== motor común de las mazmorras (temas 6, 7 y 8) ====== */
const rango=(a,b)=>[...Array(Math.max(0,b-a)).keys()].map(i=>a+i);
const azar=n=>Math.floor(Math.random()*n), ent=(a,b)=>a+azar(b-a+1), uno=a=>a[azar(a.length)];
const t=(es,en,ar)=>esc(L==='en'?en:L==='ar'?ar:es);
/* número con la coma o el punto del idioma; miles con punto solo a partir de 10.000 */
const num=(v,cifras)=>{ let s=cifras===undefined?String(Math.round(v*1000)/1000):v.toFixed(cifras); return L==='en'?s:s.replace('.',','); };
const distintas=(lista,clave,cuantas)=>{ const o=[]; for(const c of lista){ if(o.length<(cuantas||4)&&!o.some(x=>clave(x)===clave(c))) o.push(c); } return barajar(o); };
const signo=(a,b)=>a<b?'<':a>b?'>':'=';
/* constructores de preguntas para ver() */
const elige=(titulo,ops,pista,vis,cols)=>({titulo,ops,pista,vis:vis||'',cols});
const duelo=(a,b,ta,tb,pista,vis)=>elige(`<span class="par" dir="ltr">${ta} <span class="hueco">?</span> ${tb}</span>`,['<','=','>'].map(x=>({h:`<b class="signo" dir="ltr">${esc(x)}</b>`,ok:x===signo(a,b)})),pista,vis,'tres');
const escribe=(titulo,campos,pista,vis)=>({titulo,campos,pista,vis:vis||''});

const mision=g=>TEMA.mundos[g.n-1][g.idx];
const datos=n=>(S.extra.d&&S.extra.d['m'+n])||[];
const puntos=n=>datos(n).slice(0,5).reduce((s,x)=>s+(x?Math.max(4,20-2*x.f):0),0);
const tiempo=n=>datos(n).slice(0,5).reduce((s,x)=>s+(x?x.s:0),0);
const hecho5=n=>[0,1,2,3,4].every(i=>datos(n)[i]);
const reloj=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const nivel=()=>1+SECC.reduce((s,m)=>s+S.prog[m.id].s.filter(v=>v>0).length,0);
const estrellas=f=>f===0?3:f<3?2:1;
const HOJA=n=>TEMA.hoja+'_Mazmorra'+n;
const botonAyuda=()=>`<button class="btn btn-oro" data-acc="ayuda">📖 ${t('Ayuda','Help','مساعدة')}</button>`;
function ayuda(n){ ventana({titulo:t('Libro mágico','Magic book','كتاب السحر'),html:`<div class="teoria" dir="${L==='ar'?'rtl':'ltr'}">${TEMA.teoria[n-1]()}</div>`}); }
/* teoría: p(es,en,ar) párrafo · h() título · ej() ejemplo */
const p=(es,en,ar)=>`<p>${t(es,en,ar)}</p>`, h=(es,en,ar)=>`<h4>${t(es,en,ar)}</h4>`, ej=x=>`<p class="ej" dir="ltr">${x}</p>`;
function repasar(){ for(const m of SECC){ const d=datos(m.id)[4], pr=S.prog[m.id]; if(d&&hecho5(m.id)&&!pr.s[4]){ pr.s[4]=estrellas(d.f); guardarPerfil(); } } }

function crea(tipo,usados){ let q,k,v=0; do{ q=Object.assign({tipo},TIPOS[tipo].nuevo()); k=JSON.stringify(q); }while(usados.includes(k)&&++v<30); usados.push(k); return Object.assign(q,{sel:0,txt:[],puestas:[],hechos:[]}); }
const ver=q=>TIPOS[q.tipo].ver(q);
const clase=v=>v.ops?'opc':v.campos?'tecla':v.items?'orden':v.piezas?'montar':'toca';
const valor=s=>s===''||s===undefined?NaN:Number(s.replace(',','.'));
const igual=(a,b)=>Math.abs(a-b)<1e-9;
const textoNum=x=>String(Math.round(x*1000)/1000).replace('.',',');

const RETO = {
  nuevo(g){ g.msg=mision(g).h; return {fase:'historia',i:0,fallos:0,vidas:5,usados:[],fx:'',t0:0,q:null,nom:'',ape:'',env:''}; },
  resuelve(g){
    const s=g.st, q=s.q, b=a=>`#retoCaja [data-acc="${a}"]`, d=(a,x)=>`${b(a)}[data-v="${x}"]`;
    if(s.fase==='historia') return b('empezar'); if(s.fase==='victoria') return b('seguirV');
    const v=ver(q), k=clase(v);
    if(k==='opc') return d('elige',v.ops.findIndex(o=>o.ok));
    if(k==='toca') return d('toca',v.ok);
    if(k==='orden'){ const quedan=v.items.map((x,i)=>i).filter(i=>!q.hechos.includes(i)); return d('orden',quedan.reduce((a,i)=>v.items[i].v<v.items[a].v?i:a,quedan[0])); }
    if(k==='tecla'){ for(let i=0;i<v.campos.length;i++){ const meta=textoNum(v.campos[i].v), ya=q.txt[i]||''; if(igual(valor(ya),v.campos[i].v)) continue; if(q.sel!==i) return d('campo',i); if(!meta.startsWith(ya)) return d('tec','x'); return d('tec',meta[ya.length]); } return b('atacar'); }
    const suma=q.puestas.reduce((a,i)=>a+v.piezas[i].v,0); if(igual(suma,v.meta)) return b('atacar'); if(suma>v.meta) return b('quitar');
    let mejor=-1; v.piezas.forEach((x,i)=>{ if(x.v<=v.meta-suma+1e-9&&(mejor<0||x.v>v.piezas[mejor].v)) mejor=i; }); return mejor<0?b('quitar'):d('pieza',mejor);
  },
  pinta(caja,g){
    const s=g.st, m=mision(g), tt=o=>esc(T(o));
    if(s.fase==='historia'){ caja.innerHTML=escena(g.n,m.bicho)+`<p class="reto-t">${tt(m.n)}</p><div class="fila-b"><button class="btn btn-ok grande" data-acc="empezar">⚔️ ${t('Empezar','Start','بدا')}</button>${botonAyuda()}</div>`; return; }
    if(s.fase==='victoria'){
      caja.innerHTML=`<p class="reto-t">💎 ${g.n===5?t('¡Has salvado el Reino!','You saved the Kingdom!','نقدتي المملكة!'):t('¡Pieza recuperada!','Piece recovered!','رجعتي طرف!')}</p>
      <div class="fila-b"><span class="nivel">${puntos(g.n)} ${t('puntos','points','نقطة')} · ${reloj(tiempo(g.n))}</span></div>
      ${s.env==='ok'?`<p class="reto-t">✅ ${t('Enviado al Salón','Sent to the Hall','تصيفط للقاعة')}</p>`:`<div class="guardar" style="margin-top:14px">
      <input id="hn" maxlength="20" autocomplete="off" data-c="nom" placeholder="${t('Nombre','Name','السمية')}" value="${esc(s.nom)}">
      <input id="ha" maxlength="30" autocomplete="off" data-c="ape" placeholder="${t('Apellido','Surname','النسب')}" value="${esc(s.ape)}">
      <button class="btn btn-oro" data-acc="enviar"${s.env==='si'?' disabled':''}>🏆 ${t('Guardar','Save','سجل')}</button></div>`}
      <div class="fila-b"><button class="btn btn-ok" data-acc="seguirV">${t('Continuar','Continue','كمل')}</button></div>`;
      $$('[data-c]',caja).forEach(i=>i.oninput=()=>{ s[i.dataset.c]=i.value; }); return; }
    const q=s.q, v=ver(q), k=clase(v);
    const marcas=`<div class="marcas">`+(m.jefe?`<span dir="ltr">${'❤️'.repeat(s.vidas)}${'🖤'.repeat(5-s.vidas)}</span>`:`<span dir="ltr">${s.i+1} / ${m.total}</span>`)+`<span class="vida"><i style="width:${(1-s.i/m.total)*100}%"></i></span></div>`;
    const dibujo=escena(g.n,m.bicho,s.fx); s.fx='';
    const atacar=`<button class="btn btn-ok" data-acc="atacar">⚡ ${t('¡Atacar!','Attack!','هجم!')}</button>`;
    const pie=b=>`<div class="fila-b">${b?atacar:''}${botonAyuda()}</div>`;
    let x=`<p class="reto-t">${v.titulo}</p>${v.vis}`;
    if(k==='opc') x+=`<div class="opc${v.cols?' '+v.cols:''}"${v.cols==='tres'?' dir="ltr"':''}>${v.ops.map((o,i)=>`<button class="btn btn-pri" data-acc="elige" data-v="${i}">${o.h}</button>`).join('')}</div>${pie()}`;
    else if(k==='toca') x+=pie();
    else if(k==='orden') x+=`<div class="opc">${v.items.map((o,i)=>{ const pos=q.hechos.indexOf(i); return `<button class="btn ${pos<0?'btn-pri':'btn-ok'}" data-acc="orden" data-v="${i}"${pos<0?'':' disabled'}>${pos<0?'':`<small>${pos+1}.º</small> `}${o.h}</button>`; }).join('')}</div>${pie()}`;
    else if(k==='tecla'){
      x+=`<div class="campos" dir="ltr">${v.campos.map((c,i)=>`<button class="campo-n${q.sel===i?' on':''}" data-acc="campo" data-v="${i}" aria-label="${i+1}"><output>${esc(L==='en'?(q.txt[i]||'').replace(',','.'):(q.txt[i]||''))||'&nbsp;'}</output></button>${c.suf?`<b>${esc(c.suf)}</b>`:''}`).join('')}</div>
      <div class="teclado" dir="ltr">${['1','2','3','x','4','5','6',',','7','8','9','0'].map(c=>`<button class="btn btn-gris" data-acc="tec" data-v="${c}"${c==='x'?` aria-label="${t('Borrar','Delete','مسح')}"`:''}>${c==='x'?'⌫':c===','&&L==='en'?'.':c}</button>`).join('')}</div>${pie(1)}`;
    } else x+=`<div class="puestas" dir="ltr">${q.puestas.map(i=>`<span>${v.piezas[i].h}</span>`).join('')||'<span class="vacio">&nbsp;</span>'}</div><div class="piezas" dir="ltr">${v.piezas.map((o,i)=>`<button class="btn btn-pri" data-acc="pieza" data-v="${i}">${o.h}</button>`).join('')}<button class="btn btn-gris" data-acc="quitar" aria-label="${t('Borrar','Delete','مسح')}">⌫</button></div>${pie(1)}`;
    caja.innerHTML=marcas+`<div class="dos">${dibujo}<div class="tarea k-${k}">${x}</div></div>`;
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
const jugando=()=>act.p==='reto'&&G&&!G.hecho&&G.st.fase==='juego';
const ACCIONES = {
  ayuda(){ SND.fx('tap'); ayuda(act.p==='reto'?G.n:act.params.n); },
  empezar(){ const s=G.st; G.medias=true; s.fase='juego'; s.t0=Date.now(); siguienteQ(); SND.fx('pop'); decir(mision(G).n); repinta(); },
  elige(b){ const v=ver(G.st.q); if(v.ops[+b.dataset.v].ok) return acierto(); fallo(v.pista); },
  toca(b){ const v=ver(G.st.q); if(+b.dataset.v===v.ok) return acierto(); fallo(v.pista); },
  orden(b){ const q=G.st.q, v=ver(q), i=+b.dataset.v; if(q.hechos.includes(i)) return;
    if(v.items.some((o,j)=>!q.hechos.includes(j)&&o.v<v.items[i].v)) return fallo(v.pista);
    q.hechos.push(i); G.medias=true; if(q.hechos.length===v.items.length) return acierto(); SND.fx('pop'); repinta(); },
  campo(b){ G.st.q.sel=+b.dataset.v; SND.fx('tap'); repinta(); },
  tec(b){ const q=G.st.q, c=b.dataset.v; let x=q.txt[q.sel]||'';
    if(c==='x') x=x.slice(0,-1); else if(x.length<6&&!(c===','&&(x.includes(',')||!x))) x=x==='0'&&c!==','?c:x+c;
    q.txt[q.sel]=x; SND.fx('tap'); repinta(); },
  pieza(b){ const q=G.st.q; if(q.puestas.length<14) q.puestas.push(+b.dataset.v); SND.fx('pop'); repinta(); },
  quitar(){ G.st.q.puestas.pop(); SND.fx('tap'); repinta(); },
  atacar(){ const q=G.st.q, v=ver(q);
    if(v.campos){ if(v.campos.some((c,i)=>!q.txt[i])){ SND.fx('error'); toast(t('Escribe la respuesta','Write the answer','كتب الجواب')); return; }
      return v.campos.every((c,i)=>igual(valor(q.txt[i]),c.v))?acierto():fallo(v.pista); }
    return igual(q.puestas.reduce((a,i)=>a+v.piezas[i].v,0),v.meta)?acierto():fallo(v.pista); },
  seguirV(){ G.st.fase='juego'; fin(G.st.est); },
  async enviar(){
    const s=G.st, name=s.nom.trim(), surname=s.ape.trim();
    if(!name||!surname){ SND.fx('error'); toast(t('Escribe nombre y apellido','Write name and surname','كتب السمية والنسب')); return; }
    if(s.env) return; s.env='si'; repinta(); const g=G;
    try{ await fetch(URL_HOF,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({sheet:HOJA(g.n),action:'write',data:{score:puntos(g.n),time:tiempo(g.n),name,surname}})}); s.env='ok'; SND.fx('logro'); }
    catch(e){ s.env=''; toast(t('No se ha podido enviar','Could not send','ما تصيفطش')); }
    if(G===g&&s.fase==='victoria') repinta();
  },
  salonN(b){ SND.fx('tap'); ir('salon',{n:+b.dataset.n},true); },
  nueva(){ ventana({titulo:t('¿Nueva partida?','New game?','لعبة جديدة؟'),html:`<p>${t('Se borra el progreso de este equipo.','This erases the progress on this device.','غادي يتمسح التقدم من هاد الجهاز.')}</p>`,
    botones:[{txt:t('No','No','لا'),cls:'btn-gris'},{txt:t('Sí, borrar','Yes, erase','إيه، مسح'),cls:'btn-rojo',fn:()=>{ S.prog=normalizarProg({}); S.extra={t:0,d:{}}; guardarPerfil(); vMapa(); }}]}); },
  leerH(){ VOZ.decir(SECC[act.params.n-1].intro); }
};
const PANT = {
  salon(caja,pr){
    const n=clamp((pr&&pr.n)|0||1,1,5);
    caja.innerHTML=barra('🏆 '+t('Salón','Hall of Fame','قاعة الأبطال'))+`<div class="pestanas" dir="ltr">${SECC.map(m=>`<button class="btn ${m.id===n?'btn-oro':'btn-gris'}" data-acc="salonN" data-n="${m.id}" aria-label="${esc(T(m.nombre))}" aria-pressed="${m.id===n}">${m.emoji}</button>`).join('')}</div>
    <section class="panel"><p class="reto-t">${esc(T(SECC[n-1].nombre))}</p><div id="salonCaja"><p class="reto-t">${t('Cargando…','Loading…','كيتحمل…')}</p></div></section>`;
    const c=new AbortController(), tm=setTimeout(()=>c.abort(),8000), el=$('#salonCaja');
    fetch(URL_HOF+'?action=read&sheet='+encodeURIComponent(HOJA(n)),{signal:c.signal}).then(r=>r.json()).then(d=>{
      if(d.status!=='success') throw 0; const f=(d.data||[]).slice(0,10);
      el.innerHTML=f.length?`<table class="hof-t">${f.map((x,i)=>`<tr><td>${['🥇','🥈','🥉'][i]||i+1}</td><td>${esc((x.name||'')+' '+(x.surname||''))}</td><td><b>${esc(x.score)}</b></td><td dir="ltr">${isFinite(+x.time)?reloj(+x.time):'–'}</td></tr>`).join('')}</table>`
        :`<p class="reto-t">${t('Todavía no hay nadie','Nobody yet','ما كاين حتى واحد')}</p>`;
    }).catch(()=>{ el.innerHTML=`<p class="reto-t">${t('No se ha podido cargar','Could not load','ما تحملش')}</p>`; }).finally(()=>clearTimeout(tm));
  }
};
setTimeout(()=>{
  if(typeof tarjeta!=="function") return;
  const mapa0=vMapa; vMapa=()=>{ repasar(); mapa0(); const c=$('.resumen'); if(c) c.insertAdjacentHTML('beforeend',`<button class="chip nueva" data-acc="nueva">🔄 ${t('Nueva partida','New game','لعبة جديدة')}</button>`); };
  const sec0=vSeccion; vSeccion=n=>{ repasar(); sec0(n); const c=$('.mundo-cab'); if(!c) return;
    c.insertAdjacentHTML('afterend',`<section class="panel historia-m" dir="${L==='ar'?'rtl':'ltr'}"><p>${esc(T(SECC[n-1].intro))}</p><div class="fila-b"><span class="nivel">⭐ ${t('Nivel','Level','المستوى')} ${nivel()}</span><button class="btn btn-pri" data-acc="leerH">🔊 ${t('Escuchar','Listen','سمع')}</button>${botonAyuda()}</div></section>`); };
  /* teclado del ordenador o de la PDI */
  document.addEventListener('keydown',e=>{ if(!jugando()||ventanaAbierta()) return; const v=ver(G.st.q); if(!v.campos) return;
    const c=e.key==='Backspace'?'x':e.key==='.'?',':e.key;
    if(/^[0-9,x]$/.test(c)){ e.preventDefault(); ACCIONES.tec({dataset:{v:c}}); } else if(e.key==='Enter'){ e.preventDefault(); ACCIONES.atacar(); } });
},0);
