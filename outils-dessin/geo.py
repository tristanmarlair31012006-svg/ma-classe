import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from base import *
def dessine(forme,sortie,seed=23):
    t=Terrain(forme,seed); h,w=t.h,t.w; R=random.Random(seed)
    # teintes d'altitude
    alt=t.alt; st=[(0,"#dbe8c8"),(.22,"#e3ebcb"),(.45,"#eeefd4"),(.65,"#f3ebce"),(.85,"#eedfbd"),(1,"#e6cfa8")]
    img=np.zeros((h,w,3),np.float32)
    for ch in range(3): img[...,ch]=np.interp(alt,[s[0] for s in st],[hexa(s[1])[ch] for s in st])
    img*=(1+.17*t.ombre*lisse(.05,.6,t.pente))[...,None]
    # forêts
    nb=norm(bruit(h,w,130*SC,4,seed+8)); bois=lisse(.555,.57,nb+.08*(t.pente-.3))*lisse(.2,.3,alt)*lisse(38,46,t.d_route)
    bois=lisse(.45,.55,cv2.GaussianBlur(bois,(0,0),1.5*SC)); omb=(1+.13*t.ombre)[...,None]
    img=img*(1-.8*bois[...,None])+hexa("#a9cb96")*omb*.8*bois[...,None]
    melange(img,"#6f9c63",np.exp(-((bois-.5)/.2)**2)*.5)
    # courbes de niveau
    N=34; v=cv2.GaussianBlur(alt,(0,0),2.5*SC)*N; gx=cv2.Sobel(v,cv2.CV_32F,1,0,ksize=3)/8; gy=cv2.Sobel(v,cv2.CV_32F,0,1,ksize=3)/8; g=np.hypot(gx,gy)+1e-4
    f=np.abs(v-np.round(v))/g; maitre=(np.round(v)%5==0)
    a=np.clip(1.05-f/1.0,0,1)*np.where(maitre,0,.62)+np.clip(1.6-f/1.25,0,1)*np.where(maitre,.85,0)
    melange(img,"#b5794a",a*(t.eau<.3)*lisse(.004,.02,g))
    # petits signes de forêt
    T=Toile(h,w); c=T.c; T.coul("#5d8a55",.75); c.set_line_width(.75)
    for y in np.arange(6,t.H,15):
        for x in np.arange(6,t.W,17):
            X,Y=x+R.uniform(-4,4)+(8 if int(y/15)%2 else 0),y+R.uniform(-3,3)
            if t.at(bois,X,Y)>.8 and t.at(cv2.UMat(bois).get() if 0 else bois,X+5,Y+5)>.8:
                if R.random()<.55: c.arc(X,Y,2.1,0,7); c.stroke(); c.move_to(X,Y+2.1); c.line_to(X,Y+4.2); c.stroke()
                else: c.move_to(X-2.2,Y+2.4); c.line_to(X,Y-3); c.line_to(X+2.2,Y+2.4); c.close_path(); c.move_to(X,Y+2.4); c.line_to(X,Y+4.2); c.stroke()
    T.poser(img)
    # eau, étangs
    et=np.zeros((h,w),np.float32); m=cv2.minMaxLoc
    melange(img,"#a8d3ea",t.eau); melange(img,"#2f7fb0",np.exp(-((t.eau-.5)/.3)**2)*.95)
    prof=dist((t.eau<.5).astype(np.uint8)*255); 
    for k in (4.5,8.5): melange(img,"#6fb2d6",np.exp(-((prof-k)/.45)**2)*(t.eau>.6)*(.8 if k<5 else .5))
    # quadrillage kilométrique
    T=Toile(h,w); c=T.c; T.coul("#3d7fa6",.34); c.set_line_width(.7); pas=118
    for x in np.arange(pas/2,t.W,pas): c.move_to(x,0); c.line_to(x,t.H); c.stroke()
    for y in np.arange(pas/2+3,t.H,pas): c.move_to(0,y); c.line_to(t.W,y); c.stroke()
    T.poser(img,True)
    T=Toile(h,w); c=T.c
    # voie ferrée : suit la rivière
    n=np.gradient(t.riv,axis=0); n=np.stack([-n[:,1],n[:,0]],1); n/=np.hypot(*n.T)[:,None]+1e-6
    vf=t.riv+n*26; vf=np.stack([cv2.GaussianBlur(vf[:,k:k+1].astype(np.float32),(0,0),sigmaX=.01,sigmaY=22)[:,0] for k in (0,1)],1)
    T.coul("#3b3f45"); c.set_line_width(1.5); T.poly(vf); c.stroke(); s=0
    for i in range(1,len(vf)):
        s+=math.hypot(*(vf[i]-vf[i-1]))
        if s>9: s=0; dx,dy=vf[i]-vf[i-1]; l=math.hypot(dx,dy)+1e-6; c.set_line_width(.9); c.move_to(vf[i][0]-dy/l*3,vf[i][1]+dx/l*3); c.line_to(vf[i][0]+dy/l*3,vf[i][1]-dx/l*3); c.stroke()
    # localités
    def ok(x,y,m): return t.at(t.d_route,x,y)>m and t.at(t.eau_d,x,y)>7 and 8<x<t.W-8 and 8<y<t.H-8 and t.at(bois,x,y)<.4
    zones=[];e=0
    while len(zones)<9 and e<8000:
        e+=1; x,y=R.uniform(30,t.W-30),R.uniform(30,t.H-30)
        if 58<t.at(t.d_route,x,y)<120 and ok(x,y,56) and t.at(t.pente,x,y)<.5 and all(math.hypot(x-a,y-b)>125 for a,b in zones): zones.append((x,y))
    def route2(P,cas,ins,l):
        T.poly(P); p=c.copy_path(); T.coul(cas); c.set_line_width(l+1.3); c.stroke(); c.append_path(p); T.coul(ins); c.set_line_width(l); c.stroke()
    for x0,y0 in zones:
        k0=int(np.argmin(np.hypot(t.route[:,0]-x0,t.route[:,1]-y0))); px,py=t.route[k0]; a=math.atan2(py-y0,px-x0)
        L=[(x0+q*(px-x0)-math.sin(q*3.1)*9*math.sin(a),y0+q*(py-y0)+math.sin(q*3.1)*9*math.cos(a)) for q in np.linspace(0,1,24)]
        if all(t.at(t.eau,*p)<.2 for p in L): route2(L,"#8b7a4a","#fdf3b8",2.6)
        for b in (a+1.6,a+3.3,a+4.5):
            P=[(x0+s*math.cos(b+s*.006),y0+s*math.sin(b+s*.006)) for s in range(0,34,3)]; P=[p for p in P if ok(*p,20)]
            if len(P)>3: route2(P,"#8d8f91","#ffffff",1.7)
        vus=[]
        for _ in range(260):
            x,y=x0+R.gauss(0,15),y0+R.gauss(0,13)
            if not ok(x,y,38) or any(math.hypot(x-p,y-q)<5.4 for p,q in vus): continue
            vus.append((x,y))
        for x,y in vus:
            if any(abs(math.sin(b-math.atan2(y-y0,x-x0)))*math.hypot(x-x0,y-y0)<2.6 and math.cos(b-math.atan2(y-y0,x-x0))>0 for b in (a,a+1.6,a+3.3,a+4.5)): continue
            c.save(); c.translate(x,y); c.rotate(a+R.choice([0,0,1.6])+R.uniform(-.12,.12)); lw,lh=R.uniform(3,5.6),R.uniform(2.2,3.2); T.coul("#4a4f57"); c.rectangle(-lw/2,-lh/2,lw,lh); c.fill(); c.restore()
    T.poser(img)
    T=Toile(h,w); c=T.c
    for kk,grand in t.ponts():
        p,q=t.route[max(0,kk-3)],t.route[min(len(t.route)-1,kk+3)]; a=math.atan2(q[1]-p[1],q[0]-p[0]); L=24 if grand else 12
        c.save(); c.translate(*map(float,t.route[kk])); c.rotate(a); T.coul("#ffffff"); c.rectangle(-L,-13,2*L,26); c.fill(); T.coul("#3b3f45"); c.set_line_width(1.5)
        for s in (-1,1): c.move_to(-L-4,s*17); c.line_to(-L,s*13); c.line_to(L,s*13); c.line_to(L+4,s*17); c.stroke()
        c.restore()
    T.poser(img)
    melange(img,"#fbfaf2",np.full((h,w),.10,np.float32))
    enreg(img,sortie,84)
if __name__=="__main__": dessine(sys.argv[1],sys.argv[2])
