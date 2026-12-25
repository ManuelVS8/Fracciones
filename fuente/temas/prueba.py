import subprocess,time,json,sys,os
from playwright.sync_api import sync_playwright
T=sys.argv[1]; D=os.path.dirname(os.path.abspath(__file__)); C=f'{sys.argv[3]}/{T}'; os.makedirs(C,exist_ok=True)
PORT=8780+int(''.join(c for c in T if c.isdigit()))
srv=subprocess.Popen(['python','-m','http.server',str(PORT),'-d',sys.argv[2]],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; posts=[]
    def pag(w,h,tac):
        c=b.new_context(viewport={'width':w,'height':h},is_mobile=tac,has_touch=tac,service_workers='block')
        def r(route):
            if 'script.google' in route.request.url:
                posts.append(route.request.post_data or route.request.url)
                route.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body='{"status":"success","data":[{"name":"Ana","surname":"<b>P</b>","score":96,"time":312}]}')
            else: route.abort()
        c.route(lambda u: not u.startswith('http://localhost'), r)
        g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e))); g.on('console',lambda m: m.type=='error' and 'ERR_FAILED' not in m.text and er.append(m.text)); g.goto(f'http://localhost:{PORT}/'); g.wait_for_timeout(500); return g
    g=pag(1366,620,False)
    print('contenido', g.evaluate(r'''()=>{ const mal=[], tipos=[...new Set(TEMA.mundos.flat().flatMap(m=>m.tipos))];
      for(const t of Object.keys(TIPOS)) if(!tipos.includes(t)) mal.push('sin usar '+t);
      for(const l of ['es','en','ar']){ L=l;
      for(const n of tipos) for(let i=0;i<400;i++){ const q=crea(n,[]), v=ver(q), k=clase(v), J=m=>mal.push([l,n,m,JSON.stringify(q)].join(' '));
        if(/NaN|undefined|\[object/.test(v.titulo+v.vis+JSON.stringify(v.ops||v.campos||v.items||v.piezas||'')+T(v.pista))) J('texto');
        if(JSON.stringify(ver(q))!==JSON.stringify(v)) J('inestable');
        if(k==='opc'){ if(v.ops.filter(o=>o.ok).length!==1) J('buenas'); if(new Set(v.ops.map(o=>o.h)).size!==v.ops.length||v.ops.length<2) J('repetidas'); }
        else if(k==='toca'){ if(v.vis.split('data-v="'+v.ok+'"').length!==2) J('toca'); }
        else if(k==='tecla'){ if(v.campos.some(c=>!(c.v>=0)||String(Math.round(c.v*1000)/1000).length>6)) J('campo'); }
        else if(k==='orden'){ if(new Set(v.items.map(x=>x.v)).size!==v.items.length||v.items.length<3) J('orden'); }
        else { if(!(v.meta>0)) J('montar'); } } }
      L='es'; return [mal.length,tipos.length,mal.slice(0,8)]; }'''))
    g.context.close()
    for nom,w,h,tac in (('cb',1366,620,False),('mv',390,740,True)):
        g=pag(w,h,tac); vistos=set()
        for n in range(1,6):
            assert g.evaluate('SECC.every(m=>secAbierta(m.id))')
            g.evaluate(f"ir('seccion',{{n:{n}}},act.p!=='home')"); g.wait_for_timeout(300); g.screenshot(path=f'{C}/{nom}_{n}_sec.png')
            g.click('[data-acc=reto][data-i="4"]'); g.wait_for_timeout(200); assert g.evaluate('act.p')=='reto'; g.evaluate('atras()'); g.wait_for_timeout(200)
            for i in range(5):
                g.evaluate(f"ir('reto',{{n:{n},idx:{i}}},act.p==='reto')"); g.wait_for_timeout(150)
                if i==4: g.screenshot(path=f'{C}/{nom}_{n}_jefe.png')
                for k in range(300):
                    if g.evaluate('G.hecho||G.st.fase==="victoria"'): break
                    t=g.evaluate('G.st.q&&G.st.fase==="juego"?G.st.q.tipo:null')
                    if t and t not in vistos: vistos.add(t); g.wait_for_timeout(500); g.screenshot(path=f'{C}/{nom}_q_{t}.png',full_page=True)
                    g.click(g.evaluate('RETO.resuelve(G)'))
                assert g.evaluate('G.hecho||G.st.fase==="victoria"'), f'atascado {n}.{i}'
                assert g.evaluate('G.st.fallos')==0, f'fallos al resolver {n}.{i}'
                if i<4:
                    g.wait_for_timeout(100)
                    if g.evaluate('ventanaAbierta()'): g.evaluate("ocultarVentana()")
            g.wait_for_timeout(300); g.screenshot(path=f'{C}/{nom}_{n}_victoria.png',full_page=True)
            g.fill('#hn','Eva'); g.fill('#ha','Sol'); g.click('[data-acc=enviar]'); g.wait_for_timeout(300)
            print(nom,n,g.evaluate(f'[G.st.env,puntos({n}),tiempo({n})]'), json.loads(posts[-1])['sheet'])
            g.click('[data-acc=seguirV]'); g.wait_for_timeout(1500); g.evaluate('ocultarVentana()')
        print(nom,'tipos',len(vistos),'nivel',g.evaluate('nivel()'))
        g.reload(); g.wait_for_timeout(600); print(nom,'guardado',g.evaluate('[estrellasTotal(),puntos(5)>0]'))
        g.evaluate("ir('mapa')"); g.wait_for_timeout(500); g.screenshot(path=f'{C}/{nom}_mapa.png')
        g.click('[data-acc=nueva]'); g.wait_for_timeout(400); g.click('#modal .btn-rojo'); g.wait_for_timeout(500)
        print(nom,'nueva partida',g.evaluate('[estrellasTotal(),act.p]'))
        g.evaluate("ir('salon')"); g.wait_for_timeout(400); g.click('[data-acc=salonN][data-n="3"]'); g.wait_for_timeout(400); g.screenshot(path=f'{C}/{nom}_salon.png')
        print(nom,'salon',posts[-1][-22:])
        for n in range(1,6):
            g.evaluate(f"ir('seccion',{{n:1}},true); ayuda({n})"); g.wait_for_timeout(350); g.screenshot(path=f'{C}/{nom}_ayuda{n}.png'); g.evaluate('ocultarVentana()')
        g.context.close()
    g=pag(390,740,True); g.evaluate("ir('reto',{n:1,idx:4})"); g.wait_for_timeout(300); g.click('[data-acc=empezar]')
    for k in range(5): g.evaluate("fallo({es:'x',en:'x',ar:'x'})")
    print('derrota',g.evaluate('[G.st.fase,G.st.vidas]')); g.context.close()
    for nom,w,h,tac in (('cb',1366,620,False),('mv',390,700,True),('mvp',360,640,True)):
        g=pag(w,h,tac); sobra={}
        for lang in ('es','en','ar'):
            g.evaluate(f"cambiarIdioma('{lang}')")
            for tipo,n in g.evaluate("[...new Map(TEMA.mundos.flatMap((w,i)=>w.flatMap(m=>m.tipos.map(t=>[t,i+1]))))]"):
                g.evaluate(f"ir('reto',{{n:{n},idx:4}},act.p==='reto')"); g.wait_for_timeout(60); g.evaluate('ACCIONES.empezar()')
                for rep in range(10):
                    g.evaluate(f"G.st.q=crea('{tipo}',[]); const q=G.st.q; repinta()"); g.wait_for_timeout(50)
                    m=g.evaluate("[Math.max(...[...document.querySelectorAll('#retoCaja .tarea button:not([data-acc=ayuda]),#retoCaja .tarea [data-v]')].map(e=>e.getBoundingClientRect().bottom)), document.documentElement.scrollWidth-innerWidth]")
                    if m[0]>h or m[1]>0: sobra[(lang,tipo)]=(round(m[0]),m[1])
                    if rep==3 and lang=='es': g.screenshot(path=f'{C}/z_{nom}_{tipo}.png')
                    if rep==0 and lang=='ar' and nom=='mvp': g.screenshot(path=f'{C}/z_ar_{tipo}.png')
                g.evaluate('G.medias=false')
        print('cabe',nom,len(sobra),sobra)
        g.context.close()
    print('errores',er[:5])
finally: srv.kill()
