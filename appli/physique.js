/* ===== PHYSIQUE-CHIMIE · Chapitre 4 « Modélisation des transformations chimiques » =====
   Séquence dans l'ordre du cours : 4 étapes. Chaque étape = 🎬 vidéo → 🃏 cartes « je découvre » → ⚽ matchs.
   Une étape s'ouvre quand chaque question de l'étape précédente a été réussie au moins une fois du premier coup.
   Toutes les réponses proposées sont des notions justes du cours (jamais de phrase fausse à l'écran). */
const F = s => s.replace(/([A-Za-z])(\d+)/g, "$1<sub>$2</sub>");
const BALL = c => `<span style="display:inline-block;width:.95em;height:.95em;border-radius:50%;background:${c};border:2px solid #10251a;vertical-align:-.12em"></span>`;
const PCQ = (o) => Object.assign({pc:true}, o);
LANGS.fr = {name:"français", flag:"🇫🇷", voice:/^fr[-_]FR/i, voice2:/^fr[-_]/i, code:"fr-FR"};

/* Étape 1 · les atomes */
const ATOMS = [["hydrogène","H","blanc","#ffffff"],["carbone","C","noir","#222222"],["azote","N","bleu","#2f6fe0"],["oxygène","O","rouge","#e23b4a"],["chlore","Cl","vert","#2bb24c"]];
const R_PC1 = `Un symbole = <b>une majuscule</b>, parfois suivie d'une minuscule (<b>Cl</b>).`;
const memAtom = a => `${BALL(a[3])} ${a[0]} = <b>${a[1]}</b> · boule ${a[2]}`;
const PC1 = [
  ...ATOMS.map(a => PCQ({key:"sym|"+a[0], ask:"Quel est le symbole de cet atome ?", q:a[0], big:true, a:a[1], pool:ATOMS.map(x=>x[1]), mem:memAtom(a), say:`${a[0]} : ${a[1]}`, rule:R_PC1})),
  ...ATOMS.map(a => PCQ({key:"nom|"+a[1], ask:"Quel atome a ce symbole ?", q:a[1], big:true, a:a[0], pool:ATOMS.map(x=>x[0]), mem:memAtom(a), say:`${a[1]} : ${a[0]}`, rule:R_PC1})),
  ...ATOMS.map(a => PCQ({key:"coul|"+a[0], ask:"Dans les modèles, de quelle couleur est cet atome ?", q:`${a[0]} (${a[1]})`, big:true, a:`${BALL(a[3])} ${a[2]}`, pool:ATOMS.map(x=>`${BALL(x[3])} ${x[2]}`), mem:memAtom(a), say:`${a[0]} : boule ${a[2]}`, rule:"Chaque atome a sa couleur dans les modèles."}))
];

/* Étape 1 · les molécules */
const MOLS = [["eau","H2O","H 2 O",{"hydrogène":2,"oxygène":1}],["dioxygène","O2","O 2",{"oxygène":2}],["diazote","N2","N 2",{"azote":2}],
  ["dihydrogène","H2","H 2",{"hydrogène":2}],["dioxyde de carbone","CO2","C O 2",{"carbone":1,"oxygène":2}],["méthane","CH4","C H 4",{"carbone":1,"hydrogène":4}],
  ["ammoniac","NH3","N H 3",{"azote":1,"hydrogène":3}],["pentane","C5H12","C 5 H 12",{"carbone":5,"hydrogène":12}]];
const R_PC2 = `Le <b>petit chiffre en bas</b> = combien de fois l'atome est là.<br>Pas de chiffre = 1 fois.`;
const compo = m => Object.entries(m[3]).map(([k,n]) => `${n} atome${n>1?"s":""} ${/^[aeiouyhé]/.test(k) ? "d'" : "de "}${k}`).join(" + ");
const memMol = m => `${m[0]} = <b>${F(m[1])}</b><br>${compo(m)}`;
const PC2 = [
  ...MOLS.map(m => PCQ({key:"form|"+m[0], ask:"Quelle est la formule de cette molécule ?", q:m[0], big:true, a:F(m[1]), pool:MOLS.map(x=>F(x[1])), mem:memMol(m), say:`${m[0]} : ${m[2]}`, rule:R_PC2})),
  ...MOLS.map(m => PCQ({key:"mol|"+m[1], ask:"Quelle molécule a cette formule ?", q:F(m[1]), big:true, a:m[0], pool:MOLS.map(x=>x[0]), mem:memMol(m), say:`${m[2]} : ${m[0]}`, rule:R_PC2}))
];

/* Étape 1 · lire une formule */
const R_PC3 = `Un symbole seul (<b>O</b>) = un atome.<br>Des atomes liés (<b>${F("O2")}</b>, <b>${F("H2O")}</b>) = une molécule.`;
const NUMS = ["1","2","3","4","5","6","12"];
const COUNT1 = [["H2O","hydrogène"],["H2O","oxygène"],["CO2","carbone"],["CO2","oxygène"],["CH4","carbone"],["CH4","hydrogène"],["NH3","azote"],["NH3","hydrogène"],["C5H12","carbone"],["C5H12","hydrogène"]];
const DEF1 = ["atome","molécule","formule chimique"];
const PC3 = [
  ...COUNT1.map(([f, at]) => { const m = MOLS.find(x => x[1] === f), n = m[3][at], d = /^[aeiouyhé]/.test(at) ? "d'" : "de ";
    return PCQ({key:"cnt|"+f+"|"+at, ask:"Lis la formule", q:`Dans <b>${F(f)}</b>, combien d'atomes ${d}<b>${at}</b> ?`, a:String(n), pool:NUMS, mem:memMol(m), say:`${m[2]} : ${n} atome${n>1?"s":""} ${d}${at}`, rule:R_PC2}); }),
  ...[["O",0],["O2",1],["H",0],["H2O",1],["C",0],["CO2",1],["N2",1],["Cl",0]].map(([f, mol]) => PCQ({key:"am|"+f, ask:"Atome ou molécule ?", q:F(f), big:true, two:["ATOME","MOLÉCULE"], a:mol ? "MOLÉCULE" : "ATOME",
    mem: mol ? `<b>${F(f)}</b> = une molécule (des atomes liés)` : `<b>${f}</b> = un atome seul`, say: mol ? "une molécule" : "un atome", rule:R_PC3})),
  PCQ({key:"def|atome", ask:"Quel mot correspond ?", q:"Les particules de matière les plus simples. Chaque atome a un nom et un symbole.", a:"atome", pool:DEF1, mem:"<b>atome</b> : la particule de matière la plus simple", say:"Un atome", rule:""}),
  PCQ({key:"def|molécule", ask:"Quel mot correspond ?", q:"Des atomes liés entre eux.", a:"molécule", pool:DEF1, mem:"<b>molécule</b> : des atomes liés entre eux", say:"Une molécule", rule:""}),
  PCQ({key:"def|formule", ask:"Quel mot correspond ?", q:"Elle indique quels atomes forment une molécule, et combien.", a:"formule chimique", pool:DEF1, mem:`<b>formule chimique</b> : ex. ${F("H2O")}`, say:"La formule chimique", rule:R_PC2})
];

/* Étape 2 · transformation physique ou chimique */
const R_PC4 = `<b>Physique</b> : aucun corps nouveau ne se forme (changement d'état).<br><b>Chimique</b> : de nouvelles molécules se forment (combustion).`;
const DEF2 = ["transformation physique","transformation chimique","formule chimique","molécule"];
const PC4 = [
  ...[["La glace fond.",0],["L'eau bout dans la casserole.",0],["L'eau gèle au congélateur.",0],["Le chocolat fond au soleil.",0],["De la buée se forme sur le miroir de la salle de bain.",0],
      ["Le charbon brûle dans le barbecue.",1],["Le gaz brûle sur la cuisinière.",1],["L'essence brûle dans le moteur de la voiture.",1],["Le bois brûle dans la cheminée.",1],["Le carbone brûle avec le dioxygène : du dioxyde de carbone se forme.",1]]
    .map(([s, ch]) => PCQ({key:"tr|"+s, ask:"Cette transformation est…", q:s, two:["PHYSIQUE","CHIMIQUE"], a: ch ? "CHIMIQUE" : "PHYSIQUE",
      mem: ch ? "Combustion : de nouvelles molécules se forment → <b>chimique</b>" : "Changement d'état : aucun corps nouveau → <b>physique</b>",
      say: ch ? "Transformation chimique" : "Transformation physique", rule:R_PC4})),
  PCQ({key:"def|physique", ask:"Quel mot correspond ?", q:"Une transformation où aucun corps nouveau ne se forme.", a:"transformation physique", pool:DEF2, mem:"Ex. : un changement d'état", say:"Transformation physique", rule:R_PC4}),
  PCQ({key:"def|chimique", ask:"Quel mot correspond ?", q:"Une transformation où de nouvelles molécules se forment.", a:"transformation chimique", pool:DEF2, mem:"Ex. : une combustion", say:"Transformation chimique", rule:R_PC4})
];

