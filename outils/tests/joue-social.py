import sys,json,time,threading,functools,http.server
from playwright.sync_api import sync_playwright
ROOT=__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"../..")); lang=sys.argv[1]; genre=sys.argv[2]; W,H=int(sys.argv[3]),int(sys.argv[4]); out=sys.argv[5]; MAT=sys.argv[6] if len(sys.argv)>6 and sys.argv[6] in('eco','social') else 'social'
class Hd(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Hd,directory=ROOT)); port=srv.server_address[1]; threading.Thread(target=srv.serve_forever,daemon=True).start()
import os; os.makedirs(out,exist_ok=True)
B=f"http://127.0.0.1:{port}/index.html"; err=[]; pb=[]; hors=set(); n=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-first-run","--disable-background-networking"])
    c=b.new_context(viewport={"width":W,"height":H},service_workers="block",has_touch=True)
    c.route("**/*",lambda r:r.continue_() if r.request.url.startswith(f"http://127.0.0.1:{port}") else (hors.add(r.request.url),r.abort()))
    pg=c.new_page(); R4=set(); pg.on("response",lambda r:R4.add(r.url.split("/",3)[3]) if r.status==404 else None); pg.on("pageerror",lambda e:err.append(str(e)[:300])); pg.on("console",lambda m:err.append("console "+m.text[:200]) if m.type=="error" and "ERR_FAILED" not in m.text else None)
    pg.add_init_script(f"if(!localStorage.getItem('daspa-v1')){{localStorage.setItem('daspa-v1',JSON.stringify({{profil:{{tablette:'7',prenom:'Test',langue:'{lang}',genre:'{genre}',code:'1234'}}}}));}}sessionStorage.setItem('daspa-v1-ok','1');")
    pg.goto(B); pg.wait_for_timeout(500)
    def va(h): pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(60); return pg.evaluate("location.hash").lstrip("#")
    def ctrl(ou,shot=None):
        global n; n+=1
        r=pg.evaluate("""()=>{const o=[];const d=document.documentElement;if(d.scrollWidth>innerWidth+1)o.push('déborde '+d.scrollWidth);
          document.querySelectorAll('main img').forEach(i=>{if(i.complete&&!i.naturalWidth)o.push('image cassée '+i.src)});
          document.querySelectorAll('main button,main .option,main .bac,main .argent,main td,main .btn').forEach(e=>{if(e.scrollWidth>e.clientWidth+3&&e.clientWidth>0&&getComputedStyle(e).overflow!=='visible')o.push('texte coupé '+e.textContent.trim().slice(0,40))});
          if(/undefined|\\[object|\\bnull\\b/.test(document.querySelector('main').innerText))o.push('undefined visible');return [...new Set(o)]}""")
        for x in r: pb.append(ou+" : "+x)
        if shot: pg.wait_for_timeout(120); pg.screenshot(path=f"{out}/{shot}.png",full_page=True)
    data=pg.evaluate("()=>({ch:PARCOURS.chapitres.filter(c=>c.discipline==='"+MAT+"'&&!c.exemple),seq:PARCOURS.sequences,tests:PARCOURS.tests,act:DATA.activites})")
    seq={s["id"]:s for s in data["seq"]}; tst={t["id"]:t for t in data["tests"]}; act={a["id"]:a for a in data["act"]}
    def test(tid,shots,rate=0):
        r=va("test-"+tid); 
        if not r.startswith("test-"): pb.append("test fermé "+tid); return
        s=pg.locator("[data-test-start]"); 
        if s.count(): s.first.click()
        for i,q in enumerate(tst[tid]["questions"]):
            ok=next(k for k,o in enumerate(q["options"]) if o.get("correct")); k=ok if i>=rate else (ok+1)%len(q["options"])
            ctrl(f"{tid} q{i+1}",f"{tid}-q{i+1}" if shots else None)
            pg.locator(f'[data-qopt="{k}"]').click(); pg.locator("[data-qvalider]").click(); 
            if (pg.locator(".retour-msg.ok").count()>0)!=(k==ok): pb.append(f"{tid} q{i+1} correction fausse")
            ctrl(f"{tid} q{i+1} corrigé"); pg.locator("[data-qsuivant]").click()
        ctrl(tid+" fin",tid+"-fin" if shots else None)
        sc=pg.locator(".score").inner_text() if pg.locator(".score").count() else "?"; N=len(tst[tid]["questions"])
        if not sc.replace(" ","").startswith(f"{N-rate}/{N}"): pb.append(tid+" score "+sc)
    def activite(aid,shots):
        va("act-"+aid)
        for i,e in enumerate(act[aid]["etapes"]):
            ou=f"{aid} é{i+1} {e['type']}"; ctrl(ou,f"{aid}-{i+1}" if shots else None); t=e["type"]
            def verif(att):
                pg.locator("[data-verifier]").click(); 
                if pg.locator(".retour-msg."+att).count()!=1: pb.append(ou+" attendu "+att)
            if t=="choix":
                f=next(o for o in e["options"] if not o.get("correct")); g=next(o for o in e["options"] if o.get("correct"))
                pg.locator(f'[data-option="{f["id"]}"]').click(); verif("ko"); pg.locator("[data-aide]").click(); ctrl(ou+" ko"); pg.locator(f'[data-option="{g["id"]}"]').click(); verif("ok")
            elif t=="classer":
                for x in e["elements"]: pg.locator(f'[data-element="{x["id"]}"]').click(); pg.locator(f'[data-bac="{x["bac"]}"]').click()
                verif("ok"); ctrl(ou+" ok",f"{aid}-{i+1}-ok" if shots else None)
            elif t=="ordre":
                for x in e["elements"]: pg.locator(f'[data-ordre-el="{x["id"]}"]').click()
                verif("ok")
            elif t=="nombre":
                pg.locator("#nombre").fill("1"); verif("ko"); pg.locator("#nombre").fill(str(e["reponse"])); verif("ok")
            elif t=="ecrire": pg.locator("[data-amorce]").first.click(); pg.locator("#ecrit").type("essai")
            elif t=="auto": pg.locator('[data-feu="vert"]').click()
            pg.locator("[data-suivant]").click(); pg.wait_for_timeout(20)
        ctrl(aid+" fin")
    ch=data["ch"]; sh=set(sys.argv[-1].split(",")) if len(sys.argv)>6 else set()
    ctrl("disc",None); va("disc-"+MAT); pg.wait_for_timeout(400); ctrl("carte","carte-debut")
    if va("seq-"+ch[1]["sequences"][0]).startswith("seq-"): pb.append("module 2 ouvert dès le début")
    for m,cx in enumerate(ch):
        shots=cx["id"][4:] in sh or "tout" in sh
        plus=[]
        for sid in cx["sequences"]:
            s=seq[sid]; r=va("seq-"+sid)
            if not r.startswith("seq-"): pb.append("séquence fermée "+sid); continue
            ctrl(sid,sid if shots else None)
            for i,e in enumerate(s["etapes"]):
                if e.get("plus"): plus.append((sid,i,e)); continue
                if e["type"] in("ressource","synthese"):
                    va(f"res-{sid}--{i}"); ctrl(f"{sid} res{i}",f"{sid}-res{i}" if shots else None); pg.locator("[data-lu]").click()
                elif e["type"]=="activite": activite(e["activite"],shots)
                elif e["type"]=="minitest": test(e["test"],shots)
                elif e["type"]=="boussole":
                    va(f"bous-{sid}--{i}"); ctrl("boussole 0","boussole-0" if shots else None); pg.locator('[data-bnav="1"]').click(); k=0
                    while pg.locator("[data-bchoix]").count():
                        pg.locator("[data-bchoix]").nth(k%3).click(); 
                        if k%2: pg.locator("[data-bchoix]").nth((k+2)%4).click()
                        ctrl(f"boussole {k+1}",f"boussole-{k+1}" if shots else None); pg.locator('[data-bnav="1"]').click(); k+=1
                    ctrl("boussole fin","boussole-fin" if shots else None)
                    st=pg.evaluate("JSON.stringify(localStorage)+JSON.stringify(LECONS.bilan())"); print("boussole : traces de parti dans le stockage ou le bilan :",[x for x in("choix","ecolo","ptb","engages","\"mr\"","boussole","defi") if x in st.lower()])
                    pg.locator("[data-lu]").last.click(); print("après :",pg.evaluate("location.hash"), "stockage",[x for x in("ptb","ecolo","engages") if x in pg.evaluate("JSON.stringify(localStorage)").lower()])
        if m+1<len(ch) and va("seq-"+ch[m+1]["sequences"][0]).startswith("seq-"): pb.append("module suivant ouvert avant le bilan "+cx["id"])
        test(cx["bilan"],shots,rate=2 if m%2 else 0)
        if m+1<len(ch) and not va("seq-"+ch[m+1]["sequences"][0]).startswith("seq-"): pb.append("module suivant fermé après le bilan "+cx["id"])
        for sid,i,e in plus:
            if e["type"]=="activite": activite(e["activite"],shots)
            else: va(f"res-{sid}--{i}"); ctrl(f"{sid} plus{i}",f"{sid}-plus{i}" if shots else None); pg.locator("[data-lu]").click()
    va("disc-"+MAT); pg.wait_for_timeout(2500); ctrl("carte fin","carte-fin")
    print("bilan() octets",pg.evaluate("new Blob([JSON.stringify(LECONS.bilan())]).size"),"localStorage",pg.evaluate("JSON.stringify(localStorage).length"))
    for h in("accueil","lecons","tout","atelier","mots"): va(h); pg.wait_for_timeout(150); ctrl(h,"p-"+h)
    b.close()
print("404",list(R4)[:8]); print(lang,W,H,"écrans",n,"erreurs JS",len(err),set(err),"\nextérieur",list(hors)[:5]); from collections import Counter
q=Counter(pb); print("problèmes",len(q)); [print(" ",v,k) for k,v in list(q.items())[:70]]
