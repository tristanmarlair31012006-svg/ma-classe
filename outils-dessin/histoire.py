import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from base import *
def parcelles(t,n,seed):
    r=np.random.default_rng(seed); s=4; h,w=t.h//s,t.w//s
    pts=np.stack([r.uniform(-20,w+20,n),r.uniform(-20,h+20,n)],1)
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32)
    xx+=bruit(h,w,40,2,seed+1)*3; yy+=bruit(h,w,40,2,seed+2)*3
    from scipy.spatial import cKDTree
    ang=r.uniform(-.5,.5); X=xx*math.cos(ang)+yy*math.sin(ang); Y=(-xx*math.sin(ang)+yy*math.cos(ang))*1.8
    P=np.stack([pts[:,0]*math.cos(ang)+pts[:,1]*math.sin(ang),(-pts[:,0]*math.sin(ang)+pts[:,1]*math.cos(ang))*1.8],1)
    d,i=cKDTree(P).query(np.stack([X.ravel(),Y.ravel()],1),k=2,p=1)
    idx=i[:,0].reshape(h,w); bord=(d[:,1]-d[:,0]).reshape(h,w)
    return cv2.resize(idx.astype(np.int32).astype(np.float32),(t.w,t.h),interpolation=cv2.INTER_NEAREST).astype(int),cv2.resize(bord.astype(np.float32),(t.w,t.h))
def lavis(masque,seed,force=.35):
    """bord plus foncé, matière irrégulière : aquarelle"""
    m=cv2.GaussianBlur(masque.astype(np.float32),(0,0),1.2*SC); large=cv2.GaussianBlur(m,(0,0),7*SC)
    bord=np.clip(m-large,0,1)*1.3
    g=norm(bruit(*m.shape,90*SC,5,seed,.6))
    return m*(.62+.38*g)*(1-force)+bord*force*1.6