/* Étape 3 · réactifs et produits */
const R_PC5 = `À <b>gauche</b> de la flèche : les <b>réactifs</b> (consommés).<br>À <b>droite</b> : les <b>produits</b> (formés).`;
const DEF3 = ["réactif","produit","équation de réaction","réaction chimique","transformation chimique"];
const EQS = [
  {key:"e1", parts:["C","+","O2","→","CO2"], left:2},
  {key:"e2", parts:["CH4","+","2 O2","→","CO2","+","2 H2O"], left:3},
  {key:"w1", parts:["méthane","+","dioxygène","→","dioxyde de carbone","+","eau"], left:3, words:true},
  {key:"w2", parts:["pentane","+","dioxygène","→","dioxyde de carbone","+","eau"], left:3, words:true}
];
const eqHTML = (e, hi) => e.parts.map((p, i) => { const t = e.words ? p : F(p);
  return i === hi ? `<span style="background:var(--gold);border-radius:8px;padding:0 6px;box-shadow:0 0 0 2px #10251a">${t}</span>` : t; }).join(" ");
const PC5 = [
  ...[["e1",0],["e1",2],["e1",4],["e2",0],["e2",2],["e2",4],["e2",6],["w1",0],["w1",6],["w2",2],["w2",4]].map(([k, i]) => { const e = EQS.find(x => x.key === k), r = i < e.parts.indexOf("→");
    const name = e.words ? e.parts[i] : F(e.parts[i].replace(/^\d+ /, ""));
    return PCQ({key:"rp|"+k+"|"+i, ask:"La partie en jaune est…", q:eqHTML(e, i), two:["RÉACTIF","PRODUIT"], a: r ? "RÉACTIF" : "PRODUIT",
      mem:`<b>${name}</b> est ${r ? "à gauche de la flèche → un <b>réactif</b>" : "à droite de la flèche → un <b>produit</b>"}`, say: r ? "Un réactif" : "Un produit", rule:R_PC5}); }),
  PCQ({key:"def|réactif", ask:"Quel mot correspond ?", q:"Une espèce chimique consommée pendant la transformation. On l'écrit à gauche de la flèche.", a:"réactif", pool:DEF3, mem:`Ex. : <b>C</b> et <b>${F("O2")}</b> dans C + ${F("O2")} → ${F("CO2")}`, say:"Un réactif", rule:R_PC5}),
  PCQ({key:"def|produit", ask:"Quel mot correspond ?", q:"Une espèce chimique qui se forme pendant la transformation. On l'écrit à droite de la flèche.", a:"produit", pool:DEF3, mem:`Ex. : <b>${F("CO2")}</b> dans C + ${F("O2")} → ${F("CO2")}`, say:"Un produit", rule:R_PC5}),
  PCQ({key:"def|équation", ask:"Quel mot correspond ?", q:"Le bilan de la réaction, écrit avec les formules chimiques des molécules.", a:"équation de réaction", pool:DEF3, mem:`Ex. : C + ${F("O2")} → ${F("CO2")}`, say:"Une équation de réaction", rule:R_PC5}),
  PCQ({key:"def|réaction", ask:"Quel mot correspond ?", q:"Le modèle d'une transformation chimique : il montre seulement l'état initial et l'état final.", a:"réaction chimique", pool:DEF3, mem:"<b>réaction chimique</b> : état initial → état final", say:"Une réaction chimique", rule:""})
];

/* Étape 4 · équilibrer une équation */
const R_PC6 = `On ajoute des nombres <b>devant</b> les molécules, jamais <b>dans</b> la formule.<br>Même nombre de chaque atome à gauche et à droite.`;
const R_PC6b = `Le nombre devant multiplie toute la molécule : <b>2 ${F("H2O")}</b> = 2 × 2 = <b>4</b> atomes d'hydrogène.`;
const DEF4 = ["coefficient","équation équilibrée","conservation des atomes","équation de réaction","réactif","produit"];
const BAL = [ ["CH4","2 O2","CO2","2 H2O"], ["C5H12","8 O2","5 CO2","6 H2O"], ["C7H16","11 O2","7 CO2","8 H2O"], ["C6H12O6","6 O2","6 CO2","6 H2O"] ];
const BLANK = `<span style="display:inline-block;min-width:1.3em;border-bottom:3px solid #10251a;color:#d4343f">?</span>`;
const balHTML = (b, hole) => { const p = b.map((t, i) => { const m = t.match(/^(\d+) (.+)$/); const c = m ? m[1] : "", f = m ? m[2] : t;
    return i === hole ? `${BLANK} ${F(f)}` : `${c ? c + " " : ""}${F(f)}`; }); return `${p[0]} + ${p[1]} → ${p[2]} + ${p[3]}`; };
const PC6 = [
  ...[[0,1],[0,3],[1,1],[1,2],[1,3],[2,1],[2,2],[2,3],[3,1],[3,2]].map(([k, h]) => { const b = BAL[k], n = b[h].split(" ")[0];
    return PCQ({key:"co|"+k+"|"+h, ask:"Quel nombre manque pour équilibrer ?", q:balHTML(b, h), a:n, pool:["2","3","4","5","6","7","8","11"], mem:`<b>${balHTML(b, -1)}</b>`, say:`Il faut ${n}`, rule:R_PC6}); }),
  ...[["2 H2O","hydrogène",4],["2 H2O","oxygène",2],["2 O2","oxygène",4],["5 CO2","oxygène",10],["6 H2O","hydrogène",12]].map(([t, at, n]) => { const [c, f] = t.split(" "), d = /^[aeiouyhé]/.test(at) ? "d'" : "de ";
    return PCQ({key:"cc|"+t+"|"+at, ask:"Compte les atomes", q:`Dans <b>${c} ${F(f)}</b>, combien d'atomes ${d}<b>${at}</b> ?`, a:String(n), pool:["2","4","6","8","10","12"], mem:`<b>${c} ${F(f)}</b> → ${n} atomes ${d}${at}`, say:`${n} atomes ${d}${at}`, rule:R_PC6b}); }),
  PCQ({key:"def|coef", ask:"Quel mot correspond ?", q:"Le nombre qu'on écrit devant une formule pour équilibrer l'équation.", a:"coefficient", pool:DEF4, mem:`Ex. : le <b>2</b> dans 2 ${F("O2")}`, say:"Un coefficient", rule:R_PC6}),
  PCQ({key:"def|équilibrée", ask:"Quel mot correspond ?", q:"Une équation avec le même nombre de chaque atome à gauche et à droite.", a:"équation équilibrée", pool:DEF4, mem:`Ex. : ${F("CH4")} + 2 ${F("O2")} → ${F("CO2")} + 2 ${F("H2O")}`, say:"Une équation équilibrée", rule:R_PC6}),
  PCQ({key:"def|conservation", ask:"Quel mot correspond ?", q:"Pendant une transformation chimique, aucun atome n'est créé ni détruit.", a:"conservation des atomes", pool:DEF4, mem:"Les atomes se réarrangent, ils ne disparaissent pas.", say:"La conservation des atomes", rule:""}),
  PCQ({key:"lavoisier", ask:"Lavoisier, le savant de la conservation, a vécu au…", q:"Lavoisier", big:true, a:"XVIIIe siècle", pool:["XVIe siècle","XVIIe siècle","XVIIIe siècle","XIXe siècle"], mem:"Lavoisier : <b>XVIIIe siècle</b> (18e siècle)", say:"Lavoisier, dix-huitième siècle", rule:""})
];

/* Étape 4 · nouvelles équations corrigées par la prof (cours EPC4 du 10 nov. et EPC4&5 du 13 nov., validé le 16 nov.)
   Ajoutées à l'étape 4 seulement, pour ne pas rouvrir les étapes 1 à 3. */
