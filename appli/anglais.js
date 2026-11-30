/* ===== Les mots ===== */
const VOCAB = [
  ["shy","timide"],["confident","sûr de soi"],["bold","audacieux"],["honest","honnête"],
  ["clever / smart","intelligent, malin"],["weird","bizarre"],["awkward","maladroit, mal à l'aise"],
  ["jealous","jaloux"],["kind","gentil"],["caring","attentionné"],["helpful","serviable"],
  ["funny","drôle"],["trustworthy","digne de confiance"],["brave","courageux"],
  ["talkative / chatty","bavard"],["open-minded","ouvert d'esprit"],["narrow-minded","fermé d'esprit"],
  ["lazy","paresseux"],["hard-working","travailleur"],["patient","patient"],["generous","généreux"],
  ["fair","juste"],["fearless","sans peur"],["strong","fort"],["determined","déterminé"],
  ["organised","organisé"],["gifted","doué"],["responsible","responsable"],["loyal","fidèle"],
  ["insane","complètement fou"],["not mean","pas méchant"]
].map(([en,fr])=>({en,fr}));
const F1="Famille i · a · u", F2="Famille « rien ne change »", F3="Famille -ought / -aught", F4="Verbe à part";
const VERBS = [
  {en:"to feel safe",fr:"se sentir en sécurité"},{en:"to get along",fr:"s'entendre"},
  {en:"to cheat",fr:"tricher"},{en:"to whistle",fr:"siffler"},{en:"to make bad jokes",fr:"faire de mauvaises blagues"},
  {en:"sing",fr:"chanter",forms:["sing","sang","sung"],fam:F1},
  {en:"drink",fr:"boire",forms:["drink","drank","drunk"],fam:F1},
  {en:"swim",fr:"nager",forms:["swim","swam","swum"],fam:F1},
  {en:"ring",fr:"sonner",forms:["ring","rang","rung"],fam:F1},
  {en:"begin",fr:"commencer",forms:["begin","began","begun"],fam:F1},
  {en:"cut",fr:"couper",forms:["cut","cut","cut"],fam:F2},
  {en:"put",fr:"mettre, poser",forms:["put","put","put"],fam:F2},
  {en:"hit",fr:"frapper",forms:["hit","hit","hit"],fam:F2},
  {en:"let",fr:"laisser",forms:["let","let","let"],fam:F2},
  {en:"shut",fr:"fermer",forms:["shut","shut","shut"],fam:F2},
  {en:"cost",fr:"coûter",forms:["cost","cost","cost"],fam:F2},
  {en:"buy",fr:"acheter",forms:["buy","bought","bought"],fam:F3},
  {en:"bring",fr:"apporter",forms:["bring","brought","brought"],fam:F3},
  {en:"think",fr:"penser",forms:["think","thought","thought"],fam:F3},
  {en:"fight",fr:"se battre",forms:["fight","fought","fought"],fam:F3},
  {en:"catch",fr:"attraper",forms:["catch","caught","caught"],fam:F3},
  {en:"teach",fr:"enseigner",forms:["teach","taught","taught"],fam:F3},
  {en:"make",fr:"faire (fabriquer)",forms:["make","made","made"],fam:F4}
];
/* Phrases au prétérit : le verbe est entre * *, le mot-repère entre _ _ */
const PHRASES = [
  ["sing","_Hier_, nous avons chanté dans le bus après le match.","_Yesterday_, we *sang* in the bus after the match."],
  ["drink","_Dimanche dernier_, j'ai bu beaucoup d'eau après le match.","_Last Sunday_, I *drank* a lot of water after the match."],
  ["swim","_L'été dernier_, j'ai nagé dans la mer.","_Last summer_, I *swam* in the sea."],
  ["ring","Le téléphone a sonné _il y a dix minutes_.","The phone *rang* ten minutes _ago_."],
  ["begin","Le match a commencé _il y a deux heures_.","The match *began* two hours _ago_."],
  ["cut","_Hier_, ma mère m'a coupé les cheveux.","_Yesterday_, my mum *cut* my hair."],
  ["put","_Hier soir_, j'ai mis mes crampons dans mon sac.","_Last night_, I *put* my football boots in my bag."],
  ["hit","_Hier_, j'ai frappé le ballon très fort.","_Yesterday_, I *hit* the ball very hard."],
  ["let","_La semaine dernière_, l'entraîneur m'a laissé jouer.","_Last week_, the coach *let* me play."],
  ["shut","_Hier soir_, j'ai fermé la porte de ma chambre.","_Last night_, I *shut* the door of my room."],
  ["cost","_L'année dernière_, mes crampons ont coûté très cher.","_Last year_, my football boots *cost* a lot of money."],
  ["buy","_La semaine dernière_, nous avons acheté de nouveaux crampons.","_Last week_, we *bought* new football boots."],
  ["bring","_Hier_, mon ami a apporté son ballon au parc.","_Yesterday_, my friend *brought* his ball to the park."],
  ["think","_Samedi dernier_, j'ai pensé au match toute la journée.","_Last Saturday_, I *thought* about the match all day."],
  ["fight","_Hier_, deux joueurs se sont battus sur le terrain.","_Yesterday_, two players *fought* on the pitch."],
  ["catch","_Hier_, le gardien a attrapé le ballon.","_Yesterday_, the goalkeeper *caught* the ball."],
  ["teach","_L'année dernière_, notre entraîneur nous a appris un nouvel exercice.","_Last year_, our coach *taught* us a new exercise."],
  ["make","_Hier_, j'ai fait un sandwich pour le match.","_Yesterday_, I *made* a sandwich for the match."]
].map(([v, fr, en]) => { const verb = VERBS.find(x => x.en === v); return {id:v, phrase:true, fr, en, verb, forms:verb.forms, fam:verb.fam}; });
Object.assign(CATS, {vocab:{list:VOCAB,label:"Vocabulaire de la personnalité",sub:"Anglais · vocabulaire de la personnalité"},
              verbs:{list:VERBS,label:"Verbes",sub:"Anglais · les verbes"},
              phrases:{list:PHRASES,label:"Les verbes en phrase",sub:"Anglais · le prétérit en phrase"}});
