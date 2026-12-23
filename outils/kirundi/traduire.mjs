/* Kirundi de l'app : traduit en une fois tous les textes français (Microsoft Translator, fr → run).
   - js/langues/rn.json        : traduction automatique { "texte français": "kirundi" }. Seuls les textes nouveaux sont envoyés.
   - js/langues/rn-relu.json   : corrections d'une personne qui parle kirundi. Elles passent toujours avant l'automatique.
   - outils/kirundi/a-relire.csv : tableau à ouvrir dans Excel (français ; kirundi ; correction).
   Lancer : node outils/kirundi/traduire.mjs              → compte les textes, sans rien envoyer
            AZURE_CLE=… AZURE_REGION=… node … --envoyer   → traduit
            node … --corrections fichier.csv              → reprend la colonne « correction » dans rn-relu.json
   Aucune donnée d'élève n'est envoyée : seulement les textes des leçons. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "acorn";

const ICI = path.dirname(fileURLToPath(import.meta.url)), RACINE = path.join(ICI, "../..");
const AUTO = path.join(RACINE, "js/langues/rn.json"), RELU = path.join(RACINE, "js/langues/rn-relu.json"), CSV = path.join(ICI, "a-relire.csv");
const lire = f => JSON.parse(fs.readFileSync(f, "utf8"));
const ecrire = (f, o) => fs.writeFileSync(f, JSON.stringify(o, null, 1) + "\n");
const CYR = /[\u0400-\u04FF]/;
const premier = s => s.split("|")[0]; // « prêt|prête » : le kirundi n'a pas de genre grammatical masculin / féminin

/* ---------- Trouver tous les textes traduits de l'app ---------- */
function textes() {
  const trouves = new Set();
  const litteral = n => n && n.type === "Literal" && typeof n.value === "string" ? n.value
    : n && n.type === "TemplateLiteral" && !n.expressions.length ? n.quasis[0].value.cooked : null;
  const visiter = n => {
    if (!n || typeof n !== "object") return;
    if (Array.isArray(n)) return n.forEach(visiter);
    if (n.type === "ObjectExpression") { // { fr: "…", uk: "…", rn: null }
      const p = Object.fromEntries(n.properties.filter(x => x.key).map(x => [x.key.name || x.key.value, x.value]));
      const f = litteral(p.fr);
      if (f && (p.uk || p.pl) && !litteral(p.rn)) trouves.add(premier(f));
    }
    if (n.type === "CallExpression" && n.arguments.length >= 4) { // L("fr", "uk", "pl", "es"), même au milieu d'autres arguments
      const a = n.arguments.map(litteral);
      for (let i = 0; i + 3 < a.length; i++) if (a[i] && a[i + 1] && a[i + 2] && a[i + 3] && CYR.test(a[i + 1]) && !CYR.test(a[i])) trouves.add(premier(a[i]));
    }
    for (const k in n) if (k !== "type" && k !== "start" && k !== "end") visiter(n[k]);
  };
  for (const f of fs.readdirSync(path.join(RACINE, "js")).filter(f => f.endsWith(".js") && f !== "cartes.js")) visiter(parse(fs.readFileSync(path.join(RACINE, "js", f), "utf8"), { ecmaVersion: "latest" }));
  return [...trouves].filter(t => /[A-Za-zÀ-ÿ]{2}/.test(t)); // pas les nombres seuls
}

/* ---------- Microsoft Translator ---------- */
const attendre = ms => new Promise(r => setTimeout(r, ms));
async function envoyer(lot) {
  for (let essai = 0; essai < 6; essai++) {
    const r = await fetch("https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=fr&to=run", {
      method: "POST", headers: { "Ocp-Apim-Subscription-Key": process.env.AZURE_CLE, "Ocp-Apim-Subscription-Region": process.env.AZURE_REGION, "Content-Type": "application/json" },
      body: JSON.stringify(lot.map(Text => ({ Text })))
    });
    if (r.ok) return (await r.json()).map(x => x.translations[0].text);
    if (r.status === 429 || r.status >= 500) { await attendre(20000 * (essai + 1)); continue; }
    throw new Error(`Microsoft a répondu ${r.status} : ${(await r.text()).slice(0, 300)}`);
  }
  throw new Error("Microsoft ne répond pas après 6 essais.");
}

/* ---------- Tableau à relire ---------- */
const q = v => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
function ecrireCSV(liste, auto, relu) {
  fs.writeFileSync(CSV, "\ufeff" + [["français", "kirundi (automatique)", "correction"], ...liste.map(t => [t, auto[t] || "", relu[t] || ""])].map(l => l.map(q).join(";")).join("\r\n") + "\r\n");
}
function lireCSV(txt) {
  const L = [[""]]; let dans = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i], l = L[L.length - 1];
    if (dans) { if (c === '"' && txt[i + 1] === '"') { l[l.length - 1] += '"'; i++; } else if (c === '"') dans = false; else l[l.length - 1] += c; }
    else if (c === '"') dans = true;
    else if (c === ";" || c === "\t") l.push("");
    else if (c === "\n") L.push([""]);
    else if (c !== "\r") l[l.length - 1] += c;
  }
  return L;
}

const auto = lire(AUTO), relu = lire(RELU), tous = textes(), args = process.argv.slice(2);
if (args[0] === "--corrections") {
  const connus = new Set(tous); let n = 0;
  for (const [f, , c] of lireCSV(fs.readFileSync(args[1], "utf8").replace(/^\ufeff/, "")).slice(1)) if (c && c.trim() && connus.has(f)) { relu[f] = c.trim(); n++; }
  ecrire(RELU, relu); ecrireCSV(tous, auto, relu);
  console.log(`${n} corrections reprises.`);
} else {
  const manque = tous.filter(t => !auto[t] && !relu[t]);
  const car = manque.reduce((s, t) => s + t.length, 0);
  console.log(`${tous.length} textes, ${manque.length} à traduire (${car} caractères).`);
  if (args.includes("--liste")) fs.writeFileSync(args[args.indexOf("--liste") + 1], JSON.stringify(tous));
  if (args.includes("--envoyer") && manque.length) {
    if (!process.env.AZURE_CLE) { console.log("Clé Azure absente : rien n'est envoyé."); process.exit(0); }
    const propre = Object.fromEntries(Object.entries(auto).filter(([k]) => tous.includes(k))); // on oublie les textes disparus
    for (let i = 0; i < manque.length;) {
      const lot = []; let n = 0;
      while (i < manque.length && lot.length < 100 && n + manque[i].length < 8000) { n += manque[i].length; lot.push(manque[i++]); }
      if (!lot.length) { i++; continue; }
      const t = await envoyer(lot);
      lot.forEach((f, k) => { propre[f] = t[k]; });
      ecrire(AUTO, propre); // au fur et à mesure : si ça s'arrête, on reprend où on en était
      console.log(`${i} / ${manque.length}`);
      if (i < manque.length) await attendre(16000); // offre gratuite : débit limité par minute
    }
    ecrireCSV(tous, propre, relu);
    const sw = path.join(RACINE, "sw.js"), s = fs.readFileSync(sw, "utf8");
    fs.writeFileSync(sw, s.replace(/VERSION = "v(\d+)"/, (_, v) => `VERSION = "v${+v + 1}"`)); // les iPad téléchargent la nouvelle version
  }
}