const ATOMS2 = [["fer","Fe"],["aluminium","Al"]];
const SYM_ALL = [...ATOMS.map(a => a[1]), ...ATOMS2.map(a => a[1])], NOM_ALL = [...ATOMS.map(a => a[0]), ...ATOMS2.map(a => a[0])];
const R_PC7 = `Un symbole = <b>une majuscule</b>, parfois suivie d'une minuscule : <b>Fe</b>, <b>Al</b>.<br>Attention : <b>C</b> = carbone, <b>Cl</b> = chlore.`;
const EQS2 = [
  {key:"al", parts:["4 Al","+","3 O2","→","2 Al2O3"]},
  {key:"alw", parts:["aluminium","+","dioxygène","→","oxyde d'aluminium"], words:true},
  {key:"eth", parts:["C2H6O","+","3 O2","→","2 CO2","+","3 H2O"]},
  {key:"suc", parts:["C6H12O6","+","C6H12O6","→","C12H22O11","+","H2O"]}
];
const AL_EQ = `4 Al + 3 ${F("O2")} → 2 ${F("Al2O3")}`, ETH_EQ = `${F("C2H6O")} + 3 ${F("O2")} → 2 ${F("CO2")} + 3 ${F("H2O")}`,
  SUC_EQ = `${F("C6H12O6")} + ${F("C6H12O6")} → ${F("C12H22O11")} + ${F("H2O")}`;
const AL_BAL = ["4 Al","3 O2","2 Al2O3"];
const alHTML = hole => AL_BAL.map((t, i) => { const [c, f] = t.split(" "); return i === hole ? `${BLANK} ${F(f)}` : `${c} ${F(f)}`; }).join(" + ").replace(/ \+ ([^+]*)$/, " → $1");
const PC7 = [
  ...ATOMS2.map(a => PCQ({key:"sym|"+a[0], ask:"Quel est le symbole de cet atome ?", q:a[0], big:true, a:a[1], pool:SYM_ALL, mem:`${a[0]} = <b>${a[1]}</b>`, say:`${a[0]} : ${a[1]}`, rule:R_PC7})),
  ...ATOMS2.map(a => PCQ({key:"nom|"+a[1], ask:"Quel atome a ce symbole ?", q:a[1], big:true, a:a[0], pool:NOM_ALL, mem:`<b>${a[1]}</b> = ${a[0]}`, say:`${a[1]} : ${a[0]}`, rule:R_PC7})),
  ...[["al",0],["al",4],["alw",4],["eth",0],["eth",6],["suc",4]].map(([k, i]) => { const e = EQS2.find(x => x.key === k), r = i < e.parts.indexOf("→");
    const name = e.words ? e.parts[i] : F(e.parts[i].replace(/^\d+ /, ""));
    return PCQ({key:"rp|"+k+"|"+i, ask:"La partie en jaune est…", q:eqHTML(e, i), two:["RÉACTIF","PRODUIT"], a: r ? "RÉACTIF" : "PRODUIT",
      mem:`<b>${name}</b> est ${r ? "à gauche de la flèche → un <b>réactif</b>" : "à droite de la flèche → un <b>produit</b>"}`, say: r ? "Un réactif" : "Un produit", rule:R_PC5}); }),
  ...[0,1,2].map(h => { const n = AL_BAL[h].split(" ")[0];
    return PCQ({key:"co|al|"+h, ask:"Quel nombre manque pour équilibrer ?", q:alHTML(h), a:n, pool:["2","3","4","5","6"], mem:`<b>${AL_EQ}</b><br>Al · 4 = 2 × 2 · O · 3 × 2 = 6 = 2 × 3`, say:`Il faut ${n}`, rule:R_PC6}); }),
  ...[[1,"3"],[2,"2"],[3,"3"]].map(([h, n]) => PCQ({key:"co|eth|"+h, ask:"Quel nombre manque pour équilibrer ?", q:balHTML(["C2H6O","3 O2","2 CO2","3 H2O"], h), a:n, pool:["2","3","4","5","6"],
    mem:`<b>${ETH_EQ}</b><br>C · 2 = 2 · H · 6 = 2 × 3 · O · 1 + 3 × 2 = 7 = 2 × 2 + 3`, say:`Il faut ${n}`, rule:R_PC6})),
  ...[["2 Al2O3","aluminium",4],["2 Al2O3","oxygène",6],["3 O2","oxygène",6],["3 H2O","hydrogène",6]].map(([t, at, n]) => { const [c, f] = t.split(" "), d = /^[aeiouyhé]/.test(at) ? "d'" : "de ";
    return PCQ({key:"cc|"+t+"|"+at, ask:"Compte les atomes", q:`Dans <b>${c} ${F(f)}</b>, combien d'atomes ${d}<b>${at}</b> ?`, a:String(n), pool:["2","3","4","6","8","12"], mem:`<b>${c} ${F(f)}</b> → ${n} atomes ${d}${at}`, say:`${n} atomes ${d}${at}`, rule:R_PC6b}); })
];

/* Étape 5 · la masse volumique (chapitre 5, livre p. 94, cours EPC5 du 20 novembre · validée le lundi 23 novembre 2026)
   Le qualitatif vu en classe (définition, flotter ou couler). Le calcul est à l'étape 6. Exemples du livre : pétrole, eau, huile, glycérine. */
const R_PC8 = "<b>La masse volumique</b> : masse d'une substance pour 1 m³ (ou 1 L) de celle-ci.";
const R_PC8b = "Pour qu'une substance flotte sur un liquide, il faut que sa <b>masse volumique</b> soit <b>inférieure</b> à celle du liquide.";
const R_PC8c = "Expérience de Samia · <b>même volume</b> : la masse du pétrole est plus petite que celle de l'eau · <b>même masse</b> : le volume du pétrole est plus grand.";
const FC = ["FLOTTE","COULE"], GP = ["PLUS GRANDE","PLUS PETITE"], GPm = ["PLUS GRAND","PLUS PETIT"];
const PC8 = [
  PCQ({key:"mv|def", ask:"Quel mot correspond ?", q:"La masse d'une substance pour 1 m³ (ou 1 L) de celle-ci.", a:"masse volumique", pool:["masse volumique","masse","volume"], mem:R_PC8, say:"La masse volumique", rule:R_PC8}),
  PCQ({key:"mv|petrole", ask:"Versé sur l'eau de mer, le pétrole…", q:"🛢️ le pétrole", big:true, two:FC, a:"FLOTTE", mem:"La masse volumique du pétrole est <b>inférieure</b> à celle de l'eau de mer, donc il <b>flotte</b>.", say:"Le pétrole flotte", rule:R_PC8b}),
  PCQ({key:"mv|huile", ask:"Versée sur l'eau, l'huile…", q:"🫒 l'huile", big:true, two:FC, a:"FLOTTE", mem:"La masse volumique de l'huile est <b>inférieure</b> à celle de l'eau, donc elle <b>flotte</b>.", say:"L'huile flotte", rule:R_PC8b}),
  PCQ({key:"mv|glyc", ask:"Versée dans l'eau, la glycérine…", q:"🧴 la glycérine", big:true, two:FC, a:"COULE", mem:"La masse volumique de la glycérine est <b>supérieure</b> à celle de l'eau, donc elle <b>coule</b>.", say:"La glycérine coule", rule:R_PC8b}),
  PCQ({key:"mv|huileglyc", ask:"Versée sur la glycérine, l'huile…", q:"🫒 l'huile sur la glycérine", two:FC, a:"FLOTTE", mem:"La masse volumique de l'huile est <b>inférieure</b> à celle de la glycérine, donc elle <b>flotte</b>.", say:"L'huile flotte", rule:R_PC8b}),
  PCQ({key:"mv|inf", ask:"Sa masse volumique est inférieure à celle du liquide. La substance…", q:"masse volumique <b>inférieure</b>", two:FC, a:"FLOTTE", mem:R_PC8b, say:"Elle flotte", rule:R_PC8b}),
  PCQ({key:"mv|sup", ask:"Sa masse volumique est supérieure à celle du liquide. La substance…", q:"masse volumique <b>supérieure</b>", two:FC, a:"COULE", mem:"Masse volumique <b>supérieure</b> à celle du liquide, donc elle <b>coule</b>.", say:"Elle coule", rule:R_PC8b}),
  PCQ({key:"mv|mVpet", ask:"Même volume. La masse du pétrole est … que celle de l'eau.", q:"⚖️ même volume", two:GP, a:"PLUS PETITE", mem:"Même volume : m pétrole &lt; m eau.", say:"Plus petite", rule:R_PC8c}),
  PCQ({key:"mv|mVeau", ask:"Même volume. La masse de l'eau est … que celle du pétrole.", q:"⚖️ même volume", two:GP, a:"PLUS GRANDE", mem:"Même volume : m eau &gt; m pétrole.", say:"Plus grande", rule:R_PC8c}),
  PCQ({key:"mv|Vmpet", ask:"Même masse. Le volume du pétrole est … que celui de l'eau.", q:"🧪 même masse", two:GPm, a:"PLUS GRAND", mem:"Même masse : V pétrole &gt; V eau.", say:"Plus grand", rule:R_PC8c}),
  PCQ({key:"mv|Vmeau", ask:"Même masse. Le volume de l'eau est … que celui du pétrole.", q:"🧪 même masse", two:GPm, a:"PLUS PETIT", mem:"Même masse : V eau &lt; V pétrole.", say:"Plus petit", rule:R_PC8c}),
  PCQ({key:"mv|rhopet", ask:"La masse volumique du pétrole est … que celle de l'eau.", q:"🛢️ pétrole · 💧 eau", two:GP, a:"PLUS PETITE", mem:"Le pétrole flotte sur l'eau, donc sa masse volumique est <b>plus petite</b>.", say:"Plus petite", rule:R_PC8b}),
  PCQ({key:"mv|rhoglyc", ask:"La masse volumique de la glycérine est … que celle de l'eau.", q:"🧴 glycérine · 💧 eau", two:GP, a:"PLUS GRANDE", mem:"La glycérine coule dans l'eau, donc sa masse volumique est <b>plus grande</b>.", say:"Plus grande", rule:R_PC8b})
];

