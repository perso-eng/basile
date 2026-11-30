/* ===== FRANÇAIS · Grammaire « Adverbes » (livre p. 262-263) =====
   Aucune phrase inventée : toutes viennent des exercices 7, 8, 10 et 11 du livre. */
const FA_O1 = ["un adjectif","un adverbe","un verbe","une proposition (toute la phrase)"];
const FA_O2 = ["liaison","intensité","temps","lieu","manière"];
const FA_O3 = ["adverbe","préposition"];
const FA_ITEMS = [
 [0, "Chimène est <b>éperdument</b> amoureuse.", 0, "<b>éperdument</b> précise l'adjectif <u>amoureuse</u>.", "ex. 7"],
 [0, "Tout est allé <b>trop</b> vite.", 1, "<b>trop</b> précise l'adverbe <u>vite</u>.", "ex. 7"],
 [0, "Son père a été <b>mortellement</b> blessé lors d'un duel.", 2, "<b>mortellement</b> précise le verbe <u>a été blessé</u>.", "ex. 7"],
 [0, "<b>Malheureusement</b>, son cœur bat pour Rodrigue.", 3, "<b>Malheureusement</b> porte sur toute la proposition <u>son cœur bat pour Rodrigue</u>.", "ex. 7"],
 [1, "Aussitôt, ce digne vieillard demande très <b>fermement</b> à son fils de venger rapidement son honneur.", 4, "<b>fermement</b> dit <u>comment</u> il demande : adverbe de manière.", "ex. 8"],
 [1, "Aussitôt, ce digne vieillard demande très fermement à son fils de venger <b>rapidement</b> son honneur.", 4, "<b>rapidement</b> dit <u>comment</u> venger : adverbe de manière.", "ex. 8"],
 [1, "Aussitôt, ce digne vieillard demande <b>très</b> fermement à son fils de venger rapidement son honneur.", 1, "<b>très</b> renforce <u>fermement</u> : adverbe d'intensité.", "ex. 8"],
 [1, "Le père de Chimène, <b>fort</b> insolemment, gifle don Diègue.", 1, "<b>fort</b> renforce <u>insolemment</u> : adverbe d'intensité.", "ex. 8"],
 [1, "<b>Aussitôt</b>, ce digne vieillard demande très fermement à son fils de venger rapidement son honneur.", 2, "<b>Aussitôt</b> dit <u>quand</u> : adverbe de temps.", "ex. 8"],
 [1, "Il se trouve <b>désormais</b> en proie à un dilemme cornélien.", 2, "<b>désormais</b> dit <u>quand</u> : adverbe de temps.", "ex. 8"],
 [1, "L'appartement est situé au dernier étage de l'immeuble, il n'y a pas de voisins <b>au-dessus</b>, donc il est très calme.", 3, "<b>au-dessus</b> dit <u>où</u> : adverbe de lieu.", "ex. 11"],
 [1, "Chaque samedi le marché se tient sur la place principale, juste <b>devant</b>.", 3, "<b>devant</b> dit <u>où</u> : adverbe de lieu.", "ex. 11"],
 [1, "L'appartement est situé au dernier étage de l'immeuble, il n'y a pas de voisins au-dessus, <b>donc</b> il est très calme.", 0, "<b>donc</b> relie deux propositions : adverbe de liaison.", "ex. 11"],
 [1, "Le loyer est en-dessous du prix moyen pour ce type de logement, <b>alors</b> nous n'avons pas hésité un seul instant.", 0, "<b>alors</b> relie deux propositions : adverbe de liaison.", "ex. 11"],
 [2, "Nous avons loué un trois pièces alors qu'<b>avant</b>, nous étions dans un studio.", 0, "On peut le supprimer, donc <b>avant</b> est ici un adverbe.", "ex. 11"],
 [2, "<b>Heureusement</b>, les touristes sont fort demandeurs de nouvelles activités.", 0, "On peut le supprimer, donc <b>Heureusement</b> est un adverbe.", "ex. 10"],
 [2, "Après le bilan, il faudra <b>déjà</b> se projeter dans la saison suivante.", 0, "On peut le supprimer, donc <b>déjà</b> est un adverbe.", "ex. 10"],
 [2, "Il faudra <b>bien</b> diversifier les activités proposées.", 0, "On peut le supprimer, donc <b>bien</b> est un adverbe.", "ex. 10"],
 [2, "Nous n'avons pas hésité un seul instant <b>avant</b> la signature du contrat !", 1, "<b>avant</b> est placé devant le GN <u>la signature du contrat</u>, donc c'est une préposition.", "ex. 11"],
 [2, "<b>Pendant</b> les deux dernières semaines, la saison touristique sera la pire connue depuis dix ans.", 1, "<b>Pendant</b> est placé devant le GN <u>les deux dernières semaines</u>, donc c'est une préposition.", "ex. 10"],
 [2, "<b>Malgré</b> les chutes de neige en mars, la saison touristique sera vraisemblablement la pire connue depuis dix ans.", 1, "<b>Malgré</b> est placé devant le GN <u>les chutes de neige</u>, donc c'est une préposition.", "ex. 10"],
 [2, "Il faudra déjà se projeter <b>dans</b> la saison suivante.", 1, "<b>dans</b> est placé devant le GN <u>la saison suivante</u>, donc c'est une préposition.", "ex. 10"]
].map(([s, q, a, why, src]) => ({s, q, a, why, src}));
const FA_STEPS = [
 {title:"Sur quoi porte l'adverbe ?", ask:"Le mot en rouge précise …", opts:FA_O1,
  lecon:`<div class="manot"><b>Les adverbes</b> peuvent <b>apporter une précision</b><br>• sur un <b>adjectif</b> (Ce thé est <b>très</b> <u>chaud</u>)<br>• sur un autre <b>adverbe</b> (Tu roules <b>trop</b> <u>vite</u> !)<br>• sur un <b>verbe</b> (Il <u>court</u> <b>vite</b>)<br>• ou sur une <b>proposition</b> (<b>Ici</b>, <u>on se tait</u>.) ; ils sont alors C.C.</div>`},
 {title:"Quelle sorte d'adverbe ?", ask:"Le mot en rouge est un adverbe de …", opts:FA_O2,
  lecon:`<div class="manot">Adverbes de <b>liaison</b> · alors, donc, ainsi, ensuite, en effet, etc.<br>Adverbes d'<b>intensité</b> · très, trop, assez, plus, etc.<br>Adverbes de <b>temps</b>, de <b>lieu</b>, de <b>manière</b> · hier, là, loin, bien, facilement.</div>
   <div class="manot">Les adverbes de liaison peuvent <b>relier deux phrases ou deux propositions</b>, qui sont alors coordonnées. (<u>Je travaille</u>, <b>alors</b> <u>je progresse</u>.)</div>`},
 {title:"Adverbe ou préposition ?", ask:"Le mot en rouge est …", opts:FA_O3,
  lecon:`<div class="manot">Une <b>préposition</b> est placée <b>devant</b> (pré-position) un GN, un pronom, un infinitif ou un adverbe. (<b>avec</b> son voisin · <b>au</b> collège)</div>
   <div class="manot">À la différence des prépositions, on peut <b>supprimer</b> les adverbes.</div>
   <div class="manot"><b>Avant</b>, nous n'avions pas l'eau courante. → adverbe<br><b>Avant</b> son départ, Anaïs rend visite à ses amis. → préposition</div>`},
 {title:"Révision", rev:true}
];

