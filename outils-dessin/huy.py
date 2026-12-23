# Bonus « Huy » : le plan réel (OpenStreetMap, img/geo/carte-huy-plan.svg) redessiné au lavis, comme la carte d'histoire.
import sys,os,re; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from base import *
import base
SRC=sys.argv[1]; OUT=sys.argv[2]
s=open(SRC).read()
def pts(d): 
    n=[float(x) for x in re.findall(r'-?\d+\.?\d*',d)]; return list(zip(n[0::2],n[1::2]))
def sous(d): return [pts(x) for x in re.split(r'(?=M)',d) if x.strip()]
G={'bois':[],'parc':[],'eau':[],'meuse':[],'route':[],'rail':[],'gros':[]}
for m in re.finditer(r'<path ([^>]*)/>',s):
    a=m[1]; d=re.search(r'd="([^"]*)"',a)[1]
    if 'fill="#8fbc7a"' in a: G['bois']+=sous(d)
    elif 'fill="#c5e3a8"' in a: G['parc']+=sous(d)
    elif 'stroke-width="50.0"' in a: G['meuse']+=sous(d)
    elif 'stroke="#7db8e8"' in a: G['eau']+=sous(d)
    elif 'stroke="#222"' in a and 'width="4"' in a and 'M2' not in 'x': G['rail']+=sous(d)
    elif 'stroke="#e08a2e"' in a and 'fill="none"' in a: G['route']+=sous(d)
    elif 'fill="#e08a2e"' in a: G['gros']+=sous(d)
print({k:len(v) for k,v in G.items()})
W,H=761,918; w,h=W*SC,H*SC; R=random.Random(3)
def rempli(L):
    m=np.zeros((h,w),np.uint8)
    for p in L:
        if len(p)>2: cv2.fillPoly(m,[np.round(np.array(p)*SC*16).astype(np.int32)],255,cv2.LINE_AA,4)
    return m.astype(np.float32)/255
def traits(L,ep):
    m=np.zeros((h,w),np.uint8)
    for p in L: cv2.polylines(m,[np.round(np.array(p)*SC*16).astype(np.int32)],False,255,max(1,int(ep*SC)),cv2.LINE_AA,4)
    return m.astype(np.float32)/255
bois,parc=rempli(G['bois']),rempli(G['parc']); meuse=np.maximum(traits(G['meuse'],50),traits(G['eau'],5))
bois*=1-meuse; dr=dist((np.maximum(traits(G['route'],1),traits(G['rail'],1))*255).astype(np.uint8)); de=dist((meuse*255).astype(np.uint8))
img=np.ones((h,w,3),np.float32)*hexa("#efe6d0"); img*=1+(norm(bruit(h,w,260*SC,4,5))-.5)[...,None]*.08
ville=(1-bois)*(1-parc)*(1-meuse); g=norm(bruit(h,w,90*SC,5,9,.6)); melange(img,"#e3cfae",ville*(.25+.35*g))
def lav(m,seed): 
    m=cv2.GaussianBlur(m,(0,0),1.2*SC); b=np.clip(m-cv2.GaussianBlur(m,(0,0),7*SC),0,1); return m*(.6+.35*norm(bruit(h,w,80*SC,4,seed)))+b*.5