/* Étape 6 · calculer une masse volumique (chapitre 5, activités 2 et 3, livre p. 95-96, bilan p. 98,
   cours EPC4&5 du mardi 24 novembre 2026 · validée le mardi 24 novembre 2026).
   Les nombres des calculs sont ceux de l'appli, jamais ceux de la prof ni du livre (1,26 g/mL, 1,35 kg/L…). */
const R_PC9 = "ρ = m ÷ V · je divise la masse par le volume. Plus petite que l'eau (1 g/mL), donc ça flotte. (bilan du chapitre 5, p. 98)";
const R_PC9u = "Des <b>g</b> et des <b>mL</b>, donc des <b>g/mL</b> · des <b>kg</b> et des <b>L</b>, donc des <b>kg/L</b> · des <b>kg</b> et des <b>m³</b>, donc des <b>kg/m³</b>.";
const R_PC9e = "L'eau · <b>1 kg/L = 1 g/mL = 1 000 kg/m³</b>";
const PC9_CALC = [[40,50,"g","mL","0,8","1,25","2 000"],[30,20,"g","mL","1,5","0,67","600"],[9,10,"kg","L","0,9","1,1","90"],[24,12,"kg","L","2","0,5","288"],[60,100,"g","mL","0,6","1,67","6 000"]];
const PC9_FC = [["0,8 g/mL","FLOTTE"],["1,5 g/mL","COULE"],["0,9 kg/L","FLOTTE"],["2 kg/L","COULE"],["0,6 g/mL","FLOTTE"]];
const PC9 = [
  PCQ({key:"rho|calc", ask:"Quel calcul donne la masse volumique ρ ?", q:"ρ = ?", big:true, a:"m ÷ V", pool:["m ÷ V","V ÷ m","m × V"], mem:"<b>ρ = m ÷ V</b> · la masse divisée par le volume", say:"rhô égale m divisé par V", rule:R_PC9}),
  PCQ({key:"rho|m", ask:"Je connais ρ et V. Pour trouver la masse m…", q:"m = ?", big:true, a:"m = ρ × V", pool:["m = ρ × V","m = ρ ÷ V","m = V ÷ ρ"], mem:"<b>m = ρ × V</b> (bilan du chapitre 5, p. 98)", say:"m égale rhô fois V", rule:R_PC9}),
  PCQ({key:"rho|lit", ask:"La lettre ρ se lit…", q:"ρ", big:true, a:"rhô", pool:["rhô","masse","volume"], mem:"<b>ρ</b> se lit « rhô » : c'est la masse volumique.", say:"rhô", rule:R_PC9}),
  PCQ({key:"rho|eau", ask:"La masse volumique de l'eau est…", q:"💧 l'eau", big:true, a:"1 g/mL", pool:["1 g/mL","10 g/mL","100 g/mL"], mem:R_PC9e, say:"1 gramme par millilitre", rule:R_PC9e}),
  PCQ({key:"rho|u1", ask:"La masse est en g et le volume en mL. ρ est en…", q:"g et mL", big:true, a:"g/mL", pool:["g/mL","kg/L","kg/m³"], mem:R_PC9u, say:"grammes par millilitre", rule:R_PC9u}),
  PCQ({key:"rho|u2", ask:"La masse est en kg et le volume en L. ρ est en…", q:"kg et L", big:true, a:"kg/L", pool:["g/mL","kg/L","kg/m³"], mem:R_PC9u, say:"kilogrammes par litre", rule:R_PC9u}),
  ...PC9_CALC.map(([m, v, um, uv, ok, w1, w2]) => { const u = um + "/" + uv;
    return PCQ({key:"rho|c|" + m + "|" + v, ask:`m = ${m} ${um} et V = ${v} ${uv}. Combien vaut ρ ?`, q:`ρ = ${m} ÷ ${v}`, a:`${ok} ${u}`, pool:[`${ok} ${u}`, `${w1} ${u}`, `${w2} ${u}`],
      mem:`ρ = m ÷ V = ${m} ÷ ${v} = <b>${ok} ${u}</b>`, say:`${ok} ${u === "g/mL" ? "gramme par millilitre" : "kilogramme par litre"}`, rule:R_PC9}); }),
  ...PC9_FC.map(([r, a]) => PCQ({key:"rho|fc|" + r, ask:"Dans l'eau (1 g/mL = 1 kg/L), l'objet…", q:`ρ = ${r}`, big:true, two:FC, a,
    mem:`${r} est ${a === "FLOTTE" ? "plus petit" : "plus grand"} que l'eau (1), donc l'objet <b>${a === "FLOTTE" ? "flotte" : "coule"}</b>.`, say: a === "FLOTTE" ? "Il flotte" : "Il coule", rule:R_PC9}))
];

Object.assign(CATS, {
  pc9:{list:PC9, pc:true, lang:"fr", dirFixed:false, label:"Physique-chimie · calculer une masse volumique", sub:"Physique-chimie · calculer ρ"},
  pc8:{list:PC8, pc:true, lang:"fr", dirFixed:false, label:"Physique-chimie · la masse volumique", sub:"Physique-chimie · la masse volumique"},
  pc1:{list:PC1, pc:true, lang:"fr", dirFixed:false, label:"Physique-chimie · les atomes", sub:"Physique-chimie · les atomes"},
  pc2:{list:PC2, pc:true, lang:"fr", dirFixed:false, label:"Physique-chimie · les molécules", sub:"Physique-chimie · les molécules"},
  pc3:{list:PC3, pc:true, lang:"fr", dirFixed:false, label:"Physique-chimie · lire une formule", sub:"Physique-chimie · lire une formule"},
  pc4:{list:PC4, pc:true, lang:"fr", dirFixed:false, label:"Physique-chimie · physique ou chimique ?", sub:"Physique-chimie · physique ou chimique ?"},
  pc5:{list:PC5, pc:true, lang:"fr", dirFixed:false, label:"Physique-chimie · réactifs et produits", sub:"Physique-chimie · réactifs et produits"},
  pc6:{list:PC6, pc:true, lang:"fr", dirFixed:false, label:"Physique-chimie · équilibrer", sub:"Physique-chimie · équilibrer une équation"},
  pc7:{list:PC7, pc:true, lang:"fr", dirFixed:false, label:"Physique-chimie · nouvelles équations", sub:"Physique-chimie · aluminium, alcool, sucre"}
});
["pc1","pc2","pc3","pc4","pc5","pc6","pc7","pc8","pc9"].forEach(c => PER_THEME[c] = [["pc",false]]);
SUBJECTS.pc = {label:"🧪 PHYSIQUE-CHIMIE", themes:["pc1","pc2","pc3","pc4","pc5","pc6","pc7","pc8","pc9"]};

