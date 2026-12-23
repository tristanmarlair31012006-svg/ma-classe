# Fonds de carte « Ma classe » : terrain commun, puis un dessin par matière.
import numpy as np, cv2, cairocffi as cairo, math, random
SC=2
FORMES={
 "l":dict(W=1180,H=650,
   route=[(448,122),(610,98),(780,136),(960,102),(1080,170),(1066,288),(930,326),(760,298),(580,334),(400,302),(220,326),(104,398),(132,502),(290,538),(470,510),(660,544),(850,512),(1066,536)],
   riv=[(-60,452),(80,462),(230,420),(400,432),(540,425),(640,385),(690,300),(740,222),(880,226),(1000,246),(1100,225),(1260,205)],
   aff=[(905,720),(890,620),(850,540),(800,450),(730,420),(655,378)]),
 "p":dict(W=820,H=1240,
   route=[(150,292),(320,268),(520,297),(690,344),(704,450),(560,493),(360,459),(170,504),(120,629),(260,697),(450,665),(650,708),(712,832),(580,909),(380,877),(180,923),(130,1047),(280,1117),(470,1083),(680,1126)],
   riv=[(-60,414),(90,405),(240,398),(400,396),(520,410),(600,504),(596,606),(480,787),(330,796),(200,778),(60,793),(-60,804)],
   aff=[(900,979),(780,985),(640,1007),(520,985),(440,968),(300,996),(230,923),(250,793)]),
}
def catmull(pts,pas=2.0):
    P=[pts[0]]+list(pts)+[pts[-1]]; out=[]
    for i in range(1,len(P)-2):
        p0,p1,p2,p3=[np.array(p,float) for p in P[i-1:i+3]]
        b1=p1+(p2-p0)/6; b2=p2-(p3-p1)/6
        n=max(8,int(np.hypot(*(p2-p1))/pas))
        t=np.linspace(0,1,n,endpoint=False)[:,None]
        out.append((1-t)**3*p1+3*(1-t)**2*t*b1+3*(1-t)*t*t*b2+t**3*p2)
    out.append(np.array([pts[-1]],float)); return np.vstack(out)
def bruit(h,w,echelle,oct=5,seed=0,pers=.5):
    r=np.random.default_rng(seed); out=np.zeros((h,w),np.float32); a=1;tot=0
    for o in range(oct):
        s=echelle/2**o; gh,gw=int(h/s)+4,int(w/s)+4
        g=r.standard_normal((gh,gw)).astype(np.float32)
        big=cv2.resize(g,(int(gw*s),int(gh*s)),interpolation=cv2.INTER_CUBIC)
        oy,ox=int(s),int(s); out+=a*big[oy:oy+h,ox:ox+w]; tot+=a; a*=pers
    return out/tot