/* Thème 4 · Nuancer */
const R4 = `Le petit mot se met <b>avant l'adjectif</b>.<br><b>Not … at all</b> entoure l'adjectif : <b>not shy at all</b>.`;
const ADV = {quite:["assez","quite"], rather:["plutôt","rather"], very:["très","very"], completely:["complètement","completely"]};
const ADV_ALT = {quite:["rather","very","not"], rather:["quite","very","not"], very:["quite","rather","not"], completely:["quite","not"], not:["quite","rather","very"]};
function t4(frPos, frNeg, enPre, adjFr, adjEn, adv, adjAlt){
  const make = a => {
    const fg = a === "not" ? `pas du tout ${adjFr}` : `${ADV[a][0]} ${adjFr}`;
    const eg = a === "not" ? `not ${adjEn} at all` : `${ADV[a][1]} ${adjEn}`;
    if (!enPre) return [`[${eg}]`, `[${fg}]`];
    return [`${enPre} [${eg}].`, `${a === "not" ? frNeg : frPos} [${fg}].`];
  };
  const [en, fr] = make(adv);
  const accEn = [];
  const adjs = [adjEn, ...(adjAlt || [])], advs = adv === "quite" ? ["quite","pretty"] : [adv];
  advs.forEach(a => adjs.forEach(j => accEn.push(a === "not" ? `not ${j} at all` : `${a} ${j}`)));
  const alts = shuffle(ADV_ALT[adv]).slice(0, 2).map(make);
  return G(fr, en, alts, R4, {accEn});
}
const T4 = [
  t4("","","","timide","shy","quite"),
  t4("","","","drôle","funny","rather"),
  t4("","","","courageux","brave","very"),
  t4("","","","fou","insane","completely"),
  t4("","","","paresseux","lazy","not"),
  t4("Le gardien est","Le gardien n'est","The goalkeeper is","courageux","brave","very"),
  t4("Le capitaine est","Le capitaine n'est","The captain is","patient","patient","rather"),
  t4("L'arbitre est","L'arbitre n'est","The referee is","juste","fair","quite"),
  t4("Mon ami est","Mon ami n'est","My friend is","jaloux","jealous","not"),
  t4("Ma sœur est","Ma sœur n'est","My sister is","bavarde","talkative","rather",["chatty"]),
  t4("L'entraîneur est","L'entraîneur n'est","The coach is","organisé","organised","very",["organized"]),
  t4("Je suis","Je ne suis","I am","sûr de moi","confident","quite"),
  t4("Le défenseur est","Le défenseur n'est","The defender is","intrépide","fearless","completely"),
  t4("Mon ami est","Mon ami n'est","My friend is","serviable","helpful","very"),
  t4("Le capitaine est","Le capitaine n'est","The captain is","méchant","mean","not")
];

/* Thème 5 · Combien de fois */
const R5 = `À partir de 3, on dit <b>… times</b>.<br>On dit <b>a week</b>, pas per week.`;
const CNT = {once:["une fois","once"], twice:["deux fois","twice"], three:["trois fois","three times"], four:["quatre fois","four times"]};
const PER = {day:["par jour","a day"], week:["par semaine","a week"], month:["par mois","a month"], year:["par an","a year"]};
const freq = (c, p) => c === "every" ? ["tous les jours","every day"] : [`${CNT[c][0]} ${PER[p][0]}`, `${CNT[c][1]} ${PER[p][1]}`];
function t5(frPre, enPre, c, p){
  const make = (c2, p2) => { const [f, e] = freq(c2, p2); return [`${enPre} [${e}].`, `${frPre} [${f}].`]; };
  const [en, fr] = make(c, p);
  let alts;
  if (c === "every") alts = [make("once","week"), make("twice","day")];
  else {
    const p2 = shuffle(Object.keys(PER).filter(x => x !== p))[0];
    const c2 = shuffle(Object.keys(CNT).filter(x => x !== c))[0];
    alts = [make(c, p2), make(c2, p)];
  }
  return G(fr, en, alts, R5);
}
const T5 = [
  t5("Je m'entraîne","I train","twice","week"),
  t5("Nous jouons un match","We play a match","once","week"),
  t5("Je joue au foot","I play football","every"),
  t5("Mon équipe s'entraîne","My team trains","three","week"),
  t5("Je lave mes crampons","I wash my boots","once","month"),
  t5("Le club organise un tournoi","The club organises a tournament","twice","year"),
  t5("Je regarde un match","I watch a match","twice","month"),
  t5("Le conseil des élèves se réunit","The student council meets","once","month"),
  t5("Je vais au stade","I go to the stadium","once","year"),
  t5("Le capitaine parle à l'équipe","The captain talks to the team","three","month"),
  t5("Je m'entraîne","I train","four","week"),
  t5("Nous jouons un tournoi","We play a tournament","once","year"),
  t5("Je regarde des vidéos de foot","I watch football videos","every"),
  t5("Le comité se réunit","The committee meets","twice","week"),
  t5("Le gardien achète des gants","The goalkeeper buys gloves","twice","year")
];

/* Thème 6 · À qui est-ce ? */
const R6 = `La personne d'abord, puis <b>'s</b>, puis l'objet.<br>Plusieurs personnes avec un -s : seulement l'apostrophe (<b>my parents'</b>).`;
const OWN = {sister:["de ma sœur","my sister's"], tom:["de Tom","Tom's"], dad:["de mon père","my dad's"], brother:["de mon frère","my brother's"],
  mum:["de ma mère","my mum's"], emma:["d'Emma","Emma's"], joe:["de Joe","Joe's"], captain:["du capitaine","the captain's"],
  referee:["de l'arbitre","the referee's"], friend:["de mon ami","my friend's"], team:["de l'équipe","the team's"], club:["du club","the club's"],
  keeper:["du gardien","the goalkeeper's"], grand:["de mes grands-parents","my grandparents'"]};
const OBJ = {schoolbag:["le cartable","schoolbag"], dog:["le chien","dog"], car:["la voiture","car"], bike:["le vélo","bike"],
  bedroom:["la chambre","bedroom"], phone:["le téléphone","phone"], cat:["le chat","cat"], sister:["la sœur","sister"],
  shirt:["le maillot","shirt"], whistle:["le sifflet","whistle"], boots:["les crampons","boots"], coach:["l'entraîneur","coach"],
  stadium:["le stade","stadium"], ball:["le ballon","ball"], house:["la maison","house"]};
