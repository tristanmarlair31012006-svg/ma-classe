/* Carte de jeu d'une matière : un chemin de niveaux (0 = rappels, puis un point par module, puis l'arrivée).
   Le personnage de l'élève (son prénom au-dessus) se place sur le module en cours
   et marche jusqu'au point suivant quand un module est réussi.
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

  /* ---------- Le personnage (dessin original, pieds en 0,0, environ 90 de haut) ---------- */
  function cheveux(p) {
    const c = p.cheveux, h = p.haut;
    switch (p.coiffure) {
      case "long": return { arriere: `<path d="M-17 -80 Q-19 -52 -15 -42 L15 -42 Q19 -52 17 -80 Z" fill="${c}"/>`, avant: `<path d="M-16 -78 Q0 -98 16 -78 Q8 -86 -16 -78 Z" fill="${c}"/><path d="M-16 -79 Q-2 -96 16 -80 L16 -74 Q2 -86 -16 -72 Z" fill="${c}"/>` };
      case "boucles": return { arriere: "", avant: [[-13, -80], [-6, -86], [2, -87], [9, -84], [14, -78], [-16, -72], [16, -71]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${c}"/>`).join("") };
      case "chignon": return { arriere: `<circle cx="0" cy="-94" r="8" fill="${c}"/>`, avant: `<path d="M-16 -74 Q-14 -92 0 -92 Q14 -92 16 -74 Q8 -84 -16 -74 Z" fill="${c}"/>` };
      case "casquette": return { arriere: "", avant: `<path d="M-16 -76 Q-15 -93 0 -93 Q15 -93 16 -76 Z" fill="${h}"/><path d="M4 -78 L28 -77 Q26 -73 4 -74 Z" fill="${h}"/><path d="M-16 -76 L16 -76" stroke="rgba(0,0,0,.25)" stroke-width="2"/>` };
      case "bonnet": return { arriere: "", avant: `<path d="M-16 -74 Q-16 -96 0 -96 Q16 -96 16 -74 Z" fill="${h}"/><rect x="-17" y="-78" width="34" height="7" rx="3" fill="${h}" stroke="rgba(0,0,0,.2)"/><circle cx="0" cy="-99" r="5" fill="#fff" stroke="rgba(0,0,0,.2)"/>` };
      case "rien": return { arriere: "", avant: `<path d="M-15 -76 Q-14 -90 0 -91 Q14 -90 15 -76 Q8 -84 -15 -76 Z" fill="${c}" opacity=".35"/>` };
      default: return { arriere: "", avant: `<path d="M-16 -74 Q-16 -93 0 -93 Q16 -93 16 -74 Q10 -84 -4 -82 Q-10 -80 -16 -74 Z" fill="${c}"/>` };
    }
  }
  function personnage(p) {
    const ch = cheveux(p);
    return `<g class="corps">
      ${ch.arriere}
      <g class="jambe jg"><rect x="-10" y="-34" width="8" height="30" rx="4" fill="${p.bas}"/><ellipse cx="-7" cy="-3" rx="7" ry="4" fill="#2b2b2b"/></g>
      <g class="jambe jd"><rect x="2" y="-34" width="8" height="30" rx="4" fill="${p.bas}"/><ellipse cx="7" cy="-3" rx="7" ry="4" fill="#2b2b2b"/></g>
      <g class="bras bg"><rect x="-21" y="-56" width="7" height="24" rx="3.5" fill="${p.haut}"/><circle cx="-17.5" cy="-31" r="4" fill="${p.peau}"/></g>
      <g class="bras bd"><rect x="14" y="-56" width="7" height="24" rx="3.5" fill="${p.haut}"/><circle cx="17.5" cy="-31" r="4" fill="${p.peau}"/></g>
      <rect x="-15" y="-58" width="30" height="28" rx="9" fill="${p.haut}"/>
      <rect x="-4" y="-63" width="8" height="7" fill="${p.peau}"/>
      <circle cx="0" cy="-76" r="16" fill="${p.peau}"/>
      <circle cx="-6" cy="-76" r="2.2" fill="#2b2b2b"/><circle cx="6" cy="-76" r="2.2" fill="#2b2b2b"/>
      <path d="M-6 -68 Q0 -63 6 -68" fill="none" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
      ${ch.avant}
    </g>`;
  }
  const mini = p => `<svg viewBox="-34 -108 68 112" class="perso-mini" aria-hidden="true">${personnage(p)}</svg>`;

  /* ---------- La carte ---------- */
  const COLS = 5, DX = 190, DY = 175, X0 = 120, Y0 = 175;
  function positions(n) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / COLS), c = i % COLS;
      const col = r % 2 ? COLS - 1 - c : c;
      pts.push([X0 + col * DX, Y0 + r * DY]);
    }
    return pts;
  }
  function chemin(pts) {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
      if (y1 === y2) { const o = i % 2 ? -34 : 34; d += ` C${x1 + (x2 - x1) / 3} ${y1 + o} ${x1 + 2 * (x2 - x1) / 3} ${y2 - o} ${x2} ${y2}`; }
      else { const s = x1 > 500 ? 95 : -95; d += ` C${x1 + s} ${y1} ${x2 + s} ${y2} ${x2} ${y2}`; }
    }
    return d;
  }
  function court(ch) {
    let t = fr(ch.titre).replace(/^\d+\.\s*/, "");
    if (/^Rappels/.test(t)) return fr(T.rappels);
    t = t.split(/\s*:\s*/)[0].replace(/\s*\?$/, "");
    return t;
  }
  function lignes(t, max) {
    const mots = t.split(" "), out = [""];
    mots.forEach(m => { const l = out[out.length - 1]; if ((l + " " + m).trim().length > max && l) out.push(m); else out[out.length - 1] = (l + " " + m).trim(); });
    if (out.length > 2) { out.length = 2; out[1] = out[1].replace(/\s*\S*$/, "") + "…"; }
    return out;
  }
  const LOCK = '<rect x="-9" y="-2" width="18" height="13" rx="3" fill="#fff"/><path d="M-5.5 -2v-5a5.5 5.5 0 0 1 11 0v5" fill="none" stroke="#fff" stroke-width="3"/>';
  const CHECK = '<path d="M-10 0 l7 7 l13 -14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';

  let panneau = false;
  /* info : { disc, chapitres, ouvert(ch), etat(ch) → {fait, pct}, rang(ch), resume } */
  function html(info) {
    const chs = info.chapitres.filter(ch => /^pr-/.test(ch.id) || ch.verrou || ch.recompense);
    if (!chs.length) return "";
    const n = chs.length + 1;
    const pts = positions(n);
    const etats = chs.map(ch => Object.assign({ ouvert: info.ouvert(ch) }, info.etat(ch)));
    let cur = etats.findIndex(e => !e.fait);
    if (cur < 0) cur = chs.length;
    const dejaRappels = /^pr-/.test(chs[0].id);
    const H = Y0 + (Math.ceil(n / COLS) - 1) * DY + 95;
    const noeuds = chs.map((ch, i) => {
      const e = etats[i], [x, y] = pts[i];
      const num = dejaRappels ? i : i + 1;
      const cls = !e.ouvert ? "ferme" : e.fait ? "fait" : i === cur ? "actuel" : "ouvert";
      const centre = !e.ouvert ? LOCK : e.fait ? CHECK : `<text class="num" y="9">${num}</text>`;
      const l = lignes(court(ch), 15);
      const pct = e.ouvert && !e.fait && e.pct > 0 ? `<text class="pct" y="${46 + l.length * 22}">${e.pct} %</text>` : "";
      return `<g class="niveau ${cls}" data-chap="${info.rang(ch)}" data-vers-chap="${esc(ch.id)}" transform="translate(${x} ${y})" role="link" tabindex="0" aria-label="${esc(fr(ch.titre))}">
        ${i === cur ? '<circle class="halo" r="40"/>' : ""}
        <circle class="pastille" r="31"/>${centre}
        ${l.map((t, k) => `<text class="nom" y="${60 + k * 22}">${esc(t)}</text>`).join("")}${pct}
      </g>`;
    }).join("");
    const [fx, fy] = pts[n - 1];
    const fini = cur === chs.length;
    const arrivee = `<g class="niveau arrivee ${fini ? "fait" : ""}" transform="translate(${fx} ${fy})">
      <circle class="pastille" r="36"/><path d="M-9 20 V-20 M-9 -20 L16 -12 L-9 -3" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <text class="nom" y="64">${esc(fr(T.arrivee))}</text>
      ${fini ? Array.from({ length: 14 }, (_, k) => `<rect class="confetti" x="${-60 + (k * 37) % 120}" y="-70" width="7" height="12" style="animation-delay:${(k % 7) * 0.18}s;fill:${HAUTS[k % HAUTS.length]}"/>`).join("") : ""}
    </g>`;
    const vu = (A.S.parcours && A.S.parcours.carteVue || {})[info.disc];
    const depart = vu == null || vu > cur ? cur : vu;
    const [bx, by] = pts[depart];
    const p = A.S.profil;
    const nom = p && p.prenom ? esc(p.prenom) : "";
    const bonhomme = `<g id="bonhomme" style="transform:translate(${bx}px,${by - 26}px)" data-cible="${cur}" data-depart="${depart}" data-pts="${esc(JSON.stringify(pts))}">
      ${nom ? `<g class="etiquette-nom"><rect x="${-(nom.length * 6.5 + 14)}" y="-138" width="${nom.length * 13 + 28}" height="30" rx="15"/><text y="-117">${nom}</text></g>` : ""}
      <g class="anim">${personnage(perso())}</g>
    </g>`;
    const resume = info.resume ? `<div class="carte-resume">${info.resume}</div>` : "";
    return `<section class="bloc carte-jeu">
      <svg class="carte-svg" viewBox="0 0 1000 ${H}" role="img" aria-label="${esc(fr(T.ici))} : ${esc(fini ? fr(T.arrivee) : fr(chs[cur].titre))}">
        <path class="route-fond" d="${chemin(pts)}"/><path class="route" d="${chemin(pts)}"/>
        ${noeuds}${arrivee}${bonhomme}
      </svg>
      ${fini ? `<p class="carte-fin">${esc(fr(T.fin))}${ligneTrad(T.fin)}</p>` : ""}
      <div class="carte-pied">${resume}
        <button class="btn btn-secondaire btn-perso" data-perso-ouvrir aria-expanded="${panneau}">${mini(perso())}<span>${esc(fr(T.perso))}</span></button>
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
  function animer(disc) {
    const b = document.getElementById("bonhomme");
    if (!b) return;
    const cible = +b.dataset.cible, depart = +b.dataset.depart, pts = JSON.parse(b.dataset.pts);
    const memo = () => { A.S.parcours = A.S.parcours || {}; (A.S.parcours.carteVue = A.S.parcours.carteVue || {})[disc] = cible; A.sauver(); };
    const calme = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const aller = k => { b.style.transform = `translate(${pts[k][0]}px,${pts[k][1] - 26}px)`; };
    if (cible === depart || calme) { aller(cible); return memo(); }
    let k = depart;
    b.classList.add("marche");
    const pas = () => {
      if (!document.body.contains(b)) return;
      if (k >= cible) { b.classList.remove("marche"); b.classList.add("arrive"); return memo(); }
      k++; aller(k); setTimeout(pas, 850);
    };
    setTimeout(pas, 500);
  }

  document.addEventListener("click", ev => {
    const o = ev.target.closest("[data-perso-ouvrir]");
    if (o) { panneau = !panneau; A.rendre(); if (panneau) setTimeout(() => { const el = document.querySelector(".panneau-perso"); if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 50); return; }
    const c = ev.target.closest("[data-perso]");
    if (c) { const [cle, val] = c.dataset.perso.split(":"); A.S.perso = Object.assign(perso(), { [cle]: val }); A.sauver(); return A.rendre(); }
    const n = ev.target.closest("[data-vers-chap]");
    if (n) { const s = document.getElementById("chap-" + n.dataset.versChap); if (s) s.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  document.addEventListener("keydown", ev => {
    const n = ev.target.closest && ev.target.closest("[data-vers-chap]");
    if (n && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); n.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
  });
  window.addEventListener("hashchange", () => { panneau = false; });

  window.CARTEJEU = { html, animer, personnage };
})();
