"""Outils communs aux dessins de sciences sociales et économiques (social.py, eco.py)."""
import os
from html import escape as E
C="img/carte"
INK="#1d1b26"; VIO="#6a4c96"; CLAIR="#efe8f7"; BLEU="#2f6b8f"; BCL="#dcebf4"; VERT="#3f7d4e"; VCL="#dff0e2"; OR="#b8741a"; OCL="#fbecd2"; ROUGE="#b23b32"; RCL="#f8dedb"; GRIS="#8a8794"; GCL="#f1f0f4"
def T(x,y,s,z=26,w=400,a="start",f=INK,extra=""):
    ls=str(s).split("\n"); return "".join(f'<text x="{x}" y="{y+i*z*1.22:.0f}" font-size="{z}" font-weight="{w}" text-anchor="{a}" fill="{f}"{extra}>{E(l)}</text>' for i,l in enumerate(ls))
def R(x,y,w,h,f="#fff",st=None,rx=10,sw=2): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}"'+(f' stroke="{st}" stroke-width="{sw}"' if st else "")+"/>"
def boite(x,y,w,h,s,f=CLAIR,st=VIO,z=26,g=700,c=INK):
    n=s.count("\n")+1; return R(x,y,w,h,f,st)+T(x+w/2,y+h/2+z*.36-(n-1)*z*.61,s,z,g,"middle",c)
def fl(x1,y1,x2,y2,c=INK,w=5):
    import math; a=math.atan2(y2-y1,x2-x1); q=17; bx,by=x2-q*math.cos(a),y2-q*math.sin(a); px,py=-math.sin(a)*q*.6,math.cos(a)*q*.6
    return f'<path d="M{x1} {y1}L{bx:.1f} {by:.1f}" stroke="{c}" stroke-width="{w}" fill="none"/><path d="M{x2} {y2}L{bx+px:.1f} {by+py:.1f}L{bx-px:.1f} {by-py:.1f}z" fill="{c}"/>'
def doc(nom,h,titre,corps,w=900,S="img/social"):
    open(f"{S}/{nom}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" font-family="Arial, Helvetica, sans-serif">'+R(0,0,w,h,"#fff",rx=0)+(T(20,42,titre,28,700) if titre else "")+corps+"</svg>")
def table(y,cols,lignes,hl=62,z=25,tete=True,x=20,couleurs=None,VIO=VIO,CLAIR=CLAIR):
    """cols : largeurs ; lignes : listes de textes (\n permis) ; première ligne = en-tête"""
    o="";W=sum(cols)
    for i,l in enumerate(lignes):
        n=max(str(c).count("\n") for c in l)+1; h=max(hl,n*z*1.22+26); cx=x
        for j,c in enumerate(l):
            f=VIO if (tete and i==0) else (couleurs[i][j] if couleurs and couleurs[i] else (CLAIR if j==0 else "#fff"))
            o+=R(cx,y,cols[j],h,f,"#a59bb5",0,1.5); k=str(c).count("\n")+1
            o+=T(cx+(14 if j==0 else cols[j]/2),y+h/2+z*.36-(k-1)*z*.61,c,z,700 if (i==0 and tete) or j==0 else 400,"start" if j==0 else "middle","#fff" if tete and i==0 else INK); cx+=cols[j]
        y+=h
    return o,y
def barres(y,vals,mx,x0=300,larg=480,h=46,pas=66,z=26,unit=""):
    o=""
    for i,(n,v,c,lab) in enumerate(vals):
        yy=y+i*pas; o+=T(x0-14,yy+h/2+9,n,z,400,"end")+R(x0,yy,larg*v/mx,h,c,rx=4)+T(x0+larg*v/mx+12,yy+h/2+9,lab,z,700)
    return o
def note(y,s,z=24): return T(20,y,s,z,400,"start","#45424f")