const PEOPLE = ["sister","tom","dad","brother","mum","emma","joe","captain","referee","friend","keeper","grand"];
const THINGS = ["schoolbag","dog","car","bike","bedroom","phone","cat","shirt","whistle","boots","ball","house"];
function t6(o, t){
  const make = (o2, t2) => [`[${OWN[o2][1]} ${OBJ[t2][1]}]`, `[${OBJ[t2][0]} ${OWN[o2][0]}]`];
  const [en, fr] = make(o, t);
  let alts;
  if (o === "team") alts = [make("club","coach"), make("team","stadium")];
  else if (o === "club") alts = [make("team","stadium"), make("club","coach")];
  else {
    const os = PEOPLE.filter(x => x !== o && !(t === "sister" && (x === "sister" || x === "grand")));
    const ts = THINGS.filter(x => x !== t);
    alts = [make(shuffle(os)[0], t), make(o, shuffle(ts)[0])];
  }
  return G(fr, en, alts, R6);
}
const T6 = [["sister","schoolbag"],["tom","dog"],["dad","car"],["brother","bike"],["sister","bedroom"],["mum","phone"],["emma","cat"],
  ["joe","sister"],["captain","shirt"],["referee","whistle"],["friend","boots"],["team","coach"],["club","stadium"],["keeper","ball"],["grand","house"]]
  .map(([o, t]) => t6(o, t));

/* Thème 7 · Il y avait */
const R7 = `Une seule chose : <b>there was</b>.<br>Plusieurs : <b>there were</b>.`;
const R7b = `elle-même = <b>herself</b> · lui-même = <b>himself</b>.`;
const T7 = [
  ["Il y avait deux gardiens.","There [were] two goalkeepers.",[["There was one goalkeeper.","Il y avait un gardien."],["There were three goalkeepers.","Il y avait trois gardiens."]]],
  ["Il y avait un arbitre.","There [was] a referee.",[["There were two referees.","Il y avait deux arbitres."],["There were three referees.","Il y avait trois arbitres."]]],
  ["Il y avait beaucoup de gens dans le stade.","There [were] a lot of people in the stadium.",[["There was a dog in the stadium.","Il y avait un chien dans le stade."],["There were a lot of children in the stadium.","Il y avait beaucoup d'enfants dans le stade."]]],
  ["Il y avait un trou dans le filet.","There [was] a hole in the net.",[["There were two holes in the net.","Il y avait deux trous dans le filet."],["There were three holes in the net.","Il y avait trois trous dans le filet."]]],
  ["Il y avait onze joueurs dans mon équipe.","There [were] eleven players in my team.",[["There were twelve players in my team.","Il y avait douze joueurs dans mon équipe."],["There were ten players in my team.","Il y avait dix joueurs dans mon équipe."]]],
  ["Il y avait un problème avec le sifflet.","There [was] a problem with the whistle.",[["There were two problems with the whistle.","Il y avait deux problèmes avec le sifflet."],["There was a problem with the ball.","Il y avait un problème avec le ballon."]]],
  ["Il y avait trois arbitres.","There [were] three referees.",[["There was one referee.","Il y avait un arbitre."],["There were two referees.","Il y avait deux arbitres."]]],
  ["Il y avait une réunion après le match.","There [was] a meeting after the match.",[["There were two meetings after the match.","Il y avait deux réunions après le match."],["There was a meeting before the match.","Il y avait une réunion avant le match."]]],
  ["Il y avait beaucoup d'enfants au club.","There [were] a lot of children at the club.",[["There were two children at the club.","Il y avait deux enfants au club."],["There were three children at the club.","Il y avait trois enfants au club."]]],
  ["Il y avait un chien dans le stade.","There [was] a dog in the stadium.",[["There were two dogs in the stadium.","Il y avait deux chiens dans le stade."],["There was a cat in the stadium.","Il y avait un chat dans le stade."]]],
  ["Il y avait un nouvel entraîneur.","There [was] a new coach.",[["There were two new coaches.","Il y avait deux nouveaux entraîneurs."],["There was a new referee.","Il y avait un nouvel arbitre."]]],
  ["Il y avait quatre ballons dans le sac.","There [were] four balls in the bag.",[["There was one ball in the bag.","Il y avait un ballon dans le sac."],["There were three balls in the bag.","Il y avait trois ballons dans le sac."]]],
  ["Il y avait un match à la télé.","There [was] a match on TV.",[["There were two matches on TV.","Il y avait deux matchs à la télé."],["There were three matches on TV.","Il y avait trois matchs à la télé."]]],
  ["Il y avait deux équipes.","There [were] two teams.",[["There was one team.","Il y avait une équipe."],["There were three teams.","Il y avait trois équipes."]]],
  ["Il y avait une fête au club.","There [was] a party at the club.",[["There were two parties at the club.","Il y avait deux fêtes au club."],["There was a party at the stadium.","Il y avait une fête au stade."]]]
].map(([fr, en, alts]) => G(fr, en, alts, R7)).concat([
  ["Emma a fait le gâteau elle-même.","Emma made the cake by [herself].",[["Joe made the cake by himself.","Joe a fait le gâteau lui-même."],["Emma bought the cake by herself.","Emma a acheté le gâteau elle-même."]]],
  ["Joe a acheté le ballon lui-même.","Joe bought the ball by [himself].",[["Emma bought the ball by herself.","Emma a acheté le ballon elle-même."],["Joe bought the cake by himself.","Joe a acheté le gâteau lui-même."]]],
  ["Ma sœur a coupé ses cheveux elle-même.","My sister cut her hair by [herself].",[["My brother cut his hair by himself.","Mon frère a coupé ses cheveux lui-même."],["My mum cut her hair by herself.","Ma mère a coupé ses cheveux elle-même."]]]
].map(([fr, en, alts]) => G(fr, en, alts, R7b)));