/* Les étapes, dans l'ordre du cours */
const PC_STEPS = [
  {title:"Atomes et molécules", themes:["pc1","pc2","pc3"], yt:"4I-Al7cxsII",
   cards:[["Un atome","Les particules de matière les plus simples.<br>Chaque atome a un <b>nom</b> et un <b>symbole</b>."],
     ...ATOMS.map(a => [`${BALL(a[3])} ${a[0]}`, `Symbole : <b>${a[1]}</b><br>Dans les modèles : boule <b>${a[2]}</b>`]),
     ["Le symbole", "Une <b>majuscule</b>, parfois suivie d'une minuscule : <b>C</b>, <b>Cl</b>."],
     ["Une molécule", "Des atomes <b>liés</b> entre eux."],
     ["La formule chimique", `Elle dit quels atomes forment la molécule, et combien.<br>Le <b>petit chiffre en bas</b> = le nombre d'atomes. Pas de chiffre = 1.`],
     ...MOLS.map(m => [m[0], `<b>${F(m[1])}</b><br>${compo(m)}`]),
     ["Atome ou molécule ?", `<b>O</b> = un atome seul.<br><b>${F("O2")}</b> = une molécule (2 atomes d'oxygène liés).`]]},
  {title:"Physique ou chimique ?", themes:["pc4"], pt:"r2Q1Adiq1aimJ4Bqa1aN58",
   cards:[["Transformation physique","<b>Aucun corps nouveau</b> ne se forme.<br>Ex. : la glace qui fond (changement d'état)."],
     ["Transformation chimique","De <b>nouvelles molécules</b> se forment.<br>Ex. : le charbon qui brûle (combustion)."],
     ["Un changement d'état","fondre, geler, bouillir…<br>→ transformation <b>physique</b>"],
     ["Une combustion","quelque chose brûle avec le dioxygène<br>→ transformation <b>chimique</b>"]]},
  {title:"Réactifs et produits", themes:["pc5"], yt:"T1fKvBC5cOg",
   cards:[["Un réactif","Il est <b>consommé</b>.<br>On l'écrit à <b>gauche</b> de la flèche."],
     ["Un produit","Il se <b>forme</b>.<br>On l'écrit à <b>droite</b> de la flèche."],
     ["L'équation de réaction",`Le bilan avec les formules :<br><b>C + ${F("O2")} → ${F("CO2")}</b><br>réactifs → produit`],
     ["La réaction chimique","Le modèle d'une transformation chimique :<br><b>état initial → état final</b>."],
     ["Les atomes se réarrangent","Les molécules des réactifs sont détruites,<br>mais <b>pas leurs atomes</b>."]]},
  {title:"Équilibrer une équation", themes:["pc6","pc7"], yt:"02x5rNgtWvQ",
   cards:[["La conservation des atomes","Aucun atome n'est <b>créé</b> ni <b>détruit</b>."],
     ["Lavoisier","Le savant de la conservation.<br>Il a vécu au <b>XVIIIe siècle</b> (18e)."],
     ["Une équation équilibrée","Le <b>même nombre</b> de chaque atome à gauche et à droite."],
     ["Le coefficient",`Le nombre <b>devant</b> la molécule : le <b>2</b> dans 2 ${F("O2")}.<br>On ne touche <b>jamais</b> à la formule.`],
     ["Compter avec le coefficient",`2 ${F("H2O")} = 2 × 2 = <b>4</b> atomes d'hydrogène<br>et 2 × 1 = <b>2</b> atomes d'oxygène.`],
     ["La méthode",`${F("CH4")} + 2 ${F("O2")} → ${F("CO2")} + 2 ${F("H2O")}<br>C : 1 = 1 · H : 4 = 4 · O : 4 = 2 + 2 ✅`],
     ["Deux nouveaux atomes","<b>fer</b> = Fe<br><b>aluminium</b> = Al"],
     ["Ajuster une équation","<b>Ajuster</b> = <b>équilibrer</b>."],
     ["Le feu d'artifice (ex. 28)",`aluminium + dioxygène → oxyde d'aluminium<br><b>${AL_EQ}</b>`],
     ["L'alcool à brûler",`<b>${ETH_EQ}</b><br>O · 1 + 3 × 2 = 7 = 2 × 2 + 3`],
     ["La synthèse du sucre (ex. 25)",`fructose + glucose → saccharose + eau<br><b>${SUC_EQ}</b>`]]},
  {title:"La masse volumique", themes:["pc8"], yt:"LwGhoBM-cTE",
   cards:[["La masse volumique","Masse d'une substance pour <b>1 m³</b> (ou <b>1 L</b>) de celle-ci."],
     ["Le pétrole sur l'eau de mer","Le pétrole <b>flotte</b> sur l'eau de mer."],
     ["Même volume","La masse du pétrole est <b>plus petite</b> que celle de l'eau.<br>m pétrole &lt; m eau"],
     ["Même masse","Le volume du pétrole est <b>plus grand</b> que celui de l'eau.<br>V pétrole &gt; V eau"],
     ["Flotter ou couler ?","Pour qu'une substance flotte sur un liquide, il faut que sa masse volumique soit <b>inférieure</b> à celle du liquide."],
     ["Huile et glycérine","L'huile <b>flotte</b> sur l'eau.<br>La glycérine <b>coule</b> dans l'eau."]]},
  /* Étape 6 (mardi 24 novembre 2026) · vidéo obligatoire : le bouton « J'AI REGARDÉ » s'active après la durée de la vidéo (2 min 10). */
  {title:"Calculer une masse volumique", themes:["pc9"], yt:"LwGhoBM-cTE", wait:130,
   cards:[["La formule","<b>ρ = m ÷ V</b> (ρ se lit « rhô »)<br>et <b>m = ρ × V</b>"],
     ["L'eau","<b>1 kg/L = 1 g/mL = 1 000 kg/m³</b>"],
     ["Flotter ou couler ?","ρ de l'objet <b>plus petite</b> que ρ de l'eau, donc il <b>flotte</b>.<br><b>Plus grande</b>, donc il <b>coule</b>."],
     ["La méthode en 4 étapes","1. je repère m et V<br>2. je vérifie les unités<br>3. je divise m par V<br>4. je compare"]]}
];
function pcOkGet(){ try { return JSON.parse(localStorage.getItem("pcOk") || "{}"); } catch(e){ return {}; } }
function pcOkAdd(c, w){ const o = pcOkGet(); o[c + "|" + w.key] = 1; try { localStorage.setItem("pcOk", JSON.stringify(o)); } catch(e){} }
const pcOkHas = (c, w, o) => !!(o || pcOkGet())[c + "|" + w.key];
function pcSeenGet(){ try { return JSON.parse(localStorage.getItem("pcSeen") || "{}"); } catch(e){ return {}; } }
function pcSeenSet(k){ const o = pcSeenGet(); o[k] = 1; try { localStorage.setItem("pcSeen", JSON.stringify(o)); } catch(e){} }
function pcCntGet(){ try { const o = JSON.parse(localStorage.getItem("pcCnt") || "{}"); o.t = o.t || [0,0,0,0]; o.m = o.m || [0,0,0,0]; o.lt = o.lt || []; o.lm = o.lm || []; return o; } catch(e){ return {t:[0,0,0,0], m:[0,0,0,0], lt:[], lm:[]}; } }
function pcCntAdd(kind, st){ const o = pcCntGet(); if (st >= PC_STEPS.length) st = PC_STEPS.length - 1; o[kind][st] = (o[kind][st] || 0) + 1; o["l" + kind][st] = new Date().toISOString(); try { localStorage.setItem("pcCnt", JSON.stringify(o)); } catch(e){} }
let pcTrainDone = false;
function pcProgress(s){ const o = pcOkGet(); let ok = 0, tot = 0;
  PC_STEPS[s].themes.forEach(c => CATS[c].list.forEach(w => { tot++; if (pcOkHas(c, w, o)) ok++; })); return {ok, tot}; }
