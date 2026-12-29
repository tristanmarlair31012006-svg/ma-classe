"""Documents et vignettes des modules 2 à 6 de sciences économiques. Lancer depuis la racine : python3 outils-dessin/eco.py
Même règles que social.py : texte de 24 unités au minimum pour 900 de large. Entreprises et personnes inventées ; chiffres réels sourcés dans js/parcours-eco-*.js."""
import outils_docs as base
from outils_docs import *
E1="#b93a26"; EC="#fdeee9"; G2="#c9bdb8"
def D(n,h,t,c,w=900): base.doc(n,h,t,c,w,S="img/eco")
def tab(y,cols,l,hl=62,z=26,couleurs=None): return table(y,cols,l,hl,z,couleurs=couleurs,VIO=E1,CLAIR=EC)

# module 2
xs=[70,285,500,715]; o='<path d="M40 400H880" stroke="#1d1b26" stroke-width="3"/>'
for x,(a,v,l,c) in zip(xs,[("avant 2023",2500,"2 500 $",G2),("fin 2024",12600,"12 600 $",E1),("avril 2026",3200,"3 200 $",G2),("juillet 2026",6400,"6 400 $",OR)]):
    h=v/12600*270; o+=R(x,400-h,130,h,c,rx=4)+T(x+65,400-h-12,l,28,700,"middle")+T(x+65,434,a,26,400,"middle")
D("m2-cacao",520,"Prix d'une tonne de cacao, en dollars",o+note(476,"Les prix sont arrondis. En juillet 2026, ils remontent : on craint")+note(506,"une nouvelle mauvaise récolte."))
o,y=tab(70,[260,300,300],[["Prix d'une\ngaufre","Demande : les clients\nveulent en acheter","Offre : la classe veut\nen préparer"]]+[[f"{p} €",d,10*p] for p,d in zip(range(1,6),(50,40,30,20,10))],56,27)
D("m2-equilibre",y+20,"La vente de gaufres : résultats de l'enquête",o)
o='<path d="M40 380H880" stroke="#1d1b26" stroke-width="3"/>'
for x,(a,v) in zip((90,360,630),(("du 3 au 12\ndécembre",80),("du 13 au 22\ndécembre",60),("du 23 décembre\nau 1er janvier",70))):
    h=v*3.2; o+=R(x,380-h,180,h,G2,rx=4)+T(x+90,380-h-14,f"{v} €",34,700,"middle")+T(x+90,414,a,26,400,"middle")
D("m2-manteau",470,"Prix du manteau, les 30 jours avant les soldes",o)

# module 3
P=[("Magasin (loyer, personnel,\nTVA, bénéfice)",17.00,E1,"17,00 €"),("Marque",3.61,OR,"3,61 €"),("Tissu et matières",3.40,G2,"3,40 €"),("Transport",2.19,G2,"2,19 €"),("Intermédiaire",1.20,G2,"1,20 €"),("Bénéfice de l'usine",1.15,G2,"1,15 €"),("Autres frais de l'usine",.27,G2,"0,27 €"),("Salaire de la couture",.18,BLEU,"0,18 €")]
o=""
for i,(n,v,c,l) in enumerate(P):
    y=76+i*58; k=n.count("\n"); o+=T(368,y+29-k*14,n,25,700 if c in(E1,BLEU) else 400,"end")+R(382,y,v*21,42,c,rx=3)+T(382+v*21+12,y+30,l,26,700)
D("m3-tshirt",580,"Un T-shirt vendu 29 € : qui reçoit quoi ?",o+note(562,"Estimation pour un T-shirt cousu au Bangladesh et vendu en Europe."))
A=[("1949","Première voiture\nfabriquée à Forest"),("2007","L'usine passe\nà la marque Audi"),("2018","Début de la voiture\nélectrique"),("2024","Audi annonce : trop peu\nde commandes, coûts élevés"),("2025","Fermeture le 28 février.\n3 000 travailleurs touchés,\nproduction vers le Mexique")]
o=f'<path d="M110 90V560" stroke="{E1}" stroke-width="8"/>'
for i,(a,t) in enumerate(A):
    y=100+i*108; f=i==4; o+=f'<circle cx="110" cy="{y}" r="20" fill="{E1 if f else "#fff"}" stroke="{E1}" stroke-width="6"/>'+T(160,y+11,a,34,700,"start",E1)+T(270,y+9-(t.count(chr(10)))*16,t,27,700 if f else 400)
D("m3-audi",620,"L'usine de Forest, à Bruxelles",o)
o,y=tab(70,[230,210,210,210],[["","T-shirt A","T-shirt B","T-shirt C"],["Prix","6 €","24 €","8 €"],["On le porte\nenviron","10 fois","60 fois","40 fois"],["Fabriqué","neuf,\nhors de l'UE","neuf,\nau Portugal","déjà porté\n(seconde main)"],["Conditions\nde travail","non précisées","contrôlées\n(label)","inconnues"],["Changer d'avis","oui, 14 jours","oui, 14 jours","non\n(particulier)"]],60,25)
D("m3-trois",y+20,"Trois T-shirts à comparer",o)

