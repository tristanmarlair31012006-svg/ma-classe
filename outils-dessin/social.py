"""Documents et vignettes des 12 modules de sciences sociales. Lancer depuis la racine : python3 outils-dessin/social.py
Texte des documents : 24 unités au minimum pour 900 de large (lisible sur iPad). Tout est original ; marques et publications inventées."""
import os
from html import escape as E
S="img/social"; C="img/carte"; os.makedirs(S,exist_ok=True)
INK="#1d1b26"; VIO="#6a4c96"; CLAIR="#efe8f7"; BLEU="#2f6b8f"; BCL="#dcebf4"; VERT="#3f7d4e"; VCL="#dff0e2"; OR="#b8741a"; OCL="#fbecd2"; ROUGE="#b23b32"; RCL="#f8dedb"; GRIS="#8a8794"; GCL="#f1f0f4"
def T(x,y,s,z=26,w=400,a="start",f=INK,extra=""):
    ls=str(s).split("\n"); return "".join(f'<text x="{x}" y="{y+i*z*1.22:.0f}" font-size="{z}" font-weight="{w}" text-anchor="{a}" fill="{f}"{extra}>{E(l)}</text>' for i,l in enumerate(ls))
def R(x,y,w,h,f="#fff",st=None,rx=10,sw=2): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}"'+(f' stroke="{st}" stroke-width="{sw}"' if st else "")+"/>"
def boite(x,y,w,h,s,f=CLAIR,st=VIO,z=26,g=700,c=INK):
    n=s.count("\n")+1; return R(x,y,w,h,f,st)+T(x+w/2,y+h/2+z*.36-(n-1)*z*.61,s,z,g,"middle",c)
def fl(x1,y1,x2,y2,c=INK,w=5):
    import math; a=math.atan2(y2-y1,x2-x1); q=17; bx,by=x2-q*math.cos(a),y2-q*math.sin(a); px,py=-math.sin(a)*q*.6,math.cos(a)*q*.6
    return f'<path d="M{x1} {y1}L{bx:.1f} {by:.1f}" stroke="{c}" stroke-width="{w}" fill="none"/><path d="M{x2} {y2}L{bx+px:.1f} {by+py:.1f}L{bx-px:.1f} {by-py:.1f}z" fill="{c}"/>'
