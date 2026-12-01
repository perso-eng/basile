/* ===== ESPAGNOL · Unidad 2 « ¡Se me hace la boca agua! » (la cuisine) ===== */
const ES1 = [["la patata","la pomme de terre"],["las patatas fritas","les frites"],["el tomate","la tomate"],["el pollo","le poulet"],
  ["la carne","la viande"],["el arroz","le riz"],["la sopa","la soupe"],["la fruta","les fruits"],["la nevera","le frigo"],
  ["caliente","chaud"],["rojo / roja","rouge"],["la fresa","la fraise"],["la aceituna","l'olive"],["el queso","le fromage"],
  ["el pescado","le poisson"],["la pasta","les pâtes"],["el pan","le pain"],["la verdura","les légumes"],["el agua","l'eau"],
  ["la cocina","la cuisine"],["frío / fría","froid"],["ahora","maintenant"],["el chocolate","le chocolat"],["la ensalada","la salade"],
  ["el limón","le citron"]].map(([en, fr]) => ({en, fr}));
const RY = "Après 30, on relie avec <b>y</b> : 35 = <b>treinta y cinco</b>.";
const ES2 = [[1,"uno"],[2,"dos"],[3,"tres"],[4,"cuatro"],[5,"cinco"],[6,"seis"],[7,"siete"],[8,"ocho"],[9,"nueve"],[10,"diez"],
  [11,"once"],[12,"doce"],[13,"trece"],[14,"catorce"],[15,"quince"],[16,"dieciséis"],[17,"diecisiete"],[18,"dieciocho"],[19,"diecinueve"],[20,"veinte"],
  [30,"treinta"],[40,"cuarenta"],[50,"cincuenta"],[60,"sesenta"],[70,"setenta"],[80,"ochenta"],[90,"noventa"],[100,"cien"],
  [35,"treinta y cinco"],[46,"cuarenta y seis"],[58,"cincuenta y ocho"],[72,"setenta y dos"],[99,"noventa y nueve"]]
  .map(([n, en]) => ({en, fr:String(n), num:n, rule: / y /.test(en) ? RY : ""}));
/* Mardi 24 novembre 2026 : règle complétée (« pour toujours », une couleur aussi) pour expliquer « Las fresas son rojas », comme dans ES5. */
const R_ES3 = `Ce que c'est pour toujours (une couleur aussi), d'où ça vient → <b>SER</b>.<br>Où c'est, comment c'est en ce moment → <b>ESTAR</b>.`;
const SER = ["soy","eres","es","somos","sois","son"];
const ES3 = [
  ["Le gazpacho est une soupe froide.","El gazpacho [es] una sopa fría."],
  ["La tomate est dans le frigo.","El tomate [está] en la nevera."],
  ["La paella vient de Valence.","La paella [es] de Valencia."],
  ["Je suis dans la cuisine.","Yo [estoy] en la cocina."],
  ["Les fraises sont rouges.","Las fresas [son] rojas."],
  ["La soupe est chaude maintenant.","La sopa [está] caliente ahora."],
  ["Le fromage est dans le frigo.","El queso [está] en la nevera."],
  ["Ma mère est dans la cuisine.","Mi madre [está] en la cocina."],
  ["Le pain est dans la cuisine.","El pan [está] en la cocina."],
  ["Nous sommes dans la cuisine.","Nosotros [estamos] en la cocina."],
  ["La pizza vient d'Italie.","La pizza [es] de Italia."],
  ["Les frites sont chaudes maintenant.","Las patatas fritas [están] calientes ahora."],
  ["L'eau est froide maintenant.","El agua [está] fría ahora."],
  ["Je suis Basile.","Yo [soy] Basile."],
  ["La fraise est un fruit.","La fresa [es] una fruta."]
].map(([fr, en]) => G(fr, en, [], R_ES3, {pick: SER.includes((en.match(/\[(.+?)\]/)||[0,""])[1]) ? "SER" : "ESTAR"}));
/* Thème ES5 · Pourquoi SER ou ESTAR ? Les mêmes 15 phrases (toutes justes) ; Basile touche la raison. */
const WHY_R = [["SER","🧩 Ce que c'est, pour toujours"],["SER","🌍 D'où ça vient"],["ESTAR","📍 Où c'est"],["ESTAR","⏱️ Comment c'est maintenant"]];
const WHY_EX = ["une soupe · un fruit · Basile · rouges","de Valencia · de Italia","en la nevera · en la cocina","caliente ahora · fría ahora"];
const WHY_IDX = [0,2,1,2,0,3,2,2,2,2,1,3,3,0,0];
const ES5 = ES3.map((w, i) => { const v = (w.en.match(/\[(.+?)\]/) || [0, ""])[1];
  return {why:true, r:WHY_IDX[i], verb:v, inf:w.pick, key:"why|" + w.en.replace(/[\[\]]/g, ""), fr:w.fr, en:w.en.replace(/\[(.+?)\]/, "<b>$1</b>")}; });
