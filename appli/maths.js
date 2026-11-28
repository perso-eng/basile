/* ===== MATHS · Chapitre 2 « Les nombres premiers » =====
   3 séances + 1 révision. Chaque séance = 1) la vidéo  2) la notion  3) les exercices.
   Les nombres des exercices 82 et 53 de la prof ne sont jamais utilisés (ils restent sur les fiches papier).
   Jamais de « : » juste avant un nombre ou un calcul ; « donc » au lieu d'une flèche. */
SUBJECTS.ma = {label:"➗ MATHS", themes:[]};
const MA_PRIMES = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
const MA_BAN = [46,91,147,201,350,775,981,252,945,462,1632,7854,120];
const maIsPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const maRnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const maPick = a => a[Math.floor(Math.random() * a.length)];
const maDigits = n => String(n).split("").map(Number);
const maSmall = n => { for (let d = 2; d <= n; d++) if (n % d === 0) return d; return n; };
const MA_CRIT = {
  2:"Par 2 si le dernier chiffre est 0, 2, 4, 6 ou 8.",
  3:"Par 3 si la somme des chiffres est dans la table de 3.",
  5:"Par 5 si le dernier chiffre est 0 ou 5.",
  9:"Par 9 si la somme des chiffres est dans la table de 9.",
  10:"Par 10 si le dernier chiffre est 0."
};
const maFrac = (a, b) => `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.25"><span style="border-bottom:2px solid currentColor;padding:0 4px">${a}</span><span style="padding:0 4px">${b}</span></span>`;
/* --- Séance 9 · dessin d'un graphique (repère de 0 à 10, points marqués par des croix) ---
   g = {type:"ok"|"lin"|"cur", f:fonction, xs:[abscisses des points]} */