/* Thème 8 · En train de */
const R8 = `en train de = <b>am / is / are</b> + verbe en <b>-ing</b>.`;
const T8 = [
  ["Il est en train de tirer.","He is [shooting].","shoot",[["He is playing.","Il est en train de jouer."],["He is jumping.","Il est en train de sauter."]]],
  ["Je suis en train de jouer au foot.","I am [playing] football.","play",[["I am watching football.","Je suis en train de regarder le foot."],["I am talking about football.","Je suis en train de parler de foot."]]],
  ["Nous sommes en train de regarder le match.","We are [watching] the match.","watch",[["We are playing the match.","Nous sommes en train de jouer le match."],["We are talking about the match.","Nous sommes en train de parler du match."]]],
  ["Les gens dans le stade sont en train de chanter.","The people in the stadium are [singing].","sing",[["The people in the stadium are eating.","Les gens dans le stade sont en train de manger."],["The people in the stadium are waiting.","Les gens dans le stade sont en train d'attendre."]]],
  ["Mon équipe est en train de s'entraîner.","My team is [training].","train",[["My team is playing.","Mon équipe est en train de jouer."],["My team is eating.","Mon équipe est en train de manger."]]],
  ["Le gardien est en train d'attraper le ballon.","The goalkeeper is [catching] the ball.","catch",[["The goalkeeper is looking for the ball.","Le gardien est en train de chercher le ballon."],["The goalkeeper is watching the ball.","Le gardien est en train de regarder le ballon."]]],
  ["L'entraîneur est en train de parler à l'équipe.","The coach is [talking] to the team.","talk",[["The coach is listening to the team.","L'entraîneur est en train d'écouter l'équipe."],["The coach is waiting for the team.","L'entraîneur est en train d'attendre l'équipe."]]],
  ["Je suis en train de boire de l'eau.","I am [drinking] water.","drink",[["I am buying water.","Je suis en train d'acheter de l'eau."],["I am bringing water.","Je suis en train d'apporter de l'eau."]]],
  ["Ma sœur est en train de regarder la télé.","My sister is [watching] TV.","watch",[["My sister is eating.","Ma sœur est en train de manger."],["My sister is singing.","Ma sœur est en train de chanter."]]],
  ["Les joueurs sont en train d'attendre l'arbitre.","The players are [waiting] for the referee.","wait",[["The players are looking for the referee.","Les joueurs sont en train de chercher l'arbitre."],["The players are listening to the referee.","Les joueurs sont en train d'écouter l'arbitre."]]],
  ["Tu es en train de tricher !","You are [cheating]!","cheat",[["You are singing!","Tu es en train de chanter !"],["You are playing!","Tu es en train de jouer !"]]],
  ["Le capitaine est en train d'aider un joueur.","The captain is [helping] a player.","help",[["The captain is watching a player.","Le capitaine est en train de regarder un joueur."],["The captain is talking to a player.","Le capitaine est en train de parler à un joueur."]]],
  ["Je suis en train d'écouter l'entraîneur.","I am [listening] to the coach.","listen",[["I am talking to the coach.","Je suis en train de parler à l'entraîneur."],["I am waiting for the coach.","Je suis en train d'attendre l'entraîneur."]]],
  ["Mon frère est en train de chercher ses crampons.","My brother is [looking] for his boots.","look",[["My brother is cleaning his boots.","Mon frère est en train de nettoyer ses crampons."],["My brother is buying new boots.","Mon frère est en train d'acheter de nouveaux crampons."]]],
  ["Nous sommes en train de manger au club.","We are [eating] at the club.","eat",[["We are singing at the club.","Nous sommes en train de chanter au club."],["We are training at the club.","Nous sommes en train de nous entraîner au club."]]]
].map(([fr, en, base, alts]) => G(fr, en, alts, R8, {base}));

/* Thème 9 · Le conseil des élèves (même fonctionnement que le thème 1) */
const T9 = [["the student council","le conseil des élèves"],["a president","un président"],["a treasurer","un trésorier"],["a secretary","un secrétaire"],
  ["a representative","un délégué"],["a committee","un comité"],["a meeting","une réunion"],["a citizen","un citoyen"],["a right","un droit"],
  ["a duty","un devoir"],["to vote","voter"],["to be elected","être élu"],["freedom of expression","la liberté d'expression"],
  ["to obey the rules","respecter les règles"],["to help others","aider les autres"]].map(([en, fr]) => ({en, fr}));

/* Thème 10 · Conseiller, obliger, interdire */
const R10 = `<b>should</b> = conseil · <b>must</b> = obligation · <b>mustn't</b> = interdiction.<br>should / must + verbe, sans to et sans -s.`;
const MOD = {"should":{s3:"devrait", p3:"devraient", s2:"devrais"}, "shouldn't":{s3:"ne devrait pas", p3:"ne devraient pas", s2:"ne devrais pas"},
  "must":{s3:"doit", p3:"doivent", s2:"dois"}, "mustn't":{s3:"ne doit pas", p3:"ne doivent pas", s2:"ne dois pas"}};
function t10(subFr, num, restFr, subEn, restEn, m){
  const make = m2 => [`${subEn} [${m2}] ${restEn}.`, `${subFr} [${MOD[m2][num]}] ${restFr}.`];
  const [en, fr] = make(m);
  const alts = shuffle(Object.keys(MOD).filter(x => x !== m)).slice(0, 2).map(make);
  const accEn = m === "shouldn't" ? ["should not"] : m === "mustn't" ? ["must not"] : [];
  return G(fr, en, alts, R10, {accEn});
}
const T10 = [
  t10("Le trésorier","s3","perdre l'argent","The treasurer","lose the money","shouldn't"),
  t10("Un gardien","s3","arrêter le ballon","A goalkeeper","stop the ball","must"),
  t10("Le président","s3","écouter les élèves","The president","listen to the students","should"),
  t10("Un joueur","s3","tricher","A player","cheat","mustn't"),
  t10("Tu","s2","t'entraîner plus","You","train more","should"),
  t10("Les délégués","p3","aller aux réunions","The representatives","go to the meetings","must"),
  t10("On","s3","toucher le ballon avec la main","You","touch the ball with your hand","mustn't"),
  t10("Tu","s2","manger juste avant le match","You","eat just before the match","shouldn't"),
  t10("Le secrétaire","s3","informer les élèves","The secretary","inform the students","must"),
  t10("Les joueurs","p3","respecter l'arbitre","The players","respect the referee","must"),
  t10("Tu","s2","être en retard","You","be late","shouldn't"),
  t10("Les élèves","p3","respecter les règles","The students","obey the rules","must"),
  t10("Un capitaine","s3","aider les autres","A captain","help others","should"),
  t10("On","s3","frapper un joueur","You","hit a player","mustn't"),
  t10("Le président","s3","être paresseux","The president","be lazy","shouldn't")
];