/* ===== FRANÇAIS · Grammaire « Les pronoms » (livre p. 260-261) =====
   Phrases du livre uniquement (ex. 1, 2, 7, 8 et exemples de la leçon).
   Règles = texte du livre, mot pour mot. Aucune phrase fausse à l'écran. */
const FP_O1 = ["pronom","déterminant"];
const FP_O2 = ["personnel","possessif","démonstratif","relatif","interrogatif","indéfini"];
const R_P = "Un <b>pronom</b> n'est pas accompagné d'un nom.", R_D = "Un <b>déterminant</b> accompagne le nom qui suit.";
const R_REFL = "<br>Pour un verbe à la voix pronominale, on parle de pronom personnel <b>réfléchi</b> : me, te, se, nous, vous.";
const FAM = {
  personnel:"<b>Personnels</b> · je, tu, il, elle · me, te, le, la, se · moi, toi, lui, elle, soi · nous, vous · ils, elles, les, leur, eux",
  possessif:"<b>Possessifs</b> · le mien, le tien, la sienne, le nôtre, le leur, les leurs, etc.",
  démonstratif:"<b>Démonstratifs</b> · celui-ci, ceux-ci, celle-là, ce, ça, cela, ceci, etc.",
  relatif:"<b>Relatifs</b> · qui, que, quoi, dont, où · lequel, auquel, duquel, laquelle, à laquelle, etc.",
  interrogatif:"<b>Interrogatifs</b> · Identiques aux pronoms relatifs, sauf dont. <i>Qui commence ?</i>",
  indéfini:"<b>Indéfinis</b> · personne, rien, aucun, nul · on, quelque chose, n'importe qui, plusieurs, certains, beaucoup · tout, tous, chacun"
};
const FP_ITEMS = [
 [0, "Il n'y a <b>aucun</b> bruit.", 1, R_D],
 [0, "Les enfants sont intimidés et <b>aucun</b> n'ose entrer.", 0, R_P],
 [0, "<b>Les</b> enfants sont intimidés et aucun n'ose entrer.", 1, R_D],
 [0, "Qui sait ce qui <b>les</b> attend ?", 0, R_P],
 [0, "<b>Certains</b> vont arriver.", 0, R_P],
 [0, "<b>Certains</b> élèves sont là.", 1, R_D],
 [0, "Je <b>le</b> vois.", 0, R_P],
 [0, "<b>Le</b> bus arrive.", 1, R_D],
 [0, "Ses enfants garderont ce qu'il <b>leur</b> a donné.", 0, R_P],
 [0, "Ils ont été privés de <b>leur</b> meilleur joueur pour la saison.", 1, R_D],
 [0, "Son départ les attristait, mais ils savaient qu'il <b>leur</b> avait promis de revenir vite.", 0, R_P],
 [0, "<b>Les</b> garçons se préparent pour le spectacle !", 1, R_D],
 [0, "<b>Ces</b> choses arrivent à tout le monde et nul ne peut les éviter.", 1, R_D],
 [0, "Les filles sont heureuses et <b>leur</b> joie est contagieuse.", 1, R_D],
 [0, "Parmi ces candidats, <b>huit</b> seront sélectionnés.", 0, R_P],
 [1, "<b>Qui</b> commence ?", 4],
 [1, "<b>Qui</b> sait ce qui les attend ?", 4],
 [1, "Il aperçut une maison <b>qui</b> semblait abandonnée.", 3],
 [1, "Certains parlent souvent de la soirée <b>qu'</b>on avait organisée pour ton anniversaire et le mien.", 3],
 [1, "Certains parlent souvent de la soirée qu'on avait organisée pour ton anniversaire et <b>le mien</b>.", 1],
 [1, "Elle ne l'a pas reconnu. <b>Cela</b> l'attriste.", 2],
 [1, "Au village, <b>personne</b> ne t'a oublié.", 5],
 [1, "<b>Tout</b>, autour de moi, m'est étranger, je ne reconnais rien.", 5],
 [1, "Tout, autour de moi, m'est étranger, je ne reconnais <b>rien</b>.", 5],
 [1, "Ces choses arrivent à tout le monde et <b>nul</b> ne peut les éviter.", 5],
 [1, "Les garçons <b>se</b> préparent pour le spectacle !", 0, FAM.personnel + R_REFL],
 [1, "Je <b>me</b> demande si vous vous souvenez de cela.", 0, FAM.personnel + R_REFL],
 [1, "Ce que j'essaie de <b>te</b> dire, c'est que tu ne pourras rien faire pour ce garçon.", 0],
 [1, "Tout, autour de <b>moi</b>, m'est étranger, je ne reconnais rien.", 0],
 [1, "Ses enfants garderont ce qu'<b>il</b> leur a donné.", 0]
].map(([s, q, a, why]) => ({s, q, a, why: why || FAM[FP_O2[a]]}));
const FP_STEPS = [
 {title:"Pronom ou déterminant ?", ask:"Le mot en rouge est …", opts:FP_O1,
  lecon:`<div class="manot">Un pronom (en latin, <i>pro</i> = « à la place de » et <i>nomen</i> = nom) occupe les <b>mêmes fonctions qu'un nom ou un GN</b> : sujet, COD, COI, etc.</div>
   <div class="manot">⚠️ De nombreux <b>déterminants</b> sont <b>homonymes</b>. Pour les différencier :<br>• un <b>pronom</b> n'est pas accompagné d'un nom.<br><i><b>Certains</b> vont arriver. • Je <b>le</b> vois.</i><br>• un <b>déterminant</b> accompagne le nom qui suit.<br><i><b>Certains</b> <u>élèves</u> sont là. • <b>Le</b> <u>bus</u> arrive.</i></div>`},
 {title:"Quelle famille de pronoms ?", ask:"Le pronom en rouge est un pronom …", opts:FP_O2,
  lecon:`<div class="manot"><table class="matab">${FP_O2.map(f => `<tr><td colspan="2">${FAM[f]}</td></tr>`).join("")}</table>${R_REFL.replace("<br>", "<div style=\"margin-top:6px\">") + "</div>"}</div>`},
 {title:"Révision", rev:true}
];