# module 4
o,y=tab(70,[255,280,140,185],[["Qui paie ?","Qui reçoit ?","Combien ?","Pour quoi ?"],["la boulangerie","Sam","100 €","salaire du jour"],["Sam","le supermarché","40 €","courses"],["Sam","l'État","25 €","impôts et\ncotisations"],["la boulangerie","un moulin en France","30 €","farine"],["l'État","Mme Lambert","60 €","pension"],["l'État","une entreprise\nde peinture","80 €","peindre l'école"]],60,24)
D("m4-journee",y+20,"Une journée, six paiements",o)
def ch(pts,c):
    "chemin à angles droits, flèche au bout"
    d="M"+" L".join(f"{x} {y}" for x,y in pts[:-1]); (x1,y1),(x2,y2)=pts[-2:]; return f'<path d="{d}" stroke="{c}" stroke-width="7" fill="none" stroke-linejoin="round"/>'+fl(x1,y1,x2,y2,c,7)
def lab(x,y,n,t,c,a="start"): return T(x,y,n,38,700,a,c)+T(x,y+32,t,28,400,a)
o=boite(20,330,200,120,"MÉNAGES",BCL,BLEU,32)+boite(480,330,200,120,"ENTRE-\nPRISES",OCL,OR,32)+boite(860,330,190,120,"AUTRES\nPAYS",EC,E1,32)+boite(250,40,200,90,"BANQUES",GCL,GRIS,32)+boite(250,620,200,100,"ÉTAT",VCL,VERT,34)
o+=ch([(478,360),(226,360)],BLEU)+ch([(222,425),(474,425)],OR)+T(350,342,"500  salaires",28,700,"middle",BLEU)+T(350,466,"400  achats",28,700,"middle",OR)
o+=ch([(682,360),(854,360)],E1)+ch([(858,425),(686,425)],VERT)+T(770,342,"200 imports",27,700,"middle",E1)+T(770,466,"200 exports",27,700,"middle",VERT)
o+=ch([(110,328),(110,85),(244,85)],GRIS)+ch([(452,85),(580,85),(580,324)],GRIS)+lab(126,216,"130","épargne","#5b5866")+lab(564,216,"130","crédits","#5b5866","end")
o+=ch([(50,452),(50,695),(244,695)],VERT)+ch([(248,650),(130,650),(130,456)],BLEU)+lab(146,540,"180","aides, salaires",BLEU)+T(40,756,"150  impôts, cotisations",28,700,"start",VERT)
o+=ch([(650,452),(650,695),(456,695)],VERT)+ch([(452,650),(560,650),(560,456)],OR)+lab(544,540,"70","achats",OR,"end")+T(480,756,"100  impôts",28,700,"start",VERT)
D("m4-circuit",790,"",o,1070)
o,y=tab(70,[250,305,305],[["","J'épargne d'abord","J'achète à crédit"],["Prix affiché","600 €","600 €"],["Je paie","600 € en une fois","57 € par mois,\npendant 12 mois"],["J'ai l'ordinateur","quand j'ai assez\népargné","tout de suite"]],64,27)
D("m4-credit",y+20,"Un ordinateur, deux façons de payer",o)