def doc(nom,h,titre,corps,w=900):
    open(f"{S}/{nom}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" font-family="Arial, Helvetica, sans-serif">'+R(0,0,w,h,"#fff",rx=0)+(T(20,42,titre,28,700) if titre else "")+corps+"</svg>")
def table(y,cols,lignes,hl=62,z=25,tete=True,x=20,couleurs=None):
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

# 1. âges
A=[("5","école\nobligatoire"),("13","compte seul\nsur un réseau\nsocial"),("15","job étudiant\nléger ; papiers\nsur soi"),("16","vote\neuropéen"),("17","permis\nprovisoire"),("18","majeur : vote,\ncontrat, permis")]
o=f'<path d="M30 190H850" stroke="{VIO}" stroke-width="8"/>'+fl(840,190,885,190,VIO,8)
xs=[80,225,375,520,655,800]
for i,((a,t),x) in enumerate(zip(A,xs)):
    haut=i%2; o+=f'<circle cx="{x}" cy="190" r="34" fill="{VIO if a=="18" else "#fff"}" stroke="{VIO}" stroke-width="5"/>'+T(x,200,a,30,700,"middle","#fff" if a=="18" else INK)
    o+=T(x,(258 if not haut else 142-29.3*t.count(chr(10))),t,24,400,"middle")
doc("ages",350,"À partir de quel âge ? (en années)",o)

# 2. commune
o=boite(20,130,210,130,"Les habitants\nqui votent",OCL,OR)+boite(345,130,210,130,"Le conseil\ncommunal",CLAIR,VIO)+boite(670,130,210,130,"Le collège :\nbourgmestre\net échevins",BCL,BLEU)
o+=fl(233,195,340,195)+T(286,178,"élisent",25,700,"middle")+fl(558,195,665,195)+T(611,178,"contrôle",25,700,"middle")
o+=f'<path d="M775 262V322H450V285" stroke="{INK}" stroke-width="5" fill="none"/>'+fl(450,300,450,265)+T(612,356,"rend des comptes",25,700,"middle")
doc("commune",385,"Qui dirige la commune ?",o)

# 3. consultation
o,y=table(70,[300,190,190,190],[["","sans DMG","avec DMG","avec DMG\n+ BIM"],["Prix de la visite","33,74 €","33,74 €","33,74 €"],["La mutuelle\nrembourse","27,74 €","29,74 €","32,74 €"],["Il me reste\nà payer","6,00 €","4,00 €","1,00 €"]],70,27,couleurs=[None,None,None,[OCL]*4])
doc("consultation",y+60,"Chez le médecin de famille (conventionné), 2026",o+note(y+38,"DMG : dossier médical global. BIM : aide pour les petits revenus."))

# 4. sécu
o="".join(boite(20,80+i*105,250,82,s,OCL,OR,25)+fl(274,121+i*105,340,200+(i-1)*24) for i,s in enumerate(["Travailleurs\n(cotisations)","Patrons\n(cotisations)","État\n(argent public)"]))
o+=boite(345,130,210,190,"La caisse\ncommune\n= sécurité\nsociale",VIO,VIO,27,700,"#fff")
o+="".join(fl(558,190+(i-1.5)*26,634,102+i*84)+boite(640,70+i*84,240,64,s,VCL,VERT,25) for i,s in enumerate(["soins de santé","pensions","chômage","maladie"]))
doc("secu",420,"D'où vient l'argent, où va-t-il ?",o)

# 5. parcours scolaire
o=T(235,86,"TRANSITION",26,700,"middle",BLEU)+T(665,86,"QUALIFICATION",26,700,"middle",OR)
xs=[20,240,460,680]; N=["Général","Technique de\ntransition","Technique de\nqualification","Professionnel"]
for i,(x,n) in enumerate(zip(xs,N)):
    f,s=(BCL,BLEU) if i<2 else (OCL,OR); o+=boite(x,104,200,84,n,f,s,25)+fl(x+100,190,x+100,226,s)
    o+=boite(x,230,200,62,"6e réussie","#fff",s,25,400)
o+=boite(680,330,140,62,"7e année","#fff",OR,25,400)+fl(750,294,750,326,OR)+fl(852,294,852,440,OR)
o+=fl(120,294,190,440,BLEU)+fl(340,294,270,440,BLEU)+fl(530,294,360,440,BLEU)+fl(590,294,620,440,OR)+fl(720,394,680,440,OR)+fl(700,392,425,446,BLEU)
o+=boite(20,446,410,92,"CESS\nétudes supérieures",BLEU,BLEU,27,700,"#fff")+boite(470,446,410,92,"CQ\ntravail",OR,OR,27,700,"#fff")
doc("parcours-scolaire",590,"Les chemins de l'école secondaire (3e à 6e, 7e)",o+note(570,"En professionnel, le CESS s'obtient en général après la 7e."))

# 6. alternance
o,y=table(70,[220,320,320],[["","Plein temps à l'école\n(qualification)","Alternance"],["Où ?","école + stages","école ou centre\n+ entreprise"],["Semaine","5 jours à l'école","1 ou 2 jours de cours\n3 ou 4 en entreprise"],["À partir de","3e année","15 ans + 2 années de\nsecondaire, ou 16 ans"],["Contrat","non","oui, avec rétribution"],["Adresses","une école secondaire","CEFA ou IFAPME"]],64,25)
doc("alternance",y+20,"Deux façons d'apprendre un métier",o)

# 7. niveaux
o,y=table(70,[330,530],[["Niveau","S'occupe surtout de…"],["Commune","rues, propreté, carte d'identité,\nsport du quartier"],["Province","écoles provinciales, culture,\ntourisme"],["Région\n(Wallonie)","bus TEC, logement, emploi,\nenvironnement, grandes routes"],["Communauté\n(Wallonie-Bruxelles)","école, culture, sport,\naide à la jeunesse"],["État fédéral","justice, police, armée, trains SNCB,\nsécurité sociale, pensions"],["Union européenne","euro, commerce, règles communes"]],64,26)
doc("niveaux",y+20,"Qui s'occupe de quoi ?",o)

# 8. régions et communautés
o,y=table(70,[430,430],[["3 Régions (un territoire)","Langue officielle"],["Flandre","néerlandais"],["Wallonie","français\n(allemand à l'est, près d'Eupen)"],["Bruxelles-Capitale","français et néerlandais"]],62,26)
o2,y2=table(y+24,[430,430],[["3 Communautés (une langue)","Où ?"],["flamande","Flandre et Bruxelles"],["française\n(Wallonie-Bruxelles)","Wallonie et Bruxelles"],["germanophone","à l'est, près d'Eupen"]],62,26)
doc("regions-communautes",y2+20,"Régions et Communautés",o+o2)

# 9. sièges
G={"N-VA","MR","Les Engagés","Vooruit","CD&V"}
P=[("N-VA",23),("Vlaams Belang",20),("MR",18),("PS",16),("PTB-PVDA",15),("Les Engagés",15),("Vooruit",13),("CD&V",11),("Ecolo-Groen",9),("Anders",8),("DéFI",1)]
o=R(20,64,26,26,VIO,rx=4)+T(56,86,"dans le gouvernement",24)+R(330,64,26,26,"#c3bdcf",rx=4)+T(366,86,"dans l'opposition",24)
o+=barres(112,[(n,v,VIO if n in G else "#c3bdcf",v) for n,v in P],23,250,540,36,47,25)
y=112+47*len(P); o+=note(y+22,"150 sièges en tout (un élu n'est rattaché à aucun parti ci-dessus).")+T(20,y+58,"Majorité : 76 sièges",26,700)
doc("sieges",y+80,"La Chambre, décembre 2026 : sièges par parti",o)

# 10. qui vote
ok,no=VCL,GCL
o,y=table(70,[330,177,177,176],[["Qui ?","Communales","Fédérales,\nrégionales","Européennes"],["Belges","18 ans","18 ans","16 ans"],["Citoyens d'un autre\npays de l'UE","18 ans +\ninscription","non","16 ans +\ninscription"],["Personnes d'un pays\nhors UE","18 ans + 5 ans\nde résidence +\ninscription","non","non"]],66,24,couleurs=[None,[CLAIR,ok,ok,ok],[CLAIR,ok,no,ok],[CLAIR,ok,no,no]])
doc("qui-vote",y+20,"Qui peut voter en Wallonie ?",o)

# 11. pouvoirs
o=""
for i,(n,q,a,f,s) in enumerate([("LÉGISLATIF","les parlements","fait les lois",CLAIR,VIO),("EXÉCUTIF","les gouvernements,\nl'administration,\nla police","applique les lois",BCL,BLEU),("JUDICIAIRE","les cours et\nles tribunaux","juge",OCL,OR)]):
    x=20+i*295; o+=R(x,74,270,280,f,s,14,3)+T(x+135,122,n,28,700,"middle",s)+T(x+135,176,a,26,700,"middle")+f'<path d="M{x+40} 200h190" stroke="{s}" stroke-width="2"/>'+T(x+135,242,q,25,400,"middle")
doc("pouvoirs",430,"Trois pouvoirs séparés",o+T(450,402,"Chaque pouvoir contrôle les autres.",26,700,"middle"))

# 12. publicité stéréotypée (inventée)
def cuisine(x,y): return R(x,y,150,140,"#f3a7c6","#b34d7c",8,4)+R(x+20,y+66,110,60,"#fff","#b34d7c",6,3)+"".join(f'<circle cx="{x+35+k*40}" cy="{y+34}" r="13" fill="#b34d7c"/>' for k in range(3))+f'<path d="M{x+40} {y+80}h70" stroke="#b34d7c" stroke-width="6"/>'
def camion(x,y): return R(x,y,120,84,"#4d8fcc","#22527f",6,4)+f'<path d="M{x+122} {y+28}h42l24 28v28h-66z" fill="#7fb6e6" stroke="#22527f" stroke-width="4"/>'+"".join(f'<circle cx="{cx}" cy="{y+92}" r="20" fill="#2b2b33"/><circle cx="{cx}" cy="{y+92}" r="8" fill="#ddd"/>' for cx in (x+34,x+150))
o=R(0,0,450,500,"#fde3ee",rx=0)+R(450,0,450,500,"#dcecfa",rx=0)+R(0,0,900,86,"#ffd84a",rx=0)+T(450,58,"JOUJOUVILLE : que des bonnes idées !",36,700,"middle")
o+=T(225,146,"Filles",44,700,"middle","#b34d7c")+cuisine(150,176)+T(225,366,"Ma petite cuisine",28,700,"middle")+T(225,402,"« Comme maman ! »",26,400,"middle")+T(225,462,"24,99 €",40,700,"middle")
o+=T(675,146,"Garçons",44,700,"middle","#22527f")+camion(582,196)+T(675,366,"Mon gros camion",28,700,"middle")+T(675,402,"« Pour les plus forts ! »",26,400,"middle")+T(675,462,"24,99 €",40,700,"middle")
doc("pub-stereotype",500,"",o)

# 13. Unia
o=T(20,100,"Signalements",26,700)+barres(118,[("2024",7577,"#b7a6d3","7 577"),("2025",8054,VIO,"8 054")],8054,110,620,46,58)
o+=T(20,276,"Dossiers ouverts",26,700)+barres(294,[("2024",1831,"#b7a6d3","1 831"),("2025",2066,VIO,"2 066")],8054,110,620,46,58)
doc("unia",475,"Unia : signalements et dossiers",o+note(440,"Un dossier s'ouvre quand Unia peut agir. Tous les critères sont comptés."))

# 14. population
o=barres(80,[("",63.4,VIO,"63,4 %"),("",22.8,"#a48bca","22,8 %"),("Non-Belges",13.8,OR,"13,8 %")],63.4,300,440,60,88)
o+=T(286,104,"Belges\nd'origine belge",25,400,"end")+T(286,192,"Belges\nd'origine étrangère",25,400,"end")
doc("population",390,"Habitants de la Belgique au 1er janvier 2026",o+note(368,"« Belges » : ils ont la nationalité belge, quelle que soit leur origine."))

# 15. flux
o=boite(330,90,240,170,"BELGIQUE\n2025",VIO,VIO,30,700,"#fff")+fl(40,175,322,175,VERT,16)+fl(578,175,862,175,OR,10)
o+=T(175,130,"177 094",34,700,"middle",VERT)+T(175,222,"arrivées",26,400,"middle")+T(720,130,"129 532",34,700,"middle",OR)+T(720,222,"départs",26,400,"middle")
doc("flux",370,"Arriver et partir",o+T(20,318,"Parmi les départs : 37 153 Belges, le groupe le plus nombreux.",25,700)+note(350,"Statbel compte les personnes qui changent de pays de résidence."))

# 16. écart salarial
o,y=table(70,[520,340],[["En Belgique","Chiffre"],["Écart de salaire sur l'année (2024)","19,0 %"],["Écart avec correction du temps\nde travail (2024)","6,6 %"],["Femmes salariées à temps partiel","41,4 %"],["Hommes salariés à temps partiel","15,1 %"]],66,27)
doc("ecart-salarial",y+56,"Femmes et hommes au travail",o+note(y+36,"Écart : ce que les femmes gagnent en moins, en moyenne."))

# 17. redistribution
o,y=table(70,[400,230,230],[["Par mois","Famille A","Famille B"],["Revenu de départ","1 500 €","5 500 €"],["Impôts et cotisations","− 100 €","− 1 900 €"],["Aides et allocations","+ 400 €","+ 100 €"],["Revenu final","1 800 €","3 700 €"]],64,27,couleurs=[None,None,None,None,[OCL]*3])
doc("redistribution",y+56,"Avant et après la redistribution (exemple inventé)",o+note(y+36,"Les deux familles ont aussi droit à l'école, aux routes, à l'hôpital."))

# 18. publication d'influence
def tete(nom,sous,c): return f'<circle cx="70" cy="66" r="36" fill="{c}"/><circle cx="70" cy="55" r="13" fill="#fff"/><path d="M46 88q24-32 48 0" fill="#fff"/>'+T(124,60,nom,30,700)+T(124,94,sous,24,400,"start","#5b5866")
o=R(2,2,696,776,"#fff","#c9c5d3",22,3)+tete("lola.style","248 000 abonnés","#d8618b")+R(20,124,660,350,"#fbe0c6",rx=12)
o+=f'<path d="M285 230q65-80 130 0" stroke="#7a3f1d" stroke-width="12" fill="none"/>'+R(240,226,220,190,"#c0692f","#7a3f1d",18,5)+R(320,290,60,44,"#f5d08a","#7a3f1d",6,4)+T(350,396,"MIRABO",28,700,"middle","#fff")
o+=T(24,520,"J'adore mon nouveau sac Mirabo !",28,700)+T(24,560,"Je l'emmène partout, il est parfait.",27)+T(24,606,"−20 % avec mon code LOLA20",28,700,"start",ROUGE)+T(24,652,"#collaboration #mode #cadeau",25,400,"start",BLEU)+f'<path d="M20 682H680" stroke="#ddd" stroke-width="2"/>'+T(24,730,"12 480 j'aime     356 commentaires",25)
doc("post-influence",780,"",o,700)

# 19. rumeur
o=R(2,2,696,596,"#fff","#c9c5d3",22,3)+tete("Info_Choc_BE","compte créé hier","#5b5866")+R(20,124,660,300,ROUGE,rx=12)+T(350,196,"URGENT !!!",50,700,"middle","#fff")+T(350,262,"Toutes les écoles seront\nFERMÉES tout le mois\nde mars !",38,700,"middle","#fff")
o+=T(24,474,"Les médias ne le disent pas. Partagez vite",27)+T(24,508,"avant que ce soit supprimé !",27)+T(24,566,"Partagé 12 000 fois",25,700)
doc("post-rumeur",600,"",o,700)

# 20. manifestation
o=barres(84,[("Selon la police",50000,BLEU,"50 000"),("Selon les syndicats",70000,OR,"70 000")],70000,290,460,62,92)
doc("manif",300,"Manifestation à Bruxelles, 23 novembre 2026",o)

# 21. enquête
o=barres(84,[("en bus",18,VIO,"18"),("à pied",10,VIO,"10"),("en voiture",9,VIO,"9"),("à vélo",3,VIO,"3")],18,190,560,50,68)
doc("enquete",400,"Comment viens-tu à l'école ? (nombre d'élèves)",o+note(378,"40 élèves interrogés. Enquête inventée pour la classe."))

# 22. annonce (inventée)
o=R(0,0,900,470,"#fdf8ee",rx=0)+R(20,20,360,430,"#dcebf4","#2f6b8f",14,3)
o+='<path d="M60 400V170L200 80L340 170V400z" fill="#e8b48a" stroke="#7a4a2c" stroke-width="5"/><path d="M42 178L200 72L358 178" stroke="#7a4a2c" stroke-width="12" fill="none"/>'
o+="".join(f'<rect x="{x}" y="{y}" width="62" height="62" fill="#fff" stroke="#7a4a2c" stroke-width="4"/><path d="M{x+31} {y}v62M{x} {y+31}h62" stroke="#7a4a2c" stroke-width="3"/>' for x,y in ((92,196),(246,196),(92,300)))+'<rect x="246" y="296" width="62" height="104" fill="#7a4a2c"/><circle cx="296" cy="352" r="4" fill="#fbecd2"/>'
o+=R(410,20,470,64,VIO,rx=10)+T(645,63,"À LOUER",36,700,"middle","#fff")+T(410,126,"Appartement, 2 chambres, 1er étage",27,700)+T(410,162,"Huy, près de la gare",26)
for i,(a,b) in enumerate([("Loyer","650 € par mois"),("Charges (chauffage)","90 € par mois"),("Garantie locative","2 mois de loyer"),("Durée du bail","3 ans"),("Libre","le 1er mars")]):
    y=184+i*46; o+=R(410,y,470,44,"#fff" if i%2 else CLAIR,rx=4)+T(424,y+31,a,25)+T(866,y+31,b,25,700,"end")
o+=T(410,448,"Visite sur rendez-vous.",25)
doc("annonce",470,"",o)

# 23. tri des déchets à Huy
o,y=table(70,[270,370,220],[["Où ?","On y met…","Collecte"],["Conteneur noir\n(avec une puce)","ce qui ne se trie pas :\nlanges, objets cassés","chaque semaine"],["Conteneur vert","épluchures, restes de repas,\npapier ou carton gras","chaque semaine"],["Sac bleu (PMC)","bouteilles et emballages\nen plastique, canettes, briques","1 semaine sur 2"],["Papiers-cartons","propres, secs et aplatis","1 semaine sur 2"],["Bulle à verre","bouteilles et bocaux vides,\nsans couvercle","on y va soi-même"]],62,25)
doc("tri",y+88,"Trier ses déchets à Huy (2026)",o+note(y+36,"Au centre-ville, la collecte a lieu le jeudi. Ailleurs, le jour change.")+note(y+68,"Les vieux meubles et les vieux appareils : au recyparc."))

# --- 12 vignettes de la carte des niveaux
def tetes(x,y,r,c,b): return f'<path d="M{x-r*1.7} {y+r*3.6}q0-{r*2.3} {r*1.7}-{r*2.3}t{r*1.7} {r*2.3}z" fill="{b}"/><circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
PEAU=["#e9b48e","#8d5a3b","#c98b62","#f2c9a5"]
V={
"regles":("#dfe9f2",'<path d="M0 78H100V100H0z" fill="#b9cbd9"/><path d="M47 20h6v62h-6z" fill="#7a5a3c"/><path d="M20 30H80L76 34H24z" fill="#8f6a45"/><path d="M26 32L14 58M26 32L38 58M74 32L62 58M74 32L86 58" stroke="#5d452e" stroke-width="1.6"/><path d="M12 58H40Q36 69 26 69T12 58z" fill="#d9a441"/><path d="M60 58H88Q84 69 74 69T60 58z" fill="#d9a441"/><path d="M34 82H66V88H34z" fill="#5d452e"/><circle cx="50" cy="20" r="5" fill="#d9a441"/>'),
"commune":("#f6e6d2",'<path d="M0 80H100V100H0z" fill="#d8b98f"/><path d="M14 44H86V82H14z" fill="#c97b5a"/><path d="M10 44L50 26L90 44z" fill="#6f7f8e"/><path d="M42 12H58V40H42z" fill="#dd9470"/><path d="M39 13L50 3L61 13z" fill="#5c6b7a"/><circle cx="50" cy="23" r="5.5" fill="#fff"/><path d="M50 19.500V23H53" stroke="#333" stroke-width="1.500" fill="none"/><path d="M44 62q6-8 12 0V82H44z" fill="#5d3b28"/><g fill="#fbf1dd"><path d="M20 52h7v11h-7zM31 52h7v11h-7zM62 52h7v11h-7zM73 52h7v11h-7zM20 68h7v9h-7zM73 68h7v9h-7z"/></g>'),
"sante":("#dcefe8",'<path d="M0 80H100V100H0z" fill="#a9d1c1"/><path d="M36 26q0-9 14-9t14 9" stroke="#7a2f28" stroke-width="5" fill="none"/><path d="M16 30Q16 26 20 26H80Q84 26 84 30V78Q84 82 80 82H20Q16 82 16 78z" fill="#c8463a"/><path d="M16 48H84V54H16z" fill="#a5352b"/><circle cx="50" cy="52" r="19" fill="#fff"/><path d="M45.500 40h9v7.500h7.500v9h-7.500V64h-9V56.500H38v-9h7.500z" fill="#3f8f5f"/>'),
"apres":("#e8e3f4",'<path d="M0 74Q50 64 100 74V100H0z" fill="#a7c58d"/><path d="M44 100Q46 82 50 72L18 52M50 72L84 48" stroke="#d9c7a0" stroke-width="9" fill="none"/><path d="M47 16h6v58h-6z" fill="#7a5a3c"/><path d="M50 20H82L90 27L82 34H50z" fill="#6a4c96"/><path d="M50 38H18L10 45L18 52H50z" fill="#d98a2b"/><path d="M58 27H78M22 45H42" stroke="#fff" stroke-width="3"/><circle cx="50" cy="15" r="4" fill="#5d452e"/>'),
"niveaux":("#dcebf4",'<path d="M0 84H100V100H0z" fill="#b7cfdd"/><path d="M10 66H90V84H10z" fill="#6a4c96"/><path d="M20 49H80V65H20z" fill="#2f7fa5"/><path d="M30 32H70V48H30z" fill="#4f9a63"/><path d="M39 17H61V31H39z" fill="#d98a2b"/><path d="M50 17V4" stroke="#555" stroke-width="2"/><path d="M50 4H64L60 8L64 12H50z" fill="#c8463a"/><g fill="#fff" opacity=".8"><path d="M16 72h7v7h-7zM30 72h7v7h-7zM46.500 72h7v7h-7zM63 72h7v7h-7zM77 72h7v7h-7zM27 54h6v7h-6zM47 54h6v7h-6zM67 54h6v7h-6zM37 37h6v7h-6zM57 37h6v7h-6z"/></g>'),
"voter":("#f3e9d6",'<path d="M0 82H100V100H0z" fill="#d9c49c"/><path d="M34 12H66V46H34z" fill="#fff" stroke="#8a8794" stroke-width="1.500"/><circle cx="42" cy="22" r="3.500" fill="none" stroke="#6a4c96" stroke-width="2"/><circle cx="42" cy="32" r="3.500" fill="#c8463a"/><path d="M49 22H61M49 32H61" stroke="#8a8794" stroke-width="2.500"/><path d="M16 42H84V84H16z" fill="#6a4c96"/><path d="M12 38H88V46H12z" fill="#543a7a"/><path d="M28 40H72V43.500H28z" fill="#241636"/><path d="M40 58h20v14H40z" fill="#efe8f7"/><path d="M44 65l4 4 8-8" stroke="#3f7d4e" stroke-width="3" fill="none"/>'),
"justice":("#e6e4ea",'<path d="M0 84H100V100H0z" fill="#c3bfcb"/><path d="M12 34L50 12L88 34z" fill="#f7f4ee" stroke="#a49c8e" stroke-width="1.500"/><path d="M14 34H86V41H14z" fill="#e5dfd2"/><g fill="#f7f4ee" stroke="#b9b1a2" stroke-width="1"><path d="M20 41h9v33h-9zM37 41h9v33h-9zM54 41h9v33h-9zM71 41h9v33h-9z"/></g><path d="M14 74H86V79H14z" fill="#e5dfd2"/><path d="M8 79H92V86H8z" fill="#d3cbbb"/><circle cx="50" cy="26" r="4.500" fill="#d9a441"/>'),
"stereotypes":("#fbe6d8",'<path d="M0 84H100V100H0z" fill="#ecc4a6"/>'+tetes(28,48,8,PEAU[0],"#3f8f5f")+tetes(72,48,8,PEAU[1],"#2f7fa5")+tetes(50,52,9,PEAU[2],"#d98a2b")+'<path d="M29 12H71Q75 12 75 16V32Q75 36 71 36H55L50 42L45 36H29Q25 36 25 32V16Q25 12 29 12z" fill="#fff" stroke="#6a4c96" stroke-width="2.500"/><path d="M34 20H66M34 28H58" stroke="#b7a6d3" stroke-width="3"/><path d="M30 38L70 9" stroke="#c8463a" stroke-width="5"/>'),
"cultures":("#dff0ea",'<path d="M0 78H100V100H0z" fill="#e3c08d"/><g stroke="#d9a02b" stroke-width="5" stroke-linecap="round"><path d="M36 46L32 18M43 46L41 11M50 46V15M57 46L60 9M64 46L69 19"/></g><g stroke="#f3cf63" stroke-width="4" stroke-linecap="round"><path d="M39.500 46L37 24M47 46L45 20M54 46L56 22M61 46L65 27"/></g><path d="M28 42H72L60 88H40z" fill="#fff"/><path d="M34 42H42L46 88H40zM50 42H58L54 88H50zM66 42H72L60 88H58z" fill="#c8463a"/><path d="M28 42Q50 54 72 42V46Q50 58 28 46z" fill="#eee"/>'),
"egalite":("#e4edf6",'<path d="M0 84H100V100H0z" fill="#a9c78f"/><path d="M56 14H96V62H56z" fill="#d98a63"/><path d="M52 10H100V17H52z" fill="#6f7f8e"/><path d="M68 32H86V62H68z" fill="#5d3b28"/><circle cx="82" cy="48" r="1.800" fill="#d9a441"/><path d="M56 62H100V86H56z" fill="#cfc8bb"/><path d="M56 62h8v6h-8zM56 68" fill="#cfc8bb"/><path d="M72 62H100V68H72zM72 68H94V74H72zM72 74H88V80H72z" fill="#e8e2d6"/><path d="M4 86L56 62H72V86z" fill="#6a4c96"/><path d="M4 86L56 62" stroke="#543a7a" stroke-width="3"/><path d="M8 70L56 47H66" stroke="#3b3f45" stroke-width="2.500" fill="none"/><path d="M20 65V78M38 56V70M56 47V62" stroke="#3b3f45" stroke-width="2"/><circle cx="30" cy="66" r="8" fill="none" stroke="#2b2b33" stroke-width="3"/><circle cx="33" cy="37" r="6.500" fill="#8d5a3b"/><path d="M27 45h11v12h9v5H27z" fill="#d98a2b"/><path d="M24 44v16" stroke="#2b2b33" stroke-width="3"/>'),
"informer":("#e2e6f5",'<path d="M0 86H100V100H0z" fill="#bcc5e4"/><rect x="26" y="8" width="44" height="80" rx="6" fill="#2b2b3a"/><rect x="30" y="15" width="36" height="64" fill="#fff"/><path d="M34 20H56V25H34zM34 47H62V50H34zM34 54H54V57H34z" fill="#c9c5d3"/><path d="M34 29H62V43H34z" fill="#c8463a"/><path d="M48 31v6M48 39.500v1.500" stroke="#fff" stroke-width="3"/><circle cx="66" cy="60" r="16" fill="#dcebf4" fill-opacity=".85" stroke="#6a4c96" stroke-width="5"/><path d="M77 72L90 86" stroke="#6a4c96" stroke-width="8" stroke-linecap="round"/><path d="M59 60l5 5 9-10" stroke="#3f7d4e" stroke-width="4" fill="none"/>'),
"engager":("#fbeccb",'<path d="M0 86H100V100H0z" fill="#dcc08a"/><path d="M27 30V70M72 26V70" stroke="#7a5a3c" stroke-width="4"/><path d="M8 10H47V36H8z" fill="#fff" stroke="#6a4c96" stroke-width="2.500"/><path d="M53 8H92V32H53z" fill="#6a4c96"/><path d="M14 19H41M14 27H34" stroke="#d98a2b" stroke-width="3.500"/><path d="M59 16H86M59 24H78" stroke="#fff" stroke-width="3.500"/>'+tetes(20,56,8,PEAU[3],"#c8463a")+tetes(80,56,8,PEAU[1],"#3f8f5f")+tetes(50,54,9,PEAU[2],"#2f7fa5")),
}
for k,(f,c) in V.items(): open(f"{C}/soc-{k}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200"><rect width="100" height="100" fill="{f}"/>{c}</svg>')