/* Les leçons de grammaire du français : chacune a ses séances et ses compteurs */
const FR_LESSONS = {
  pro:{title:"Les pronoms", store:"fpCnt", items:FP_ITEMS, steps:FP_STEPS, bil:"FRANÇAIS · LES PRONOMS"},
  adv:{title:"Les adverbes", store:"faCnt", items:FA_ITEMS, steps:FA_STEPS, bil:"FRANÇAIS · LES ADVERBES"}
};
let faL = "pro";
const FLS = () => FR_LESSONS[faL];
function faCntGet(store){ let o; try { o = JSON.parse(localStorage.getItem(store || FLS().store) || "{}"); } catch(e){ o = {}; }
  ["l","m","ok","tot"].forEach(k => o[k] = o[k] || [0,0,0,0]); o.lm = o.lm || []; o.miss = o.miss || [[],[],[],[]]; o.missN = o.missN || [{},{},{},{}]; return o; }
function faCntSet(o){ try { localStorage.setItem(FLS().store, JSON.stringify(o)); } catch(e){} }
function faHome(){
  maScreen("Français · grammaire");
  const block = L => { const R = FR_LESSONS[L], K = faCntGet(R.store);
    return `<div class="pcsub" style="margin-top:4px"><b>${R.title}</b></div><div class="pcrows">` + R.steps.map((S, i) => `<button type="button" class="pcrow" data-fa="${L}:${i}"><span class="pcst">${K.m[i] ? "✅" : "▶️"}</span>
      <span class="pct">${(i+1) + ". " + S.title}</span><span class="pcn">${S.rev ? "" : (K.l[i] ? "📘✅ · " : "📘 · ")}${maPl(K.m[i] || 0, "match")}</span></button>`).join("") + `</div>`; };
  $("game").innerHTML = `<div class="setup pc"><h2>🇫🇷 FRANÇAIS</h2>${block("tmv")}${block("pas")}${block("pro")}${block("adv")}
      <button class="dir" type="button" id="faback">↩️ Changer de matière</button></div>`;
  document.querySelectorAll("[data-fa]").forEach(b => b.onclick = () => { const [L, i] = b.dataset.fa.split(":"); faL = L; faSeance(+i); });
  $("faback").onclick = setup;
}
function faSeance(s){
  const S = FLS().steps[s];
  if (S.rev) return faMatch(s);
  maScreen("Français · " + FLS().title.toLowerCase() + " · séance " + (s+1));
  $("game").innerHTML = `<div class="setup pc"><h2>📘 LA LEÇON</h2><div class="pcsub"><b>${S.title}</b></div>${S.lecon}
      <button class="next" type="button" id="fago">⚽ AUX EXERCICES</button>
      <button class="dir" type="button" id="faback">↩️ Retour aux séances</button></div>`;
  $("fago").onclick = () => { const o = faCntGet(); o.l[s]++; faCntSet(o); faMatch(s); };
  $("faback").onclick = faHome;
}
let faQ = [], faPos = 0, faS = 0;
function faMatch(s){
  faS = s;
  const S = FLS().steps[s], items = FLS().items;
  faQ = (S.all ? items.filter(x => x.s === s) : shuffle(S.rev ? items : items.filter(x => x.s === s)).slice(0, 10)).map(w => { if (!w.opts) return {w}; const o = shuffle(w.opts.slice()); return {w:{...w, opts:o, a:o.indexOf(w.opts[w.a])}}; });
  faPos = 0; faAsk();
}
function faAsk(){
  resetScene(); locked = false;
  $("track").innerHTML = `<span style="position:relative;overflow:hidden"><span class="done" style="position:absolute;inset:0 auto 0 0;width:${Math.round(100 * faPos / faQ.length)}%;border-radius:5px"></span></span>`;
  const St = FLS().steps;
  $("sub").textContent = "Français · " + FLS().title.toLowerCase() + " · " + (St[faS].rev ? "révision" : "séance " + (faS + 1));
  if (faPos >= faQ.length) return faEnd();
  const item = faQ[faPos], w = item.w, S = St[w.s], opts = w.opts || S.opts, two = opts.length === 2, many = opts.length > 5;
  const box = two ? ' style="flex-direction:row"' : many ? ' style="display:grid;grid-template-columns:1fr 1fr;gap:8px"' : "";
  const bst = two ? "flex:1;min-height:72px;font-size:21px" : many ? "min-height:50px;font-size:17px;padding:6px" : "min-height:46px;font-size:17px;padding:6px";
  $("game").innerHTML = `<div class="card"><div class="ask">${S.ask}</div><div class="sent">${w.q.replace("<b>", '<b style="color:#d4343f">')}</div></div>
    <div class="choices"${box}>${opts.map((o, i) => `<button class="choice sentc" id="fa${i}" type="button" style="${bst}">${o}</button>`).join("")}</div>`;
  opts.forEach((o, i) => $("fa" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = i === w.a, K = faCntGet();
    K.tot[faS]++; if (ok) K.ok[faS]++;
    if (!ok) { const t = w.q.replace(/<b>(.+?)<\/b>/, "[$1]").replace(/<[^>]+>/g, ""); K.miss[faS] = [t, ...K.miss[faS].filter(x => x !== t)].slice(0, 6); K.missN[faS][t] = (K.missN[faS][t] || 0) + 1;
      if (!item.again) faQ.push({w, again:true}); }
    faCntSet(K);
    animate(ok, opts.length > 1 ? Math.round(-110 + 220 * i / (opts.length - 1)) : 0);
    result(ok ? "ok" : "no", "", opts[w.a].replace(/^./, c => c.toUpperCase()), w.q, "", w.why, true);
    $("game").querySelector("button.next").onclick = () => { faPos++; faAsk(); };
  });
}
function faEnd(){
  const o = faCntGet(); o.m[faS]++; o.lm[faS] = new Date().toISOString(); faCntSet(o); addMatch();
  resetScene(); $("track").innerHTML = "";
  $("banner").textContent = "FIN DU MATCH"; $("banner").style.color = "var(--gold)"; $("banner").classList.add("show");
  $("game").innerHTML = `<div class="end"><h2>Match terminé !</h2>${statsLine()}
      <button class="next" id="faag" type="button">⚽ MATCH SUIVANT</button>
      <button class="dir" id="fabk" type="button" style="color:var(--ink);background:#fff;border-color:var(--ink)">🇫🇷 Retour aux séances</button></div>`;
  $("faag").onclick = () => faMatch(faS); $("fabk").onclick = faHome;
}
function faBilan(lines){
  Object.values(FR_LESSONS).forEach(R => {
    const A = faCntGet(R.store), K = D(R.store, A);
    if (!K.tot.some(x => x) && !K.l.some(x => x)) return;
    const fd = d => d ? " (dernier : " + fday(d) + ")" : "";
    lines.push("", "• " + R.bil);
    R.steps.forEach((S, i) => { if (!K.tot[i] && !K.l[i]) return;
      lines.push("   " + (S.rev ? "Révision" : "Séance " + (i+1) + " · " + S.title) + (S.rev ? "" : " · leçon lue " + K.l[i] + " fois"));
      lines.push("     ⚽ matchs terminés : " + K.m[i] + fd(A.lm[i]) + " · réponses justes : " + K.ok[i] + " sur " + K.tot[i]);
      const nm = newMiss(K.missN[i]); if (nm.length) lines.push("     À revoir : " + nm.join(" · ")); });
  });
}


