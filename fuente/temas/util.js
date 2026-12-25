/* ====== ayudas de los temas 9–12 ====== */
const txtO=o=>typeof o==='string'?`<b dir="ltr">${esc(o)}</b>`:esc(T(o));
/* banco: [pregunta, correcta, mala, mala, …] ; el orden se sortea una vez */
const banco=(pista,lista,cols)=>({
  nuevo(){ const i=azar(lista.length); return {i,o:barajar(lista[i].slice(1).map((_,k)=>k))}; },
  ver:q=>{ const f=lista[q.i]; return elige(esc(T(f[0])),q.o.map(k=>({h:txtO(f[1+k]),ok:k===0})),pista,'',cols||(q.o.some(k=>(typeof f[1+k]==='string'?f[1+k]:T(f[1+k])).length>16)?'una':'')); }});
/* opciones: la primera de la lista es la buena */
const mezcla=n=>barajar(rango(0,n));
const opciones=(titulo,hs,o,pista,vis,cols)=>elige(titulo,o.map(k=>({h:hs[k],ok:k===0})),pista,vis,cols);
/* SVG */
const svg=(w,h,s,max,cl)=>`<svg class="vis${cl?' '+cl:''}" viewBox="0 0 ${w} ${h}" style="max-width:${max||360}px" dir="ltr">${s}</svg>`;
const lin=(x1,y1,x2,y2,c,g,extra)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'#27435e'}" stroke-width="${g||4}" stroke-linecap="round" ${extra||''}/>`;
const pto=(x,y,c,r)=>`<circle cx="${x}" cy="${y}" r="${r||5}" fill="${c||'#27435e'}"/>`;
const rot=(x,y,s,c)=>`<text x="${x}" y="${y}"${c?` style="fill:${c}"`:''}>${s}</text>`;
const zona=(v,x,y,r)=>`<circle data-acc="toca" data-v="${v}" cx="${x}" cy="${y}" r="${r||18}" fill="#ffd23f" fill-opacity=".45" stroke="#b7791f" stroke-width="2"/>`;
const pol=(cx,cy,r,a)=>[+(cx+r*Math.cos(a*Math.PI/180)).toFixed(1),+(cy-r*Math.sin(a*Math.PI/180)).toFixed(1)];