/* Thème 11 · Be et Have au présent */
const R11 = `<b>be</b> : I am · you / we / they are · he / she / it is.<br><b>have</b> : I / you / we / they have · he / she / it has.`;
const R11b = `L'âge se dit avec <b>be</b> : j'ai 13 ans = <b>I am 13</b>.`;
const T11 = [
  ["Je suis gardien.","I [am] a goalkeeper.",[["He is a goalkeeper.","Il est gardien."],["They are goalkeepers.","Ils sont gardiens."]]],
  ["Tu es en retard.","You [are] late.",[["I am late.","Je suis en retard."],["He is late.","Il est en retard."]]],
  ["Il est le capitaine de l'équipe.","He [is] the captain of the team.",[["I am the captain of the team.","Je suis le capitaine de l'équipe."],["You are the captain of the team.","Tu es le capitaine de l'équipe."]]],
  ["Elle est très rapide.","She [is] very fast.",[["I am very fast.","Je suis très rapide."],["We are very fast.","Nous sommes très rapides."]]],
  ["Nous sommes dans la même équipe.","We [are] in the same team.",[["They are in the same team.","Ils sont dans la même équipe."],["He is in the same team.","Il est dans la même équipe."]]],
  ["Ils sont fatigués après le match.","They [are] tired after the match.",[["I am tired after the match.","Je suis fatigué après le match."],["She is tired after the match.","Elle est fatiguée après le match."]]],
  ["Le stade est grand.","The stadium [is] big.",[["The stadiums are big.","Les stades sont grands."],["The goals are big.","Les buts sont grands."]]],
  ["Mon ami est gentil.","My friend [is] kind.",[["My friends are kind.","Mes amis sont gentils."],["I am kind.","Je suis gentil."]]],
  ["J'ai un nouveau ballon.","I [have] a new ball.",[["He has a new ball.","Il a un nouveau ballon."],["We have a new ball.","Nous avons un nouveau ballon."]]],
  ["Il a des crampons rouges.","He [has] red boots.",[["I have red boots.","J'ai des crampons rouges."],["They have red boots.","Ils ont des crampons rouges."]]],
  ["Nous avons un match samedi.","We [have] a match on Saturday.",[["She has a match on Saturday.","Elle a un match samedi."],["I have a match on Saturday.","J'ai un match samedi."]]],
  ["Mon équipe a un nouvel entraîneur.","My team [has] a new coach.",[["The teams have a new coach.","Les équipes ont un nouvel entraîneur."],["I have a new coach.","J'ai un nouvel entraîneur."]]],
  ["Tu as un beau maillot.","You [have] a nice shirt.",[["She has a nice shirt.","Elle a un beau maillot."],["I have a nice shirt.","J'ai un beau maillot."]]],
  ["Ma sœur a un chien.","My sister [has] a dog.",[["My sisters have a dog.","Mes sœurs ont un chien."],["I have a dog.","J'ai un chien."]]],
  ["Ils ont deux entraînements par semaine.","They [have] two training sessions a week.",[["He has two training sessions a week.","Il a deux entraînements par semaine."],["I have two training sessions a week.","J'ai deux entraînements par semaine."]]]
].map(([fr, en, alts]) => G(fr, en, alts, R11)).concat([
  G("J'ai 13 ans.","I [am] 13.",[["He is 13.","Il a 13 ans."],["They are 13.","Ils ont 13 ans."]], R11b)
]);

/* ===== CHAPITRE 2 « Let's hit the road! » (ajouté le 16 novembre 2026) ===== */
/* Thème 12 · Into the Wild (même fonctionnement que le thème 1) */
const T12 = [["freedom","la liberté"],["to burn","brûler"],["to get rid of","se débarrasser de"],["to be interested in","être intéressé par"],
  ["a traveler","un voyageur"],["a rebel","un rebelle"],["an adventurer","un aventurier"],["to refuse","refuser"],
  ["to leave behind","laisser derrière soi"],["a memory","un souvenir"],["a true story","une histoire vraie"],
  ["consumerism","la société de consommation"],["the wilderness","la nature sauvage"],["a landscape","un paysage"],
  ["to discover yourself","se découvrir"]].map(([en, fr]) => ({en, fr}));
/* Thème 13 · Le voyage et l'ONU (journey et trip = un seul item, pour n'avoir qu'une bonne réponse) */
const T13 = [["a road trip","un road trip"],["a field trip","un voyage scolaire"],["a journey / a trip","un voyage"],["to take action","agir"],
  ["to prevent wars","empêcher les guerres"],["peace","la paix"],["human rights","les droits de l'homme"],["the United Nations","les Nations unies"],
  ["a sender","un expéditeur"],["a recipient","un destinataire"],["to submit","soumettre"]].map(([en, fr]) => ({en, fr}));
/* Thème 14 · Les faux-amis */
const R14 = `Attention, faux-amis !<br><b>actually</b> = en fait · <b>currently</b> = actuellement · <b>a journey</b> = un voyage.`;
const T14 = [["actually","en fait"],["currently / at the moment","actuellement"],["a journey","un voyage"]].map(([en, fr]) => ({en, fr, rule:R14}));
/* ===== CHAPITRE 2 · Mission 1 « America, here we come! » (validé le 16 novembre 2026, cours CA2 du 16 novembre) ===== */
/* Thème 15 · Les paysages (notes de la prof, p. 4) — warm, full, arid écartés : trop proches de hot, crowded, dry */
const R15 = "On décrit un paysage avec des <b>adjectifs</b> : <b>sunny</b>, <b>crowded</b>, <b>hot</b>, <b>dry</b>…";
const T15 = [["a state","un État"],["the beach","la plage"],["to sunbathe","prendre un bain de soleil"],["to get a tan","bronzer"],
  ["palm trees","des palmiers"],["sunny","ensoleillé"],["crowded","bondé"],["holidays / vacations","les vacances"],["hot","chaud"],
  ["dreamy","de rêve"],["reddish","rougeâtre"],["in the foreground","au premier plan"],["in the background","à l'arrière-plan"],
  ["dry","sec"],["greenery","la verdure"]].map(([en, fr]) => ({en, fr}));
