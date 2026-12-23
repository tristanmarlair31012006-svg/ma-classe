import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from base import *
from scipy.spatial import cKDTree
PAL={
 "eco":dict(sol="#f3e6d8",rue="#fdf9f2",cours="#e6d3bd",toits=["#c9694a","#d47d5a","#bb5a40","#dd946f","#b9775a"],parc="#b9cf9c",arbre=["#7fa267","#8fb074","#6f9459"],eau="#a9cfd6",rive="#5f97a3",omb="#6d4334",bois=.10),
 "social":dict(sol="#eae6f0",rue="#fbfafd",cours="#d8d1e4",toits=["#8f7bb5","#a08dc4","#7d6aa6","#b3a2d2","#96709f"],parc="#b7d1a6",arbre=["#7ba375","#8bb183","#6c9468"],eau="#acd0de",rive="#5f93ab",omb="#463a66",bois=.24)}
def dessine(nom,forme,sortie,seed):
    P=PAL[nom]; t=Terrain(forme,seed); h,w=t.h,t.w; R=random.Random(seed); r=np.random.default_rng(seed)
    img=np.ones((h,w,3),np.float32)*hexa(P["rue"])
    # îlots : cellules autour de points, coupées par la route et l'eau
    pas=62; pts=[]
    for j in range(-1,int(t.H/pas)+2):
        for i in range(-1,int(t.W/pas)+2): pts.append((i*pas+(j%2)*pas/2+R.uniform(-24,24),j*pas+R.uniform(-24,24)))
    pts=np.array([p for p in pts if R.random()>.2]); s=2; hh,ww=h//s,w//s
    yy,xx=np.mgrid[0:hh,0:ww].astype(np.float32); xx=xx*s/SC;yy=yy*s/SC
    d,i=cKDTree(pts).query(np.stack([xx.ravel(),yy.ravel()],1),k=2)
    A=pts[i[:,0]];B=pts[i[:,1]]; bord=((d[:,1]**2-d[:,0]**2)/(2*np.hypot(*(A-B).T)+1e-6)).reshape(hh,ww).astype(np.float32)
    idx=cv2.resize(i[:,0].reshape(hh,ww).astype(np.float32),(w,h),interpolation=cv2.INTER_NEAREST).astype(int); bord=cv2.resize(bord,(w,h))
    lim=np.minimum(np.minimum(bord-4.2,t.d_route-17),t.eau_d-9)   # distance au bord de l'îlot
    ilot=lisse(-.4,.4,lim)
    k=len(pts); parc=r.random(k)<P["bois"]
    # deux places
    m_parc=parc[idx]*ilot
    img=img*(1-ilot[...,None])+hexa(P["sol"])*ilot[...,None]
    # trottoir
    melange(img,P["cours"],np.exp(-((lim-.2)/.5)**2)*.9)
    melange(img,P["parc"],m_parc); melange(img,"#7d9a68",m_parc*np.exp(-((lim-1)/.7)**2)*.8)
    # maisons : le long des bords d'îlot, cour au milieu
    T=Toile(h,w); O=Toile(h,w); c=T.c; o=O.c
    gx=cv2.Sobel(cv2.GaussianBlur(lim,(0,0),2),cv2.CV_32F,1,0,ksize=5); gy=cv2.Sobel(cv2.GaussianBlur(lim,(0,0),2),cv2.CV_32F,0,1,ksize=5)
    occ=np.zeros((t.H//1+2,t.W+2),bool)
    cand=[(R.uniform(3,t.W-3),R.uniform(3,t.H-3)) for _ in range(int(t.W*t.H/5))]
    maisons=[]
    for x,y in cand:
        l=t.at(lim,x,y)
        if not 5.6<l<8.2 or t.at(m_parc,x,y)>.1: continue
        if occ[int(y),int(x)]: continue
        a=math.atan2(t.at(gy,x,y),t.at(gx,x,y))+math.pi/2; lw,lh=R.uniform(7,11),R.uniform(7.5,9.5)
        coins=[(x+u*lw/2*math.cos(a)-v*lh/2*math.sin(a),y+u*lw/2*math.sin(a)+v*lh/2*math.cos(a)) for u,v in ((-1,-1),(1,-1),(1,1),(-1,1))]
        if any(t.at(lim,*q)<.6 for q in coins): continue
        cv=occ[max(0,int(y-5)):int(y+6),max(0,int(x-5)):int(x+6)]
        if cv.mean()>.14: continue
        mk=np.zeros(occ.shape,np.uint8); cv2.fillConvexPoly(mk,np.round(np.array(coins)).astype(np.int32),1); occ|=mk>0
        maisons.append((x,y,a,lw,lh))
    for x,y,a,lw,lh in maisons:
        o.save(); o.translate(x+2.2,y+2.2); o.rotate(a); O.coul(P["omb"],.26); o.rectangle(-lw/2,-lh/2,lw,lh); o.fill(); o.restore()
        c.save(); c.translate(x,y); c.rotate(a); col=hexa(R.choice(P["toits"])); 
        f="#%02x%02x%02x"%tuple(int(min(255,q*1.0)) for q in col); cl="#%02x%02x%02x"%tuple(int(q+(255-q)*.22) for q in col)
        haut=math.cos(a)<0
        T.coul(cl if haut else f); c.rectangle(-lw/2,-lh/2,lw,lh/2); c.fill(); T.coul(f if haut else cl); c.rectangle(-lw/2,0,lw,lh/2); c.fill()
        T.coul(P["omb"],.55); c.set_line_width(.5); c.rectangle(-lw/2,-lh/2,lw,lh); c.stroke(); c.restore()
    O.poser(img,True); T.poser(img)
    # eau et quais
    melange(img,P["eau"],t.eau); melange(img,P["rive"],np.exp(-((t.eau-.5)/.3)**2))
    melange(img,P["cours"],np.exp(-((t.eau_d-2.6)/1.1)**2)*(t.eau<.3)*.9)
    prof=dist((t.eau<.5).astype(np.uint8)*255); melange(img,"#ffffff",np.exp(-((prof-5)/.5)**2)*(t.eau>.6)*.5)
    # arbres : parcs, quais, cours ; étals sur les places
    T=Toile(h,w); c=T.c
    for _ in range(int(t.W*t.H/60)):
        x,y=R.uniform(4,t.W-4),R.uniform(4,t.H-4); l=t.at(lim,x,y)
        p=.5 if t.at(m_parc,x,y)>.6 and l>4 else .20 if l>17 else .10 if (5<t.at(t.eau_d,x,y)<8 and t.at(t.d_route,x,y)>26) else 0
        if R.random()<p:
            s=R.uniform(2.6,4.2); T.coul(P["omb"],.22); c.arc(x+1.6,y+1.6,s,0,7); c.fill(); T.coul(R.choice(P["arbre"])); c.arc(x,y,s,0,7); c.fill(); T.coul("#ffffff",.22); c.arc(x-s*.25,y-s*.3,s*.45,0,7); c.fill()
    big=[q for q in range(k) if parc[q] and 60<pts[q][0]<t.W-60 and 40<pts[q][1]<t.H-40 and t.at(t.d_route,*pts[q])>48 and t.at(t.eau_d,*pts[q])>28][:3]
    for n,q in enumerate(big):
        x0,y0=pts[q]
        if nom=="eco":
            T.coul("#f7ecd9"); c.arc(x0,y0,24,0,7); c.fill()
            for u in range(-1,2):
                for v2 in range(-1,2):
                    x,y=x0+u*13,y0+v2*11; co=R.choice(["#c8452f","#2b6e45","#d79a1e","#1d5f91"]); T.coul(P["omb"],.25); c.rectangle(x-4+1.5,y-3+1.5,9,7); c.fill()
                    for b in range(3): T.coul(co); c.rectangle(x-4+b*3,y-3,1.5,7); c.fill(); T.coul("#ffffff"); c.rectangle(x-2.5+b*3,y-3,1.5,7); c.fill()
        else:
            a=R.uniform(-.4,.4); c.save(); c.translate(x0,y0); c.rotate(a); T.coul("#c98a5f" if n==0 else "#7fb089"); c.rectangle(-19,-12,38,24); c.fill(); T.coul("#ffffff",.95); c.set_line_width(1); c.rectangle(-17,-10,34,20); c.stroke(); c.move_to(0,-10); c.line_to(0,10); c.stroke(); c.arc(0,0,4.5,0,7); c.stroke(); c.restore()
    # ponts
    for kk,grand in t.ponts():
        p,q=t.route[max(0,kk-3)],t.route[min(len(t.route)-1,kk+3)]; a=math.atan2(q[1]-p[1],q[0]-p[0]); L=26 if grand else 13
        c.save(); c.translate(*map(float,t.route[kk])); c.rotate(a); T.coul(P["omb"],.25); c.rectangle(-L+3,-12,2*L,30); c.fill(); T.coul(P["rue"]); c.rectangle(-L,-15,2*L,30); c.fill(); T.coul(P["omb"],.8); c.set_line_width(1.6)
        for s2 in (-1,1): c.move_to(-L,s2*15); c.line_to(L,s2*15); c.stroke()
        c.restore()
    T.poser(img); melange(img,P["rue"],np.full((h,w),.10,np.float32)); enreg(img,sortie,82)
if __name__=="__main__": dessine(sys.argv[1],sys.argv[2],sys.argv[3],31 if sys.argv[1]=="eco" else 47)