/* Étape en cours = la première étape pas encore terminée (PC_STEPS.length = tout est terminé) */
function pcStep(){ for (let s = 0; s < PC_STEPS.length; s++){ const p = pcProgress(s); if (p.ok < p.tot) return s; } return PC_STEPS.length; }
/* Thèmes proposés : l'étape en cours ; 1 match sur 4 en révision des étapes finies */
let pcSel = null;
function pcPool(){
  if (pcSel !== null && PC_STEPS[pcSel]) return PC_STEPS[pcSel].themes;
  const cur = pcStep(), P = playsGet();
  if (cur >= PC_STEPS.length) return SUBJECTS.pc.themes;
  const now = PC_STEPS[cur].themes, old = PC_STEPS.slice(0, cur).flatMap(s => s.themes);
  return old.length && (P._pcn || 0) % 4 === 3 ? old : now;
}
function pcScreen(sub){
  locked = true; $("dir").hidden = true; $("track").innerHTML = ""; resetScene();
  $("sub").textContent = sub || "Physique-chimie · chapitre 4";
  curLang = "fr"; pickVoice();
  try { window.scrollTo({top:0}); } catch(e){}
}
function pcHome(){
  pcSel = null;
  pcScreen();
  const cur = pcStep(), seen = pcSeenGet(), done = cur >= PC_STEPS.length;
  const rows = PC_STEPS.map((s, i) => { const p = pcProgress(i);
    const st = i < cur ? "✅" : "▶️";
    return `<button type="button" class="pcrow${i === cur ? " now" : ""}" data-step="${i}">
      <span class="pcst">${st}</span><span class="pct">${i+1}. ${s.title}</span><span class="pcn">${i <= cur ? p.ok + "/" + p.tot : ""}</span></button>`; }).join("");
  const firstTime = !done && !seen["v" + cur];
  const K = pcCntGet(), pk = pcProgress(Math.min(cur, PC_STEPS.length - 1)), left = pk.tot - pk.ok;
  const info = done ? "" : `<div class="pcinfo">
      <div class="pcbar"><span style="width:${Math.round(100*pk.ok/pk.tot)}%"></span></div>
      <div><b>${pk.ok} questions réussies sur ${pk.tot}</b>${cur < PC_STEPS.length - 1 ? ` · encore <b>${left}</b> pour ouvrir l'étape ${cur+2}` : ` · encore <b>${left}</b> pour finir`}</div>
      <div>🃏 ${K.t[cur] || 0} entraînement${(K.t[cur]||0)>1?"s":""} · ⚽ ${K.m[cur] || 0} match${(K.m[cur]||0)>1?"s":""} à cette étape</div>
    </div>`;
  $("game").innerHTML = `<div class="setup pc">
      <h2>🧪 PHYSIQUE-CHIMIE</h2>
      <button class="next dsbtn" type="button" id="pcds">🎯 SPÉCIAL DS · CHAPITRES 1 ET 2</button>
      <div class="pcsub">Les transformations chimiques · ${done ? "toutes les étapes sont finies 🎉" : "étape " + (cur+1) + " sur " + PC_STEPS.length}</div>
      <div class="pcrows">${rows}</div>
      ${info}
      ${done ? `<button class="next" type="button" id="pcm">⚽ MATCH DE RÉVISION</button>`
        : firstTime ? `<button class="next" type="button" id="pcv">🎬 REGARDER LA VIDÉO</button>`
        : `<div class="pcbtns"><button class="next" type="button" id="pct" style="flex:1">🃏 ENTRAÎNEMENT</button><button class="next" type="button" id="pcm" style="flex:1">⚽ MATCH</button></div>
           <button class="dir" type="button" id="pcv">🎬 Revoir la vidéo</button>`}
      <button class="dir" type="button" id="pcback">↩️ Changer de matière</button>
    </div>`;
  if ($("pcm")) $("pcm").onclick = pcMatch;
  if ($("pct")) $("pct").onclick = () => pcCards(cur, 0);
  if ($("pcv")) $("pcv").onclick = () => pcVideo(cur);
  $("pcds").onclick = dsHome;
  $("pcback").onclick = setup;
  document.querySelectorAll("[data-step]").forEach(b => b.onclick = () => { const i = +b.dataset.step; pcSel = i; pcVideo(i); });
}
let pcWaitT = null;
function pcVideo(s){
  const S = PC_STEPS[s];
  pcScreen("Physique-chimie · étape " + (s+1));
  if (pcWaitT) { clearInterval(pcWaitT); pcWaitT = null; }
  const src = S.yt ? `https://www.youtube-nocookie.com/embed/${S.yt}?rel=0&playsinline=1` : `https://tube-sciences-technologies.apps.education.fr/videos/embed/${S.pt}`;
  const link = S.yt ? `https://www.youtube.com/watch?v=${S.yt}` : `https://tube-sciences-technologies.apps.education.fr/w/${S.pt}`;
  /* Vidéo obligatoire (étape 6) : tant qu'elle n'a jamais été validée, le bouton attend la durée de la vidéo. */
  let wait = S.wait && !pcSeenGet()["v" + s] ? S.wait : 0;
  const lab = () => wait > 0 ? `⏳ REGARDE LA VIDÉO · ${Math.floor(wait / 60)} min ${String(wait % 60).padStart(2, "0")}` : "✅ J'AI REGARDÉ";
  $("game").innerHTML = `<div class="setup pc">
      <h2>🎬 ÉTAPE ${s+1}</h2>
      <div class="pcsub" style="margin-top:-6px"><b>${S.title}</b></div>
      <div class="pcvid"><iframe src="${src}" title="Vidéo : ${S.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      ${S.tip ? `<div class="pcsub"><b>${S.tip}</b></div>` : ""}
      <div class="pcsub">La vidéo ne s'affiche pas ? <a href="${link}" target="_blank" rel="noopener">Ouvre-la ici</a>.</div>
      <button class="next" type="button" id="pcok"${wait ? " disabled style=\"opacity:.5\"" : ""}>${lab()}</button>
      <button class="dir" type="button" id="pcback">↩️ Retour aux étapes</button>
    </div>`;
  if (wait) pcWaitT = setInterval(() => { const b = $("pcok"); if (!b) { clearInterval(pcWaitT); pcWaitT = null; return; }
    wait--; b.textContent = lab(); if (wait <= 0) { clearInterval(pcWaitT); pcWaitT = null; b.disabled = false; b.style.opacity = ""; } }, 1000);
  $("pcok").onclick = () => { if (wait > 0) return; pcSeenSet("v" + s); pcCards(s, 0); };
  $("pcback").onclick = () => { if (pcWaitT) { clearInterval(pcWaitT); pcWaitT = null; } pcHome(); };
}
function pcCards(s, k){
  const S = PC_STEPS[s], C = S.cards, [front, back] = C[k];
  pcScreen("Physique-chimie · étape " + (s+1) + " · entraînement");
  const last = k === C.length - 1;
  if (k === 0) pcTrainDone = false;
  if (last && !pcTrainDone) { pcTrainDone = true; pcCntAdd("t", s); pcSeenSet("c" + s); }
  $("game").innerHTML = `<div class="setup pc">
      <div class="pcsub">🃏 Entraînement · carte ${k+1} sur ${C.length} · touche la carte pour la retourner</div>
      <button type="button" class="flip" id="flip"><span class="ff">${front}</span><span class="fb" hidden>${back}</span><span class="fh">👆</span></button>
      <div class="pcbtns">
        <button class="dir" type="button" id="prev" ${k ? "" : "disabled"}>◀ Avant</button>
        <button class="next" type="button" id="nxt" style="flex:2">${last ? "⚽ AU MATCH !" : "CARTE SUIVANTE ▶"}</button>
      </div>
      <button class="dir" type="button" id="pcback">↩️ Retour aux étapes</button>
    </div>`;
  const plainTxt = h => h.replace(/<sub>(\d+)<\/sub>/g, " $1 ").replace(/<br>/g, ". ").replace(/<[^>]+>/g, "").replace(/→/g, ",").replace(/·/g, ",").replace(/ρ/g, "rhô").replace(/÷/g, " divisé par ").replace(/\s+/g, " ");
  let shown = false;
  $("flip").onclick = () => {
    shown = !shown;
    $("flip").querySelector(".fb").hidden = !shown; $("flip").querySelector(".fh").hidden = shown;
    $("flip").classList.toggle("on", shown);
    if (shown) speakPC(plainTxt(front) + ". " + plainTxt(back));
  };
  $("prev").onclick = () => pcCards(s, k - 1);
  $("nxt").onclick = () => { if (!last) return pcCards(s, k + 1); pcSeenSet("c" + s); pcMatch(); };
  $("pcback").onclick = pcHome;
}
let pcStepAtStart = 0;
function pcMatch(){
  subject = "pc";
  const P = playsGet(); P._pcn = (P._pcn || 0) + 1; try { localStorage.setItem("plays", JSON.stringify(P)); } catch(e){}
  pickTheme(); newMatch();
}
function askPC(){
  const item = queue[pos], w = item.w;
  const opts = w.two ? w.two.slice() : shuffle([w.a, ...shuffle(w.pool.filter(x => x !== w.a)).slice(0, 2)]);
  $("game").innerHTML = `
    <div class="card">
      <div class="ask">${w.ask}</div>
      <div class="${w.big ? "word" : "sent"}">${w.q}</div>
    </div>
    <div class="choices"${w.two ? ' style="flex-direction:row"' : ""}>${opts.map((o,i)=>`<button class="choice${w.two ? "" : " sentc"}" id="c${i}" type="button"${w.two ? ' style="flex:1;min-height:72px;font-size:21px;padding:10px 4px"' : ""}>${o}</button>`).join("")}</div>`;
  opts.forEach((o,i) => $("c"+i).onclick = () => {
    if (locked) return; locked = true;
    const ok = o === w.a; rec(w, ok ? "ok" : "no");
    animate(ok, w.two ? (i ? 110 : -110) : [-110,0,110][i]);
    if (!ok) requeue(item);
    result(ok ? "ok" : "no", ok ? "" : NOTE_NO, w.a, w.mem, "", w.rule, false);
    speakPC(w.say);
  });
}

/* ===== PHYSIQUE-CHIMIE · SPÉCIAL DS (mardi 17 novembre 2026) · chapitres 1 et 2 =====
   Séance à part : elle ne touche pas aux étapes du chapitre 4 ni à leurs compteurs.
   Notions = livre, chapitre 1 « Bilan » (p. 26) et chapitre 2 « Je retiens par l'image » (p. 45), cours du 18 septembre.
   Vidéos = celles validées par Margaux (ch. 1 et ch. 2). Toutes les réponses proposées sont des notions ou des valeurs justes du cours. */