/* ===== FRANÇAIS · Grammaire « La voix passive et le complément d'agent » (livre p. 270-271, cours EF Grammaire du vendredi 27 novembre 2026) =====
   Phrases du livre (leçon, ex. 1, 2, 3, 4, 9) et du cours de la prof (ex. 3 et 4 au tableau). Aucune phrase inventée.
   Tests du livre (« Ne pas confondre ») : voix passive → on peut la mettre à la voix active ; être attributif → on peut mettre un autre verbe attributif ;
   passé composé → on peut mettre le verbe au présent. */
const FV_O1 = ["voix active","voix passive"];
const FV_O2 = ["complément d'agent","complément circonstanciel"];
const FV_O3 = ["voix passive","verbe être attributif","passé composé"];
const FV_R1 = "Le <b>sujet</b> d'un verbe à la <b>voix active</b> devient <b>complément d'agent</b> à la <b>voix passive</b>. Voix passive = auxiliaire <b>être</b> + participe passé.";
const FV_R2 = "À la voix passive, c'est le <b>complément d'agent qui fait l'action</b>. On peut reformuler à la voix active : le complément d'agent devient sujet.";
const FV_ITEMS = [
 [0, "Angela fascinait le jeune homme.", 0, "Angela fait l'action et elle est le sujet, donc voix active.", "livre ex. 1"],
 [0, "Le jeune homme était fasciné par Angela.", 1, "<u>était fasciné</u> = être + participe passé. Voix active · Angela fascinait le jeune homme.", "livre ex. 1"],
 [0, "Les spectateurs encouragent les joueurs.", 0, "Les spectateurs font l'action et sont le sujet, donc voix active.", "leçon"],
 [0, "Les joueurs sont encouragés par les spectateurs.", 1, "<u>sont encouragés</u> = être + participe passé. Voix active · Les spectateurs encouragent les joueurs.", "leçon"],
 [0, "Le chat chasse les souris.", 0, "Le chat fait l'action et il est le sujet, donc voix active.", "cours"],
 [0, "Les souris sont chassées par le chat.", 1, "Voix active · Le chat chasse les souris.", "cours"],
 [0, "Le jardinier tond le gazon.", 0, "Le jardinier fait l'action et il est le sujet, donc voix active.", "cours"],
 [0, "Le gazon est tondu par le jardinier.", 1, "Voix active · Le jardinier tond le gazon.", "cours"],
 [0, "La prof de français corrige les copies des 4e.", 0, "La prof fait l'action et elle est le sujet, donc voix active.", "cours"],
 [0, "Les copies des 4e sont corrigées par la prof de français.", 1, "Voix active · La prof de français corrige les copies des 4e.", "cours"],
 [0, "Arthur avait gagné ce lot par hasard.", 0, "Arthur fait l'action et il est le sujet, donc voix active.", "livre ex. 2"],
 [0, "Le car fut bloqué par la neige pendant plusieurs heures.", 1, "Voix active · La neige bloqua le car.", "livre ex. 2"],
 [0, "L'équipe a été acclamée pendant dix minutes.", 1, "Pas de complément d'agent exprimé. Voix active · On a acclamé l'équipe pendant dix minutes.", "leçon"],
 [1, "La joueuse est avertie <b>par l'arbitre</b>.", 0, "Voix active · L'arbitre avertit la joueuse. Le complément d'agent devient sujet.", "leçon"],
 [1, "La joueuse est avertie <b>par trois fois</b>.", 1, "On ne peut pas dire « Trois fois avertit la joueuse ». C'est un complément circonstanciel.", "leçon"],
 [1, "Isabelle est appréciée <b>de ses coéquipières</b>.", 0, "Le complément d'agent est parfois introduit par <b>de</b>. Voix active · Ses coéquipières apprécient Isabelle.", "leçon"],
 [1, "Le parc d'attractions fut construit <b>par la suite</b>.", 1, "<b>par la suite</b> dit quand : complément circonstanciel de temps.", "livre ex. 3"],
 [1, "Le projet a été réalisé <b>par un groupe d'ingénieurs inventifs</b>.", 0, "Voix active · Un groupe d'ingénieurs inventifs a réalisé le projet.", "livre ex. 3"],
 [1, "Les alpinistes ont été surpris <b>par une avalanche</b>.", 0, "Voix active · Une avalanche a surpris les alpinistes.", "livre ex. 3"],
 [1, "Le car scolaire s'arrêta <b>par nécessité</b>.", 1, "<b>par nécessité</b> dit pourquoi : complément circonstanciel de cause.", "livre ex. 3"],
 [1, "Le petit garçon fut saisi <b>d'une soudaine inquiétude</b>.", 0, "Voix active · Une soudaine inquiétude saisit le petit garçon.", "livre ex. 3"],
 [1, "<b>Par moments</b>, il est rongé par l'envie de partir.", 1, "<b>Par moments</b> dit quand : complément circonstanciel de temps.", "livre ex. 3"],
 [1, "Par moments, il est rongé <b>par l'envie de partir</b>.", 0, "Voix active · Par moments, l'envie de partir le ronge.", "livre ex. 3"],
 [1, "La pièce était éclairée <b>d'une vive clarté</b>.", 0, "Voix active · Une vive clarté éclairait la pièce.", "livre ex. 4"],
 [1, "Cet enfant est aimé <b>de tous</b>.", 0, "Voix active · Tous aiment cet enfant.", "livre ex. 4"],
 [1, "Camille s'est couchée <b>de bonne heure</b>.", 1, "<b>de bonne heure</b> dit quand : complément circonstanciel de temps.", "livre ex. 4"],
 [2, "La joueuse est acclamée.", 0, "On peut la mettre à la voix active · On acclame la joueuse.", "leçon"],
 [2, "La joueuse est heureuse.", 1, "On peut mettre un autre verbe attributif · Elle semble heureuse.", "leçon"],
 [2, "La joueuse est tombée.", 2, "On peut mettre le verbe au présent · La joueuse tombe.", "leçon"],
 [2, "Le lustre est arrivé intact par miracle.", 2, "On peut mettre le verbe au présent · Le lustre arrive intact.", "livre ex. 9"],
 [2, "Le lustre est nettoyé chaque mois par mon oncle.", 0, "On peut la mettre à la voix active · Mon oncle nettoie le lustre chaque mois.", "livre ex. 9"],
 [2, "La clef est rouillée par endroits.", 1, "On peut mettre un autre verbe attributif · La clef semble rouillée.", "livre ex. 9"],
 [2, "L'homme était traqué sans relâche par la police.", 0, "On peut la mettre à la voix active · La police traquait l'homme sans relâche.", "livre ex. 9"],
 [2, "Cette clef a été trouvée par terre.", 0, "On peut la mettre à la voix active · On a trouvé cette clef par terre.", "livre ex. 9"]
].map(([s, q, a, why, src]) => ({s, q, a, why, src}));
const FV_STEPS = [
 {title:"Voix active ou voix passive ?", ask:"La phrase est à la …", opts:FV_O1,
  lecon:`<div class="manot">${FV_R1}</div>
   <table class="matab"><tr><td>Voix active</td><td>Les spectateurs <b>encouragent</b> les joueurs.</td></tr><tr><td>Voix passive</td><td>Les joueurs <b>sont encouragés</b> <u>par les spectateurs</u>.</td></tr></table>`},
 {title:"Complément d'agent ou pas ?", ask:"Le groupe en rouge est un …", opts:FV_O2,
  lecon:`<div class="manot">${FV_R2}</div>
   <div class="manot">Le complément d'agent est souvent introduit par <b>par</b>, parfois par <b>de</b>. · <i>Isabelle est appréciée <u>de ses coéquipières</u>.</i></div>
   <div class="manot"><b>Ne pas confondre</b><br>Complément d'agent · <i>La joueuse est avertie <u>par l'arbitre</u>.</i> → L'arbitre avertit la joueuse.<br>Complément circonstanciel · <i>La joueuse est avertie <u>par trois fois</u>.</i></div>`},
 {title:"Ne pas confondre", ask:"La phrase est …", opts:FV_O3,
  lecon:`<table class="matab"><tr><td><b>Voix passive</b></td><td><i>La joueuse est acclamée.</i><br>→ On peut la mettre à la voix active · <i>On acclame la joueuse.</i></td></tr>
   <tr><td><b>Verbe être attributif</b></td><td><i>La joueuse est heureuse.</i><br>→ On peut mettre un autre verbe attributif · <i>Elle semble heureuse.</i></td></tr>
   <tr><td><b>Passé composé</b></td><td><i>La joueuse est tombée.</i><br>→ On peut mettre le verbe au présent · <i>La joueuse tombe.</i></td></tr></table>`},
 {title:"Révision", rev:true}
];
FR_LESSONS.pas = {title:"La voix passive et le complément d'agent", store:"fvCnt", items:FV_ITEMS, steps:FV_STEPS, bil:"FRANÇAIS · LA VOIX PASSIVE"};