function askWhy(){
  /* Écran validé par Margaux le 17 novembre : consigne en très gros, seulement les 2 raisons du verbe demandé.
     🟢 Niveau 1 : exemples sous les boutons + mot-indice souligné · 🟡 Niveau 2 : exemples · 🔴 Niveau 3 : boutons seuls. */
  const item = queue[pos], w = item.w, L = hlpLvl("es5");
  const idx = [0,1,2,3].filter(i => WHY_R[i][0] === w.inf);
  let sent = w.en.replace("<b>", '<b style="color:#d4343f">');
  if (L === 1) { const cl = clueOf("es3", ES3[ES5.indexOf(w)]); if (cl && cl[0]) sent = sent.replace(cl[0], `<u>${cl[0]}</u>`); }
  $("game").innerHTML = `
    <div class="card">
      <div style="font:400 36px/1.05 var(--display);letter-spacing:1px">POURQUOI <span style="color:#d4343f;white-space:nowrap">${w.inf}&nbsp;?</span></div>
      <div class="ask">Touche la bonne raison 👇</div>
      <div class="sent" style="margin-top:6px">${sent}</div>
      <div class="ask">${w.fr}</div>
    </div>
    <div class="choices">${idx.map(i => `<button class="choice sentc" id="c${i}" type="button" style="min-height:64px;padding:8px"><span style="font-size:20px">${WHY_R[i][1]}</span>${L < 3 ? `<br><span style="font-size:15px;font-weight:400;opacity:.85">${WHY_EX[i]}</span>` : ""}</button>`).join("")}</div>`;
  speak(w.en.replace(/<[^>]+>/g, ""));
  idx.forEach((i, k) => $("c" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = i === w.r; rec(w, ok ? "ok" : "no");
    animate(ok, k ? 110 : -110);
    if (!ok) requeue(item);
    result(ok ? "ok" : "no", ok ? "" : NOTE_NO, w.en, w.fr, "", `<b>${w.verb}</b> donc <b>${w.inf}</b> · ${WHY_R[w.r][1]}`, true);
  });
}
const R_ES4 = `Une seule chose ou une action → <b>gusta</b>.<br>Plusieurs choses (pluriel) → <b>gustan</b>.`;
const ES4 = [
  ["J'aime le chocolat.","Me [gusta] el chocolate."],
  ["J'aime les frites.","Me [gustan] las patatas fritas."],
  ["Tu aimes les tomates ?","¿Te [gustan] los tomates?"],
  ["Basile aime la pizza.","A Basile le [gusta] la pizza."],
  ["Nous aimons cuisiner.","Nos [gusta] cocinar."],
  ["Je n'aime pas les olives.","No me [gustan] las aceitunas."],
  ["J'aime le fromage.","Me [gusta] el queso."],
  ["Je n'aime pas le poisson.","No me [gusta] el pescado."],
  ["J'aime les fraises.","Me [gustan] las fresas."],
  ["Tu aimes les pâtes ?","¿Te [gusta] la pasta?"],
  ["Il aime le riz.","Le [gusta] el arroz."],
  ["J'aime les fruits.","Me [gusta] la fruta."],
  ["Nous n'aimons pas la viande.","No nos [gusta] la carne."],
  ["Ma mère aime le poulet.","A mi madre le [gusta] el pollo."],
  ["J'aime le pain.","Me [gusta] el pan."]
].map(([fr, en]) => G(fr, en, [], R_ES4, {pick: (en.match(/\[(.+?)\]/)||[0,""])[1]}));
/* ===== ESPAGNOL · DS n° 1 (validé le 16 novembre 2026) ===== */
const R_ES6 = "Les questions commencent par <b>¿</b> et les exclamations par <b>¡</b> (à l'envers).";
const ES6 = [["¡Hola!","salut"],["¿Cómo estás?","comment vas-tu ?"],["¿Qué tal?","ça va ?"],["Bien ¿y tú?","bien. Et toi ?"],["Muy bien","très bien"],
  ["Más o menos","comme ci comme ça"],["Mal","mal"],["¡Chévere!","génial !"],["Buenos días","bonjour (le matin)"],["Buenas tardes","bonjour (l'après-midi)"],
  ["Buenas noches","bonsoir / bonne nuit"],["Hasta luego","à plus tard"],["Hasta mañana","à demain"],["Adiós","au revoir"],
  ["¡Detesto despertarme temprano!","je déteste me réveiller tôt !"]].map(([en, fr]) => ({en, fr, rule: /[¿¡]/.test(en) ? R_ES6 : ""}));