# module 5
o=R(2,2,896,506,"#fffdf8","#b9a99f",10,3)+R(2,2,896,70,E1,rx=10)+T(28,49,"FICHE DE PAIE : novembre 2026",30,700,"start","#fff")+T(28,112,"Employée : Mme N. Dumont, seule, sans enfant",26)+T(28,148,"Employeur : Librairie du Pont (inventée)",26)
L=[("Salaire brut","3 000 €",EC,700),("Cotisations sociales (ONSS), après réduction","− 282 €","#fff",400),("Précompte professionnel (avance sur l'impôt)","− 429 €","#fff",400),("Cotisation spéciale de sécurité sociale","− 19 €","#fff",400),("SALAIRE NET, versé sur le compte","2 270 €",OCL,700)]
for i,(a,b,f,w) in enumerate(L): y=176+i*62; o+=R(22,y,856,56,f,"#d8cbc3",4,1.5)+T(38,y+38,a,27,w)+T(862,y+38,b,29,700,"end")
D("m5-fiche",510,"",o)
o=R(2,2,896,656,"#fffdf8","#b9a99f",10,3)+T(450,54,"CONTRAT D'OCCUPATION D'ÉTUDIANT",31,700,"middle",E1)
L=[("Employeur","Librairie du Pont"),("Étudiant","Alex Renard, 17 ans"),("Travail","ranger les livres, aider à la caisse"),("Lieu",". . . . . . . . . . . . . . . . . . . ."),("Dates","du lundi 5 au vendredi 16 juillet 2027"),("Horaire","du lundi au vendredi,\n9 h à 18 h, avec 1 h de pause"),("Salaire","15 € brut par heure"),("Essai","3 premiers jours de travail")]
y=78
for a,b in L: h=92 if "\n" in b else 58; o+=R(22,y,856,h-4,"#fff","#d8cbc3",4,1.5)+T(38,y+37,a,26,700)+T(240,y+37,b,26); y+=h
D("m5-contrat",660,"",o+T(38,y+36,"Signature de l'employeur",24)+T(500,y+36,"Signature de l'étudiant",24))
o=barres(80,[("Logement et énergie",30.6,E1,"30,6 %"),("Alimentation",14,OR,"14,0 %"),("Transport",11.7,BLEU,"11,7 %"),("Santé",4.8,G2,"4,8 %"),("Vêtements",3.7,G2,"3,7 %"),("Tout le reste",35.2,"#e6dcd8","35,2 %")],35.2,300,470,46,62)
D("m5-budget",510,"Budget moyen d'un ménage en Belgique, 2024",o+note(486,"Tout le reste : loisirs, restaurants, meubles, assurances, téléphone…"))

# module 6
o=barres(80,[("Cotisations sociales",31,E1,"31 €"),("Impôt des personnes",24,OR,"24 €"),("TVA",13,BLEU,"13 €"),("Impôt des sociétés",8,VERT,"8 €"),("Autres recettes",24,"#e6dcd8","24 €")],31,310,470,46,62)
D("m6-recettes",490,"Sur 100 € reçus par les pouvoirs publics (2025)",o+note(428,"Autres recettes : taxes sur le carburant et le tabac, taxes sur les")+note(460,"maisons, amendes… Nombres arrondis."))
o=barres(76,[("Protection sociale",37.7,E1,"38 €"),("Santé",14.8,OR,"15 €"),("Économie et transports",11.8,G2,"12 €"),("Enseignement",11.6,BLEU,"12 €"),("Administration",8.9,G2,"9 €"),("Intérêts de la dette",4.5,INK,"4,50 €"),("Défense",2.5,VERT,"2,50 €"),("Le reste",8.2,"#e6dcd8","8 €")],37.7,320,460,42,55)
D("m6-depenses",600,"Sur 100 € dépensés par les pouvoirs publics (2025)",o+note(546,"Le reste : police, justice, logement, culture, environnement…")+note(578,"Nombres arrondis : le total peut dépasser 100 €."))
o,y=tab(70,[300,186,186,186],[["Par mois","Ménage A","Ménage B","Ménage C"],["Revenu de départ","1 000 €","2 500 €","5 000 €"],["Impôts et\ncotisations","− 50 €","− 300 €","− 1 600 €"],["Aides reçues","+ 650 €","+ 200 €","+ 100 €"],["Revenu final","1 600 €","2 400 €","3 500 €"]],64,27,couleurs=[None,None,None,None,[OCL]*4])
D("m6-redistribution",y+56,"Avant et après la redistribution (exemple inventé)",o+note(y+36,"Le reste de l'argent paie les écoles, les routes, les hôpitaux."))
o=T(20,96,"En UN AN (2025)",27,700)+barres(114,[("Recettes",315.4,VERT,"315,4"),("Dépenses",348.8,E1,"348,8")],692.8,170,600,50,62)
o+=T(20,280,"AU TOTAL, fin 2025",27,700)+barres(298,[("Dette",692.8,INK,"692,8")],692.8,170,600,50,62)
D("m6-solde",390,"Les comptes de la Belgique (en milliards d'euros)",o)