/* ===== FRANÇAIS · Conjugaison « Les temps, les modes et les voix » (livre p. 304-305) =====
   Ex. 3 p. 305, énoncés recopiés mot pour mot (un écran par phrase). Leçon = livre p. 304 + fiche « Mode INDICATIF » de Margaux. */
const FT_B = "<b style=\"color:#d4343f\">……</b>";
const FT_ITEMS = [
 ["Quand on analyse un verbe, on précise son "+FT_B+", son "+FT_B+" et sa "+FT_B+".", ["mode · temps · voix","groupe · temps · personne","sujet · temps · forme","mode · groupe · personne"], 0, "On précise son <b>mode</b>, son <b>temps</b> et sa <b>voix</b>."],
 ["Aux modes "+FT_B+", la forme du verbe est la même quelle que soit la personne.", ["personnels","impersonnels"], 1, "Modes <b>impersonnels</b> (infinitif, participe) : le verbe ne varie pas selon la personne."],
 ["Parmi les formes verbales suivantes, celles qui sont conjuguées à un mode personnel sont : "+FT_B+".<br><i>a) Elle a dessiné. b) Que nous dessinions. c) Dessinant. d) Dessine. e) Avoir dessiné.</i>", ["a, b et d","a, c et e","b et d","c et e"], 0, "a) indicatif · b) subjonctif · d) impératif → modes personnels.<br>c) participe · e) infinitif → modes impersonnels."],
 ["Le mode "+FT_B+" comporte dix temps et le mode "+FT_B+" comporte quatre temps.", ["indicatif · subjonctif","subjonctif · indicatif","indicatif · impératif","impératif · participe"], 0, "Indicatif : 5 temps simples + 5 temps composés = 10.<br>Subjonctif : présent, imparfait, passé, plus-que-parfait = 4."],
 ["Les modes impératif, "+FT_B+" et "+FT_B+" ont deux temps : le "+FT_B+" (temps simple) et le passé (temps "+FT_B+").", ["infinitif · participe · présent · composé","indicatif · subjonctif · présent · simple","infinitif · participe · futur · composé","subjonctif · infinitif · présent · simple"], 0, "Impératif, <b>infinitif</b> et <b>participe</b> : le <b>présent</b> (temps simple) et le passé (temps <b>composé</b>)."],
 ["Les cinq temps simples de l'indicatif sont "+FT_B+".", ["présent, imparfait, passé simple, futur simple, conditionnel présent","présent, passé composé, imparfait, futur simple, plus-que-parfait","présent, imparfait, passé simple, futur simple, futur antérieur","présent, imparfait, plus-que-parfait, passé simple, futur simple"], 0, "Temps simples = un seul mot : présent, imparfait, passé simple, futur simple, conditionnel présent."],
 ["Un temps composé (ex. : <i>a pris</i>) comporte deux éléments : l'"+FT_B+" et le "+FT_B+".", ["auxiliaire · participe passé","auxiliaire · participe présent","infinitif · participe passé","auxiliaire · infinitif"], 0, "<i>a</i> = l'<b>auxiliaire</b> · <i>pris</i> = le <b>participe passé</b>."],
 ["Pour conjuguer au passé composé, je mets l'auxiliaire au "+FT_B+" ; pour conjuguer au passé antérieur, je mets l'auxiliaire au "+FT_B+".", ["présent · passé simple","imparfait · passé simple","présent · imparfait","passé composé · passé antérieur"], 0, "Passé composé : j'<b>ai</b> mangé (présent).<br>Passé antérieur : j'<b>eus</b> mangé (passé simple)."],
 ["Pour conjuguer à l'infinitif passé, je mets l'auxiliaire à "+FT_B+".", ["l'infinitif présent","l'indicatif présent","l'impératif présent","l'imparfait"], 0, "Infinitif passé : <b>avoir</b> dessiné → <i>avoir</i> est à l'infinitif présent."],
 ["<i>La souris est mangée par le chat.</i> Dans cette phrase, le verbe est conjugué à la voix "+FT_B+" et au "+FT_B+" (temps).", ["passive · présent","active · présent","passive · passé composé","pronominale · présent"], 0, "Le sujet <i>la souris</i> subit l'action → voix <b>passive</b>. <i>est</i> est au présent → <b>présent</b>.<br>Voix active : Le chat mange la souris."]
].map(([q, opts, a, why]) => ({s:0, q, opts, a, why, src:"livre ex. 3 p. 305"}));
const FT_STEPS = [
 {title:"Ex. 3 p. 305 · Compléter avec la leçon", ask:"Je complète la phrase :", all:true,
  lecon:`<div class="manot"><b>Les modes</b><br>• Modes <b>personnels</b> (le verbe varie selon la personne) : <b>indicatif</b> (réalité, certitude), <b>subjonctif</b> (fait non réalisé, avis, souhait), <b>impératif</b> (ordre, interdiction, conseil).<br>• Modes <b>impersonnels</b> (le verbe ne varie pas selon la personne) : <b>infinitif</b>, <b>participe</b>.</div>
   <div class="manot"><b>Les temps</b> · temps <b>simples</b> (un seul mot) et temps <b>composés</b> (deux mots).</div>
   <table class="matab"><tr><td><b>Indicatif</b> · simples</td><td>présent · imparfait · passé simple · futur simple · conditionnel présent</td></tr>
   <tr><td><b>Indicatif</b> · composés</td><td>passé composé · plus-que-parfait · passé antérieur · futur antérieur · conditionnel passé</td></tr>
   <tr><td><b>Subjonctif</b></td><td>présent · imparfait · passé · plus-que-parfait</td></tr>
   <tr><td><b>Impératif · Infinitif · Participe</b></td><td>présent (simple) · passé (composé)</td></tr></table>
   <div class="manot"><b>Mode indicatif</b> (manger)<br>Présent · je mange → Passé composé · j'ai mangé<br>Futur · je mangerai → Futur antérieur · j'aurai mangé<br>Imparfait · je mangeais → Plus-que-parfait · j'avais mangé<br>Passé simple · je mangeai → Passé antérieur · j'eus mangé</div>
   <div class="manot"><b>Les voix</b> · <b>active</b> : le sujet fait l'action · <b>passive</b> : le sujet subit l'action · <b>pronominale</b> : le sujet fait et subit l'action.</div>`}
];
FR_LESSONS.tmv = {title:"Les temps, les modes et les voix", store:"ftCnt", items:FT_ITEMS, steps:FT_STEPS, bil:"FRANÇAIS · TEMPS, MODES ET VOIX"};