const R_ES7 = "<b>el</b> = masculin · <b>la</b> = féminin.";
const ES7 = [["el cartel","l'affiche"],["la película","le film"],["el director de cine","le réalisateur"],["el escritor","l'écrivain"],["dirigida por","réalisée par"]]
  .map(([en, fr]) => ({en, fr, rule:R_ES7}));
const R_ES8 = "On ajoute un <b>-s</b> quand la chose possédée est au pluriel : <b>mi</b> coche → <b>mis</b> primos.<br><b>su</b> = son, sa, leur (ou votre, avec usted).";
const ES8 = [["mi coche","ma voiture"],["mis primos","mes cousins"],["mi escuela","mon école"],["tu casa","ta maison"],["tus hermanos","tes frères"],
  ["tu perro","ton chien"],["su perro","son chien / leur chien"],["sus primos","ses cousins / leurs cousins"],["sus hermanos","ses frères / leurs frères"],
  ["nuestra escuela","notre école"],["nuestro coche","notre voiture"],["nuestros primos","nos cousins"],["vuestra casa","votre maison"],
  ["vuestro coche","votre voiture"],["vuestra escuela","votre école"]].map(([en, fr]) => ({en, fr, rule:R_ES8}));
/* ===== ESPAGNOL · Unidad 2 · Paso 2 « ¡A preparar la comida! » (livre p. 56, cours EE2 du 17 novembre 2026, validé par Margaux) ===== */
const R_ES9 = "Au restaurant · <b>primer plato</b> (l'entrée), <b>segundo plato</b> (le plat), <b>postre</b> (le dessert).";
const ES9 = [["el restaurante","le restaurant"],["la terraza","la terrasse"],["el menú del día","le menu du jour"],["el primer plato","l'entrée"],
  ["el segundo plato","le plat principal"],["el postre","le dessert"],["la bebida","la boisson"],["el café","le café"]].map(([en, fr]) => ({en, fr, rule:R_ES9}));