def dessine(forme,sortie,seed=11):
    t=Terrain(forme,seed); h,w=t.h,t.w; R=random.Random(seed)
    img=np.ones((h,w,3),np.float32)*hexa("#efe7d3")
    img*=1+(norm(bruit(h,w,300*SC,4,seed+20))-.5)[...,None]*.07
    libre=lisse(44,60,t.d_route)
    # champs du plateau
    idx,bord=parcelles(t,520 if forme=="l" else 640,seed+3)
    r=np.random.default_rng(seed+4); k=idx.max()+1
    teintes=np.stack([hexa(c) for c in ["#e9dcb4","#e4d3a0","#efe6cb","#dfd2a2","#e6cfa4","#d9d3a4","#eee4c4"]])
    ch=teintes[r.integers(0,len(teintes),k)][idx]; ch=cv2.GaussianBlur(ch,(0,0),1.0*SC)
    plateau=lisse(.30,.50,t.alt)*lisse(.62,.40,t.pente)
    img=img*(1-(plateau*.85)[...,None])+ch*(plateau*.85)[...,None]
    # prairies de la vallée
    pre=lisse(.34,.16,t.alt+.05*bruit(h,w,40*SC,3,seed+6)); melange(img,"#aebf8c",lavis(pre,seed+7)*.85)
    # bois
    nb=norm(bruit(h,w,120*SC,4,seed+8)); bois=lisse(.60,.62,nb+.12*(t.pente-.3))*lisse(.22,.32,t.alt)*libre
    bois=lisse(.45,.55,bois); melange(img,"#8fa474",lavis(bois,seed+9,.5)*.95)
    # relief : lavis gris puis hachures
    melange(img,"#8b7a62",np.clip(-t.ombre,0,1)*lisse(.18,.7,t.pente)*.34); melange(img,"#fffaf0",np.clip(t.ombre,0,1)*lisse(.2,.7,t.pente)*.35)
    T=Toile(h,w); c=T.c
    T.coul("#6f5b43",.50)
    for _ in range(int(t.W*t.H/26)):
        x,y=R.uniform(0,t.W),R.uniform(0,t.H); p=t.at(t.pente,x,y)
        if p<.30 or R.random()>p*1.2 or t.at(t.d_route,x,y)<20 or t.at(t.eau,x,y)>.1 or t.at(bois,x,y)>.4: continue
        gx,gy=t.at(t.gx,x,y),t.at(t.gy,x,y); g=math.hypot(gx,gy)+1e-6; l=4+7*p
        c.set_line_width(.45+.75*p*R.random()); c.move_to(x+gx/g*l/2,y+gy/g*l/2); c.line_to(x-gx/g*l/2,y-gy/g*l/2); c.stroke()
    # sillons et limites des champs
    T.coul("#a08a58",.42); c.set_line_width(.5)
    ang=r.uniform(0,math.pi,k); strie=r.random(k)<.42
    for y in np.arange(4,t.H,3.6):
        for x in np.arange(4,t.W,8):
            xx,yy=x+R.uniform(-1,1),y+R.uniform(-.4,.4); i=t.at(idx,xx,yy)
            if not strie[i] or t.at(plateau,xx,yy)<.6 or t.at(bois,xx,yy)>.3 or t.at(bord,xx,yy)<1.6 or t.at(t.d_route,xx,yy)<18: continue
            a=ang[i]; c.move_to(xx-3*math.cos(a),yy-3*math.sin(a)); c.line_to(xx+3*math.cos(a),yy+3*math.sin(a)); c.stroke()
    T.poser(img)
    haie=lisse(1.1,.5,bord)*plateau*(1-bois)*lisse(14,20,t.d_route); melange(img,"#7f8a55",haie*.6)
    # rivière
    melange(img,"#9fb9b4",lisse(.2,.8,t.eau)*(.86+.14*norm(bruit(h,w,50*SC,4,seed+30))))
    rive=np.exp(-((t.eau-.5)/.28)**2); melange(img,"#3f5f63",rive*.85)
    int1=t.eau*np.exp(-((dist((t.eau<.5).astype(np.uint8)*255)-4)/.55)**2); melange(img,"#5f8286",int1*.55)
    # arbres
    T=Toile(h,w); c=T.c; pts=[]
    pas=6.6
    for j in range(int(t.H/pas)+1):
        for i in range(int(t.W/pas)+1):
            x,y=i*pas+(j%2)*pas/2+R.uniform(-1.7,1.7),j*pas+R.uniform(-1.7,1.7)
            if t.at(bois,x,y)>.5: pts.append((x,y,R.uniform(2.6,3.9)))
            elif t.at(haie,x,y)>.45 and R.random()<.16: pts.append((x,y,R.uniform(1.8,2.6)))
            elif 9<t.at(t.eau_d,x,y)<16 and R.random()<.05 and t.at(t.d_route,x,y)>24: pts.append((x,y,2.4))
    # allée d'arbres le long de la route
    seg=np.cumsum(np.r_[0,np.hypot(*np.diff(t.route,axis=0).T)])
    for x,y,s in pts:
        T.coul("#5a6345",.35); c.save(); c.translate(x+s*.75,y+s*.8); c.scale(1.3,.55); c.arc(0,0,s*.9,0,7); c.restore(); c.fill()
        T.coul(R.choice(["#8a9c70","#94a57a","#7f9266","#9cab80"]),1); 
        for a in range(5): c.arc(x+math.cos(a*1.257)*s*.45,y-s*.2+math.sin(a*1.257)*s*.4,s*.62,0,7); c.close_path()
        c.fill()
        T.coul("#566242",.7); c.set_line_width(.5); c.arc(x+s*.1,y-s*.15,s*.98,-.6,2.2); c.stroke()
    # villages : maisons carmin, jardins, clocher
    def ok(x,y,m): return t.at(t.d_route,x,y)>m and t.at(t.eau,x,y)<.05 and t.at(t.eau_d,x,y)>9 and 12<x<t.W-12 and 12<y<t.H-12
    zones=[]; essais=0
    while len(zones)<(9 if forme=="l" else 9) and essais<6000:
        essais+=1; x,y=R.uniform(30,t.W-30),R.uniform(30,t.H-30)
        if not(62<t.at(t.d_route,x,y)<125) or t.at(t.eau,x,y)>.05 or t.at(bois,x,y)>.3 or t.at(t.pente,x,y)>.55: continue
        if any(math.hypot(x-a,y-b)<120 for a,b in zones): continue
        zones.append((x,y))
    for (x0,y0) in zones:
        k0=int(np.argmin(np.hypot(t.route[:,0]-x0,t.route[:,1]-y0))); px,py=t.route[k0]
        a=math.atan2(py-y0,px-x0)+R.uniform(-.5,.5); cb=R.uniform(-.012,.012)
        def rue(s,d=0):
            th=a+cb*s*2; x=x0+s*math.cos(a)-cb*s*s*math.sin(a); y=y0+s*math.sin(a)+cb*s*s*math.cos(a)
            return x-d*math.sin(th),y+d*math.cos(th),th
        rt=[rue(s)[:2] for s in np.arange(-34,35,4) if ok(*rue(s)[:2],16)]
        if len(rt)<8: continue
        def chemin(P):
            T.coul("#7a6442",.9); c.set_line_width(3.4); T.poly(P); p=c.copy_path(); c.stroke(); c.append_path(p); T.coul("#f3e9cf"); c.set_line_width(2.2); c.stroke()
        bout=rue(34)
        if all(t.at(t.eau,bout[0]+(px-bout[0])*q,bout[1]+(py-bout[1])*q)<.2 for q in np.linspace(0,1,12)): rt=rt+[((bout[0]*(1-q)+px*q),(bout[1]*(1-q)+py*q)) for q in (.35,.7,1)]
        chemin(rt)
        maisons=[]
        for s in np.arange(-34,30,1.0):
            for cote in (-1,1):
                if R.random()<.82: continue
                d=cote*R.uniform(5.2,7.5); x,y,th=rue(s+R.uniform(-2,2),d)
                if ok(x,y,36): maisons.append((x,y,th,cote))
        for _ in range(9):
            x,y=x0+R.gauss(0,13),y0+R.gauss(0,13)
            if ok(x,y,36): maisons.append((x,y,a+R.choice([0,1.57])+R.uniform(-.3,.3),1))
        gard=[]
        for m in maisons:
            if all(math.hypot(m[0]-n[0],m[1]-n[1])>6.6 for n in gard): gard.append(m)
        for x,y,th,cote in gard:
            c.save(); c.translate(x,y); c.rotate(th); T.coul("#a3b581",.85); c.rectangle(-4,0 if cote>0 else -8.5,8,8.5); c.fill(); c.restore()
        for x,y,th,cote in gard:
            c.save(); c.translate(x,y); c.rotate(th)
            lw,lh=R.uniform(4,7),R.uniform(3,3.9)
            T.coul("#4a2a20",.45); c.rectangle(-lw/2+1,-lh/2+1,lw,lh); c.fill()
            T.coul(R.choice(["#b9574a","#ad4d42","#c06a58"])); c.rectangle(-lw/2,-lh/2,lw,lh); c.fill()
            T.coul("#5b2a24",.7); c.set_line_width(.45); c.rectangle(-lw/2,-lh/2,lw,lh); c.stroke(); c.move_to(-lw/2,0); c.line_to(lw/2,0); c.stroke(); c.restore()
    T.poser(img)
    # ponts : dessinés sous la route du jeu
    T=Toile(h,w); c=T.c
    for kk,grand in t.ponts():
        p,q=t.route[max(0,kk-3)],t.route[min(len(t.route)-1,kk+3)]; a=math.atan2(q[1]-p[1],q[0]-p[0]); L=27 if grand else 13
        c.save(); c.translate(*map(float,t.route[kk])); c.rotate(a); T.coul("#4d4335",.35); c.rectangle(-L+3,-13+5,2*L,30); c.fill()
        T.coul("#d8cdb4"); c.rectangle(-L,-15,2*L,30); c.fill(); T.coul("#4d4335"); c.set_line_width(1.1); c.rectangle(-L,-15,2*L,30); c.stroke()
        c.set_line_width(.6)
        for s in np.arange(-L+4,L,5): c.move_to(s,-15); c.line_to(s,15); c.stroke()
        c.restore()
    T.poser(img)
    melange(img,'#f1e9d6',np.full((h,w),.14,np.float32))
    # grain du papier, plis
    g=np.random.default_rng(1).standard_normal((h,w)).astype(np.float32); g=cv2.GaussianBlur(g,(0,0),.9); img*=1+(g*.035)[...,None]
    for fx in ([.333,.667] if forme=="l" else [.5]):
        x=np.abs(np.arange(w)-fx*w)/SC; img*=(1-.07*np.exp(-(x/1.2)**2)-.03*np.exp(-(x/14)**2))[None,:,None]
    y=np.abs(np.arange(h)-.5*h)/SC; img*=(1-.07*np.exp(-(y/1.2)**2)-.03*np.exp(-(y/14)**2))[:,None,None]
    enreg(img,sortie)
if __name__=="__main__": dessine(sys.argv[1],sys.argv[2])
