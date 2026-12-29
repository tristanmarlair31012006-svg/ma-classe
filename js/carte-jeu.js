/* Carte d'une matière : un vrai fond de carte (img/carte/), une route, et un niveau par module.
   Histoire = carte ancienne, géographie = carte topographique, éco et social = plan de ville.
   Chaque niveau montre un document du module. Toucher un niveau ouvre sa fiche sous la carte (js/lecons.js).
   Le personnage de l'élève se place à côté du module en cours et marche quand un module est réussi.
   L'élève peut personnaliser son personnage (« Mon personnage »). Tout reste sur l'iPad (S.perso). */
(function () {
  "use strict";
  const A = window.APP;
  const { esc, fr, ligneTrad } = A;

  const T = {
    perso: { fr: "Mon personnage", uk: "Мій персонаж", pl: "Moja postać", es: "Mi personaje", rn: null },
    persoConsigne: { fr: "CHOISIS comment est ton personnage.", uk: "ВИБЕРИ, який вигляд має твій персонаж.", pl: "WYBIERZ, jak wygląda twoja postać.", es: "ELIGE cómo es tu personaje.", rn: null },
    peau: { fr: "Peau", uk: "Шкіра", pl: "Skóra", es: "Piel", rn: null },
    coiffure: { fr: "Coiffure", uk: "Зачіска", pl: "Fryzura", es: "Peinado", rn: null },
    cheveux: { fr: "Couleur des cheveux", uk: "Колір волосся", pl: "Kolor włosów", es: "Color del pelo", rn: null },
    haut: { fr: "T-shirt", uk: "Футболка", pl: "Koszulka", es: "Camiseta", rn: null },
    bas: { fr: "Pantalon", uk: "Штани", pl: "Spodnie", es: "Pantalón", rn: null },
    fermer: { fr: "Fermer", uk: "Закрити", pl: "Zamknij", es: "Cerrar", rn: null },
    arrivee: { fr: "Arrivée", uk: "Фініш", pl: "Meta", es: "Meta", rn: null },
    bonusHuy: { fr: "Bonus : Huy", uk: "Бонус: Юї", pl: "Bonus: Huy", es: "Extra: Huy", rn: null },
    rappels: { fr: "Rappels", uk: "Повторення", pl: "Powtórka", es: "Repaso", rn: null },
    fin: { fr: "Bravo ! Tu es arrivé au bout du chemin.|Bravo ! Tu es arrivée au bout du chemin.", uk: "Молодець! Ти дійшов до кінця шляху.|Молодець! Ти дійшла до кінця шляху.", pl: "Brawo! Doszedłeś do końca drogi.|Brawo! Doszłaś do końca drogi.", es: "¡Bravo! Has llegado al final del camino.", rn: null },
    ici: { fr: "Tu es ici", uk: "Ти тут", pl: "Jesteś tutaj", es: "Estás aquí", rn: null }
  };
  const COIFFURES = [
    ["court", { fr: "Courts", uk: "Коротке", pl: "Krótkie", es: "Corto", rn: null }],
    ["long", { fr: "Longs", uk: "Довге", pl: "Długie", es: "Largo", rn: null }],
    ["boucles", { fr: "Bouclés", uk: "Кучеряве", pl: "Kręcone", es: "Rizado", rn: null }],
    ["chignon", { fr: "Chignon", uk: "Гулька", pl: "Kok", es: "Moño", rn: null }],
    ["casquette", { fr: "Casquette", uk: "Кепка", pl: "Czapka z daszkiem", es: "Gorra", rn: null }],
    ["bonnet", { fr: "Bonnet", uk: "Шапка", pl: "Czapka", es: "Gorro", rn: null }],
    ["rien", { fr: "Rasés", uk: "Голена", pl: "Ogolona", es: "Rapado", rn: null }]
  ];
  const PEAUX = ["#f6d7bf", "#e8b894", "#c98e62", "#9c6640", "#6b4428"];
  const CHEVEUX = ["#1f1a17", "#5a3a22", "#a8692f", "#e0b45c", "#b63a1e", "#8a8a8a"];
  const HAUTS = ["#2563a8", "#b5432a", "#2f7d4f", "#946000", "#7a45a8", "#b8325a", "#1b7a7a", "#3b3b3b"];
  const BAS = ["#2f3a4f", "#5b4636", "#3b3b3b", "#4a6b8a"];
  const DEFAUT = { peau: PEAUX[1], coiffure: "court", cheveux: CHEVEUX[1], haut: HAUTS[0], bas: BAS[0] };
  const perso = () => Object.assign({}, DEFAUT, A.S.perso || {});

  /* ---------- Le personnage (dessin original, pieds en 0,0, environ 105 de haut) ---------- */
  function cheveux(p) {
    const c = p.cheveux, h = p.haut, o = 'fill="#000" opacity=".14"';
    const base = `<path d="M-12.6 -86 Q-14.5 -104 0 -104.6 Q14.8 -104 12.6 -85 Q12 -92 8 -95.500 Q0 -92.500 -6.500 -96 Q-11.500 -93 -12.6 -86Z" fill="${c}"/>`;
    switch (p.coiffure) {
      case "long": return { arriere: `<path d="M-13.500 -94 Q-17.500 -74 -14 -61 Q-6 -57 0 -61 Q6 -57 14 -61 Q17.500 -74 13.500 -94Z" fill="${c}"/>`, avant: `<path d="M-13.200 -80 Q-16 -105 0 -105.400 Q16 -105 13.200 -80 Q12.500 -92 3.500 -98.500 Q-6 -91 -13.200 -80Z" fill="${c}"/>` };
      case "boucles": return { arriere: `<g fill="${c}"><circle cx="-12" cy="-86" r="5.500"/><circle cx="12" cy="-86" r="5.500"/></g>`, avant: `<g fill="${c}">${[[-12.5, -93, 5.5], [-9, -100, 6], [-2, -104, 6.5], [6, -102.5, 6.2], [11.5, -96.5, 5.8], [-4, -97.5, 4.5], [4, -97, 4.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>` };
      case "chignon": return { arriere: `<circle cx="1" cy="-108.500" r="6.500" fill="${c}"/><circle cx="1" cy="-108.500" r="6.500" ${o}/>`, avant: `<path d="M-12.800 -85 Q-14.500 -104.500 0 -104.800 Q14.500 -104.500 12.800 -85 Q11 -96 0 -97.500 Q-11 -96 -12.800 -85Z" fill="${c}"/>` };
      case "casquette": return { arriere: `<path d="M-12.500 -92 Q-14 -82 -11.500 -80 L-9 -92Z M12.500 -92 Q14 -82 11.500 -80 L9 -92Z" fill="${c}"/>`, avant: `<path d="M-13.400 -92 Q-13.500 -106.500 0 -106.500 Q13.500 -106.500 13.400 -92Z" fill="${h}"/><path d="M-4 -94 Q10 -96.500 22 -91.500 Q22 -89.500 19 -89.800 Q8 -92.500 -13.400 -91.500 L-13.400 -93.500Z" fill="${h}"/><path d="M-4 -94 Q10 -96.500 22 -91.500 Q22 -89.500 19 -89.800 Q8 -92.500 -13.400 -91.500 L-13.400 -93.500Z" fill="#000" opacity=".25"/>` };
      case "bonnet": return { arriere: `<path d="M-12.500 -92 Q-14.500 -80 -11.500 -77 L-9 -92Z M12.500 -92 Q14.500 -80 11.500 -77 L9 -92Z" fill="${c}"/>`, avant: `<path d="M-13.400 -94 Q-13 -109 0 -109 Q13 -109 13.400 -94Z" fill="${h}"/><rect x="-14.200" y="-97.500" width="28.400" height="7.500" rx="3" fill="${h}"/><rect x="-14.200" y="-97.500" width="28.400" height="7.500" rx="3" fill="#000" opacity=".2"/>` };
      case "rien": return { arriere: "", avant: `<path d="M-12.300 -89 Q-13.500 -101.800 0 -102 Q13.500 -101.800 12.300 -89 Q10 -96 0 -96.800 Q-10 -96 -12.300 -89Z" fill="${c}" opacity=".38"/>` };
      default: return { arriere: "", avant: base };
    }
  }
  function personnage(p) {
    const ch = cheveux(p);
    const jambe = (cls, x, m) => `<g class="jambe ${cls}"><path d="M${x - 5} -43 L${x + 5} -43 L${x + 4} -5 L${x - 4} -5Z" fill="${p.bas}"/><path d="M${x - 4.5} -8 h9 v3 q${m > 0 ? 5 : 0} 1 ${m > 0 ? 4 : 0} 4 h${m > 0 ? -13 : -9} ${m > 0 ? "" : "q-4.500 -2 0 -4"} z" fill="#2f343b"/><path d="M${m > 0 ? x - 4.7 : x - 6} -1.600 h${m > 0 ? 14 : 10.7} v1.600 h${m > 0 ? -14 : -10.7}z" fill="#fff"/></g>`;
    return `<g class="corps">
      ${ch.arriere}
      ${jambe("jg", -6, -1)}${jambe("jd", 6, 1)}
      <g class="bras bg"><path d="M-12 -69 Q-19.500 -67 -20.500 -55 L-21.200 -41 L-15 -40.500 L-12.500 -55Z" fill="${p.haut}"/><circle cx="-18" cy="-38" r="3.700" fill="${p.peau}"/><path d="M-12 -69 Q-19.500 -67 -20.500 -55 L-21.200 -41 L-15 -40.500 L-12.500 -55Z" fill="#000" opacity=".12"/></g>
      <path d="M-14 -64 Q-13 -70 -5 -71.500 L5 -71.500 Q13 -70 14 -64 L14.500 -38 Q0 -35.500 -14.500 -38Z" fill="${p.haut}"/>
      <path d="M5 -71.500 Q13 -70 14 -64 L14.500 -38 Q9 -37 5 -36.800 Q9 -52 5 -71.500Z" fill="#000" opacity=".1"/>
      <path d="M-7 -49 H7 L9 -41 H-9Z" fill="#000" opacity=".12"/>
      <g class="bras bd"><path d="M12 -69 Q19.500 -67 20.500 -55 L21.200 -41 L15 -40.500 L12.500 -55Z" fill="${p.haut}"/><circle cx="18" cy="-38" r="3.700" fill="${p.peau}"/><path d="M12 -69 Q19.500 -67 20.500 -55 L21.200 -41 L15 -40.500 L12.500 -55Z" fill="#000" opacity=".12"/></g>
      <path d="M-4 -79 h8 v7 q-4 4 -8 0z" fill="${p.peau}"/><path d="M-4 -77.500 q4 3 8 0 v2 q-4 3 -8 0z" fill="#000" opacity=".16"/>
      <path d="M-8 -72.500 Q0 -65 8 -72.500 L5 -74 Q0 -69 -5 -74Z" fill="${p.haut}"/><path d="M-8 -72.500 Q0 -65 8 -72.500 L5 -74 Q0 -69 -5 -74Z" fill="#fff" opacity=".22"/>
      <circle cx="-12" cy="-87" r="2.600" fill="${p.peau}"/><circle cx="12" cy="-87" r="2.600" fill="${p.peau}"/>
      <path d="M-12 -91 Q-12 -102 0 -102 Q12 -102 12 -91 L11.500 -85 Q9 -76 0 -75.500 Q-9 -76 -11.500 -85Z" fill="${p.peau}"/>
      <ellipse cx="-4.800" cy="-88" rx="1.500" ry="1.900" fill="#25211f"/><ellipse cx="4.800" cy="-88" rx="1.500" ry="1.900" fill="#25211f"/>
      <path d="M-7 -92 q2.200 -1.400 4.400 -.3 M7 -92 q-2.200 -1.400 -4.400 -.3" fill="none" stroke="#25211f" stroke-width="1.100" stroke-linecap="round" opacity=".7"/>
      <path d="M0 -87 q1.400 2.600 -.4 3" fill="none" stroke="#000" stroke-width="1" opacity=".25" stroke-linecap="round"/>
      <path d="M-3.400 -80.400 Q0 -78.200 3.600 -80.800" fill="none" stroke="#25211f" stroke-width="1.300" stroke-linecap="round" opacity=".8"/>
      ${ch.avant}
    </g>`;
  }
  const mini = p => `<svg viewBox="-32 -118 64 122" class="perso-mini" aria-hidden="true">${personnage(p)}</svg>`;
  const buste = p => `<svg viewBox="-22 -112 44 50" class="perso-buste" aria-hidden="true">${personnage(p)}</svg>`;

  /* ---------- Géométrie ----------
     La route est la même que celle des fonds de carte (les ponts sont dessinés dessus) : ne pas changer l'une sans l'autre. */
  const FORMES = {
    l: { W: 1180, H: 650, route: [[448, 122], [610, 98], [780, 136], [960, 102], [1080, 170], [1066, 288], [930, 326], [760, 298], [580, 334], [400, 302], [220, 326], [104, 398], [132, 502], [290, 538], [470, 510], [660, 544], [850, 512], [1066, 536]] },
    p: { W: 820, H: 1240, route: [[150, 292], [320, 268], [520, 297], [690, 344], [704, 450], [560, 493], [360, 459], [170, 504], [120, 629], [260, 697], [450, 665], [650, 708], [712, 832], [580, 909], [380, 877], [180, 923], [130, 1047], [280, 1117], [470, 1083], [680, 1126]] }
  };
  const forme = () => window.innerWidth < 900 ? "p" : "l";
  const ESPACE_MAX = 235; // peu de modules : la route s'arrête plus tôt, le reste de la carte reste à découvrir
  function trace(k) {
    const F = FORMES[k];
    if (F.pts) return F;
    const P = [F.route[0], ...F.route, F.route[F.route.length - 1]], pts = [];
    for (let i = 1; i < P.length - 2; i++) {
      const [a, b, c, d] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
      const b1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], b2 = [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6];
      for (let j = 0; j < 40; j++) { const t = j / 40, u = 1 - t; pts.push([0, 1].map(q => u * u * u * b[q] + 3 * u * u * t * b1[q] + 3 * u * t * t * b2[q] + t * t * t * c[q])); }
    }
    pts.push(F.route[F.route.length - 1]);
    const l = [0];
    for (let i = 1; i < pts.length; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    F.pts = pts; F.l = l; F.L = l[l.length - 1];
    return F;
  }
  function geometrie(n) {
    const k = forme(), F = trace(k), pas = Math.min(ESPACE_MAX, F.L / Math.max(1, n - 1));
    const en = d => { let i = F.l.findIndex(x => x >= d - 0.01); if (i < 0) i = F.pts.length - 1; return i; };
    const noeuds = Array.from({ length: n }, (_, i) => F.pts[en(i * pas)]);
    const d = F.pts.slice(0, en((n - 1) * pas) + 1).filter((_, i, t) => i % 4 === 0 || i === t.length - 1).map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
    return { k, W: F.W, H: F.H, noeuds, d };
  }
  const pc = (v, t) => (v / t * 100).toFixed(2) + "%";
  function court(ch) {
    let t = fr(ch.titre).replace(/^\d+\.\s*/, "");
    if (/^Rappels/.test(t)) return fr(T.rappels);
    return t.split(/\s*:\s*/)[0].replace(/\s*\?$/, "");
  }
  const numero = ch => { const m = fr(ch.titre).match(/^(\d+)\./); return m ? m[1] : "R"; };

  /* ---------- Images des niveaux ----------
     vignette = img/carte/<id>.jpg ou .svg ; pour l'histoire, « photo » est le document entier du module (crédit repris de sa légende). */
  const PHOTOS = {
    "pr-histoire": ["histoire/rom-monnaie.jpg", "29% 50%"], "hist-prehistoire": ["histoire/pre-biface.jpg", "50% 50%"], "hist-ecriture": ["histoire/ecr-tablette-jemdet-nasr.jpg", "50% 50%"],
    "hist-romains": ["histoire/rom-ambiorix.jpg", "50% 18%"], "hist-moyen-age": ["histoire/ma-moha.jpg", "72% 50%"], "hist-decouvertes": ["histoire/gd-ortelius-1570.jpg", "50% 50%"],
    "hist-belgique": ["belgique/soubre-1878.jpg", "62% 40%"], "hist-industrie": ["histoire/ind-blegny.jpg", "55% 50%"], "hist-congo": ["histoire/cg-lumumba-1960.jpg", "50% 45%"],
    "hist-migrations": ["histoire/mig-cazier.jpg", "50% 50%"], "hist-europe": ["histoire/eu-berlaymont-2026.jpg", "45% 50%"], "hist-droits": ["histoire/dr-onu-1949.jpg", "35% 50%"], "hist-historien": ["histoire/mh-bassinia-2005.jpg", "50% 45%"]
  };
  const DESSINS = ["pr-geo", "geo-lire", "geo-habitants", "geo-ville", "geo-foret", "geo-agri", "geo-situer", "geo-colis", "geo-ports", "geo-seismes", "geo-inondations", "geo-climat", "geo-geographe", "eco-consommer", "eco-prix", "eco-origine", "eco-circuit", "eco-salaire", "eco-etat", "soc-regles", "soc-commune", "soc-sante", "soc-apres", "soc-niveaux", "soc-voter", "soc-justice", "soc-stereotypes", "soc-cultures", "soc-egalite", "soc-informer", "soc-engager"];
  const vignette = id => PHOTOS[id] ? `img/carte/${id}.jpg` : DESSINS.includes(id) ? `img/carte/${id}.svg` : "";
  const fond = (disc, k) => `img/carte/${disc}-${k || "l"}.webp`;
  function creditDe(src) {
    for (const s of window.PARCOURS.sequences) for (const e of s.etapes) for (const d of (e.contenu && e.contenu.docs) || []) if (d.src === src && d.credit) return d.credit;
    for (const t of window.PARCOURS.tests) for (const q of t.questions) if (q.doc && q.doc.src === src && q.doc.credit) return q.doc.credit;
    return "";
  }
  /* Grande image de la fiche d'un module : { src, position, credit } */
  function image(id) {
    const p = PHOTOS[id];
    if (p) { const src = "img/" + p[0]; return { src, position: p[1], credit: creditDe(src) }; }
    const v = vignette(id);
    return v ? { src: v, position: "50% 50%", credit: "" } : null;
  }

  const I = {
    verrou: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.400"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l5 5L19.500 7" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    drapeau: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 21V4" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/><path d="M7 4.500q5-2.500 7 0t5.500 0v8.500q-3.500 2.500-5.500 0t-7 0z" fill="currentColor"/></svg>'
  };
  /* Modules placés sur la carte (les autres restent en liste en dessous). */
  const surCarte = ch => /^pr-/.test(ch.id) || !!ch.verrou || !!ch.recompense;

  let panneau = false;
  /* info : { disc, titre, retour, chapitres, choisi, ouvert(ch), etat(ch) → {fait, pct}, rang(ch), av, critereTxt, suite: {href, retour, titre} } */
  function html(info) {
    const chs = info.chapitres.filter(surCarte);
    if (!chs.length) return "";
    const G = geometrie(chs.length + 1), pts = G.noeuds;
    const etats = chs.map(ch => Object.assign({ ouvert: info.ouvert(ch) }, info.etat(ch)));
    let cur = etats.findIndex(e => !e.fait);
    if (cur < 0) cur = chs.length;
    const fini = cur === chs.length;
    const niveaux = chs.map((ch, i) => {
      const e = etats[i], [x, y] = pts[i];
      const cls = !e.ouvert ? "ferme" : e.fait ? "fait" : i === cur ? "actuel" : "ouvert";
      const v = vignette(ch.id);
      const badge = !e.ouvert ? I.verrou : e.fait ? I.ok : numero(ch);
      return `<button class="niveau ${cls}" style="left:${pc(x, G.W)};top:${pc(y, G.H)}" data-chap="${info.rang(ch)}" data-vers-chap="${esc(ch.id)}" aria-pressed="${info.choisi === ch.id}">
        <span class="medaille">${v ? `<img src="${v}" alt="">` : `<span class="sans-image">${numero(ch)}</span>`}
          ${!e.fait && e.ouvert ? `<svg class="anneau" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" pathLength="100" style="stroke-dasharray:${e.pct} 100"/></svg>` : ""}
          <span class="insigne">${badge}</span></span>
        <span class="nom"><span>${esc(court(ch))}</span></span></button>`;
    }).join("");
    const [fx, fy] = pts[chs.length];
    const bonus = window.HUY && ["histoire", "geo"].includes(info.disc); // au bout de la route : la carte de Huy
    const arrivee = `<${bonus ? 'a href="#huy"' : "div"} class="niveau arrivee ${fini || (bonus && window.HUY.ouvert()) ? "fait" : ""}" style="left:${pc(fx, G.W)};top:${pc(fy, G.H)}"><span class="medaille">${bonus ? '<img src="img/histoire/ma-huy-1595.jpg" alt="">' : I.drapeau}${bonus ? `<span class="insigne">${window.HUY.ouvert() ? I.drapeau : I.verrou}</span>` : ""}</span><span class="nom"><span>${esc(fr(bonus ? T.bonusHuy : T.arrivee))}</span></span>
      ${fini ? `<span class="confettis" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<i style="left:${(k * 37) % 120}px;animation-delay:${(k % 7) * 0.18}s;background:${HAUTS[k % HAUTS.length]}"></i>`).join("")}</span>` : ""}</${bonus ? "a" : "div"}>`;
    const vu = (A.S.parcours && A.S.parcours.carteVue || {})[info.disc];
    const depart = vu == null || vu > cur ? cur : vu;
    // Le personnage se tient à côté du niveau : à droite, ou à gauche (ajuster() choisit).
    const places = pts.map(([x, y]) => [pc(x + 70, G.W), pc(y + 40, G.H), pc(x - 70, G.W)]);
    const frac = pts.length > 1 ? depart / (pts.length - 1) : 0;
    const p = A.S.profil, nom = p && p.prenom ? esc(p.prenom) : "";
    const av = info.av;
    // Toute la carte est finie : « Continuer » mène au bonus.
    const s = fini && window.HUY && ["histoire", "geo"].includes(info.disc) ? { href: "huy", retour: "disc-" + info.disc, titre: fr(T.bonusHuy) } : info.suite;
    return `<section class="carte-jeu forme-${G.k}" data-disc="${info.disc}">
      <div class="plateau" style="aspect-ratio:${G.W}/${G.H}">
        <img class="fond" src="${fond(info.disc, G.k)}" alt="" width="${G.W}" height="${G.H}">
        <svg class="route" viewBox="0 0 ${G.W} ${G.H}" aria-hidden="true">
          <path class="bord" d="${G.d}"/><path class="sol" d="${G.d}"/><path class="reste" d="${G.d}"/>
          <path class="fait" d="${G.d}" pathLength="1000" style="stroke-dasharray:${(frac * 1000).toFixed(1)} 1100" data-n="${pts.length - 1}"/>
        </svg>
        <div class="cartouche">
          <div class="cartouche-titre"><a class="rond retour" href="#${info.retour}" aria-label="Retour">${A.ic("gauche")}</a>
            <div><h1>${esc(fr(info.titre))}</h1>${ligneTrad(info.titre)}</div>
            <button class="btn-perso" data-perso-ouvrir aria-expanded="${panneau}" aria-label="${esc(fr(T.perso))}">${buste(perso())}</button></div>
          ${av ? `<p class="cartouche-av"><span class="barre" role="img" aria-label="${av.f} / ${av.n}"><i style="width:${av.f / av.n * 100}%"></i></span><b>${av.f} / ${av.n}</b></p>` : ""}
          ${s ? `<a class="btn btn-principal cartouche-suite" href="#${s.href}" data-retour="${s.retour}"><span>${esc(fr(A.D.ui.continuer))}<small>${esc(s.titre)}</small></span>${A.ic("droite")}</a>`
              : fini ? `<p class="carte-fin">${esc(fr(T.fin))}${ligneTrad(T.fin)}</p>` : ""}
        </div>
        ${niveaux}${arrivee}
        <div id="bonhomme" style="left:${places[depart][0]};top:${places[depart][1]}" data-cible="${cur}" data-depart="${depart}" data-pts="${esc(JSON.stringify(places))}" title="${esc(fr(T.ici))}">
          ${nom ? `<span class="etiquette-nom">${nom}</span>` : ""}
          <svg viewBox="-32 -118 64 122" aria-hidden="true"><ellipse cx="0" cy="0" rx="19" ry="4.500" fill="#1d2a24" opacity=".28"/><g class="anim">${personnage(perso())}</g></svg>
        </div>
      </div>
      ${panneau ? panneauPerso() : ""}
    </section>`;
  }

  function nuancier(cle, couleurs) {
    const p = perso();
    return `<div class="nuancier">${couleurs.map(c => `<button class="pastille-c" style="background:${c}" data-perso="${cle}:${c}" aria-pressed="${p[cle] === c}" aria-label="${c}"></button>`).join("")}</div>`;
  }
  function panneauPerso() {
    const p = perso();
    return `<div class="panneau-perso">
      <div class="apercu">${mini(p)}</div>
      <div class="reglages">
        <p class="consigne-perso">${esc(fr(T.persoConsigne))}${ligneTrad(T.persoConsigne)}</p>
        <h3>${esc(fr(T.peau))}</h3>${nuancier("peau", PEAUX)}
        <h3>${esc(fr(T.coiffure))}</h3>
        <div class="coiffures">${COIFFURES.map(([id, t]) => `<button class="choix-coiffure" data-perso="coiffure:${id}" aria-pressed="${p.coiffure === id}">${mini(Object.assign({}, p, { coiffure: id }))}<span>${esc(fr(t))}</span></button>`).join("")}</div>
        <h3>${esc(fr(T.cheveux))}</h3>${nuancier("cheveux", CHEVEUX)}
        <h3>${esc(fr(T.haut))}</h3>${nuancier("haut", HAUTS)}
        <h3>${esc(fr(T.bas))}</h3>${nuancier("bas", BAS)}
        <button class="btn btn-principal" data-perso-ouvrir style="margin-top:16px">${esc(fr(T.fermer))}</button>
      </div>
    </div>`;
  }

  /* ---------- Marche du personnage ---------- */
  /* Le prénom ne cache jamais le nom d'un module ni le titre : on essaie à droite, puis à gauche, sinon on enlève l'étiquette (le prénom reste en haut de l'écran). */
  function ajuster(b, place) {
    const nom = b.querySelector(".etiquette-nom");
    const autres = [...document.querySelectorAll(".niveau .nom > span")].flatMap(e => [...e.getClientRects()]).concat([...document.querySelectorAll(".cartouche, .medaille")].map(e => e.getBoundingClientRect()));
    const cadre = document.querySelector(".plateau").getBoundingClientRect();
    const libre = el => { const r = el.getBoundingClientRect(); return r.left >= cadre.left && r.right <= cadre.right && r.top >= cadre.top && !autres.some(a => Math.min(a.right, r.right) - Math.max(a.left, r.left) > 3 && Math.min(a.bottom, r.bottom) - Math.max(a.top, r.top) > 3); };
    b.style.transition = "none";
    if (nom) nom.style.visibility = "";
    const trouve = [place[0], place[2]].find(x => { b.style.left = x; return nom ? libre(nom) : b.getBoundingClientRect().right <= cadre.right; });
    if (!trouve) { b.style.left = parseFloat(place[0]) > 95 ? place[2] : place[0]; if (nom) nom.style.visibility = "hidden"; }
    void b.offsetWidth; b.style.transition = "";
  }
  function animer(disc) {
    const b = document.getElementById("bonhomme");
    if (!b) return;
    const cible = +b.dataset.cible, depart = +b.dataset.depart, pts = JSON.parse(b.dataset.pts);
    const route = document.querySelector(".route .fait");
    const memo = () => { A.S.parcours = A.S.parcours || {}; (A.S.parcours.carteVue = A.S.parcours.carteVue || {})[disc] = cible; A.sauver(); };
    const calme = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const aller = k => {
      b.style.left = pts[k][0]; b.style.top = pts[k][1];
      if (route) route.style.strokeDasharray = `${(k / +route.dataset.n * 1000).toFixed(1)} 1100`;
    };
    if (cible === depart || calme) {
      aller(cible); ajuster(b, pts[cible]);
      if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => { if (document.body.contains(b)) ajuster(b, pts[cible]); });
      return memo();
    }
    let k = depart;
    b.classList.add("marche");
    const pas = () => {
      if (!document.body.contains(b)) return;
      if (k >= cible) { b.classList.remove("marche"); b.classList.add("arrive"); ajuster(b, pts[cible]); return memo(); }
      k++; aller(k); setTimeout(pas, 950);
    };
    setTimeout(pas, 500);
  }

  document.addEventListener("click", ev => {
    const o = ev.target.closest("[data-perso-ouvrir]");
    if (o) { panneau = !panneau; A.rendre(); if (panneau) setTimeout(() => { const el = document.querySelector(".panneau-perso"); if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 50); return; }
    const c = ev.target.closest("[data-perso]");
    if (c) { const [cle, val] = c.dataset.perso.split(":"); A.S.perso = Object.assign(perso(), { [cle]: val }); A.sauver(); const y = window.scrollY; A.rendre(); window.scrollTo(0, y); return; }
    const n = ev.target.closest("[data-vers-chap]");
    if (n) {
      const f = document.getElementById("fiche");
      if (!f) return;
      f.outerHTML = window.LECONS.fiche(n.dataset.versChap);
      document.querySelectorAll("[data-vers-chap]").forEach(x => x.setAttribute("aria-pressed", x === n));
      document.getElementById("fiche").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  window.addEventListener("hashchange", () => { panneau = false; });
  // iPad tourné : la carte a une forme pour chaque sens
  let derniereForme = forme();
  window.addEventListener("resize", () => { if (forme() !== derniereForme) { derniereForme = forme(); if (document.querySelector(".carte-jeu")) A.rendre(); } });

  window.CARTEJEU = { html, animer, personnage, surCarte, image, vignette, fond };
})();