["es6","es7","es8","es9"].forEach(c => PER_THEME[c] = [["choose",false],["choose",true],["write",false],["write",true]]);
Object.assign(CATS, {
  es1:{list:ES1, lang:"es", label:"Espagnol · la cuisine", sub:"Espagnol · la cuisine"},
  es6:{list:ES6, lang:"es", label:"Espagnol · saluer", sub:"Espagnol · saluer et prendre des nouvelles"},
  es7:{list:ES7, lang:"es", label:"Espagnol · le cinéma", sub:"Espagnol · le cinéma"},
  es8:{list:ES8, lang:"es", label:"Espagnol · les possessifs", sub:"Espagnol · les adjectifs possessifs"},
  es9:{list:ES9, lang:"es", label:"Espagnol · au restaurant", sub:"Espagnol · au restaurant"},
  es2:{list:ES2, lang:"es", label:"Espagnol · les nombres", sub:"Espagnol · les nombres"},
  es3:{list:ES3, lang:"es", gap:true, hint:0, pick2:["SER","ESTAR"], dirFixed:true, label:"Espagnol · ser ou estar", sub:"Espagnol · ser ou estar"},
  es5:{list:ES5, lang:"es", why:true, dirFixed:true, label:"Espagnol · pourquoi ser ou estar", sub:"Espagnol · pourquoi SER ou ESTAR ?"},
  es4:{list:ES4, lang:"es", gap:true, hint:0, pick2:["gusta","gustan"], dirFixed:true, label:"Espagnol · gusta ou gustan", sub:"Espagnol · gusta ou gustan"}
});
/* Aide de ES3 (mardi 24 novembre 2026) : mêmes mots que ES5, pour que « Las fresas son rojas » soit expliquée. */
HELP_RULE.es3 = "📍 <b>Où c'est</b> · ⏱️ <b>en ce moment</b> → <b>ESTAR</b><br>🧩 <b>Ce que c'est, pour toujours</b> (une couleur aussi) · 🌍 <b>d'où ça vient</b> → <b>SER</b>";
/* ===== ESPAGNOL · Unidad 2 · Paso 2 · ES10 « Le menu et la paella » (cours CE2 du 23 novembre, livre p. 56 · validé le lundi 23 novembre 2026) ===== */
const R_ES10 = "Au menu · <b>de primer plato</b>…, <b>de segundo plato</b>… <b>Se puede comer</b> = on peut manger.";
const ES10 = [["los mejillones","les moules"],["las gambas","les crevettes"],["las judías verdes","les haricots verts"],["el bacalao","la morue"],
  ["a la plancha","à la plancha (grillé)"],["los calamares","les calamars"],["las croquetas","les croquettes"],["la hamburguesa","le hamburger"],
  ["la ternera","le veau"],["encebollado","aux oignons"],["la ensalada de arroz","la salade de riz"],["se puede comer","on peut manger"]].map(([en, fr]) => ({en, fr, rule:R_ES10}));
PER_THEME.es10 = [["choose",false],["choose",true],["write",false],["write",true]];
SUBJECTS.es.themes.push("es10");
CATS.es10 = {list:ES10, lang:"es", label:"Espagnol · le menu et la paella", sub:"Espagnol · le menu et la paella"};

/* ===== ESPAGNOL · ES11 « Conjuguer ser et estar au présent » =====
   Cours CE2&3 du mardi 24 novembre 2026 (tableau « Ser · Estar · Tener », Ser et Estar entourés) · validé le mardi 24 novembre 2026.
   Méthode demandée par Margaux : on montre les 3 premières formes ; à l'écran suivant on en cache 1 qu'il écrit,
   puis 2, puis 3. Même chose pour les 3 suivantes. Un match = SER puis ESTAR (12 écrans à écrire).
   Accents non obligatoires. Une faute de frappe n'est jamais acceptée si elle donne une autre forme du tableau. */
const ES11_P = ["yo","tú","él / ella","nosotros","vosotros","ellos"];
const ES11_V = {ser:["soy","eres","es","somos","sois","son"], estar:["estoy","estás","está","estamos","estáis","están"]};
const R_ES11 = "<b>SER</b> · soy, eres, es, somos, sois, son<br><b>ESTAR</b> · estoy, estás, está, estamos, estáis, están";
const ES11 = [];
["ser","estar"].forEach(v => [0,1].forEach(ch => [1,2,3].forEach(k => ES11.push({fade:true, v, ch, k,
  en: v.toUpperCase() + " · " + ES11_V[v].slice(ch * 3, ch * 3 + 3).join(", ") + " · " + k + " à écrire",
  fr: v === "ser" ? "être (ser)" : "être (estar)", rule:R_ES11}))));
