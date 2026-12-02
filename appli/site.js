/* ===== Le site de Basile (samedi 28 novembre 2026) =====
   1) Les résultats partent en ligne dans le Google Sheets de Margaux à la fin de chaque match ou entraînement.
   2) clever / smart retiré du suivi (Basile les connaît ; une seule traduction suffit).
   3) Ouverture directe d'une matière depuis le site : ?mat=en | es | fr | ma | pc  (et &s=N pour une séance de maths ou une étape de physique-chimie). */
const URL_ENVOI = "https://script.google.com/macros/s/AKfycbz9nVtCmaDN5avXr-SgQ2ooWubhc2b168WYGAssDep-M5V9yKDO25zY7Om34aszf9eL1Q/exec";
const MAT_NOM = {en:"Anglais", es:"Espagnol", fr:"Français", ma:"Maths", pc:"Physique-chimie"};
function siteJour(){ const s = new Date().toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long", year:"numeric"}); return s; }
function siteEnvoyer(rows){
  try {
    let f = document.getElementById("sinkSite");
    if (!f) { f = document.createElement("iframe"); f.name = "sinkSite"; f.id = "sinkSite"; f.style.display = "none"; document.body.appendChild(f); }
    const fo = document.createElement("form"); fo.method = "POST"; fo.target = "sinkSite"; fo.action = URL_ENVOI; fo.enctype = "text/plain";
    const json = JSON.stringify({rows}), i = document.createElement("input");
    i.name = json.slice(0, -3) + ',"x":"'; i.value = '"}]}';
    fo.appendChild(i); document.body.appendChild(fo); fo.submit(); fo.remove();
  } catch(e){}
}
function siteResultat(matiere, quoi, ok, tot, rates){
  const txt = quoi + " · " + ok + " sur " + tot + " du premier coup" + (rates && rates.length ? " · ratés : " + [...new Set(rates)].slice(0, 8).join(" ; ") : " · aucun raté");
  siteEnvoyer([{jour: siteJour(), type: "Entraînement", matiere, reponse: txt}]);
}
const sitePlain = h => String(h).replace(/<sub>(\d+)<\/sub>/g, "$1").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/* Matchs des thèmes (anglais, espagnol, physique-chimie) */
const _siteFinish = finish;
finish = function(){
  try {
    const C = CATS[cat], m = C.pc ? "Physique-chimie" : C.lang === "es" ? "Espagnol" : "Anglais";
    siteResultat(m, "Match · " + sitePlain(C.label), mFirst.ok, mFirst.tot, missed.map(w => sitePlain(nice(cat, itemKey(w)))));
  } catch(e){}
  return _siteFinish.apply(this, arguments);
};
/* Maths */
const _siteMaEnd = maEnd;
maEnd = function(){
  try { const S = MA_STEPS[maS];
    siteResultat("Maths", "Match · " + (S.rev ? "révision" : "séance " + (maS + 1) + " · " + S.title), maFirst.ok, maFirst.tot, maQ.filter(q => q.retry).map(q => sitePlain(q.lbl || String(q.n)))); } catch(e){}
  return _siteMaEnd.apply(this, arguments);
};
/* Français */
const _siteFaEnd = faEnd;
faEnd = function(){
  try { const S = FLS().steps[faS], bad = faQ.filter(x => x.again), tot = faQ.length - bad.length;
    siteResultat("Français", "Match · " + FLS().title.toLowerCase() + " · " + (S.rev ? "révision" : S.title), tot - bad.length, tot, bad.map(x => sitePlain(String(x.w.q).replace(/<b>(.+?)<\/b>/, "[$1]")))); } catch(e){}
  return _siteFaEnd.apply(this, arguments);
};
/* Physique-chimie · spécial DS */
const _siteDsEnd = dsEnd;
dsEnd = function(){
  try { const bad = dsQ.filter(x => x.again), tot = dsQ.length - bad.length;
    siteResultat("Physique-chimie", "Match · spécial DS", tot - bad.length, tot, bad.map(x => sitePlain(x.w.ask + " " + x.w.a))); } catch(e){}
  return _siteDsEnd.apply(this, arguments);
};
/* Physique-chimie · entraînement (cartes) terminé */
const _sitePcCntAdd = pcCntAdd;
pcCntAdd = function(kind, st){
  if (kind === "t") try { siteEnvoyer([{jour: siteJour(), type: "Entraînement", matiere: "Physique-chimie", reponse: "Cartes · étape " + (st + 1) + " · " + PC_STEPS[Math.min(st, PC_STEPS.length - 1)].title + " · terminées"}]); } catch(e){}
  return _sitePcCntAdd.apply(this, arguments);
};

/* clever / smart : retiré du suivi (une seule fois) */
(function(){ try {
  if (localStorage.getItem("mig28") ) return;
  const o = JSON.parse(localStorage.getItem("suivi") || "{}");
  if (o.items && o.items.vocab) { delete o.items.vocab["clever / smart"]; localStorage.setItem("suivi", JSON.stringify(o)); }
  const S = JSON.parse(localStorage.getItem("srs") || "{}");
  Object.keys(S).forEach(k => { if (k.startsWith("vocab|clever / smart|")) S[k] = {b:4, due: today() + 14, last: today()}; });
  localStorage.setItem("srs", JSON.stringify(S));
  localStorage.setItem("mig28", "1");
} catch(e){} })();

/* Ouverture directe d'une matière */
function siteOuvrir(){
  const q = new URLSearchParams(location.search), m = q.get("mat"), s = q.get("s");
  if (!m || !SUBJECTS[m]) return false;
  subject = m;
  try { unlockVoice(); unlockBeep(); } catch(e){}
  if (m === "ma") { if (s !== null && MA_STEPS[+s]) maSeance(+s); else maHome(); return true; }
  if (m === "pc") { if (s !== null && PC_STEPS[+s]) { pcSel = +s; pcVideo(+s); } else pcHome(); return true; }
  if (m === "fr") { faHome(); return true; }
  pickTheme(); newMatch(); return true;
}

/* ===== Chaque entraînement compte (dimanche 29 novembre 2026) =====
   Une ligne au début de chaque match ou entraînement, une à la fin, et une s'il quitte avant la fin. */
let siteEnCours = null;
function siteBeacon(rows){
  try { if (navigator.sendBeacon && navigator.sendBeacon(URL_ENVOI, new Blob([JSON.stringify({rows})], {type:"text/plain"}))) return; } catch(e){}
  siteEnvoyer(rows);
}
function siteDebut(matiere, quoi){
  siteEnCours = {matiere, quoi, t: Date.now()};
  siteBeacon([{jour: siteJour(), type: "Début", matiere, reponse: quoi}]);
}
function siteFin(){ siteEnCours = null; }
function siteQuitte(){
  if (!siteEnCours) return;
  const min = Math.round((Date.now() - siteEnCours.t) / 60000);
  siteBeacon([{jour: siteJour(), type: "Arrêté avant la fin", matiere: siteEnCours.matiere, reponse: siteEnCours.quoi + " · au bout de " + min + " min"}]);
  siteEnCours = null;
}
addEventListener("pagehide", siteQuitte);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") siteQuitte(); });
function siteWrap(nom, info){
  const f = window[nom]; if (typeof f !== "function") return;
  window[nom] = function(){ try { const [m, q] = info.apply(this, arguments); siteDebut(m, q); } catch(e){} return f.apply(this, arguments); };
}
siteWrap("newMatch", () => { const C = CATS[cat]; return [C.pc ? "Physique-chimie" : C.lang === "es" ? "Espagnol" : "Anglais", "Match · " + sitePlain(C.label)]; });
siteWrap("maMatch", s => ["Maths", "Match · " + (MA_STEPS[s].rev ? "révision" : "séance " + (s + 1) + " · " + MA_STEPS[s].title)]);
siteWrap("faMatch", s => ["Français", "Match · " + FLS().title.toLowerCase() + (FLS().steps[s] ? " · " + (FLS().steps[s].rev ? "révision" : FLS().steps[s].title) : "")]);
siteWrap("pcMatch", s => ["Physique-chimie", "Match · étape " + ((s !== undefined ? s : 0) + 1)]);
siteWrap("pcCards", s => ["Physique-chimie", "Cartes · étape " + ((s !== undefined ? s : 0) + 1)]);
siteWrap("dsMatch", () => ["Physique-chimie", "Match · spécial DS"]);
siteWrap("dsCards", () => ["Physique-chimie", "Cartes · spécial DS"]);
["finish", "maEnd", "faEnd", "dsEnd"].forEach(nom => { const f = window[nom]; window[nom] = function(){ siteFin(); return f.apply(this, arguments); }; });
{ const f = pcCntAdd; pcCntAdd = function(){ siteFin(); return f.apply(this, arguments); }; }

/* ===== Vidéos (mercredi 2 décembre 2026) =====
   Une ligne « Vidéo ouverte » dans le Google Sheets quand une vidéo s'affiche ou qu'un lien vidéo est cliqué. */
function siteVideo(matiere, titre){ siteBeacon([{jour: siteJour(), type: "Vidéo ouverte", matiere, reponse: sitePlain(titre)}]); }
(function(){
  const w = (nom, info) => { const f = window[nom]; if (typeof f !== "function") return;
    window[nom] = function(){ try { const [m, t] = info.apply(this, arguments); siteVideo(m, t); } catch(e){} return f.apply(this, arguments); }; };
  w("maVideo", s => ["Maths", "Séance " + (s + 1) + " · " + (MA_STEPS[s].title || "")]);
  w("pcVideo", s => ["Physique-chimie", "Étape " + (s + 1) + " · " + (PC_STEPS[s].title || "")]);
  w("dsVideo", i => ["Physique-chimie", "Spécial DS · " + (DS_VIDS[i].t || "vidéo " + (i + 1))]);
  document.addEventListener("click", e => { try {
    const a = e.target.closest("a[href]"); if (!a || !/youtube|youtu\.be|schoolmouv|tube-sciences/i.test(a.href)) return;
    const mat = (typeof m !== "undefined" && MAT_NOM[m]) ? MAT_NOM[m] : "Entraînement";
    siteVideo(mat, a.textContent || a.href);
  } catch(_){} }, true);
})();