/* Thème 16 · Les activités (notes de la prof, p. 5 : « Activities = go / play / do ») */
const R16 = "<b>go</b> + sport en -ing (<b>go swimming</b>) · <b>play</b> + jeu de ballon (<b>play football</b>) · <b>do</b> yoga.";
const T16 = [["to go swimming","aller nager"],["to build sandcastles","faire des châteaux de sable"],["to go diving","faire de la plongée"],
  ["to go surfing","faire du surf"],["to go kitesurfing","faire du kitesurf"],["to play beach volleyball","jouer au beach-volley"],
  ["to play beach tennis","jouer au beach tennis"],["to go walking","aller se promener"],["to go snorkeling","faire du snorkeling"],
  ["to go running","aller courir"],["to go hiking","faire de la randonnée"],["to go climbing","faire de l'escalade"],
  ["to play tennis","jouer au tennis"],["to play football","jouer au foot"],["to do yoga","faire du yoga"]].map(([en, fr]) => ({en, fr, rule:R16}));
/* Thème 17 · Si / quand (le 1er conditionnel) — phrases de la fiche « What will happen if…? » corrigée par la prof */
const R17 = "Condition avec <b>if / when</b> + présent simple, conséquence avec <b>will</b> + verbe : <b>If I win the lottery, I will buy a house.</b>";
const T17_RAW = [
  ["If","we win the match","we will","celebrate","","Si on gagne le match, on fera la fête."],
  ["If","it rains tomorrow","I will","stay","at home","S'il pleut demain, je resterai à la maison."],
  ["If","I study hard","I will","pass","the exam","Si je travaille bien, je réussirai l'examen."],
  ["If","I don't hurry","I will","miss","the bus","Si je ne me dépêche pas, je vais rater le bus."],
  ["If","it is sunny this weekend","we will","go","to the beach","S'il fait beau ce week-end, on ira à la plage."],
  ["If","I eat too much chocolate","I will","feel","sick","Si je mange trop de chocolat, j'aurai mal au ventre."],
  ["If","it snows tomorrow","we will","make","a snowman","S'il neige demain, on fera un bonhomme de neige."],
  ["If","I win the lottery","I will","buy","a big house","Si je gagne au loto, je m'achèterai une grande maison."],
  ["When","I finish my homework","I will","play","video games","Quand j'aurai fini mes devoirs, je jouerai aux jeux vidéo."],
  ["When","I arrive at home","I will","call","my friend","Quand j'arriverai à la maison, j'appellerai mon copain."],
  ["When","the summer holidays start","I will","travel","abroad","Quand les grandes vacances commenceront, je partirai à l'étranger."],
  ["When","I see my best friend","I will","tell","him the news","Quand je verrai mon meilleur ami, je lui dirai la nouvelle."],
  ["When","I am 18","I will","learn","to drive","Quand j'aurai 18 ans, j'apprendrai à conduire."],
  ["When","I have free time","I will","watch","a film","Quand j'aurai du temps libre, je regarderai un film."],
  ["When","I find a job","I will","buy","a house","Quand je trouverai un travail, je m'achèterai une maison."]
];
const t17s = (w, c, sub, v, rest) => `${w} ${c}, ${sub} ${v}${rest ? " " + rest : ""}.`;
/* t17 = je choisis IF ou WHEN (le trou est sur if / when) · t17b = j'écris le verbe après will */
const T17 = T17_RAW.map(([w, c, sub, v, rest, fr]) => G(fr, t17s(`[${w}]`, c, sub, v, rest), [], R17, {pick:w}));
const T17B = T17_RAW.map(([w, c, sub, v, rest, fr]) => G(fr, t17s(w, c, sub, `[${v}]`, rest), [], R17, {base:v}));
/* Chapitre en cours : 3 matchs sur 4 sur le chapitre 2, 1 match sur 4 sur le chapitre 1 (révision). */
const EN_NOW = ["t12","t13","t14","t15","t16","t17","t17b"];
Object.assign(CATS, {
  t11:{list:T11, gap:true, hint:0, label:"Be et Have au présent", sub:"Anglais · be et have au présent"},
  t4:{list:T4, gap:true, hint:2, label:"Nuancer (quite, very…)", sub:"Anglais · nuancer un adjectif"},
  t5:{list:T5, gap:true, hint:2, label:"Combien de fois ?", sub:"Anglais · once, twice, three times"},
  t6:{list:T6, gap:true, labels:true, label:"À qui est-ce ? (le 's)", sub:"Anglais · le 's"},
  t7:{list:T7, gap:true, hint:0, label:"Il y avait (there was / were)", sub:"Anglais · there was / there were"},
  t8:{list:T8, gap:true, hint:2, label:"En train de (-ing)", sub:"Anglais · be + verbe en -ing"},
  t9:{list:T9, label:"Le conseil des élèves", sub:"Anglais · le conseil des élèves"},
  t10:{list:T10, gap:true, hint:0, label:"Should / must", sub:"Anglais · conseiller, obliger, interdire"},
  t12:{list:T12, label:"Into the Wild (le film)", sub:"Anglais · Into the Wild"},
  t13:{list:T13, label:"Le voyage et l'ONU", sub:"Anglais · le voyage et l'ONU"},
  t14:{list:T14, label:"Les faux-amis", sub:"Anglais · les faux-amis"},
  t15:{list:T15.map(w => Object.assign(w, {rule:R15})), label:"Les paysages", sub:"Anglais · les paysages"},
  t16:{list:T16, label:"Les activités (go / play / do)", sub:"Anglais · go, play, do"},
  t17:{list:T17, gap:true, hint:0, pick2:["If","When"], dirFixed:true, label:"Si / quand · if ou when", sub:"Anglais · if ou when ?"},
  t17b:{list:T17B, gap:true, hint:0, dirFixed:true, label:"Si / quand · le verbe après will", sub:"Anglais · will + verbe"}
});