const ES11_NEAR = new Set([...ES11_V.ser, ...ES11_V.estar].map(f => clean(f)));
function es11Judge(typed, form){
  const t = clean(typed), f = clean(form);
  if (!t) return "dunno";
  if (t === f) return "ok";
  if (t.length >= 5 && dist(t, f) === 1 && !ES11_NEAR.has(t)) return "almost";
  return "no";
}
PER_THEME.es11 = [["write",true]];
SUBJECTS.es.themes.push("es11");
CATS.es11 = {list:ES11, lang:"es", fade:true, dirFixed:true, label:"Espagnol · conjuguer ser et estar", sub:"Espagnol · ser et estar au présent"};
/* L'ordre compte : SER (yo, tú, él) → (nosotros, vosotros, ellos), puis ESTAR. Les formes cachées changent à chaque match. */
const _pickItemsES = pickItems;
pickItems = function(c, toEn){
  if (c !== "es11") return _pickItemsES(c, toEn);
  const out = [];
  ["ser","estar"].forEach(v => [0,1].forEach(ch => { const perm = shuffle([0,1,2]);
    [1,2,3].forEach(k => { const base = ES11.find(w => w.v === v && w.ch === ch && w.k === k);
      out.push(Object.assign(Object.create(base), {hide: perm.slice(0, k).sort()})); }); }));
  return out;
};
const _askES = ask;
ask = function(){ if (CATS[cat] && CATS[cat].fade) { locked = false; resetScene(); drawTrack(); return askFade(); } return _askES(); };
function askFade(){
  const item = queue[pos], w = item.w, F = ES11_V[w.v].slice(w.ch * 3, w.ch * 3 + 3), P = ES11_P.slice(w.ch * 3, w.ch * 3 + 3);
  const row = (i, inner) => `<div style="display:flex;align-items:center;gap:10px;background:#e6efe3;border-radius:10px;padding:4px 10px;color:#10251a"><span style="flex:0 0 42%;text-align:right;font-size:18px;color:#3b5a47">${P[i]}</span><span style="flex:1;text-align:left;font-weight:700;font-size:24px">${inner}</span></div>`;
  const title = `<div style="font:400 30px/1.05 var(--display);letter-spacing:1px">${w.v.toUpperCase()} <span style="font-size:20px">au présent</span></div>`;
  const say = () => speak(P.map((p, i) => p.split(" / ")[0] + " " + F[i]).join(", "));
  if (w.k === 1 && !item.retry && !item.seen) {
    $("game").innerHTML = `<div class="card">${title}<div class="ask">👀 Regarde bien ces 3 formes</div>
      <div style="display:flex;flex-direction:column;gap:6px;width:100%">${F.map((f, i) => row(i, f)).join("")}</div>
      <button class="say" id="say" type="button">🔊 Écouter</button></div>
      <button class="next" type="button" id="esok">👀 J'AI RETENU</button>`;
    $("say").onclick = say; setTimeout(say, 150);
    $("esok").onclick = () => { item.seen = true; askFade(); };
    return;
  }
  const hid = w.hide;
  $("game").innerHTML = `<div class="card">${title}<div class="ask">✏️ Écris ${hid.length > 1 ? "les " + hid.length + " formes qui manquent" : "la forme qui manque"}</div></div>
    <form class="write" id="wf" autocomplete="off"><div style="display:flex;flex-direction:column;gap:6px">${F.map((f, i) => hid.includes(i)
      ? `<label class="field" for="es${i}" style="min-height:44px"><span style="flex:0 0 42%;text-align:right;padding-right:10px;font-size:18px;color:#3b5a47">${P[i]}</span><input id="es${i}" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="${P[i]}"></label>`
      : row(i, f)).join("")}</div>
    <button class="next" type="submit" id="fire">VALIDER</button></form>`;
  const ins = hid.map(i => $("es" + i));
  ins.forEach((inp, k) => inp.addEventListener("keydown", e => { if (e.key === "Enter" && k < ins.length - 1) { e.preventDefault(); ins[k + 1].focus(); } }));
  $("wf").onsubmit = e => {
    e.preventDefault(); if (locked) return; locked = true;
    const rs = hid.map((i, j) => es11Judge(ins[j].value, F[i]));
    const res = rs.every(r => r === "dunno") ? "dunno" : rs.some(r => r === "no" || r === "dunno") ? "no" : rs.includes("almost") ? "almost" : "ok";
    rec(w, res);
    const ok = res === "ok" || res === "almost";
    ins.forEach(x => x.disabled = true); $("fire").hidden = true;
    animate(ok, [-110, 0, 110][hid[0]]);
    if (!ok) requeue(item);
    const tab = `<div style="display:flex;flex-direction:column;gap:4px;width:100%">${F.map((f, i) => `<div style="font-size:20px">${P[i]} <b${hid.includes(i) ? ' style="color:#d4343f"' : ""}>${f}</b></div>`).join("")}</div>`;
    result(ok ? "ok" : "no", ok ? (res === "almost" ? NOTE_ALMOST : "") : NOTE_NO, "", "", tab, R_ES11, true);
    say();
  };
  setTimeout(() => { try { ins[0].focus({preventScroll:true}); } catch(e){} }, 50);
}