function maGraphSVG(g, h){
  const W = 220, H = 170, X0 = 24, Y0 = 150, U = 12.6, px = x => X0 + x * U, py = y => Y0 - y * U;
  let grid = "";
  for (let i = 1; i <= 10; i++) grid += `<path d="M${px(i)} ${py(0)}V${py(10.5)}M${px(0)} ${py(i)}H${px(10.5)}" stroke="#d8e4d4" stroke-width="1"/>`;
  let lab = "";
  [2,4,6,8,10].forEach(i => lab += `<text x="${px(i)}" y="${Y0 + 14}" font-size="11" text-anchor="middle" fill="#3b5a47">${i}</text><text x="${X0 - 5}" y="${py(i) + 4}" font-size="11" text-anchor="end" fill="#3b5a47">${i}</text>`);
  lab += `<text x="${X0 - 5}" y="${Y0 + 14}" font-size="11" text-anchor="end" fill="#3b5a47">0</text>`;
  const pts = [];
  for (let k = 0; k <= 120; k++) { const x = k / 12, y = g.fn(x); if (y >= 0 && y <= 10.4) pts.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`); else if (pts.length && pts[pts.length - 1] !== "|") pts.push("|"); }
  const segs = pts.join(" ").split("|").map(s => s.trim()).filter(s => s.includes(" "));
  const curve = segs.map(s => `<polyline points="${s}" fill="none" stroke="#2f6fe0" stroke-width="2.5"/>`).join("");
  const cross = g.xs.map(x => { const X = px(x), Y = py(g.fn(x)); return `<path d="M${X-5} ${Y-5}L${X+5} ${Y+5}M${X-5} ${Y+5}L${X+5} ${Y-5}" stroke="#d4343f" stroke-width="2.5"/>`; }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-height:${h}px;display:block;margin:4px auto 0" role="img" aria-label="graphique">${grid}
    <path d="M${px(0)} ${py(10.8)}V${Y0}H${px(10.8)}" fill="none" stroke="#10251a" stroke-width="2"/>${lab}${curve}${cross}</svg>`;
}
const MA_GR_EX = [{type:"ok", fn:x => x * .8, xs:[3,6,9]}, {type:"lin", fn:x => .6 * x + 3, xs:[2,5,8]}, {type:"cur", fn:x => x * x / 9, xs:[3,6,9]}];
const MA_STEPS = [
  {title:"Les nombres premiers", yt:"N1gY8G_Y5k4", vt:"Déterminer les nombres premiers compris entre 20 et 50",
   notion:`<div class="manot"><b>Un nombre entier positif est dit premier s'il possède exactement deux diviseurs positifs distincts</b>, 1 et lui-même.</div>
     <div class="manot"><b>À savoir</b><br>1 n'est pas premier (il n'a qu'un seul diviseur).<br>0 n'est pas premier.</div>
     <div class="manot"><b>Les nombres premiers jusqu'à 100</b><div class="maprl">${MA_PRIMES.map(p => `<span>${p}</span>`).join("")}</div></div>`},
  {title:"Justifier qu'un nombre n'est pas premier", yt:"g9PLLhnCv88", vt:"Reconnaître un nombre premier - Quatrième",
   notion:`<div class="manot">Un nombre <b>n'est pas premier</b> s'il a un <b>3e diviseur</b>, en plus de 1 et de lui-même.</div>
     <div class="manot">Pour trouver ce 3e diviseur, on utilise les <b>critères de divisibilité</b>.
       <table class="matab"><tr><td>divisible par <b>2</b></td><td>le dernier chiffre est 0, 2, 4, 6 ou 8</td></tr>
       <tr><td>divisible par <b>5</b></td><td>le dernier chiffre est 0 ou 5</td></tr>
       <tr><td>divisible par <b>10</b></td><td>le dernier chiffre est 0</td></tr>
       <tr><td>divisible par <b>3</b></td><td>la somme des chiffres est dans la table de 3</td></tr>
       <tr><td>divisible par <b>9</b></td><td>la somme des chiffres est dans la table de 9</td></tr></table></div>
     <div class="manot"><b>Exemple</b><br>1 + 2 + 3 = 6, donc 123 a au moins 3 diviseurs (1, 123 et 3).</div>`},
  {title:"Décomposer en produit de facteurs premiers", yt:"RBE2wPIKagI", vt:"Décomposer un nombre en un produit de facteurs premiers",
   notion:`<div class="manot"><b>Tout nombre entier supérieur ou égal à 2 se décompose en un unique produit de facteurs premiers</b> (à l'ordre près des facteurs).</div>
     <div class="manot"><b>La méthode</b><br>On cherche un nombre premier qui divise le nombre, avec les critères de divisibilité.<br>On recommence avec le résultat, jusqu'à n'avoir que des nombres premiers.</div>
     <div class="manot"><b>Exemple</b><br>60 = 2 × 30<br>30 = 2 × 15<br>15 = 3 × 5<br>donc 60 = 2 × 2 × 3 × 5</div>`},
  {title:"Révision", rev:true},
  /* Nouvelles séances (validées le 16 novembre 2026) : elles s'ouvrent l'une après l'autre.
     Une séance est réussie après 2 matchs de suite avec au moins 8 bonnes réponses sur 10 du premier coup. */
  {title:"Retenir les nombres premiers jusqu'à 30", kind:"mem", lock:true,
   notion:`<div class="manot"><b>Les nombres premiers jusqu'à 30</b>, par séries de 5</div>
     <div class="manot"><b>Série 1</b><div class="maprl" style="grid-template-columns:repeat(5,1fr)">${[2,3,5,7,11].map(p => `<span style="font-size:20px">${p}</span>`).join("")}</div></div>
     <div class="manot"><b>Série 2</b><div class="maprl" style="grid-template-columns:repeat(5,1fr)">${[13,17,19,23,29].map(p => `<span style="font-size:20px">${p}</span>`).join("")}</div></div>`},
  {title:"Simplifier une fraction avec les nombres premiers", kind:"fr", lock:true, yt:"c86DgFXs_Fs", vt:"Rendre une fraction irréductible (décomposition en produit de facteurs premiers)",
   notion:`<div class="manot"><b>Tout nombre entier supérieur ou égal à 2 se décompose en un unique produit de facteurs premiers</b> (à l'ordre près des facteurs). <b>Cette décomposition permet notamment de simplifier des fractions au maximum.</b></div>
     <div class="manot"><b>La méthode</b><br>On décompose en produit de facteurs premiers le numérateur et le dénominateur.<br>On simplifie les facteurs communs au numérateur et au dénominateur deux par deux.</div>
     <div class="manot"><b>Exemple</b><br>${maFrac("99", "66")} = ${maFrac("3 × <s>3</s> × <s>11</s>", "2 × <s>3</s> × <s>11</s>")} = ${maFrac("3", "2")}<br><i>La vidéo dit « fraction irréductible » : c'est la fraction la plus simple possible.</i></div>`},
  {title:"Reconnaître un tableau de proportionnalité", kind:"pt", lock:true, yt:"O7oU-J1OqCw", vt:"Reconnaître un tableau de proportionnalité - Cinquième",
   notion:`<div class="manot"><b>Deux grandeurs sont proportionnelles si l'on obtient les valeurs de l'une en multipliant ou en divisant les valeurs de l'autre par un même nombre non nul, que l'on appelle le coefficient de proportionnalité.</b></div>
     <div class="manot"><b>La méthode de la prof</b><br>On divise chaque nombre du bas par le nombre du haut.<br>Les quotients sont égaux, donc c'est un tableau de proportionnalité.<br>Un quotient est différent, donc ce n'est pas un tableau de proportionnalité.</div>`},
  /* Séance 8 (validée le 17 novembre 2026) · chapitre 10, livre p. 196-197, cours EM10 du 17 novembre */
  {title:"Calculer une quatrième proportionnelle", kind:"qp", lock:true, yt:"NKdhdmVoY1g", vt:"Appliquer les produits en croix - Quatrième",
   notion:`<div class="manot"><b>Soit a, b, c et d quatre nombres différents de 0. Si le tableau est un tableau de proportionnalité, alors on a l'égalité des produits en croix.</b>
       <div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:4px 0">
       <table class="matab" style="width:auto;margin:0;font-size:17px;font-weight:700"><tr><td style="padding:2px 12px;border-right:1px solid #c9d8c4">a</td><td style="padding:2px 12px">b</td></tr><tr><td style="padding:2px 12px;border-right:1px solid #c9d8c4">c</td><td style="padding:2px 12px">d</td></tr></table>
       <b style="font-size:19px;white-space:nowrap">a × d = b × c</b></div>
       <i>Produits en croix = on multiplie les nombres placés en diagonale.</i></div>
     <div class="manot"><b>La méthode</b><br>On range les informations dans un tableau de proportionnalité.<br>On utilise les produits en croix pour calculer les valeurs demandées.</div>
     <div class="manot"><b>Exemple</b> · 5 maillots coûtent 60 €. Combien coûtent 8 maillots ?
       <table class="matab" style="width:auto;margin:4px auto;font-size:16px"><tr><td>Nombre de maillots</td><td style="text-align:center;padding:2px 12px">5</td><td style="text-align:center;padding:2px 12px">8</td></tr>
       <tr><td>Prix (en €)</td><td style="text-align:center;padding:2px 12px">60</td><td style="text-align:center;padding:2px 12px;color:#d4343f;font-weight:700">x</td></tr></table>
       Les produits en croix sont égaux, donc <span style="white-space:nowrap">5 × x = 60 × 8.</span><br><span style="white-space:nowrap">x = 60 × 8 ÷ 5 = 96</span>, donc 8 maillots coûtent 96 €.</div>
     <div class="pcsub">🎬 Pour aller plus loin · <a href="https://www.youtube.com/watch?v=2UDYG_hRCU4" target="_blank" rel="noopener">la règle de la 4e proportionnelle</a> (Yvan Monka, 7 min)</div>`},
  /* Séance 9 (validée le 19 novembre 2026) · chapitre 10, livre p. 196, cours CM10 et EM10 du 19 novembre */
  {title:"Reconnaître graphiquement la proportionnalité", kind:"gr", lock:true, yt:"VSmXKN5pS-Q", vt:"Reconnaître graphiquement la proportionnalité - Cinquième",
   notion:`<div class="manot"><b>Si on représente une situation de proportionnalité dans un repère, alors on obtient des points alignés avec l'origine du repère.</b><br>Réciproquement, des points alignés avec l'origine d'un repère représentent une situation de proportionnalité.<br><i>L'origine du repère = le point 0, en bas à gauche.</i></div>
     <div class="manot"><b>Les 3 réponses de la prof</b>
       <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:4px;text-align:center;font-size:13px;line-height:1.3">
       <div>${maGraphSVG(MA_GR_EX[0], 92)}<b>OUI</b>, car les points sont alignés avec l'origine du repère.</div>
       <div>${maGraphSVG(MA_GR_EX[1], 92)}<b>NON</b>, car les points sont alignés, mais pas avec l'origine du repère.</div>
       <div>${maGraphSVG(MA_GR_EX[2], 92)}<b>NON</b>, car les points ne sont pas alignés.</div></div></div>`},
  /* Séance 10 (validée le 19 novembre 2026) · chapitre 10, livre p. 198-199, cours EM10 du 19 novembre */
  {title:"Calculer une vitesse moyenne ou une durée", kind:"vt", lock:true, yt:"1t6fCpwVT6o", vt:"Effectuer des calculs de vitesse - Quatrième",
   notion:`<div class="manot">La distance peut s'exprimer en mètre (m) et le temps en secondes (s). <b>La vitesse moyenne, qui est le quotient de ces deux grandeurs (vitesse = distance ÷ temps), a donc pour unité le mètre par seconde (m/s).</b><br><i>Quotient = le résultat d'une division.</i></div>
     <div class="manot"><b>La méthode de la prof</b>
       <table class="matab" style="font-size:15px"><tr><td>je cherche la <b>vitesse</b></td><td><b>v = d ÷ t</b></td></tr>
       <tr><td>je cherche la <b>durée</b></td><td><b>t = d ÷ v</b></td></tr></table>
       <i>v = vitesse · d = distance · t = temps (la durée)</i></div>
     <div class="manot"><b>Exemples</b><br>Un joueur court 90 m en 15 s.<br>v = d ÷ t = 90 ÷ 15 = 6, donc sa vitesse moyenne est de 6 m/s.<br>
       Le bus de l'équipe roule à 70 km/h. Il doit faire 210 km.<br>t = d ÷ v = 210 ÷ 70 = 3, donc il met 3 h.</div>`},
  /* Séance 11 (validée le 20 novembre 2026) · chapitre 10, livre p. 199 (« On pense à effectuer les conversions d'unités nécessaires »),
     cours EM10 du 20 novembre (152 km en 2 h, ex. 69 corrigé) */
  {title:"Convertir une vitesse de km/h en m/s", kind:"cv", lock:true, yt:"bql7AqV0K8s", vt:"Convertir les km/h en m/s",
   notion:`<div class="manot">On pense à effectuer les <b>conversions d'unités</b> nécessaires.<br><i>Convertir = changer d'unité (les km en m, les h en s).</i></div>
     <div class="manot"><b>La méthode de la prof</b>
       <table class="matab" style="font-size:15px"><tr><td>la distance en <b>m</b></td><td><b>1 km = 1 000 m</b></td></tr>
       <tr><td>la durée en <b>s</b></td><td><b>1 h = 60 × 60 s = 3 600 s</b></td></tr>
       <tr><td>la vitesse en <b>m/s</b></td><td><b>v = d ÷ t</b>, avec d en m et t en s</td></tr></table></div>
     <div class="manot"><b>Exemple</b> · Le bus de l'équipe roule 432 km en 6 h.<br>v = 432 ÷ 6 = 72, donc 72 km/h.<br>432 km = 432 × 1 000 m = 432 000 m<br>6 h = 6 × 3 600 s = 21 600 s<br>v = 432 000 ÷ 21 600 = 20, donc 20 m/s.<br>La vitesse moyenne du bus est donc de 72 km/h, soit 20 m/s.</div>
     <div class="pcsub">🎬 Pour aller plus loin · <a href="https://www.youtube.com/watch?v=5LaL_SJVLoI" target="_blank" rel="noopener">convertir des unités de grandeurs quotients</a> (Yvan Monka, 9 min)</div>`},
  /* Séance 12 (validée le 20 novembre 2026) · chapitre 10, livre p. 198 § 3 « Grandeurs », cours EM10 du 20 novembre (ex. 68 corrigé) */
  {title:"Calculer une densité de population", kind:"dn", lock:true, yt:"raXroVpedpc", vt:"Comment calculer la densité de population",
   notion:`<div class="manot"><b>Lorsque l'on divise deux grandeurs, on obtient une grandeur quotient. Son unité est le quotient des unités de chaque grandeur qui la compose.</b><br><i>Quotient = le résultat d'une division.</i></div>
     <div class="manot"><b>La phrase de la prof</b><br>La densité de population est une grandeur quotient car elle est exprimée en hab/km².<br><b>densité = nombre d'habitants ÷ superficie</b><br><i>hab/km² = habitants par km² · superficie = l'aire, en km²</i></div>
     <div class="manot"><b>Exemple</b> · Une ville a 42 000 habitants pour une superficie de 70 km².<br>densité = 42 000 ÷ 70 = 600, donc la densité de population est de 600 hab/km².</div>`}
];

function maCntGet(){ const N = MA_STEPS.length, z = () => Array(N).fill(0), pad = a => { while (a.length < N) a.push(0); return a; };
  let o; try { o = JSON.parse(localStorage.getItem("maCnt") || "{}"); } catch(e){ o = {}; }
  ["v","n","t","m","ok","tot","streak"].forEach(k => o[k] = pad(o[k] || z())); ["lt","lm"].forEach(k => o[k] = o[k] || []);
  o.pass = o.pass || []; o.miss = o.miss || []; while (o.miss.length < N) o.miss.push([]);
  o.missN = o.missN || []; while (o.missN.length < N) o.missN.push({}); return o; }
/* Séance verrouillée : une nouvelle séance s'ouvre quand la précédente est réussie */
["Les nombres premiers","Pas premier ? Justifier","Décomposer en facteurs premiers","Révision","Premiers jusqu'à 30","Simplifier une fraction","Tableau de proportionnalité","Quatrième proportionnelle","Graphique et proportionnalité","Vitesse moyenne et durée","Vitesse en m/s","Densité de population"].forEach((t, i) => { if (MA_STEPS[i]) MA_STEPS[i].short = t; });
/* Règles du 19 novembre 2026 : TOUTES les séances sont verrouillées, y compris 1 à 4.
   Une séance s'ouvre quand la précédente est réussie. Séance 3 (4 décompositions par match) : au moins 3 sur 4 (à confirmer par Margaux). */
MA_STEPS.forEach(S => S.lock = true);
const maNeed = s => MA_STEPS[s].kind === undefined && s === 2 ? {tot:4, ok:3} : {tot:10, ok:8};
const maNeedTxt = s => { const n = maNeed(s); return `2 matchs de suite à au moins ${n.ok} sur ${n.tot}`; };
/* Règle du 19 novembre (2) : séance 3 toujours ouverte et sans critère · Révision après la séance 2 · séance 5 après la Révision */
const MA_FREE = 2;
/* Règle du 28 novembre 2026 : plus aucune séance bloquée (la notion du jour toujours ouverte, les anciennes en révision). */
const maLocked = () => false;
/* Passage à la version du 19 novembre : les séances 1 à 4 déjà dépassées par Basile restent ouvertes (on ne perd jamais sa progression). */
(function maMig19(){ const o = maCntGet(); if (o.mig19) return;
  for (let i = 0; i < 4; i++) if (o.m.slice(i + 1).some(x => x > 0) || o.pass.slice(i + 1).some(Boolean)) o.pass[i] = true;
  o.mig19 = 1; maCntSet(o); })();
function maCntSet(o){ try { localStorage.setItem("maCnt", JSON.stringify(o)); } catch(e){} }
function maCntAdd(k, s, n){ const o = maCntGet(); o[k][s] = (o[k][s] || 0) + (n || 1);
  if (k === "t" || k === "m") o["l" + k][s] = new Date().toISOString(); maCntSet(o); }
function maMiss(s, txt){ const o = maCntGet(); o.miss[s] = [txt, ...o.miss[s].filter(x => x !== txt)].slice(0, 6);
  o.missN[s][txt] = (o.missN[s][txt] || 0) + 1; maCntSet(o); }
/* Bilan (18 novembre 2026) : « À revoir » = seulement les erreurs faites depuis le dernier bilan copié */
const newMiss = m => Object.entries(m || {}).filter(([, n]) => n > 0).map(([t]) => t).slice(0, 6);
function maScreen(sub){
  locked = true; $("dir").hidden = true; $("track").innerHTML = ""; resetScene();
  $("sub").textContent = sub || "Maths · les nombres premiers";
  try { window.scrollTo({top:0}); } catch(e){}
}
const maPl = (n, w) => n + " " + w + (n > 1 ? "s" : "");
function maHome(){
  maScreen();
  const K = maCntGet();
  const rows = MA_STEPS.map((S, i) => {
    const lk = maLocked(i, K), done = !!K.pass[i];
    const info = lk ? "" : S.rev ? maPl(K.m[i] || 0, "match") :
      `${S.yt ? (K.v[i] ? "🎬✅ " : "🎬 ") : ""}${K.n[i] ? "📘✅" : "📘"} · ${maPl(K.m[i] || 0, "match")}`;
    return `<button type="button" class="pcrow${!lk && !done ? " now" : ""}" data-ma="${i}" ${lk ? "disabled" : ""}><span class="pcst">${lk ? "🔒" : done ? "✅" : "▶️"}</span>
      <span class="pct">${S.rev ? "4. Révision" : (i+1) + ". " + S.short}</span><span class="pcn">${info}</span></button>`; }).join("");
  $("game").innerHTML = `<div class="setup pc">
      <h2>➗ MATHS</h2>

      <div class="pcrows">${rows}</div>
      <div class="pcsub">Toutes les séances sont ouvertes. ✅ = séance réussie (2 matchs de suite à au moins 8 sur 10).</div>
      <button class="dir" type="button" id="maback">↩️ Changer de matière</button>
    </div>`;
  document.querySelectorAll("[data-ma]").forEach(b => b.onclick = () => { const i = +b.dataset.ma; if (!maLocked(i)) maSeance(i); });
  $("maback").onclick = setup;
}
function maSeance(s){
  const S = MA_STEPS[s], K = maCntGet();
  /* Règle du 19 novembre : vidéo → notion → exercices. Les exercices restent bloqués tant que la vidéo et la notion ne sont pas validées. */
  const exOk = S.rev || ((!S.yt || K.v[s]) && K.n[s]);
  maScreen("Maths · " + (S.rev ? "révision" : "séance " + (s+1)));
  const dis = exOk ? "" : ` disabled style="opacity:.45"`;
  const ex = (s === 0 ? `<div class="pcbtns"><button class="next" type="button" id="macr" style="flex:1"${dis}>🧮 LE CRIBLE</button><button class="next" type="button" id="mago" style="flex:1"${dis}>⚽ PREMIER OU PAS ?</button></div>`
    : `<button class="next" type="button" id="mago"${dis}>${exOk ? "⚽" : "🔒"} ${S.rev ? "MATCH DE RÉVISION" : (S.yt ? "3." : "2.") + " LES EXERCICES"}</button>`)
    + (exOk ? "" : `<div class="pcsub">🔒 ${S.yt ? "Regarde d'abord la vidéo et lis la notion." : "Lis d'abord la notion."}</div>`);
  const cnt = [s === 0 ? "🧮 " + maPl(K.t[0] || 0, "crible") + " terminé" + ((K.t[0]||0) > 1 ? "s" : "") : "", "⚽ " + maPl(K.m[s] || 0, "match") + " terminé" + ((K.m[s]||0) > 1 ? "s" : "")].filter(x => x).join(" · ");
  $("game").innerHTML = `<div class="setup pc">
      <h2>${S.rev ? "4. RÉVISION" : "SÉANCE " + (s+1)}</h2>
      <div class="pcsub"><b>${S.rev ? "Les 3 séances mélangées, sans vidéo" : S.title}</b></div>
      ${S.rev ? "" : `${S.yt ? `<button class="dir mastep" type="button" id="mav">${K.v[s] ? "✅" : "1."} 🎬 La vidéo</button>` : ""}
      <button class="dir mastep" type="button" id="man">${K.n[s] ? "✅" : S.yt ? "2." : "1."} 📘 ${S.kind === "mem" ? "Les nombres à retenir" : "La notion"}</button>
      ${s === 0 ? `<div class="pcsub" style="margin-top:4px"><b>3. Les exercices</b></div>` : ""}`}
      ${ex}
      <div class="pcsub">${cnt}</div>
      <div class="pcsub">${s === MA_FREE ? "Séance libre · pas de critère de réussite" : K.pass[s] ? "✅ Séance réussie" : "Pour réussir la séance · " + maNeedTxt(s) + " (" + (K.streak[s] || 0) + " sur 2)"}</div>
      <button class="dir" type="button" id="maback">↩️ Retour aux séances</button>
    </div>`;
  if ($("mav")) $("mav").onclick = () => maVideo(s);
  if ($("man")) $("man").onclick = () => maNotion(s);
  if ($("macr")) $("macr").onclick = () => { if (exOk) maCrible(); };
  $("mago").onclick = () => { if (exOk) maMatch(s); };
  $("maback").onclick = maHome;
}
function maVideo(s){
  const S = MA_STEPS[s];
  maScreen("Maths · séance " + (s+1) + " · la vidéo");
  $("game").innerHTML = `<div class="setup pc">
      <h2>🎬 SÉANCE ${s+1}</h2>
      <div class="pcsub" style="margin-top:-6px"><b>${S.vt}</b></div>
      <div class="pcvid"><iframe src="https://www.youtube-nocookie.com/embed/${S.yt}?rel=0&playsinline=1" title="Vidéo ${S.vt}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      <div class="pcsub">La vidéo ne s'affiche pas ? <a href="https://www.youtube.com/watch?v=${S.yt}" target="_blank" rel="noopener">Ouvre-la ici</a>.</div>
      <button class="next" type="button" id="maok">✅ J'AI REGARDÉ</button>
      <button class="dir" type="button" id="maback">↩️ Retour à la séance</button>
    </div>`;
  $("maok").onclick = () => { maCntAdd("v", s); maNotion(s); };
  $("maback").onclick = () => maSeance(s);
}
function maNotion(s){
  const S = MA_STEPS[s];
  maScreen("Maths · séance " + (s+1) + " · la notion");
  $("game").innerHTML = `<div class="setup pc">
      <h2>📘 LA NOTION</h2>
      ${S.notion}
      <button class="next" type="button" id="maok">✅ J'AI LU · AUX EXERCICES</button>
      <button class="dir" type="button" id="maback">↩️ Retour à la séance</button>
    </div>`;
  $("maok").onclick = () => { maCntAdd("n", s); const K = maCntGet(); (s === 0 || (S.yt && !K.v[s])) ? maSeance(s) : maMatch(s); };
  $("maback").onclick = () => maSeance(s);
}

/* --- Le crible d'Ératosthène (tableau 1 à 100) --- */
function maCrible(){
  maScreen("Maths · séance 1 · le crible");
  const st = Array(101).fill(0);   /* 0 rien · 1 barré · 2 entouré */
  const phases = [{k:"one"}, {k:"p", p:2}, {k:"p", p:3}, {k:"p", p:5}, {k:"p", p:7}, {k:"rest"}];
  let ph = 0, msg = "", bad = false;
  const left = () => { const P = phases[ph];
    if (P.k === "p") { let c = 0; for (let m = 2 * P.p; m <= 100; m += P.p) if (st[m] !== 1) c++; return c; }
    if (P.k === "rest") { let c = 0; for (let n = 2; n <= 100; n++) if (st[n] === 0) c++; return c; } return 1; };
  const consigne = () => { const P = phases[ph];
    if (P.k === "one") return "Barre <b>1</b> (il n'est pas premier).";
    if (P.k === "p") return st[P.p] !== 2 ? `Entoure <b>${P.p}</b>.` : `Barre tous les multiples de <b>${P.p}</b> qui restent (encore ${left()}).`;
    if (P.k === "rest") return `Entoure tous les nombres qui restent (encore ${left()}).`;
    return ""; };
  const draw = () => {
    const end = ph >= phases.length;
    $("game").innerHTML = `<div class="setup pc">
      <div class="macons${end ? " ok" : ""}">${end ? "🎉 Crible terminé ! Les 25 nombres entourés sont les nombres premiers jusqu'à 100." : consigne()}</div>
      <div class="mamsg${bad ? " no" : ""}">${msg || "&nbsp;"}</div>
      <div class="magrid">${Array.from({length:100}, (_, i) => i + 1).map(n => `<button type="button" class="mac${st[n] === 1 ? " bar" : st[n] === 2 ? " cir" : ""}" data-n="${n}">${n}</button>`).join("")}</div>
      ${end ? `<button class="next" type="button" id="maok">⚽ PREMIER OU PAS ?</button>` : ""}
      <button class="dir" type="button" id="maback">↩️ Retour à la séance</button>
    </div>`;
    $("maback").onclick = () => maSeance(0);
    if (end) { $("maok").onclick = () => maMatch(0); return; }
    document.querySelectorAll("[data-n]").forEach(b => b.onclick = () => tap(+b.dataset.n));
  };
  const no = t => { msg = "❌ " + t; bad = true; beep(); draw(); };
  const tap = n => {
    const P = phases[ph]; bad = false; msg = "";
    if (P.k === "one") { if (n !== 1) return no("Commence par barrer 1."); st[1] = 1; ph++; msg = "✅ 1 est barré."; return draw(); }
    if (P.k === "p") {
      if (st[P.p] !== 2) { if (n !== P.p) return no(`Touche d'abord ${P.p} pour l'entourer.`); st[n] = 2; msg = `✅ ${P.p} est entouré.`; return draw(); }
      if (st[n] === 1) { msg = `${n} est déjà barré.`; return draw(); }
      if (n === P.p) { msg = `${n} est déjà entouré.`; return draw(); }
      if (st[n] === 2) return no(`${n} est premier, il reste entouré.`);
      if (n % P.p !== 0) return no(`${n} n'est pas un multiple de ${P.p}.`);
      st[n] = 1;
      if (!left()) { ph++; msg = `✅ Tous les multiples de ${P.p} sont barrés.`; }
      return draw();
    }
    if (P.k === "rest") {
      if (st[n] === 1) return no(`${n} est barré, il n'est pas premier.`);
      if (st[n] === 2) { msg = `${n} est déjà entouré.`; return draw(); }
      st[n] = 2;
      if (!left()) { ph++; maCntAdd("t", 0); }
      return draw();
    }
  };
  draw();
}

/* --- Les questions --- */
function maMakePO(){            /* séance 1 · premier ou pas (1 à 100) */
  const n = Math.random() < .45 ? maPick(MA_PRIMES) : maPick(Array.from({length:100}, (_, i) => i + 1).filter(x => !maIsPrime(x) && !MA_BAN.includes(x)));
  return {t:"po", n, s:0};
}
function maMakeDV(){            /* séance 2 · premier ou pas, puis « il est divisible par … » */
  if (Math.random() < .2) return {t:"dv", n:maPick(MA_PRIMES.filter(p => p > 10)), s:1};
  for (;;) {
    const n = maRnd(100, 999);
    if (MA_BAN.includes(n) || maIsPrime(n)) continue;
    const D = [2,3,5,9,10].filter(d => n % d === 0), N = [2,3,5,9,10].filter(d => n % d !== 0);
    if (!D.length || N.length < 2) continue;
    const d = maPick(D);
    return {t:"dv", n, d, opts:shuffle([d, ...shuffle(N).slice(0, 2)]), s:1};
  }
}
function maMakeDC(){            /* séance 3 · décomposer (moins de 200) */
  for (;;) {
    const n = maRnd(12, 199);
    if (MA_BAN.includes(n) || maIsPrime(n)) continue;
    let m = n, k = 0; while (m > 1) { m /= maSmall(m); k++; }
    if (k < 3 && Math.random() < .7) continue;
    return {t:"dc", n, s:2};
  }
}
function maWhy(n, d){
  const ds = maDigits(n), sum = ds.reduce((a, b) => a + b, 0);
  const how = d === 3 || d === 9 ? `${ds.join(" + ")} = ${sum}, et ${sum} est dans la table de ${d}`
    : `Le dernier chiffre est ${n % 10}`;
  return `${how}, donc ${n} a au moins 3 diviseurs (1, ${n} et ${d}).`;
}
function maFactors(n){ const f = []; let m = n; while (m > 1) { const p = maSmall(m); f.push(p); m /= p; } return f; }

let maQ = [], maPos = 0, maS = 0, maMissed = [], maFirst = {ok:0, tot:0};
function maMatch(s){
  maS = s; maLog(false);
  const kd = MA_STEPS[s].kind;
  maFirst = {ok:0, tot:0};
  if (kd === "mem") { maQ = maMakeMem(); maPos = 0; maMissed = []; return maAsk(); }
  if (kd === "fr") { maQ = maMakeFracs(); maPos = 0; maMissed = []; return maAsk(); }
  if (kd === "pt") { maQ = maMakeTabs(); maPos = 0; maMissed = []; return maAsk(); }
  if (kd === "qp") { maQ = maMakeQP(); maPos = 0; maMissed = []; return maAsk(); }
  if (kd === "gr") { maQ = maMakeGraphs(); maPos = 0; maMissed = []; return maAsk(); }
  if (kd === "vt") { maQ = maMakeVT(); maPos = 0; maMissed = []; return maAsk(); }
  if (kd === "cv") { maQ = maMakeCV(); maPos = 0; maMissed = []; return maAsk(); }
  if (kd === "dn") { maQ = maMakeDN(); maPos = 0; maMissed = []; return maAsk(); }
  /* Des nombres tous différents, et toujours le bon nombre de questions (10, ou 4 décompositions) */
  const uniq = (mk, n, seen) => { const out = []; for (let k = 0; out.length < n && k < 500; k++) { const q = mk(); if (!seen.has(q.n)) { seen.add(q.n); out.push(q); } } return out; };
  const seen = new Set();
  maQ = s === 0 ? uniq(maMakePO, 10, seen) : s === 1 ? uniq(maMakeDV, 10, seen) : s === 2 ? uniq(maMakeDC, 4, seen)
    : shuffle([...uniq(maMakePO, 4, seen), ...uniq(maMakeDV, 4, seen), ...uniq(maMakeDC, 2, seen)]);
  /* Règle du 19 novembre : les réponses de la Révision sont comptées dans « Révision », jamais dans les séances 1, 2, 3 */
  if (MA_STEPS[s].rev) maQ.forEach(q => q.s = s);
  maPos = 0; maMissed = [];
  maAsk();
}
function maTrack(){ $("track").innerHTML = `<span style="position:relative;overflow:hidden"><span class="done" style="position:absolute;inset:0 auto 0 0;width:${Math.round(100 * maPos / maQ.length)}%;border-radius:5px"></span></span>`; }
function maBtns(opts, row){
  return `<div class="choices"${row ? ' style="flex-direction:row"' : ""}>${opts.map((o, i) => `<button class="choice" id="ma${i}" type="button"${row ? ' style="flex:1;min-height:72px;font-size:21px;padding:10px 4px"' : ""}>${o}</button>`).join("")}</div>`;
}
function maScore(q, ok){
  const o = maCntGet(); o.tot[q.s]++; if (ok) o.ok[q.s]++; maCntSet(o);
  if (!q.retry) { maFirst.tot++; if (ok) maFirst.ok++; }
  if (!ok) { maMiss(q.s, q.lbl || String(q.n)); if (!q.again) { q.again = true; maQ.push(Object.assign({}, q, {sub:0, f:null, ph:0, retry:true})); } }
}
function maShow(ok, main, sub, rule){
  result(ok ? "ok" : "no", "", main, sub, "", rule, true);
  const b = $("game").querySelector("button.next"); b.onclick = () => { maPos++; maAsk(); };
}
function maAsk(){
  resetScene(); locked = false; maTrack();
  $("sub").textContent = "Maths · " + (maS === 3 ? "révision" : "séance " + (maS + 1));
  if (maPos >= maQ.length) return maEnd();
  const q = maQ[maPos];
  if (q.t === "mem") return maAskMem(q);
  if (q.t === "fr") return maAskFrac(q);
  if (q.t === "pt") return maAskTab(q);
  if (q.t === "qp") return maAskQP(q);
  if (q.t === "gr") return maAskGraph(q);
  if (q.t === "vt") return maAskVT(q);
  if (q.t === "cv") return maAskCV(q);
  if (q.t === "dn") return maAskDN(q);
  if (q.t === "po" || (q.t === "dv" && !q.sub)) {
    $("game").innerHTML = `<div class="card"><div class="ask">Premier ou pas premier ?</div><div class="word">${q.n}</div></div>${maBtns(["PREMIER", "PAS PREMIER"], true)}`;
    [true, false].forEach((pick, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const pr = maIsPrime(q.n), ok = pick === pr;
      animate(ok, i ? 110 : -110);
      if (q.t === "dv" && ok && !pr) { setTimeout(() => { q.sub = 1; maAsk(); }, 650); return; }
      maScore(q, ok);
      if (pr) return maShow(ok, `${q.n} est premier.`, `Ses seuls diviseurs sont 1 et ${q.n}.`, "Un nombre premier a exactement deux diviseurs, 1 et lui-même.");
      if (q.n === 1) return maShow(ok, "1 n'est pas premier.", "Il n'a qu'un seul diviseur.", "");
      if (q.t === "dv") { const d = q.d; return maShow(ok, `${q.n} n'est pas premier.`, maWhy(q.n, d), MA_CRIT[d]); }
      const d = maSmall(q.n);
      return maShow(ok, `${q.n} n'est pas premier.`, `${q.n} = ${d} × ${q.n / d}, donc ${q.n} a au moins 3 diviseurs (1, ${q.n} et ${d}).`, "");
    });
    return;
  }
  if (q.t === "dv") {
    $("game").innerHTML = `<div class="card"><div class="ask">✅ ${q.n} n'est pas premier.<br>Il est divisible par …</div><div class="word">${q.n}</div></div>${maBtns(q.opts.map(String))}`;
    q.opts.forEach((o, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = o === q.d; animate(ok, [-110, 0, 110][i]); maScore(q, ok);
      maShow(ok, `${q.n} est divisible par ${q.d}.`, maWhy(q.n, q.d), MA_CRIT[q.d]);
    });
    return;
  }
  /* décomposition, une division à la fois */
  if (!q.f) { q.f = []; q.m = q.n; q.err = false; }
  const p = maSmall(q.m), opts = shuffle([p, ...shuffle([2,3,5,7,11,13].filter(x => q.m % x !== 0)).slice(0, 2)]);
  const line = q.f.length ? `${q.n} = ${q.f.join(" × ")} × ${q.m}` : "";
  $("game").innerHTML = `<div class="card"><div class="ask">Décompose ${q.n} en produit de facteurs premiers.${line ? `<br><b>${line}</b>` : ""}</div>
    <div class="sent">Par quel nombre premier je divise ${q.m} ?</div></div>${maBtns(opts.map(String))}`;
  opts.forEach((o, i) => $("ma" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = o === p; if (!ok) q.err = true; animate(ok, [-110, 0, 110][i]);
    q.f.push(p); const was = q.m; q.m = q.m / p;
    const stepTxt = `${was} = ${p} × ${q.m}`;
    if (!maIsPrime(q.m) && q.m > 1) {
      $("game").innerHTML = `<div class="result"><div class="rtag${ok ? "" : " no"}">${ok ? "✅ Juste !" : "❌ Pas tout à fait"}</div>
        ${ok ? "" : `<div class="rnote">${o} ne divise pas ${was}. On divise par ${p}.</div>`}
        <div class="rsent">${stepTxt}</div><div class="rsub">${q.m} n'est pas premier, on continue.</div></div>
        <button class="next" type="button" id="manx">DIVISION SUIVANTE</button>`;
      $("manx").onclick = () => maAsk(); return;
    }
    const all = [...q.f, q.m].sort((a, b) => a - b);
    maScore(q, !q.err);
    result(ok && !q.err ? "ok" : "no", ok ? "" : `${o} ne divise pas ${was}. On divise par ${p}.`, `${q.n} = ${all.join(" × ")}`,
      `${stepTxt}, et ${q.m} est premier, on s'arrête.`, "", "On range les facteurs premiers du plus petit au plus grand.", true);
    const b = $("game").querySelector("button.next"); b.onclick = () => { maPos++; maAsk(); };
  });
}

/* --- Séance 5 · retenir les nombres premiers jusqu'à 30 (par séries de 5) --- */
const MA_SER = [[2,3,5,7,11],[13,17,19,23,29]];
function maMakeMem(){
  const q = [];
  for (let i = 0; i < 10; i++) { const ser = i % 2, used = q.filter(x => x.ser === ser).map(x => x.hole);
    const free = [0,1,2,3,4].filter(h => !used.includes(h)); const hole = maPick(free.length ? free : [0,1,2,3,4]);
    q.push({t:"mem", ser, hole, s:4, n:MA_SER[ser][hole], lbl:"série " + (ser + 1) + " · " + MA_SER[ser][hole]}); }
  return shuffle(q);
}
const maRow = (ser, hole, inner) => `<div class="maprl" style="grid-template-columns:repeat(5,1fr);gap:6px;width:100%">${MA_SER[ser].map((p, i) =>
  `<span style="font-size:26px;padding:8px 0;${i === hole ? "background:#fff7d1;border-color:#10251a" : ""}">${i === hole ? inner : p}</span>`).join("")}</div>`;
function maAskMem(q){
  if (!q.ph) {
    $("game").innerHTML = `<div class="card"><div class="ask">Série ${q.ser + 1} · regarde bien ces 5 nombres premiers</div>${maRow(q.ser, -1, "")}</div>
      <button class="next" type="button" id="mamok">👀 J'AI RETENU</button>`;
    $("mamok").onclick = () => { q.ph = 1; maAskMem(q); };
    return;
  }
  $("game").innerHTML = `<div class="card"><div class="ask">Série ${q.ser + 1} · quel nombre premier manque ?</div>${maRow(q.ser, q.hole, "?")}</div>
    <form class="write" id="mamf" autocomplete="off"><label class="field" for="mami"><input id="mami" type="text" inputmode="numeric" autocomplete="off" enterkeyhint="go" aria-label="Le nombre qui manque"></label>
    <button class="next" type="submit">VALIDER</button></form>`;
  const inp = $("mami");
  $("mamf").onsubmit = e => { e.preventDefault(); if (locked) return; locked = true;
    const ok = inp.value.replace(/\D/g, "") === String(q.n); inp.disabled = true;
    animate(ok, [-110, 0, 110][q.hole % 3]); maScore(q, ok);
    result(ok ? "ok" : "no", ok ? "" : NOTE_NO, String(q.n), maRow(q.ser, q.hole, `<b style="color:#d4343f">${q.n}</b>`), "", "Les nombres premiers jusqu'à 30 · 2, 3, 5, 7, 11 · 13, 17, 19, 23, 29", true);
    $("game").querySelector("button.next").onclick = () => { maPos++; maAsk(); }; };
  setTimeout(() => { try { inp.focus({preventScroll:true}); } catch(e){} }, 50);
}

/* --- Séance 6 · simplifier une fraction avec les nombres premiers ---
   Jamais les nombres des exercices de la prof ni des exemples du livre. */
const MA_FBAN = [12,27,99,66,63,630,1050,21,49,48,56,180,420,4410,840,360,306,510,726,660,900,330,280,1225,1392,504,273,1638,42,84,16,28, ...MA_BAN];
const maGcd = (a, b) => b ? maGcd(b, a % b) : a;
function maMakeFracs(){
  const q = [], seen = new Set();
  while (q.length < 10) {
    const p = maRnd(1, 13), d = maRnd(2, 15); if (p === d || maGcd(p, d) !== 1) continue;
    const k = maPick([2,3,5,6,7,10,14,15,21]), a = p * k, b = d * k;
    if (a > 200 || b > 200 || a < 4 || MA_FBAN.includes(a) || MA_FBAN.includes(b) || seen.has(a + "/" + b)) continue;
    seen.add(a + "/" + b);
    const f = maSmall(k), half = k === f ? [p * 2, d * 2] : [p * f, d * f];
    const opts = [[p, d], half]; if (p !== 1) opts.push([d, p]); else opts.push([p * 3, d * 3]);
    const keys = new Set(opts.map(o => o.join("/"))); if (keys.size < 3) continue;
    q.push({t:"fr", a, b, p, d, s:5, lbl:a + "/" + b, opts:shuffle(opts)});
  }
  return q;
}
function maStrike(fa, fb){
  const B = fb.slice(), A = [];
  fa.forEach(x => { const j = B.indexOf(x); if (j >= 0 && typeof B[j] === "number") { B[j] = `<s>${x}</s>`; A.push(`<s>${x}</s>`); } else A.push(String(x)); });
  return [A.join(" × "), B.join(" × ")];
}
function maAskFrac(q){
  const fa = maFactors(q.a), fb = maFactors(q.b);
  $("game").innerHTML = `<div class="card"><div class="ask">Écris cette fraction sous la forme la plus simple possible.</div>
      <div class="sent" style="font-size:24px">${maFrac(q.a, q.b)}</div>
      <div class="ask" style="font-size:16px;color:#10251a">${q.a} = ${fa.join(" × ")}<br>${q.b} = ${fb.join(" × ")}</div></div>
    ${maBtns(q.opts.map(o => maFrac(o[0], o[1])))}`;
  q.opts.forEach((o, i) => $("ma" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = o[0] === q.p && o[1] === q.d; animate(ok, [-110, 0, 110][i]); maScore(q, ok);
    const [A, B] = maStrike(fa, fb);
    maShow(ok, `${maFrac(q.a, q.b)} = ${maFrac(A, B)} = ${maFrac(q.p, q.d)}`, "On barre les facteurs communs deux par deux.",
      "On décompose en produit de facteurs premiers le numérateur et le dénominateur. On simplifie les facteurs communs au numérateur et au dénominateur deux par deux.");
  });
}

/* --- Séance 7 · reconnaître un tableau de proportionnalité ---
   Jamais les nombres des exercices de la prof ni des exemples du livre. */
const MA_TBAN = [84,92,125,546,598,800,24,7.2,107,18,5.4,80.25,14,12.6,4,6,10,2.2,4.6,1.5,23,36,7.5,45,22,120,40,80,160,240,0.5,1,2,3];
const maNum = n => String(Math.round(n * 100) / 100).replace(".", ",");
function maMakeTabs(){
  const q = [];
  while (q.length < 10) {
    const k = maPick([2,3,4,5,6,1.5,2.5,0.5]), dec = k % 1 !== 0;
    const pool = Array.from({length:24}, (_, i) => i + 7).filter(x => !MA_TBAN.includes(x) && (!dec || x % 2 === 0));
    const top = shuffle(pool).slice(0, 3).sort((x, y) => x - y);
    const bot = top.map(x => Math.round(x * k * 100) / 100);
    const prop = Math.random() < .6;
    if (!prop) { const j = maRnd(0, 2); bot[j] = Math.round(top[j] * (k + 1) * 100) / 100; }
    if (bot.some(x => MA_TBAN.includes(x))) continue;
    const others = shuffle([2,3,4,5,6,1.5,2.5,0.5].filter(x => x !== k)).slice(0, 2);
    q.push({t:"pt", top, bot, k, prop, s:6, lbl:top.join("·") + " / " + bot.map(maNum).join("·"), opts:shuffle([k, ...others])});
  }
  return q;
}
const maTab = q => `<table class="matab" style="width:auto;margin:6px auto 0;font-size:22px;font-weight:700"><tr>${q.top.map(x => `<td style="padding:6px 12px;text-align:center;border-right:1px solid #c9d8c4">${maNum(x)}</td>`).join("")}</tr>
  <tr>${q.bot.map(x => `<td style="padding:6px 12px;text-align:center;border-right:1px solid #c9d8c4">${maNum(x)}</td>`).join("")}</tr></table>`;
const maQuot = q => q.top.map((x, i) => `${maNum(q.bot[i])} ÷ ${maNum(x)} = ${maNum(q.bot[i] / x)}`).join("<br>");
const MA_PT_RULE = "Deux grandeurs sont proportionnelles si l'on obtient les valeurs de l'une en multipliant ou en divisant les valeurs de l'autre par un même nombre non nul, que l'on appelle le coefficient de proportionnalité.";
function maAskTab(q){
  if (!q.sub) {
    $("game").innerHTML = `<div class="card"><div class="ask">Est-ce un tableau de proportionnalité ?</div>${maTab(q)}</div>${maBtns(["OUI", "NON"], true)}`;
    [true, false].forEach((pick, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = pick === q.prop; animate(ok, i ? 110 : -110);
      if (ok && q.prop) { setTimeout(() => { q.sub = 1; maAsk(); }, 650); return; }
      maScore(q, ok);
      maShow(ok, q.prop ? "C'est un tableau de proportionnalité." : "Ce n'est pas un tableau de proportionnalité.",
        maQuot(q) + "<br>" + (q.prop ? `Les quotients sont égaux, donc le coefficient est ${maNum(q.k)}.` : "Un quotient est différent, donc ce n'est pas un tableau de proportionnalité."), MA_PT_RULE);
    });
    return;
  }
  $("game").innerHTML = `<div class="card"><div class="ask">✅ C'est un tableau de proportionnalité.<br>Quel est le coefficient ?</div>${maTab(q)}</div>${maBtns(q.opts.map(o => "× " + maNum(o)))}`;
  q.opts.forEach((o, i) => $("ma" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = o === q.k; animate(ok, [-110, 0, 110][i]); maScore(q, ok);
    maShow(ok, `Le coefficient est ${maNum(q.k)}.`, maQuot(q) + `<br>Les quotients sont égaux, donc on multiplie la ligne du haut par ${maNum(q.k)}.`, MA_PT_RULE);
  });
}

/* --- Séance 8 · calculer une quatrième proportionnelle (produits en croix) ---
   Tableau [[a, b], [c, d]] : a × d = b × c. Une case manque (x).
   Jamais les nombres des exercices de la prof (EM10 du 17 novembre) ni du livre (p. 196-201). */
const MA_QBAN = [84,92,125,546,598,800,24,7.2,107,18,5.4,80.25,14,12.6,4,6,10,2.2,0.55,3.3,5.5,3,4.35,1.45,12,17.4,2.67,1.5,2.94,1.75,
  150,375,56,69,13,134.4,165.6,300,2.4,4.2,500,7,1250,35,50,120,700,45,22,165,16,40,80,160,240,29,9.95,60,96,5,8];
const MA_QT = [
  {r1:"Nombre de maillots", r2:"Prix (en €)", s:"Le prix est proportionnel au nombre de maillots.", n:[2,20], k:[15,18,25,32]},
  {r1:"Nombre de ballons", r2:"Prix (en €)", s:"Le prix est proportionnel au nombre de ballons.", n:[2,20], k:[9,11,14,17]},
  {r1:"Nombre de places", r2:"Prix (en €)", s:"Le prix est proportionnel au nombre de places au stade.", n:[2,15], k:[15,19,21,26]},
  {r1:"Nombre de joueurs", r2:"Bouteilles d'eau", s:"Le nombre de bouteilles d'eau est proportionnel au nombre de joueurs.", n:[9,30], k:[2,3]},
  {r1:"Nombre de personnes", r2:"Pâtes (en g)", s:"La quantité de pâtes est proportionnelle au nombre de personnes.", n:[2,11], k:[90,110,125]},
  {r1:"Nombre de paquets", r2:"Nombre de cartes", s:"Le nombre de cartes est proportionnel au nombre de paquets.", n:[2,20], k:[6,9,11]}
];
const maClean = v => Math.abs(v * 100 - Math.round(v * 100)) < 1e-9;
/* Pour chaque case qui manque : la case en diagonale (partenaire), les 2 autres cases, et 2 calculs qui ne correspondent pas */
const MA_QPOS = {d:{p:"a", m:["b","c"], alt:[["a","c","b"],["a","b","c"]]}, b:{p:"c", m:["a","d"], alt:[["c","d","a"],["a","c","d"]]},
                 c:{p:"b", m:["a","d"], alt:[["a","b","d"],["b","d","a"]]}, a:{p:"d", m:["b","c"], alt:[["b","d","c"],["c","d","b"]]}};
function maMakeQP(){
  const q = [], seen = new Set();
  let tries = 0;
  while (q.length < 10 && tries++ < 5000) {
    const T = MA_QT[q.length % MA_QT.length], k = maPick(T.k);
    /* 1re ligne = la 1re grandeur (a, b) · 2e ligne = la 2e grandeur (c = a × k, d = b × k) */
    const a = maRnd(T.n[0], T.n[1]), b = maRnd(T.n[0], T.n[1]);
    if (a === b) continue;
    const V = {a, b, c:a * k, d:b * k};
    if (Object.values(V).some(v => MA_QBAN.includes(v))) continue;
    if (new Set(Object.values(V)).size < 4) continue;
    const hole = maPick(["d","d","d","b","b","c","a"]), P = MA_QPOS[hole];
    const ans = V[hole], txt = (x, y, z) => `${maNum(V[x])} × ${maNum(V[y])} ÷ ${maNum(V[z])}`;
    const good = txt(P.m[0], P.m[1], P.p);
    const alts = P.alt.map(([x, y, z]) => ({t:txt(x, y, z), v:V[x] * V[y] / V[z]}));
    if (alts.some(o => Math.abs(o.v - ans) < 1e-9) || new Set([good, ...alts.map(o => o.t)]).size < 3) continue;
    let res = alts.map(o => o.v).filter(v => maClean(v) && v > 0 && Math.abs(v - ans) > 1e-9);
    [ans + k, ans * 2, ans - k].forEach(v => { if (res.length < 2 && v > 0 && !res.some(r => Math.abs(r - v) < 1e-9) && Math.abs(v - ans) > 1e-9) res.push(v); });
    res = [...new Set(res.map(v => Math.round(v * 100) / 100))].filter(v => v !== ans).slice(0, 2);
    if (res.length < 2) continue;
    const key = T.r1 + hole + a + "/" + b; if (seen.has(key)) continue; seen.add(key);
    q.push({t:"qp", s:7, T, V, hole, P, ans, good, calcs:shuffle([good, ...alts.map(o => o.t)]), vals:shuffle([ans, ...res]),
      lbl:`${T.r1} ${hole === "a" ? "x" : maNum(V.a)}, ${hole === "b" ? "x" : maNum(V.b)} · ${T.r2} ${hole === "c" ? "x" : maNum(V.c)}, ${hole === "d" ? "x" : maNum(V.d)}`});
  }
  return q;
}
const maQTab = (q, show) => { const cell = h => `<td style="text-align:center;padding:${show ? "2px 10px" : "6px 10px"};border-left:1px solid #c9d8c4;font-size:${show ? 18 : 21}px;font-weight:700${h === q.hole ? ";color:#d4343f" : ""}">${h === q.hole ? (show ? maNum(q.ans) : "x") : maNum(q.V[h])}</td>`;
  return `<table class="matab" style="width:auto;margin:6px auto 0"><tr><td style="white-space:normal;max-width:9em;font-size:14px">${q.T.r1}</td>${cell("a")}${cell("b")}</tr>
    <tr><td style="white-space:normal;max-width:9em;font-size:14px">${q.T.r2}</td>${cell("c")}${cell("d")}</tr></table>`; };
const MA_QP_RULE = "Dans un tableau de proportionnalité, les produits en croix sont égaux (a × d = b × c).";
function maQPFix(q){
  const P = q.P;
  return `<div style="margin-top:4px">Les produits en croix sont égaux, donc <span style="white-space:nowrap">${maNum(q.V[P.p])} × x = ${maNum(q.V[P.m[0]])} × ${maNum(q.V[P.m[1]])}.</span><br><span style="white-space:nowrap">x = ${q.good} = <b>${maNum(q.ans)}</b></span></div>`;
}
function maAskQP(q){
  if (!q.sub) {
    $("game").innerHTML = `<div class="card"><div class="ask">${q.T.s}</div>${maQTab(q, false)}
      <div class="sent" style="font-size:19px;margin-top:6px">Quel calcul fait-on pour trouver x ?</div></div>${maBtns(q.calcs)}`;
    q.calcs.forEach((o, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = o === q.good; animate(ok, [-110, 0, 110][i]);
      if (ok) { setTimeout(() => { q.sub = 1; maAsk(); }, 650); return; }
      maScore(q, false);
      maShow(false, `x = ${q.good}`, maQTab(q, true) + maQPFix(q), MA_QP_RULE);
    });
    return;
  }
  $("game").innerHTML = `<div class="card"><div class="ask">✅ Bon calcul !<br>Quel est le résultat ?</div>${maQTab(q, false)}
    <div class="sent" style="font-size:21px;margin-top:6px">x = ${q.good}</div></div>${maBtns(q.vals.map(maNum))}`;
  q.vals.forEach((v, i) => $("ma" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = v === q.ans; animate(ok, [-110, 0, 110][i]); maScore(q, ok);
    maShow(ok, `x = ${maNum(q.ans)}`, maQTab(q, true) + maQPFix(q), MA_QP_RULE);
  });
}


/* --- Séance 9 · reconnaître graphiquement la proportionnalité ---
   10 graphiques par match · environ 4 « alignés avec l'origine », 3 « alignés mais pas avec l'origine », 3 « pas alignés ».
   Les graphiques de la prof et du livre ne sont jamais repris (ils sont fabriqués au hasard). */
const MA_GR_R = {
  ok:"Les points sont alignés avec l'origine du repère.",
  lin:"Les points sont alignés, mais pas avec l'origine du repère.",
  cur:"Les points ne sont pas alignés."
};
const MA_GR_ANS = {
  ok:"OUI, car les points sont alignés avec l'origine du repère.",
  lin:"NON, car les points sont alignés, mais pas avec l'origine du repère.",
  cur:"NON, car les points ne sont pas alignés."
};
const MA_GR_RULE = "Points alignés avec l'origine du repère, donc situation de proportionnalité.";
const MA_GR_LBL = {ok:"alignés avec l'origine", lin:"alignés, pas avec l'origine", cur:"pas alignés"};
function maMakeGraph(type){
  const xs3 = () => { const a = shuffle([1,2,3,4,5,6,7,8,9]).slice(0, maPick([3,3,4])).sort((x, y) => x - y); return a; };
  for (let n = 0; n < 500; n++) {
    const xs = xs3(), xm = xs[xs.length - 1];
    let f;
    if (type === "ok") { const k = maPick([.5,.6,.75,.8,1,1.2,1.25,1.5,2]); f = x => k * x; }
    else if (type === "lin") {
      const b = maPick([1.5,2,2.5,3,4,-2,-3]), k = maPick([.4,.5,.6,.75,.8,1,1.2]);
      f = x => k * x + b;
    } else {
      const c = maRnd(0, 3);
      if (c === 0) { const a = maPick([.1,.12,.15]); f = x => a * x * x; }                  /* courbe qui part de l'origine */
      else if (c === 1) { const m = maPick([5,6,7]); f = x => Math.max(0, 9 - .35 * (x - m) * (x - m)); }   /* bosse */
      else if (c === 2) { const s = maPick([3,3.5,4]); f = x => s * Math.sqrt(x); }          /* courbe qui part de l'origine */
      else { const m = maPick([4,5]); f = x => 1 + .3 * (x - m) * (x - m); }                 /* creux */
    }
    const ys = xs.map(f);
    if (ys.some(y => y < .4 || y > 10)) continue;
    /* pour « pas alignés » : les points doivent être nettement hors d'une même droite */
    if (type === "cur") {
      const [x1, x2] = [xs[0], xm], [y1, y2] = [f(x1), f(x2)];
      const dev = Math.max(...xs.map(x => Math.abs(f(x) - (y1 + (y2 - y1) * (x - x1) / (x2 - x1)))));
      if (dev < 1.2) continue;
    }
    /* pour « alignés mais pas avec l'origine » : la droite passe loin du point 0 */
    if (type === "lin" && Math.abs(f(0)) < 1.4) continue;
    return {t:"gr", type, fn:f, xs, s:8, lbl:MA_GR_LBL[type]};
  }
  return maMakeGraph(type);
}
function maMakeGraphs(){ return shuffle(["ok","ok","ok","ok","lin","lin","lin","cur","cur","cur"].map(maMakeGraph)); }
function maAskGraph(q){
  if (!q.sub) {
    $("game").innerHTML = `<div class="card"><div class="ask">Ce graphique représente-t-il une situation de proportionnalité ?</div>${maGraphSVG(q, 140)}</div>${maBtns(["OUI", "NON"], true)}`;
    [true, false].forEach((pick, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = pick === (q.type === "ok"); animate(ok, i ? 110 : -110);
      if (ok) { setTimeout(() => { q.sub = 1; maAsk(); }, 650); return; }
      maScore(q, false);
      maShow(false, MA_GR_ANS[q.type], maGraphSVG(q, 100), MA_GR_RULE);
    });
    return;
  }
  const opts = q.opts || (q.opts = shuffle(["ok", "lin", "cur"]));
  $("game").innerHTML = `<div class="card"><div class="ask">✅ ${q.type === "ok" ? "OUI" : "NON"}. Pourquoi ?</div>${maGraphSVG(q, 100)}</div>
    <div class="choices">${opts.map((o, i) => `<button class="choice sentc" id="ma${i}" type="button" style="min-height:48px;padding:6px 10px;font-size:17px">${MA_GR_R[o]}</button>`).join("")}</div>`;
  opts.forEach((o, i) => $("ma" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = o === q.type; animate(ok, [-110, 0, 110][i]); maScore(q, ok);
    maShow(ok, MA_GR_ANS[q.type], maGraphSVG(q, 100), MA_GR_RULE);
  });
}

/* --- Séance 10 · calculer une vitesse moyenne ou une durée ---
   v = d ÷ t · t = d ÷ v. Unités sans conversion (m et s, ou km et h).
   Jamais les nombres de la prof (ex. 42, 43, 66, 69, 14) ni du livre (p. 197-199), ni ceux de l'exemple de la notion. */
const MA_VBAN = [9.2,230,25,200,102,1.96,9600,12,29,0.5,500,60,20,4,90,15,6,70,210,14,147,126,189,168,18,16,19.5,32.5,26,13,6.5,8,5,32,240,40,80,120,160];
const MA_VT = [
  {u:"m", tu:"s", vu:"m/s", d:[30,150], v:[3,9], txtV:(d, t) => `Un joueur court ${d} m en ${t} s.`, txtT:(d, v) => `Un joueur court à ${v} m/s. Il doit parcourir ${d} m.`, who:"le joueur", verbT:"met-il"},
  {u:"m", tu:"s", vu:"m/s", d:[33,99], v:[11,33], txtV:(d, t) => `Le ballon parcourt ${d} m en ${t} s.`, txtT:(d, v) => `Le ballon va à ${v} m/s. Il doit parcourir ${d} m.`, who:"le ballon", verbT:"met-il"},
  {u:"km", tu:"h", vu:"km/h", d:[100,450], v:[50,90], txtV:(d, t) => `Le bus de l'équipe roule ${d} km en ${t} h.`, txtT:(d, v) => `Le bus de l'équipe roule à ${v} km/h. Il doit faire ${d} km.`, who:"le bus", verbT:"met-il"},
  {u:"km", tu:"h", vu:"km/h", d:[21,63], v:[7,21], txtV:(d, t) => `Un cycliste du club roule ${d} km en ${t} h.`, txtT:(d, v) => `Un cycliste du club roule à ${v} km/h. Il doit faire ${d} km.`, who:"le cycliste", verbT:"met-il"}
];
function maMakeVT(){
  const q = [], seen = new Set();
  let tries = 0;
  while (q.length < 10 && tries++ < 5000) {
    const T = MA_VT[q.length % MA_VT.length], want = q.length % 2 ? "t" : "v";
    const v = maRnd(T.v[0], T.v[1]), t = maRnd(2, T.u === "m" ? 25 : 5), d = v * t;
    if (d < T.d[0] || d > T.d[1] || t === v) continue;
    if ([v, t, d].some(x => MA_VBAN.includes(x))) continue;
    const key = T.u + want + d + "/" + t; if (seen.has(key)) continue; seen.add(key);
    const ans = want === "v" ? v : t, other = want === "v" ? t : v;
    const good = `${d} ÷ ${other}`, calcs = shuffle([good, `${other} ÷ ${d}`, `${d} × ${other}`]);
    const unit = want === "v" ? T.vu : T.tu;
    let res = [d * other, ans + (ans > 3 ? maPick([-2, 2, 3]) : 2), ans * 2].filter(x => x > 0 && x !== ans);
    res = [...new Set(res)].slice(0, 2);
    if (res.length < 2) continue;
    q.push({t:"vt", s:9, T, want, d, v, tt:t, ans, unit, good, calcs, vals:shuffle([ans, ...res]),
      txt: want === "v" ? T.txtV(d, t) : T.txtT(d, v),
      quest: want === "v" ? `Quelle est la vitesse moyenne de ${T.who} ?` : `Combien de temps ${T.verbT} ?`,
      lbl: want === "v" ? `vitesse · ${d} ${T.u} en ${t} ${T.tu}` : `durée · ${d} ${T.u} à ${v} ${T.vu}`});
  }
  return q;
}
const MA_VT_RULE = "vitesse = distance ÷ temps · v = d ÷ t · t = d ÷ v";
function maVTFix(q){
  return q.want === "v" ? `v = d ÷ t = ${q.d} ÷ ${q.tt} = ${q.ans}, donc la vitesse moyenne est de ${q.ans} ${q.unit}.`
    : `t = d ÷ v = ${q.d} ÷ ${q.v} = ${q.ans}, donc ${q.T.who} met ${q.ans} ${q.unit}.`;
}
function maAskVT(q){
  const card = extra => `<div class="card"><div class="sent" style="font-size:17px;line-height:1.25">${q.txt}<br>${q.quest}</div>${extra}</div>`;
  if (!q.sub) {
    $("game").innerHTML = `${card(`<div class="ask" style="margin-top:6px">Que cherche-t-on ?</div>`)}${maBtns(["LA VITESSE", "LA DURÉE"], true)}`;
    ["v", "t"].forEach((w, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = w === q.want; animate(ok, i ? 110 : -110);
      if (ok) { setTimeout(() => { q.sub = 1; maAsk(); }, 650); return; }
      maScore(q, false);
      maShow(false, q.want === "v" ? "On cherche la vitesse." : "On cherche la durée.", maVTFix(q), MA_VT_RULE);
    });
    return;
  }
  if (q.sub === 1) {
    $("game").innerHTML = `${card(`<div class="ask" style="margin-top:2px">✅ On cherche ${q.want === "v" ? "la vitesse" : "la durée"}.<br>Quel calcul fait-on ?</div>`)}${maBtns(q.calcs)}`;
    q.calcs.forEach((o, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = o === q.good; animate(ok, [-110, 0, 110][i]);
      if (ok) { setTimeout(() => { q.sub = 2; maAsk(); }, 650); return; }
      maScore(q, false);
      maShow(false, `${q.want === "v" ? "v = d ÷ t" : "t = d ÷ v"} = ${q.good}`, maVTFix(q), MA_VT_RULE);
    });
    return;
  }
  $("game").innerHTML = `${card(`<div class="ask" style="margin-top:2px">✅ Bon calcul !<br>Quel est le résultat ?</div><div class="sent" style="font-size:21px">${q.want} = ${q.good}</div>`)}${maBtns(q.vals.map(x => x + " " + q.unit))}`;
  q.vals.forEach((x, i) => $("ma" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = x === q.ans; animate(ok, [-110, 0, 110][i]); maScore(q, ok);
    maShow(ok, `${q.want} = ${q.ans} ${q.unit}`, maVTFix(q), MA_VT_RULE);
  });
}

/* Grands nombres écrits avec une espace : 152 000 */
const maBig = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/* --- Séance 11 · convertir une vitesse de km/h en m/s (validée le 20 novembre 2026) ---
   La méthode de la prof (EM10 du 20 novembre) : la distance en m (× 1 000), la durée en s (× 3 600), puis v = d ÷ t.
   Vitesses choisies pour tomber juste en m/s. Durées 1, 3 ou 5 h.
   Jamais les nombres de la prof (152 km en 2 h, ex. 69 · 9 600 km en 12 h) ni du livre (p. 199), ni ceux de l'exemple de la notion (432 km en 6 h). */
const MA_CBAN = [152,2,76,152000,7200,21,9600,12,800,9600000,720,43200,222.2,4,20,29,500,0.5,60,432,72,6,21600,432000];
const MA_CV = [
  {who:"le bus de l'équipe", txt:(d, t) => `Le bus de l'équipe roule ${d} km en ${t} h.`, v:[15,25,30], t:[1,3,5]},
  {who:"le supporter à vélo", txt:(d, t) => `Un supporter roule à vélo ${d} km en ${t} h.`, v:[5,10], t:[1,3,5]},
  {who:"le train des supporters", txt:(d, t) => `Le train des supporters roule ${d} km en ${t} h.`, v:[30,40,50], t:[1,3]},
  {who:"la voiture du coach", txt:(d, t) => `La voiture du coach roule ${d} km en ${t} h.`, v:[15,25,30], t:[1,3]}
];
function maMakeCV(){
  const q = [], seen = new Set();
  let tries = 0;
  while (q.length < 10 && tries++ < 5000) {
    const T = MA_CV[q.length % MA_CV.length], vms = maPick(T.v), t = maPick(T.t);
    const kmh = vms * 36 / 10, d = kmh * t, dm = d * 1000, ts = t * 3600;
    if (!Number.isInteger(kmh)) continue;
    if ([vms, t, kmh, d, dm, ts].some(x => MA_CBAN.includes(x))) continue;
    if (seen.has(d + "/" + t)) continue; seen.add(d + "/" + t);
    const good = `${maBig(dm)} ÷ ${maBig(ts)}`;
    const mOpts = shuffle([dm, d * 100, d * 10]), sOpts = shuffle([ts, t * 60, t * 100]);
    const calcs = shuffle([good, `${maBig(ts)} ÷ ${maBig(dm)}`, `${maBig(dm)} × ${maBig(ts)}`]);
    const vals = shuffle([...new Set([vms, kmh, vms * 10])]);
    if (vals.length < 3 || new Set(sOpts).size < 3) continue;
    q.push({t:"cv", s:10, T, d, tt:t, dm, ts, vms, kmh, good, mOpts, sOpts, calcs, vals,
      lbl:`${d} km en ${t} h`});
  }
  return q;
}
const MA_CV_RULE = "1 km = 1 000 m · 1 h = 3 600 s · v = d ÷ t, avec d en m et t en s";
function maCVFix(q){
  return `${q.d} km = ${q.d} × 1 000 m = ${maBig(q.dm)} m<br>${q.tt} h = ${q.tt} × 3 600 s = ${maBig(q.ts)} s<br>v = ${maBig(q.dm)} ÷ ${maBig(q.ts)} = ${q.vms}, donc ${q.vms} m/s.<br>`
    + `La vitesse moyenne est donc de ${q.kmh} km/h, soit ${q.vms} m/s.`;
}
function maAskCV(q){
  const card = extra => `<div class="card"><div class="sent" style="font-size:17px;line-height:1.25">${q.T.txt(q.d, q.tt)}<br>Quelle est sa vitesse moyenne en m/s ?</div>${extra}</div>`;
  const wrong = () => { maScore(q, false); maShow(false, `v = ${q.vms} m/s`, maCVFix(q), MA_CV_RULE); };
  if (!q.sub) {
    $("game").innerHTML = `${card(`<div class="ask" style="margin-top:6px">1. La distance en mètres</div><div class="sent" style="font-size:21px">${q.d} km = ? m</div>`)}${maBtns(q.mOpts.map(x => maBig(x) + " m"))}`;
    q.mOpts.forEach((x, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = x === q.dm; animate(ok, [-110, 0, 110][i]);
      if (ok) { setTimeout(() => { q.sub = 1; maAsk(); }, 650); return; }
      wrong();
    });
    return;
  }
  if (q.sub === 1) {
    $("game").innerHTML = `${card(`<div class="ask" style="margin-top:2px">✅ ${q.d} km = ${maBig(q.dm)} m<br>2. La durée en secondes</div><div class="sent" style="font-size:21px">${q.tt} h = ? s</div>`)}${maBtns(q.sOpts.map(x => maBig(x) + " s"))}`;
    q.sOpts.forEach((x, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = x === q.ts; animate(ok, [-110, 0, 110][i]);
      if (ok) { setTimeout(() => { q.sub = 2; maAsk(); }, 650); return; }
      wrong();
    });
    return;
  }
  if (q.sub === 2) {
    $("game").innerHTML = `${card(`<div class="ask" style="margin-top:2px">✅ ${maBig(q.dm)} m · ${maBig(q.ts)} s<br>3. Quel calcul fait-on ?</div>`)}${maBtns(q.calcs)}`;
    q.calcs.forEach((o, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = o === q.good; animate(ok, [-110, 0, 110][i]);
      if (ok) { setTimeout(() => { q.sub = 3; maAsk(); }, 650); return; }
      wrong();
    });
    return;
  }
  $("game").innerHTML = `${card(`<div class="ask" style="margin-top:2px">✅ Bon calcul !<br>4. Quel est le résultat ?</div><div class="sent" style="font-size:21px">v = ${q.good}</div>`)}${maBtns(q.vals.map(x => x + " m/s"))}`;
  q.vals.forEach((x, i) => $("ma" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = x === q.vms; animate(ok, [-110, 0, 110][i]); maScore(q, ok);
    maShow(ok, `v = ${q.vms} m/s`, maCVFix(q), MA_CV_RULE);
  });
}

/* --- Séance 12 · calculer une densité de population (validée le 20 novembre 2026) ---
   densité = nombre d'habitants ÷ superficie, en hab/km² (phrase de la prof, ex. 68 corrigé le 20 novembre).
   Jamais les nombres de la prof (65 000 000, 544 000, 119, 860 000, 2 500, 344) ni ceux de l'exemple de la notion (42 000, 70, 600). */
const MA_DBAN = [65000000,544000,119,860000,2500,344,42000,70,600];
const MA_DN = [
  {who:"Un village", s:[6,30], k:[20,140], step:5},
  {who:"La ville du club", s:[20,90], k:[300,2500], step:50},
  {who:"Une île", s:[40,400], k:[30,300], step:10},
  {who:"Une commune", s:[8,60], k:[60,900], step:10}
];
function maMakeDN(){
  const q = [], seen = new Set();
  let tries = 0;
  while (q.length < 10 && tries++ < 5000) {
    const T = MA_DN[q.length % MA_DN.length], S = maRnd(T.s[0], T.s[1]);
    const dens = T.step * maRnd(Math.ceil(T.k[0] / T.step), Math.floor(T.k[1] / T.step)), hab = S * dens;
    if ([S, dens, hab].some(x => MA_DBAN.includes(x)) || S === dens) continue;
    if (seen.has(hab + "/" + S)) continue; seen.add(hab + "/" + S);
    const good = `${maBig(hab)} ÷ ${S}`, calcs = shuffle([good, `${S} ÷ ${maBig(hab)}`, `${maBig(hab)} × ${S}`]);
    const vals = shuffle([...new Set([dens, dens * 10, dens + T.step * 2])]);
    if (vals.length < 3) continue;
    q.push({t:"dn", s:11, T, S, hab, dens, good, calcs, vals, lbl:`${maBig(hab)} habitants pour ${S} km²`});
  }
  return q;
}
const MA_DN_RULE = "La densité de population est une grandeur quotient · densité = nombre d'habitants ÷ superficie, en hab/km²";
const maDNFix = q => `densité = ${maBig(q.hab)} ÷ ${q.S} = ${maBig(q.dens)}, donc la densité de population est de ${maBig(q.dens)} hab/km².`;
function maAskDN(q){
  const card = extra => `<div class="card"><div class="sent" style="font-size:17px;line-height:1.25">${q.T.who} a ${maBig(q.hab)} habitants pour une superficie de ${q.S} km².<br>Quelle est sa densité de population ?</div>${extra}</div>`;
  if (!q.sub) {
    $("game").innerHTML = `${card(`<div class="ask" style="margin-top:6px">Quel calcul fait-on ?</div>`)}${maBtns(q.calcs)}`;
    q.calcs.forEach((o, i) => $("ma" + i).onclick = () => {
      if (locked) return; locked = true;
      const ok = o === q.good; animate(ok, [-110, 0, 110][i]);
      if (ok) { setTimeout(() => { q.sub = 1; maAsk(); }, 650); return; }
      maScore(q, false);
      maShow(false, `densité = ${q.good}`, maDNFix(q), MA_DN_RULE);
    });
    return;
  }
  $("game").innerHTML = `${card(`<div class="ask" style="margin-top:2px">✅ Bon calcul !<br>Quel est le résultat ?</div><div class="sent" style="font-size:21px">densité = ${q.good}</div>`)}${maBtns(q.vals.map(x => maBig(x) + " hab/km²"))}`;
  q.vals.forEach((x, i) => $("ma" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = x === q.dens; animate(ok, [-110, 0, 110][i]); maScore(q, ok);
    maShow(ok, `densité = ${maBig(q.dens)} hab/km²`, maDNFix(q), MA_DN_RULE);
  });
}

/* Règle du 19 novembre : les matchs de maths apparaissent aussi dans « Dernières séances » du bilan */
function maLog(done){
  const o = sGet(); o.log = o.log || [];
  const lab = "Maths · " + (MA_STEPS[maS].rev ? "révision" : "séance " + (maS + 1));
  if (!done) o.log.push({n:seanceNo, cat:lab, d:new Date().toISOString(), fin:false});
  else for (let i = o.log.length - 1; i >= 0; i--) if (o.log[i].cat === lab) { o.log[i].fin = true; break; }
  o.log = o.log.slice(-80); sSet(o);
}
function maEnd(){
  maCntAdd("m", maS); addMatch(); maLog(true);
  let lockMsg = "";
  if (MA_STEPS[maS].lock && maS !== MA_FREE) {
    const o = maCntGet(), N = maNeed(maS), good = maFirst.tot >= N.tot && maFirst.ok >= N.ok, was = !!o.pass[maS];
    o.streak[maS] = good ? (o.streak[maS] || 0) + 1 : 0;
    if (o.streak[maS] >= 2) o.pass[maS] = true;
    maCntSet(o);
    const nx = MA_STEPS[maS + 1];
    lockMsg = o.pass[maS] && !was ? `<div class="rtag">🎉 Séance réussie !${nx ? " La séance " + (maS + 2) + " est ouverte." : ""}</div>`
      : o.pass[maS] ? "" : good ? `<p class="stats">✅ Match réussi · encore 1 match à au moins ${N.ok} sur ${N.tot} pour réussir la séance</p>`
      : `<p class="stats">Pour réussir la séance · ${maNeedTxt(maS)}</p>`;
  }
  resetScene(); $("track").innerHTML = "";
  $("banner").textContent = "FIN DU MATCH"; $("banner").style.color = "var(--gold)"; $("banner").classList.add("show");
  $("game").innerHTML = `<div class="end"><h2>Match terminé !</h2>${lockMsg}${statsLine()}
      <button class="next" id="maag" type="button">⚽ MATCH SUIVANT</button>
      <button class="dir" id="mabk" type="button" style="color:var(--ink);background:#fff;border-color:var(--ink)">➗ Retour à la séance</button></div>`;
  $("maag").onclick = () => maMatch(maS); $("mabk").onclick = () => maSeance(maS);
}
function maBilan(lines){
  const A = maCntGet(), K = D("maCnt", A);
  const act = i => K.v[i] || K.n[i] || K.t[i] || K.m[i] || K.tot[i];
  if (!MA_STEPS.some((x, i) => act(i))) return;
  const fd = d => d ? " (dernier : " + fday(d) + ")" : "";
  lines.push("", "• MATHS");
  MA_STEPS.forEach((S, i) => {
    if (!act(i)) return;
    lines.push("   " + (S.rev ? "Révision" : "Séance " + (i+1) + " · " + S.title) + (S.rev ? "" : (S.yt ? " · vidéo " + (A.v[i] ? "vue" : "pas vue") : "") + " · notion " + (A.n[i] ? "lue" : "pas lue")) + (i === MA_FREE ? " · séance libre" : A.pass[i] ? " · ✅ réussie" : " · pas encore réussie"));
    if (i === 0 && K.t[0]) lines.push("     🧮 cribles terminés : " + K.t[0] + fd(A.lt[0]));
    lines.push("     ⚽ matchs terminés : " + (K.m[i] || 0) + fd(A.lm[i]) + " · réponses justes : " + (K.ok[i] || 0) + " sur " + (K.tot[i] || 0));
    const nm = newMiss(K.missN[i]); if (nm.length) lines.push("     Nombres ratés : " + nm.join(i <= 5 ? ", " : " · "));
  });
}