# vignettes de la carte des niveaux
V={
"prix":("#fbe6d8",'<path d="M0 84H100V100H0z" fill="#ecc4a6"/><path d="M50 14v66" stroke="#5d452e" stroke-width="5"/><path d="M34 80H66V86H34z" fill="#5d452e"/><path d="M14 34L86 24" stroke="#8f6a45" stroke-width="4"/><path d="M16 34L6 56M16 34L28 56M84 24L74 46M84 24L95 46" stroke="#5d452e" stroke-width="1.6"/><path d="M4 56H30Q27 67 17 67T4 56z" fill="#d9a441"/><path d="M72 46H97Q94 57 84.500 57T72 46z" fill="#d9a441"/><path d="M8 46h18v10H8z" fill="#c8463a"/><path d="M11 46v10M17 46v10M23 46v10" stroke="#fff" stroke-width="1.500"/><circle cx="84" cy="38" r="8" fill="#f3cf63" stroke="#b8862d" stroke-width="2"/><path d="M88 34.500a5 5 0 1 0 0 7M79 37h6M79 39.500h5" stroke="#8a6117" stroke-width="1.600" fill="none"/><circle cx="50" cy="14" r="5" fill="#d9a441"/>'),
"origine":("#dcebf4",'<path d="M0 66H100V100H0z" fill="#5c9cc0"/><path d="M10 62H90L82 84H20z" fill="#b93a26"/><path d="M12 68H88L86.500 72H13.500z" fill="#fff"/><path d="M66 36H82V62H66z" fill="#f4efe6"/><path d="M69 40h10v6H69z" fill="#3f6f8f"/><path d="M71 26h6v10h-6z" fill="#d9a441"/><path d="M16 48h15v14H16z" fill="#3f8f5f"/><path d="M32 48h15v14H32z" fill="#d98a2b"/><path d="M48 48h15v14H48z" fill="#6a4c96"/><path d="M24 33h15v14H24z" fill="#2f7fa5"/><path d="M40 33h15v14H40z" fill="#c8463a"/><g stroke="#fff" stroke-opacity=".45"><path d="M20 49v12M24 49v12M28 49v12M36 49v12M40 49v12M44 49v12M52 49v12M56 49v12M60 49v12M28 34v12M32 34v12M36 34v12M44 34v12M48 34v12M52 34v12"/></g><path d="M0 84q12-6 25 0t25 0 25 0 25 0V100H0z" fill="#3f7fa5"/>'),
"circuit":("#e4f0e2",'<path d="M50 17A33 33 0 0 1 82 43" fill="none" stroke="#3f7d4e" stroke-width="7"/><path d="M92 40L83 56L72 42z" fill="#3f7d4e"/><path d="M80 66A33 33 0 0 1 28 76" fill="none" stroke="#b8741a" stroke-width="7"/><path d="M36 86L18 81L30 67z" fill="#b8741a"/><path d="M17 58A33 33 0 0 1 36 20" fill="none" stroke="#2f6b8f" stroke-width="7"/><path d="M31 9L49 17L35 30z" fill="#2f6b8f"/><circle cx="50" cy="50" r="19" fill="#f3cf63" stroke="#b8862d" stroke-width="4"/><path d="M59 41a12 12 0 1 0 0 18M37 47h15M37 53h13" stroke="#8a6117" stroke-width="4" fill="none"/>'),
"salaire":("#efe6d6",'<path d="M0 84H100V100H0z" fill="#d3bd97"/><path d="M22 10H72V78H22z" fill="#fff" stroke="#a49c8e" stroke-width="1.500"/><path d="M22 10H72V20H22z" fill="#b93a26"/><g stroke="#c9c2b4" stroke-width="3"><path d="M28 29H50M28 37H46M28 45H52M28 53H44"/></g><g stroke="#8a8794" stroke-width="3"><path d="M58 29H66M60 37H66M60 45H66M60 53H66"/></g><path d="M26 61H68V72H26z" fill="#fbecd2"/><path d="M30 66.500H46" stroke="#5d452e" stroke-width="3"/><path d="M54 66.500H64" stroke="#3f7d4e" stroke-width="4"/><g fill="#f3cf63" stroke="#b8862d" stroke-width="1.500"><ellipse cx="80" cy="84" rx="13" ry="4.500"/><ellipse cx="80" cy="78" rx="13" ry="4.500"/><ellipse cx="80" cy="72" rx="13" ry="4.500"/><ellipse cx="80" cy="66" rx="13" ry="4.500"/></g>'),
"etat":("#e6e4ea",'<path d="M0 84H100V100H0z" fill="#a9c78f"/><path d="M4 44H36V84H4z" fill="#d98a63"/><path d="M0 44L20 28L40 44z" fill="#6f7f8e"/><path d="M10 52h8v9h-8zM22 52h8v9h-8z" fill="#fbf1dd"/><path d="M15 68h10v16H15z" fill="#5d3b28"/><path d="M44 34H72V84H44z" fill="#fff" stroke="#b9b1a2" stroke-width="1.500"/><path d="M54.500 39h7v6h6v7h-6v6h-7v-6h-6v-7h6z" fill="#c8463a"/><path d="M53 68h10v16H53z" fill="#7fb6d6"/><path d="M76 84L82 52H92L98 84z" fill="#5b5866"/><path d="M87 56v6M87 68v7M87 79v5" stroke="#fff" stroke-width="2"/><circle cx="85" cy="24" r="11" fill="#f3cf63" stroke="#b8862d" stroke-width="2.500"/><path d="M90 19a7 7 0 1 0 0 10M78 22.500h8M78 25.500h7" stroke="#8a6117" stroke-width="2" fill="none"/>'),
}
for k,(f,c) in V.items(): open(f"{C}/eco-{k}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200"><rect width="100" height="100" fill="{f}"/>{c}</svg>')