/* ===== CHAPITRE 2 · Mission 2 « On the road! » (validé par Margaux le lundi 23 novembre 2026 · ajouté le mardi 24 novembre 2026) ===== */
/* Thème 18 · Décrire une ville (notes de la prof du 23 novembre, même fonctionnement que le thème 1) */
const R18 = "Pour décrire une ville : <b>lively</b>, <b>busy</b>, <b>noisy</b>… Pour un parc : <b>peaceful</b>, <b>quiet</b>.";
const T18 = [["lively","plein de vie"],["huge","immense"],["busy","très fréquenté"],["noisy / loud","bruyant"],["bright","lumineux"],
  ["pretty","joli"],["futuristic","futuriste"],["entertaining","divertissant"],["exciting","passionnant"],["peaceful","paisible"],
  ["quiet","calme"],["tall buildings","de grands immeubles"],["a bridge","un pont"],["autumn / fall","l'automne"],["in broad daylight","en plein jour"]]
  .map(([en, fr]) => ({en, fr, rule:R18}));
/* Thème 19 · Comparer (both / whereas / unlike) : phrases de la prof + phrases de foot */
const R19 = "<b>both</b> = les deux · <b>whereas</b> = alors que · <b>unlike</b> = contrairement à.";
const T19 = [
  ["[Both] pictures were taken in New York.","Les deux photos ont été prises à New York."],
  ["In Times Square, it looks loud and crowded, [whereas] Central Park looks calm and quiet.","À Times Square, ça a l'air bruyant et bondé, alors que Central Park a l'air calme et paisible."],
  ["[Unlike] Central Park, Times Square is crowded and noisy.","Contrairement à Central Park, Times Square est bondé et bruyant."],
  ["[Both] teams played well.","Les deux équipes ont bien joué."],
  ["[Both] goalkeepers wear gloves.","Les deux gardiens portent des gants."],
  ["[Both] players scored a goal.","Les deux joueurs ont marqué un but."],
  ["I love football, [whereas] my sister loves tennis.","J'adore le foot, alors que ma sœur adore le tennis."],
  ["Our stadium is big, [whereas] their stadium is small.","Notre stade est grand, alors que leur stade est petit."],
  ["My team won, [whereas] your team lost.","Mon équipe a gagné, alors que ton équipe a perdu."],
  ["The beach is crowded, [whereas] the park is quiet.","La plage est bondée, alors que le parc est calme."],
  ["[Unlike] my brother, I play football.","Contrairement à mon frère, je joue au foot."],
  ["[Unlike] the other players, the goalkeeper wears gloves.","Contrairement aux autres joueurs, le gardien porte des gants."],
  ["[Unlike] my old team, my new team trains twice a week.","Contrairement à mon ancienne équipe, ma nouvelle équipe s'entraîne deux fois par semaine."],
  ["[Both] stadiums are full.","Les deux stades sont pleins."],
  ["[Unlike] yesterday, it is sunny today.","Contrairement à hier, il fait beau aujourd'hui."]
].map(([en, fr]) => G(fr, en, [], R19, {pick: gapOf(en).toLowerCase()}));
/* Thème 20 · Le passé avec didn't et did (DM n° 1, ex. 2) : 2 boutons base verbale / prétérit, aucune tolérance entre les deux */
const R20 = "<b>Didn't</b> et <b>Did</b> portent déjà le passé : le verbe reste à la <b>base verbale</b>. didn't <b>attend</b> · Did … <b>organise</b> ?";
const T20 = [
  ["Nous n'avons pas joué hier.","We didn't [play] yesterday.","played"],
  ["Il n'a pas marqué de but samedi dernier.","He didn't [score] a goal last Saturday.","scored"],
  ["Tu as regardé le match hier soir ?","Did you [watch] the match last night?","watched"],
  ["Le gardien n'a pas arrêté le ballon.","The goalkeeper didn't [stop] the ball.","stopped"],
  ["Ton équipe a gagné dimanche ?","Did your team [win] on Sunday?","won"],
  ["Je ne me suis pas entraîné la semaine dernière.","I didn't [train] last week.","trained"],
  ["Le coach a organisé un tournoi l'an dernier ?","Did the coach [organise] a tournament last year?","organised"],
  ["Ils n'ont pas assisté à la réunion hier.","They didn't [attend] the meeting yesterday.","attended"],
  ["Elle a acheté de nouveaux crampons ?","Did she [buy] new boots?","bought"],
  ["Nous n'avons pas perdu le match.","We didn't [lose] the match.","lost"],
  ["Tu as aidé ton équipe hier ?","Did you [help] your team yesterday?","helped"],
  ["Il n'a pas lavé son maillot.","He didn't [wash] his shirt.","washed"],
  ["Les supporters ont chanté pendant le match ?","Did the fans [sing] during the match?","sang"],
  ["Je n'ai pas oublié mes gants.","I didn't [forget] my gloves.","forgot"],
  ["Vous avez fini l'entraînement hier ?","Did you [finish] the training session yesterday?","finished"]
].map(([fr, en, pret]) => { const b = gapOf(en); return G(fr, en, [], R20, {pick:b, pick2:[b, pret], base:b}); });
/* Thème 21 · on / in / at (DM n° 1) : aucune tolérance (in et on diffèrent d'une lettre) */
const R21 = "<b>on</b> + jour (on Friday) · <b>in</b> + mois, saison, année (in May) · <b>at</b> + heure (at 5 pm).";
const T21 = [
  ["Le match est samedi.","The match is [on] Saturday."],["L'entraînement commence à 17 h.","Training starts [at] 5 pm."],
  ["Mon anniversaire est en mai.","My birthday is [in] May."],["Nous jouons mercredi après-midi.","We play [on] Wednesday afternoon."],
  ["Le tournoi a lieu en juin.","The tournament is [in] June."],["Le bus part à 8 h.","The bus leaves [at] 8 am."],
  ["Les élections ont lieu vendredi 4 décembre.","The elections are [on] Friday 4th December."],["Il fait froid en hiver.","It is cold [in] winter."],
  ["Je me lève à 7 h.","I get up [at] 7 am."],["Nous avons un match dimanche.","We have a match [on] Sunday."],
  ["Le stade ouvre à midi.","The stadium opens [at] noon."],["Les vacances commencent en juillet.","The holidays start [in] July."],
  ["Les élèves se sont réunis vendredi après-midi.","The students met [on] Friday afternoon."],["Le match finit à 21 h.","The match ends [at] 9 pm."],
  ["Mon frère est né en 2015.","My brother was born [in] 2015."]
].map(([fr, en]) => G(fr, en, [], R21, {pick: gapOf(en)}));
/* Thème 22 · excited ou exciting (-ed / -ing) */
const R22 = "<b>-ed</b> = ce que la personne ressent (I am <b>excited</b>) · <b>-ing</b> = ce qui fait ressentir (The match is <b>exciting</b>).";
const T22 = [
  ["Je suis très enthousiaste avant le match.","I am very [excited] before the match.","excit"],["Le match était passionnant.","The match was [exciting].","excit"],
  ["Je m'ennuie pendant la pause.","I am [bored] during the break.","bor"],["Ce film est ennuyeux.","This film is [boring].","bor"],
  ["Il s'intéresse au foot.","He is [interested] in football.","interest"],["Ce livre sur le foot est intéressant.","This football book is [interesting].","interest"],
  ["Nous sommes fatigués après l'entraînement.","We are [tired] after training.","tir"],["L'entraînement était fatigant.","The training session was [tiring].","tir"],
  ["Les supporters étaient déçus.","The fans were [disappointed].","disappoint"],["Le résultat était décevant.","The result was [disappointing].","disappoint"],
  ["Elle était surprise par le score.","She was [surprised] by the score.","surpris"],["Le score était surprenant.","The score was [surprising].","surpris"],
  ["Les élèves étaient très enthousiastes quand ils ont entendu les résultats.","The students were very [excited] when they heard the results.","excit"],
  ["Je suis motivé pour le tournoi.","I am [motivated] for the tournament.","motivat"],["Le discours du capitaine était motivant.","The captain's speech was [motivating].","motivat"]
].map(([fr, en, r]) => { const g = gapOf(en), ing = r + "ing";
  const ed2 = {excit:"excited", bor:"bored", interest:"interested", tir:"tired", disappoint:"disappointed", surpris:"surprised", motivat:"motivated"}[r];
  return G(fr, en, [], R22, {pick:g, pick2:[ed2, ing]}); });