/* ===== ESPAGNOL · Unidad 3 « A lo cubano » · Paso 1 « Rutinas » (livre p. 68, courriel de Luis, cours CE3 du lundi 30 novembre 2026) ===== */
const R_ES12 = "Le courriel de Luis raconte sa journée au <b>présent</b> : me levanto, desayuno, me lavo…<br><b>soler</b> + infinitif = avoir l'habitude de.";
const ES12 = [["el correo electrónico","l'e-mail"],["me levanto temprano","je me lève tôt"],["desayuno","je prends mon petit-déjeuner"],
  ["me lavo","je me lave"],["me pongo el uniforme","je mets l'uniforme"],["el cole","l'école"],["las clases","les cours"],
  ["la bandera","le drapeau"],["el himno nacional","l'hymne national"],["la escuela de boxeo","l'école de boxe"]]
  .map(([en, fr]) => ({en, fr, rule:R_ES12}));
PER_THEME.es12 = [["choose",false],["choose",true],["write",false],["write",true]];
SUBJECTS.es.themes.push("es12");
CATS.es12 = {list:ES12, lang:"es", label:"Espagnol · la journée de Luis (Cuba)", sub:"Espagnol · Unidad 3 · Rutinas"};

/* ===== ESPAGNOL · Unidad 3 · Paso 1 « Rutinas » : ce que la prof a souligné dans le courriel de Luis (livre p. 68, cours EE3 du mardi 1er décembre 2026)
   Notes de la prof : Obligation personnelle (tener + que + inf.) · Verbos reflexivos (con pronombre reflexivo) · Futuro inmediato (IR + a + inf.) ===== */
const R_ES13 = "<b>tener que</b> + infinitif = devoir (obligation personnelle).<br><b>ir a</b> + infinitif = aller faire (futur immédiat).<br>Verbe réfléchi : <b>me</b> levanto = je <b>me</b> lève.";
const ES13 = [["tienes que saber","tu dois savoir"],["tienen que ir a trabajar","ils doivent aller travailler"],
  ["me levanto","je me lève"],["me pongo el uniforme","je mets l'uniforme"],
  ["te voy a llevar","je vais t'emmener"],["vamos a visitar","nous allons visiter"]]
  .map(([en, fr]) => ({en, fr, rule:R_ES13}));
PER_THEME.es13 = [["choose",false],["choose",true],["write",false],["write",true]];
SUBJECTS.es.themes.push("es13");
CATS.es13 = {list:ES13, lang:"es", label:"Espagnol · tener que, ir a, me levanto", sub:"Espagnol · Unidad 3 · le courriel de Luis"};