melange(img,"#8fa474",lav(bois,1)*.95); melange(img,"#b3c78f",lav(parc,2)*.95)
# relief inventé seulement dans les bois : quelques hachures suivant leur bord
T=Toile(h,w); c=T.c
# maisons schématiques le long des rues principales : évoquent la ville, pas des bâtiments réels
occ=np.zeros((h//2+2,w//2+2),bool)
for p in G['route']:
    p=np.array(p); 
    for i in range(1,len(p)):
        a=p[i-1];b=p[i]; L=math.hypot(*(b-a)); 
        if L<1: continue
        th=math.atan2(*(b-a)[::-1]); n=np.array([-math.sin(th),math.cos(th)])
        for q in np.arange(0,L,1.5):
            for cote in (-1,1):
                for rang in (0,1):
                    if R.random()<.55: continue
                    d=cote*(8.5+rang*9+R.uniform(-1,2)); x,y=a+(b-a)*q/L+n*d
                    if not(6<x<W-6 and 6<y<H-6): continue
                    X,Y=int(x*SC),int(y*SC)
                    if dr[Y,X]<6 or de[Y,X]<9 or bois[Y,X]>.2 or parc[Y,X]>.2: continue
                    k=occ[max(0,int(y)-4):int(y)+5,max(0,int(x)-4):int(x)+5]
                    if k.any(): continue
                    occ[int(y)-2:int(y)+3,int(x)-3:int(x)+4]=True
                    lw,lh=R.uniform(4.5,7),R.uniform(3.4,4.6)
                    c.save(); c.translate(float(x),float(y)); c.rotate(th+R.uniform(-.1,.1)); T.coul("#4a2a20",.35); c.rectangle(-lw/2+.9,-lh/2+.9,lw,lh); c.fill(); T.coul(R.choice(["#c4705f","#b9604f","#cc8270"]),.9); c.rectangle(-lw/2,-lh/2,lw,lh); c.fill(); T.coul("#5b2a24",.55); c.set_line_width(.4); c.rectangle(-lw/2,-lh/2,lw,lh); c.stroke(); c.restore()
pas=7
for j in range(int(H/pas)+1):
    for i in range(int(W/pas)+1):
        x,y=i*pas+(j%2)*3.5+R.uniform(-1.8,1.8),j*pas+R.uniform(-1.8,1.8)
        if not(2<x<W-2 and 2<y<H-2): continue
        X,Y=int(x*SC),int(y*SC)
        if dr[Y,X]<6: continue
        b=bois[Y,X]>.6; k=parc[Y,X]>.6 and R.random()<.4
        if not(b or k): continue
        z=R.uniform(2.8,4); T.coul("#5a6345",.35); c.save(); c.translate(x+z*.75,y+z*.8); c.scale(1.3,.55); c.arc(0,0,z*.9,0,7); c.restore(); c.fill()
        T.coul(R.choice(["#8a9c70","#94a57a","#7f9266","#9cab80"])); 
        for a in range(5): c.arc(x+math.cos(a*1.257)*z*.45,y-z*.2+math.sin(a*1.257)*z*.4,z*.62,0,7); c.close_path()
        c.fill(); T.coul("#566242",.7); c.set_line_width(.5); c.arc(x+z*.1,y-z*.15,z*.98,-.6,2.2); c.stroke()
T.poser(img)
melange(img,"#9fbcb9",meuse*(.9+.1*norm(bruit(h,w,50*SC,3,8)))); m2=cv2.GaussianBlur(meuse,(0,0),.8*SC); melange(img,"#3f5f63",np.exp(-((m2-.5)/.25)**2)*.85)
di=dist((meuse<.5).astype(np.uint8)*255); melange(img,"#5f8286",np.exp(-((di-5)/.55)**2)*(meuse>.5)*.5)
T=Toile(h,w); c=T.c
for L,cas,ins,l in ((G['route'],"#7a6442","#fbf3dc",4.6),):
    for e,co in ((l+1.8,cas),(l,ins)):
        T.coul(co); c.set_line_width(e)
        for p in L: T.poly(p); c.stroke()
for p in G['rail']:
    T.coul("#3b3f45"); c.set_line_width(1.7); T.poly(p); c.stroke(); c.set_dash([1,6]); c.set_line_width(5.5); c.set_line_cap(0); T.poly(p); c.stroke(); c.set_dash([]); c.set_line_cap(1)
for p in G['gros']:
    T.poly(p,True); q=c.copy_path(); T.coul("#d8cdb4"); c.fill(); c.append_path(q); T.coul("#4d4335"); c.set_line_width(1.3); c.stroke()
# nord et échelle (250 px du plan = 500 m)
T.coul("#efe6d0",.88); c.rectangle(478,858,276,46); c.fill(); T.coul("#2b2418"); c.set_line_width(2); c.move_to(490,892); c.line_to(740,892); c.move_to(490,886); c.line_to(490,898); c.move_to(615,888); c.line_to(615,896); c.move_to(740,886); c.line_to(740,898); c.stroke()
c.select_font_face("Fira Sans"); c.set_font_size(15); 
for x,t in ((490,"0"),(603,"250"),(705,"500 m")): c.move_to(x-(4 if x==490 else 0),879); c.show_text(t)
c.move_to(728,18); c.line_to(738,48); c.line_to(728,41); c.line_to(718,48); c.close_path(); c.fill(); c.set_font_size(17); c.move_to(722,66); c.show_text("N")
T.poser(img); melange(img,'#f1e9d6',np.full((h,w),.08,np.float32))
gr=cv2.GaussianBlur(np.random.default_rng(1).standard_normal((h,w)).astype(np.float32),(0,0),.9); img*=1+(gr*.035)[...,None]
enreg(img,OUT,82)