const DS_VIDS = [
  {yt:"tNEY_mwgOUk", t:"Chapitre 1 · la distance Terre-Lune et la vitesse de la lumière"},
  {yt:"AOGaDn-BmlM", t:"Chapitre 2 · la masse d'un litre d'air"}
];
const DS_CARDS = [
  ["💥 Le Big Bang","Il y a <b>13,7 milliards d'années</b>."],
  ["☀️ Le système solaire","Une étoile, le <b>Soleil</b>,<br>et <b>8 planètes</b> qui tournent autour."],
  ["🪐 Les planètes géantes","Les <b>4 planètes les plus éloignées</b> du Soleil."],
  ["📏 L'unité astronomique (UA)","Pour les distances <b>dans</b> le système solaire.<br>1 UA ≈ distance Terre-Soleil ≈ <b>150 000 000 km</b>."],
  ["✨ L'année-lumière","Une <b>distance</b> (pas une durée).<br>Pour les distances <b>au-delà</b> du système solaire."],
  ["🌀 Notre galaxie","La <b>Voie lactée</b>."],
  ["🔢 Du plus petit au plus grand","planète → étoile → système solaire → galaxie → Univers"],
  ["💡 La vitesse de la lumière","Environ <b>300 000 km/s</b> dans le vide."],
  ["⏱️ Calculer une durée","<b>t = d ÷ v</b><br>Soleil-Terre : 150 000 000 ÷ 300 000 = 500 s = <b>8 min 20 s</b>"],
  ["🫁 La composition de l'air","<b>78 %</b> de diazote<br><b>21 %</b> de dioxygène<br>1 % d'autres gaz"],
  ["🥤 Un mélange homogène","L'air est un <b>mélange homogène</b>."],
  ["❄️ L'air liquide","On <b>abaisse la température</b> : l'air devient liquide.<br>Puis on sépare les gaz par <b>distillation</b>."],
  ["⚖️ L'air a une masse","<b>1 L d'air = 1,3 g</b><br>(à 0 °C, au niveau de la mer)"],
  ["⬇️ Moins de 1,3 g quand…","l'<b>humidité augmente</b><br>la <b>pression baisse</b><br>la <b>température augmente</b>"]
];
const R_DS1 = "Big Bang · il y a <b>13,7 milliards d'années</b>.";
const R_DSS = "Le système solaire = le <b>Soleil</b> + <b>8 planètes</b>. Les 4 plus éloignées sont les <b>planètes géantes</b>.";
const R_DSU = "<b>UA</b> = distances <b>dans</b> le système solaire (1 UA ≈ 150 000 000 km).<br><b>Année-lumière</b> = distances <b>au-delà</b>. C'est une <b>distance</b>.";
const R_DSL = "Lumière ≈ <b>300 000 km/s</b> · <b>t = d ÷ v</b>";
const R_DSO = "planète → étoile → système solaire → galaxie → Univers";
const R_DSA = "Air = <b>78 %</b> de diazote · <b>21 %</b> de dioxygène · 1 % d'autres gaz. C'est un <b>mélange homogène</b>.";
const R_DSM = "<b>1 L d'air = 1,3 g</b>. Moins quand l'humidité augmente, la pression baisse ou la température augmente.";
const R_DSD = "Air liquide : on <b>abaisse la température</b>, puis on sépare les gaz par <b>distillation</b>.";
const DSQ = (o) => o;
const DS_ITEMS = [
  DSQ({k:"bigbang", ask:"Le Big Bang, c'était il y a…", q:"💥 Le Big Bang", a:"13,7 milliards d'années", pool:["13,7 milliards d'années","13,7 millions d'années","1 370 ans"], rule:R_DS1}),
  DSQ({k:"planetes", ask:"Combien de planètes tournent autour du Soleil ?", q:"☀️ Le système solaire", a:"8", pool:["6","8","10"], rule:R_DSS}),
  DSQ({k:"geantes", ask:"Les 4 planètes les plus éloignées du Soleil sont…", q:"🪐", a:"des planètes géantes", pool:["des planètes géantes","des étoiles","des galaxies"], rule:R_DSS}),
  DSQ({k:"ua_dans", ask:"Pour les distances DANS le système solaire, on utilise…", q:"📏", two:["UNITÉ ASTRONOMIQUE","ANNÉE-LUMIÈRE"], a:"UNITÉ ASTRONOMIQUE", rule:R_DSU}),
  DSQ({k:"al_dela", ask:"Pour les distances AU-DELÀ du système solaire, on utilise…", q:"✨", two:["UNITÉ ASTRONOMIQUE","ANNÉE-LUMIÈRE"], a:"ANNÉE-LUMIÈRE", rule:R_DSU}),
  DSQ({k:"al_dist", ask:"L'année-lumière est…", q:"✨ une année-lumière", two:["UNE DISTANCE","UNE DURÉE"], a:"UNE DISTANCE", rule:R_DSU}),
  DSQ({k:"ua_ts", ask:"1 unité astronomique, c'est environ la distance…", q:"📏 1 UA", a:"Terre-Soleil", pool:["Terre-Soleil","Terre-Lune","Soleil-Neptune"], rule:R_DSU}),
  DSQ({k:"ua_km", ask:"1 unité astronomique ≈ …", q:"📏 1 UA", a:"150 000 000 km", pool:["150 000 000 km","300 000 km","1 300 km"], rule:R_DSU}),
  DSQ({k:"vlum", ask:"Dans le vide, la lumière va à environ…", q:"💡 la lumière", a:"300 000 km/s", pool:["300 000 km/s","3 000 km/s","150 000 000 km/s"], rule:R_DSL}),
  DSQ({k:"voie", ask:"Notre galaxie s'appelle…", q:"🌀", a:"la Voie lactée", pool:["la Voie lactée","le système solaire","l'Univers"], rule:"Notre galaxie = la <b>Voie lactée</b>."}),
  DSQ({k:"calc", ask:"Soleil-Terre · t = d ÷ v", q:"150 000 000 ÷ 300 000 = ?", a:"500 s", pool:["500 s","50 s","5 000 s"], rule:R_DSL}),
  DSQ({k:"conv", ask:"500 secondes, c'est…", q:"⏱️ 500 s", a:"8 min 20 s", pool:["8 min 20 s","5 min","50 min"], rule:"500 ÷ 60 ≈ 8,33 donc 8 min, et 0,33 × 60 ≈ 20 s."}),
  DSQ({k:"grand", ask:"Lequel est le plus grand ?", q:"🔢", a:"une galaxie", pool:["une galaxie","le système solaire","une étoile"], rule:R_DSO}),
  DSQ({k:"petit", ask:"Lequel est le plus petit ?", q:"🔢", a:"une planète", pool:["une planète","une étoile","une galaxie"], rule:R_DSO}),
  DSQ({k:"n2", ask:"Dans l'air, il y a 78 % de…", q:"🫁 78 %", a:"diazote", pool:["diazote","dioxygène","dioxyde de carbone"], rule:R_DSA}),
  DSQ({k:"o2", ask:"Dans l'air, il y a 21 % de…", q:"🫁 21 %", a:"dioxygène", pool:["diazote","dioxygène","dioxyde de carbone"], rule:R_DSA}),
  DSQ({k:"homog", ask:"L'air est un mélange…", q:"🫁 l'air", two:["HOMOGÈNE","HÉTÉROGÈNE"], a:"HOMOGÈNE", rule:R_DSA}),
  DSQ({k:"masse", ask:"1 L d'air (à 0 °C, au niveau de la mer) a une masse de…", q:"⚖️ 1 L d'air", a:"1,3 g", pool:["1,3 g","13 g","0 g"], rule:R_DSM}),
  DSQ({k:"liq", ask:"Pour rendre l'air liquide, on…", q:"❄️ l'air liquide", a:"abaisse la température", pool:["abaisse la température","augmente la température","ajoute de l'eau"], rule:R_DSD}),
  DSQ({k:"dist", ask:"Pour séparer les gaz de l'air liquide, on fait une…", q:"❄️ l'air liquide", a:"distillation", pool:["distillation","combustion","compression"], rule:R_DSD}),
  DSQ({k:"temp", ask:"Quand la température augmente, la masse d'un litre d'air…", q:"🌡️ ⬆️", two:["DIMINUE","AUGMENTE"], a:"DIMINUE", rule:R_DSM}),
  DSQ({k:"press", ask:"Quand la pression baisse, la masse d'un litre d'air…", q:"⬇️ pression", two:["DIMINUE","AUGMENTE"], a:"DIMINUE", rule:R_DSM})
];
function dsCntGet(){ let o; try { o = JSON.parse(localStorage.getItem("dsCnt") || "{}"); } catch(e){ o = {}; }
  ["t","m","ok","tot","v"].forEach(k => o[k] = o[k] || 0); o.miss = o.miss || []; o.missN = o.missN || {}; return o; }