def norm(a): return (a-a.min())/(a.max()-a.min())
def lisse(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def ligne_masque(h,w,pts,ep):
    m=np.zeros((h,w),np.uint8); cv2.polylines(m,[np.round(pts*SC*16).astype(np.int32)],False,255,max(1,int(ep*SC)),cv2.LINE_AA,4); return m
def dist(m): return cv2.distanceTransform((m<128).astype(np.uint8),cv2.DIST_L2,5)/SC
def hexa(c): c=c.lstrip('#'); return np.array([int(c[i:i+2],16) for i in (0,2,4)],np.float32)
def melange(img,coul,a): 
    a=np.clip(a,0,1)[...,None]; img*=1-a; img+=hexa(coul)*a if isinstance(coul,str) else coul*a
class Toile:
    """dessin cairo transparent, posé ensuite sur l'image"""
    def __init__(s,h,w): s.s=cairo.ImageSurface(cairo.FORMAT_ARGB32,w,h); s.c=cairo.Context(s.s); s.c.scale(SC,SC); s.c.set_line_cap(1); s.c.set_line_join(1); s.h,s.w=h,w
    def coul(s,c,a=1): r=hexa(c)/255; s.c.set_source_rgba(*map(float,r),a)
    def poser(s,img,mult=False):
        b=np.frombuffer(s.s.get_data(),np.uint8).reshape(s.h,s.s.get_stride()//4,4)[:,:s.w].astype(np.float32)
        a=b[...,3:]/255; rgb=b[...,2::-1]
        if mult: 
            u=np.where(a>0,rgb/np.maximum(a,1e-3),255); img*= (1-a)+a*np.clip(u,0,255)/255
        else: img*=1-a; img+=rgb
    def poly(s,pts,ferme=False):
        s.c.move_to(*map(float,pts[0])); [s.c.line_to(*map(float,p)) for p in pts[1:]]
        if ferme: s.c.close_path()
class Terrain:
    def __init__(t,forme,seed=7,riviere=True):
        F=FORMES[forme]; t.W,t.H=F["W"],F["H"]; t.w,t.h=t.W*SC,t.H*SC; t.seed=seed
        t.route=catmull(F["route"])
        def onduler(p,amp,s):
            r=np.random.default_rng(s); n=len(p); k=cv2.GaussianBlur(r.standard_normal((n,2)).astype(np.float32),(0,0),sigmaX=.01,sigmaY=14); k/=np.abs(k).max(); return p+k*amp
        t.riv=onduler(catmull(F["riv"]),9,seed); t.aff=onduler(catmull(F["aff"]),8,seed+1)
        t.m_riv=np.maximum(ligne_masque(t.h,t.w,t.riv,30),ligne_masque(t.h,t.w,t.aff,10))
        lar=bruit(t.h,t.w,60*SC,2,seed+5)*5
        t.d_riv=dist(ligne_masque(t.h,t.w,t.riv,1)); t.d_aff=dist(ligne_masque(t.h,t.w,t.aff,1))
        t.eau=np.maximum(lisse(15.5,14.5,t.d_riv+lar*.6),lisse(5.6,4.6,t.d_aff+lar*.2)).astype(np.float32)
        t.d_route=dist(ligne_masque(t.h,t.w,t.route,1))
        d=np.minimum(t.d_riv,t.d_aff*1.5)
        n=bruit(t.h,t.w,230*SC,5,seed+2,.45); n=norm(n)
        t.alt=(lisse(8,170,d)*(.35+.65*n)+.12*n).astype(np.float32); t.alt=norm(cv2.GaussianBlur(t.alt,(0,0),3*SC))
        t.gx=cv2.Sobel(t.alt,cv2.CV_32F,1,0,ksize=5); t.gy=cv2.Sobel(t.alt,cv2.CV_32F,0,1,ksize=5)
        t.pente=np.hypot(t.gx,t.gy); t.pente/=np.percentile(t.pente,99)
        t.ombre=(-(t.gx+t.gy)); t.ombre/=np.percentile(np.abs(t.ombre),99); t.ombre=np.clip(t.ombre,-1,1)
        t.eau_d=dist((t.eau>.5).astype(np.uint8)*255)
    def at(t,a,x,y): return a[min(t.h-1,max(0,int(y*SC))),min(t.w-1,max(0,int(x*SC)))]
    def ponts(t):
        out=[]
        for r in (t.riv,t.aff):
            D=np.hypot(t.route[:,None,0]-r[None,::2,0],t.route[:,None,1]-r[None,::2,1]).min(1)
            i=0
            while i<len(D):
                if D[i]<2.5:
                    j=i
                    while j<len(D) and D[j]<6: j+=1
                    k=i+int(np.argmin(D[i:j])); out.append((k,r is t.riv)); i=j+20
                i+=1
        return out
def enreg(img,nom,q=82):
    im=np.clip(img,0,255).astype(np.uint8)[...,::-1]
    cv2.imwrite(nom,im,[cv2.IMWRITE_WEBP_QUALITY,q])