EN_NOW.push("t18","t19","t20","t21","t22");
SUBJECTS.en.themes.push("t18","t19","t20","t21","t22");
PER_THEME.t18 = [["choose",false],["choose",true],["write",false],["write",true]];
["t19","t20","t21","t22"].forEach(c => PER_THEME[c] = [["choose",true],["write",true]]);
Object.assign(CATS, {
  t18:{list:T18, label:"Décrire une ville", sub:"Anglais · décrire une ville"},
  t19:{list:T19, gap:true, hint:0, pick2:["both","whereas","unlike"], dirFixed:true, label:"Comparer (both / whereas / unlike)", sub:"Anglais · both, whereas, unlike"},
  t20:{list:T20, gap:true, hint:0, dirFixed:true, label:"Le passé avec didn't et did", sub:"Anglais · didn't / did + base verbale"},
  t21:{list:T21, gap:true, hint:0, pick2:["on","in","at"], dirFixed:true, label:"on / in / at", sub:"Anglais · on, in, at"},
  t22:{list:T22, gap:true, hint:2, dirFixed:true, label:"excited ou exciting (-ed / -ing)", sub:"Anglais · -ed ou -ing"}
});

/* ===== CHAPITRE 3 · The Food Truck Project (cours CA3 du lundi 30 novembre 2026 · notes de la prof) ===== */
/* Thème 23 · Décrire un plat : goûts et textures (Manhattan and Brooklyn Food Map) */
const R23 = "Pour décrire un plat : <b>tasty</b>, <b>spicy</b>, <b>sweet</b>, <b>crunchy</b>…<br>Attention : <b>kitchen</b> = la pièce · <b>cuisine</b> = la gastronomie.";
const T23 = [["tasty","savoureux"],["spicy","épicé"],["hot","chaud"],["cold","froid"],["sweet","sucré"],["bitter","amer"],
  ["salty / savoury","salé"],["sour","acidulé"],["crunchy","croquant"],["crispy","croustillant"],["bland","fade"],["juicy","juteux"],
  ["fresh","frais"],["healthy","sain"],["tender","tendre"],["delicious / yummy","délicieux"],["disgusting / gross","dégoûtant"],
  ["ripe","mûr"],["creamy","crémeux"],["sticky","collant"],["greasy","gras"],["edible","comestible"],["junk food","la malbouffe"],
  ["a kitchen","une cuisine (la pièce)"],["cuisine","la gastronomie"],["a skyscraper","un gratte-ciel"]]
  .map(([en, fr]) => ({en, fr, rule:R23}));
/* Thème 24 · Past simple ou present perfect ? (phrases de la prof) */
const R24 = "<b>Past simple</b> : action terminée dans le passé · mots-repères <b>yesterday</b>, <b>last</b>, <b>ago</b>, une date (<b>in 2009</b>) → I <b>watched</b>.<br><b>Present perfect</b> = <b>have / has</b> + participe passé · mots-repères <b>for</b>, <b>since</b> (depuis) → I <b>have lived</b>.";
const T24 = [
  ["Hier, j'ai regardé la télé.","Yesterday I [watched] TV.","watched","have watched","watch"],
  ["Je suis professeur depuis 20 ans.","I [have been] a teacher for 20 years.","was","have been","be"],
  ["J'habite en Angleterre depuis 10 ans.","I [have lived] in England for 10 years.","lived","have lived","live"],
  ["Je connais Lévie depuis 2 ans.","I [have known] Lévie for 2 years.","knew","have known","know"],
  ["Il habite à Paris depuis 2014.","He [has lived] in Paris since 2014.","lived","has lived","live"],
  ["J'ai voyagé aux États-Unis en 2009.","I [travelled] in the USA in 2009.","travelled","have travelled","travel"],
  ["Nous travaillons depuis 30 minutes.","We [have worked] for 30 minutes.","worked","have worked","work"]
].map(([fr, en, ps, pp, b]) => G(fr, en, [], R24, {pick:gapOf(en), pick2:[ps, pp], base:b}));
EN_NOW.push("t23","t24");
SUBJECTS.en.themes.push("t23","t24");
PER_THEME.t23 = [["choose",false],["choose",true],["write",false],["write",true]];
PER_THEME.t24 = [["choose",true],["write",true]];
Object.assign(CATS, {
  t23:{list:T23, label:"Décrire un plat (goûts)", sub:"Anglais · goûts et textures"},
  t24:{list:T24, gap:true, hint:0, dirFixed:true, label:"Past simple ou present perfect", sub:"Anglais · past simple ou present perfect"}
});