function dsCntSet(o){ try { localStorage.setItem("dsCnt", JSON.stringify(o)); } catch(e){} }
function dsHome(){
  pcScreen("Physique-chimie · spécial DS");
  const K = dsCntGet();
  $("game").innerHTML = `<div class="setup pc">
      <h2>🎯 SPÉCIAL DS</h2>
      <div class="pcsub"><b>Chapitre 1</b> · l'espace et l'Univers<br><b>Chapitre 2</b> · l'air</div>
      <button class="dir mastep" type="button" id="dsv0">🎬 Vidéo 1 · Terre-Lune et la lumière</button>
      <button class="dir mastep" type="button" id="dsv1">🎬 Vidéo 2 · la masse d'un litre d'air</button>
      <div class="pcbtns"><button class="next" type="button" id="dst" style="flex:1">🃏 ENTRAÎNEMENT</button><button class="next" type="button" id="dsm" style="flex:1">⚽ MATCH</button></div>
      <div class="pcsub">🃏 ${K.t} entraînement${K.t>1?"s":""} · ⚽ ${K.m} match${K.m>1?"s":""}</div>
      <button class="dir" type="button" id="dsback">↩️ Retour à la physique-chimie</button>
    </div>`;
  $("dsv0").onclick = () => dsVideo(0); $("dsv1").onclick = () => dsVideo(1);
  $("dst").onclick = () => dsCards(0); $("dsm").onclick = dsMatch;
  $("dsback").onclick = pcHome;
}
function dsVideo(i){
  const V = DS_VIDS[i];
  pcScreen("Physique-chimie · spécial DS · vidéo");
  $("game").innerHTML = `<div class="setup pc">
      <h2>🎬 VIDÉO ${i+1}</h2>
      <div class="pcsub" style="margin-top:-6px"><b>${V.t}</b></div>
      <div class="pcvid"><iframe src="https://www.youtube-nocookie.com/embed/${V.yt}?rel=0&playsinline=1" title="Vidéo : ${V.t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      <div class="pcsub">La vidéo ne s'affiche pas ? <a href="https://www.youtube.com/watch?v=${V.yt}" target="_blank" rel="noopener">Ouvre-la ici</a>.</div>
      <button class="next" type="button" id="dsok">✅ J'AI REGARDÉ</button>
      <button class="dir" type="button" id="dsback">↩️ Retour au spécial DS</button>
    </div>`;
  $("dsok").onclick = () => { const o = dsCntGet(); o.v++; dsCntSet(o); dsHome(); };
  $("dsback").onclick = dsHome;
}
let dsTrainDone = false;
function dsCards(k){
  const [front, back] = DS_CARDS[k], last = k === DS_CARDS.length - 1;
  pcScreen("Physique-chimie · spécial DS · entraînement");
  if (k === 0) dsTrainDone = false;
  if (last && !dsTrainDone) { dsTrainDone = true; const o = dsCntGet(); o.t++; o.lt = new Date().toISOString(); dsCntSet(o); }
  $("game").innerHTML = `<div class="setup pc">
      <div class="pcsub">🃏 Entraînement · carte ${k+1} sur ${DS_CARDS.length} · touche la carte pour la retourner</div>
      <button type="button" class="flip" id="flip"><span class="ff">${front}</span><span class="fb" hidden>${back}</span><span class="fh">👆</span></button>
      <div class="pcbtns">
        <button class="dir" type="button" id="prev" ${k ? "" : "disabled"}>◀ Avant</button>
        <button class="next" type="button" id="nxt" style="flex:2">${last ? "⚽ AU MATCH !" : "CARTE SUIVANTE ▶"}</button>
      </div>
      <button class="dir" type="button" id="dsback">↩️ Retour au spécial DS</button>
    </div>`;
  const plainTxt = h => h.replace(/<br>/g, ". ").replace(/<[^>]+>/g, "").replace(/→/g, ",").replace(/÷/g, " divisé par ").replace(/≈/g, " environ ").replace(/[^\p{L}\p{N}\s.,'%°/=-]/gu, " ").replace(/\s+/g, " ");
  let shown = false;
  $("flip").onclick = () => {
    shown = !shown;
    $("flip").querySelector(".fb").hidden = !shown; $("flip").querySelector(".fh").hidden = shown;
    $("flip").classList.toggle("on", shown);
    if (shown) speakPC(plainTxt(front) + ". " + plainTxt(back));
  };
  $("prev").onclick = () => dsCards(k - 1);
  $("nxt").onclick = () => last ? dsMatch() : dsCards(k + 1);
  $("dsback").onclick = dsHome;
}
let dsQ = [], dsPos = 0;
function dsMatch(){
  curLang = "fr"; pickVoice();
  dsQ = shuffle(DS_ITEMS).slice(0, 12).map(w => ({w}));
  dsPos = 0; dsAsk();
}
function dsAsk(){
  resetScene(); locked = false;
  $("track").innerHTML = `<span style="position:relative;overflow:hidden"><span class="done" style="position:absolute;inset:0 auto 0 0;width:${Math.round(100 * dsPos / dsQ.length)}%;border-radius:5px"></span></span>`;
  $("sub").textContent = "Physique-chimie · spécial DS";
  if (dsPos >= dsQ.length) return dsEnd();
  const item = dsQ[dsPos], w = item.w;
  const opts = w.two ? w.two.slice() : shuffle(w.pool.slice());
  $("game").innerHTML = `
    <div class="card">
      <div class="ask">${w.ask}</div>
      <div class="sent">${w.q}</div>
    </div>
    <div class="choices"${w.two ? ' style="flex-direction:row"' : ""}>${opts.map((o,i)=>`<button class="choice${w.two ? "" : " sentc"}" id="d${i}" type="button"${w.two ? ' style="flex:1;min-height:72px;font-size:19px;padding:10px 4px"' : ""}>${o}</button>`).join("")}</div>`;
  opts.forEach((o, i) => $("d" + i).onclick = () => {
    if (locked) return; locked = true;
    const ok = o === w.a, K = dsCntGet();
    K.tot++; if (ok) K.ok++;
    if (!ok) { const t = w.ask + " " + w.a; K.miss = [t, ...K.miss.filter(x => x !== t)].slice(0, 6); K.missN[t] = (K.missN[t] || 0) + 1; if (!item.again) dsQ.push({w, again:true}); }
    dsCntSet(K);
    animate(ok, w.two ? (i ? 110 : -110) : [-110, 0, 110][i]);
    result(ok ? "ok" : "no", ok ? "" : NOTE_NO, w.a, esc(w.ask), "", w.rule, false);
    speakPC(w.a);
    $("game").querySelector("button.next").onclick = () => { dsPos++; dsAsk(); };
  });
}
function dsEnd(){
  const o = dsCntGet(); o.m++; o.lm = new Date().toISOString(); dsCntSet(o); addMatch();
  resetScene(); $("track").innerHTML = "";
  $("banner").textContent = "FIN DU MATCH"; $("banner").style.color = "var(--gold)"; $("banner").classList.add("show");
  $("game").innerHTML = `<div class="end"><h2>Match terminé !</h2>${statsLine()}
      <button class="next" id="dsag" type="button">⚽ MATCH SUIVANT</button>
      <button class="dir" id="dsbk" type="button" style="color:var(--ink);background:#fff;border-color:var(--ink)">🎯 Retour au spécial DS</button></div>`;
  $("dsag").onclick = dsMatch; $("dsbk").onclick = dsHome;
}
function dsBilan(lines){
  const A = dsCntGet(), K = D("dsCnt", A);
  if (!K.t && !K.m && !K.tot && !K.v) return;
  const fd = d => d ? " (dernier : " + fday(d) + ")" : "";
  lines.push("", "• PHYSIQUE-CHIMIE · SPÉCIAL DS (CH. 1 ET 2)");
  lines.push("   🎬 vidéos regardées : " + (K.v || 0) + " · 🃏 entraînements : " + (K.t || 0) + fd(A.lt) + " · ⚽ matchs terminés : " + (K.m || 0) + fd(A.lm));
  lines.push("   ✅ réponses justes : " + (K.ok || 0) + " sur " + (K.tot || 0));
  const nm = newMiss(K.missN); if (nm.length) lines.push("   À revoir : " + nm.join(" · "));
}

