/* Géographie, module 3 : la ville s'étale (3 séquences + test de fin).
   Référentiel FHGES, géographie S1 : lire et annoter ; occupation du sol, milieux, aménagement.
   Point de départ : le projet de logements rue de la Motte à Huy (2026). rn = null tant que pas relu. */
(function () {
  "use strict";
  const P = window.PARCOURS, D = window.DATA;
  const L = (fr, uk, pl, es) => ({ fr, uk, pl, es, rn: null });
  const crit = (id, fr, uk, pl, es) => ({ id, t: L(fr, uk, pl, es) });
  const Q = (critere, consigne, options, explication, doc) => Object.assign({ critere, consigne, options, explication }, doc ? { doc } : {});
  const o = (fr, uk, pl, es, ok) => Object.assign({ label: L(fr, uk, pl, es) }, ok ? { correct: true } : {});
  const opt = (id, fr, uk, pl, es, ok) => Object.assign({ id, label: L(fr, uk, pl, es) }, ok ? { correct: true } : {});
  const el = (id, fr, uk, pl, es, bac) => Object.assign({ id, label: L(fr, uk, pl, es) }, bac ? { bac } : {});
  const bac = (id, fr, uk, pl, es) => ({ id, label: L(fr, uk, pl, es) });
  const RETIENS = L("Ce que je retiens", "Що я запам'ятовую", "Co zapamiętuję", "Lo que recuerdo");
  const AUTO = (fr, uk, pl, es) => ({ type: "auto", picto: 3245, verbe: "CHOISIS", consigne: L(fr, uk, pl, es) });
  const CHOIX = (consigne, options, bravo, erreur, aides, plus) => Object.assign({ type: "choix", picto: null, verbe: "CHOISIS", consigne, options, bravo, erreur, aides }, plus || {});
  const CLASSER = (consigne, bacs, elements, bravo, erreur, aides) => ({ type: "classer", picto: null, verbe: "CLASSE", consigne, bacs, elements, bravo, erreur, aides });
  const CARTE = (consigne, carte, points, bonne, bravo, erreur, aides) => ({ type: "carte", picto: null, verbe: "TOUCHE", consigne, carte, points, bonne, bravo, erreur, aides });
  const ORDRE = (consigne, elements, bravo, erreur, aides) => ({ type: "ordre", picto: null, verbe: "RANGE", consigne, elements, bravo, erreur, aides,
    debut: L("le plus ancien", "найдавніше", "najdawniejsze", "lo más antiguo"), fin: L("le plus récent", "найновіше", "najnowsze", "lo más reciente") });
  const pt = (id, x, y) => ({ id, x, y });
  const ASTUCE_MICRO = L("Tu peux aussi toucher le micro du clavier et parler.", "Можеш також натиснути мікрофон на клавіатурі й говорити.", "Możesz też dotknąć mikrofonu na klawiaturze i mówić.", "También puedes tocar el micrófono del teclado y hablar.");

  const ECRIRE = (consigne, amorces, placeholder, aides) => ({ type: "ecrire", picto: null, verbe: "ÉCRIS", consigne, amorces, placeholder, astuce: ASTUCE_MICRO, aides });
  const SOLP = "img/geo/carte-huy-sol.svg", GRAV = "img/histoire/ma-huy-1595.jpg", TAB = "img/geo/tableau-sol-wallonie.svg";
  const IMG = (src, fr, uk, pl, es) => ({ image: src, legendeImage: L(fr, uk, pl, es) });

  /* Vérifié le 4 décembre 2026. Actualité (à remplacer quand elle vieillit) : projet de 28 appartements rue de la Motte.
     L'Avenir, 28/08/2026 (projet), 31/08/2026 (opposition), 10/11/2026 (refus du Collège « en l'état »).
     Sol wallon : IWEPS, fiche T004-UTIL.SOL (06/2026). Plan de Huy : données OpenStreetMap (complétude non garantie). */
  const DOC = {
    sol: { n: 1, src: SOLP,
      legende: L("Plan de l'occupation du sol à Huy et autour, en 2026.", "План використання землі в Юї та околицях, 2026 рік.", "Plan użytkowania ziemi w Huy i okolicy, 2026.", "Plano de los usos del suelo en Huy y alrededores, en 2026."),
      credit: "Réalisé par T.Marlair sur base des données © les contributeurs d'OpenStreetMap (ODbL), 2026" },
    grav: { n: 2, src: GRAV,
      legende: L("Gravure représentant la ville de Huy lors de sa prise en 1595, faite aux Pays-Bas vers 1613-1615. Rijksmuseum, Amsterdam.", "Гравюра міста Юї під час його захоплення в 1595 році, зроблена в Нідерландах близько 1613–1615 років. Рейксмузеум, Амстердам.", "Rycina przedstawiająca miasto Huy podczas jego zdobycia w 1595 roku, wykonana w Niderlandach około 1613–1615. Rijksmuseum, Amsterdam.", "Grabado de la ciudad de Huy durante su toma en 1595, hecho en los Países Bajos hacia 1613-1615. Rijksmuseum, Ámsterdam."),
      credit: "Rijksmuseum, Amsterdam (domaine public / CC0)" },
    tab: { n: 1, src: TAB,
      legende: L("Tableau des changements d'utilisation du sol en Wallonie entre 1985 et 2025.", "Таблиця змін використання землі у Валлонії з 1985 до 2025 року.", "Tabela zmian użytkowania ziemi w Walonii od 1985 do 2025.", "Tabla de los cambios en el uso del suelo en Valonia entre 1985 y 2025."),
      credit: "Réalisé par T.Marlair. Données : IWEPS (institut wallon de statistique), 2026" }
  };

  /* ---------- Chapitre (après le module 2) ---------- */
  const chapitre = { id: "geo-ville", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("3. La ville s'étale", "3. Місто розростається", "3. Miasto się rozrasta", "3. La ciudad se extiende"),
    dejaVu: [L("Tu sais lire un plan et une carte. Ici, tu regardes comment le sol est utilisé à Huy, et pourquoi on discute avant de construire.", "Ти вмієш читати план і карту. Тут ти побачиш, як використовують землю в Юї і чому перед будівництвом сперечаються.", "Umiesz czytać plan i mapę. Tutaj zobaczysz, jak używa się ziemi w Huy i dlaczego przed budową się dyskutuje.", "Sabes leer un plano y un mapa. Aquí verás cómo se usa el suelo en Huy y por qué se debate antes de construir.")],
    sequences: ["gv-sol", "gv-etale", "gv-debat"], bilan: "bilan-geo-ville" };
  P.chapitres.splice(P.chapitres.findIndex(c => c.id === "geo-habitants") + 1, 0, chapitre);

  P.sequences.push(
    { id: "gv-sol",
      titre: L("À quoi sert le sol à Huy ?", "Для чого використовують землю в Юї?", "Do czego służy ziemia w Huy?", "¿Para qué se usa el suelo en Huy?"),
      objectif: L("Je repère où l'on habite, travaille, cultive et où il reste de la nature.", "Я знаходжу, де живуть, працюють, вирощують і де лишилася природа.", "Wskazuję, gdzie się mieszka, pracuje, uprawia i gdzie jest przyroda.", "Localizo dónde se vive, se trabaja, se cultiva y dónde queda naturaleza."),
      criteres: [
        crit("gv-fonction", "Je reconnais les différentes utilisations du sol.", "Я розпізнаю різне використання землі.", "Rozpoznaję różne sposoby użytkowania ziemi.", "Reconozco los distintos usos del suelo."),
        crit("gv-localiser", "Je dis où se trouve quelque chose sur un plan.", "Я кажу, де щось розташоване на плані.", "Mówię, gdzie coś leży na planie.", "Digo dónde está algo en un plano.")
      ],
      etapes: [
        { type: "ressource", titre: L("Une actualité à Huy", "Новина з Юї", "Aktualność z Huy", "Una noticia de Huy"),
          contenu: { textes: [
            L("En août 2026, un promoteur a demandé à construire 28 appartements rue de la Motte, dans le parc du château Springuel. (Source : journal L'Avenir, 28 août 2026.)", "У серпні 2026 року забудовник попросив дозволу збудувати 28 квартир на вулиці де ла Мотт, у парку замку Спрінгюель. (Джерело: газета L'Avenir, 28 серпня 2026.)", "W sierpniu 2026 deweloper poprosił o zgodę na budowę 28 mieszkań przy rue de la Motte, w parku zamku Springuel. (Źródło: gazeta L'Avenir, 28 sierpnia 2026.)", "En agosto de 2026, un promotor pidió construir 28 apartamentos en la rue de la Motte, en el parque del castillo Springuel. (Fuente: periódico L'Avenir, 28 de agosto de 2026.)"),
            L("Pour comprendre le débat, il faut d'abord savoir à quoi sert le sol à Huy.", "Щоб зрозуміти суперечку, треба спершу знати, для чого використовують землю в Юї.", "Żeby zrozumieć spór, trzeba najpierw wiedzieć, do czego służy ziemia w Huy.", "Para entender el debate, primero hay que saber para qué se usa el suelo en Huy."),
            L("Chaque couleur du plan montre une utilisation : habiter, vendre et produire, cultiver, ou la nature (bois, eau).", "Кожен колір плану показує використання: житло, торгівля й виробництво, землеробство або природа (ліс, вода).", "Każdy kolor planu pokazuje użytkowanie: mieszkanie, handel i produkcja, uprawa albo przyroda (las, woda).", "Cada color del plano muestra un uso: vivir, vender y producir, cultivar, o la naturaleza (bosque, agua).")
          ], docs: [DOC.sol] } },
        { type: "activite", activite: "gv-act-sol" },
        { type: "minitest", test: "test-gv-sol" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Le sol sert à habiter, à travailler, à cultiver ; une partie reste naturelle.", "Землю використовують для житла, роботи, вирощування; частина лишається природною.", "Ziemia służy do mieszkania, pracy, uprawy; część pozostaje naturalna.", "El suelo sirve para vivir, trabajar y cultivar; una parte sigue siendo natural."),
          L("À Huy, beaucoup de commerces et d'industries sont près de la Meuse.", "У Юї багато торгівлі та промисловості біля Маасу.", "W Huy wiele sklepów i zakładów leży blisko Mozy.", "En Huy, muchos comercios e industrias están cerca del Mosa.")
        ] } }
      ] },

    { id: "gv-etale",
      titre: L("La ville a-t-elle toujours été aussi grande ?", "Чи місто завжди було таким великим?", "Czy miasto zawsze było takie duże?", "¿La ciudad siempre ha sido tan grande?"),
      objectif: L("Je compare un document ancien et un plan actuel.", "Я порівнюю старий документ і сучасний план.", "Porównuję dawny dokument i dzisiejszy plan.", "Comparo un documento antiguo y un plano actual."),
      criteres: [
        crit("gv-comparer", "Je compare un document ancien et un document actuel.", "Я порівнюю старий і сучасний документ.", "Porównuję dokument dawny i obecny.", "Comparo un documento antiguo y uno actual."),
        crit("gv-etalement", "J'explique ce que veut dire « la ville s'étale ».", "Я пояснюю, що означає «місто розростається».", "Wyjaśniam, co znaczy „miasto się rozrasta”.", "Explico qué significa «la ciudad se extiende».")
      ],
      etapes: [
        { type: "ressource", titre: L("Hier et aujourd'hui", "Колись і тепер", "Dawniej i dziś", "Ayer y hoy"),
          contenu: { textes: [
            L("Sur la gravure, la ville est petite et serrée près de la Meuse. Un graveur ne dessine pas tout exactement : il faut rester prudent.", "На гравюрі місто маленьке й тісне біля Маасу. Гравер не малює все точно: треба бути обережним.", "Na rycinie miasto jest małe i zwarte nad Mozą. Rytownik nie rysuje wszystkiego dokładnie: trzeba być ostrożnym.", "En el grabado la ciudad es pequeña y apretada junto al Mosa. Un grabador no lo dibuja todo con exactitud: hay que ser prudente."),
            L("Aujourd'hui, les habitations occupent une surface beaucoup plus grande.", "Сьогодні житло займає набагато більшу площу.", "Dziś domy zajmują dużo większy obszar.", "Hoy las viviendas ocupan una superficie mucho mayor."),
            L("Quand la ville occupe de plus en plus de place, souvent sur des champs, des prairies ou des bois, on dit qu'elle s'étale.", "Коли місто займає дедалі більше місця, часто на полях, луках чи лісах, кажуть, що воно розростається.", "Gdy miasto zajmuje coraz więcej miejsca, często na polach, łąkach lub lasach, mówimy, że się rozrasta.", "Cuando la ciudad ocupa cada vez más sitio, a menudo sobre campos, prados o bosques, decimos que se extiende.")
          ], docs: [Object.assign({}, DOC.grav, { n: 1 }), Object.assign({}, DOC.sol, { n: 2 })] } },
        { type: "activite", activite: "gv-act-etale" },
        { type: "minitest", test: "test-gv-etale" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("La ville de Huy occupe aujourd'hui plus de place qu'autrefois.", "Місто Юї сьогодні займає більше місця, ніж колись.", "Miasto Huy zajmuje dziś więcej miejsca niż dawniej.", "La ciudad de Huy ocupa hoy más sitio que antes."),
          L("S'étaler = prendre de la place sur les champs, les prairies ou les bois.", "Розростатися = займати місце на полях, луках чи лісах.", "Rozrastać się = zajmować pola, łąki lub lasy.", "Extenderse = ocupar sitio sobre campos, prados o bosques.")
        ] } }
      ] },

    { id: "gv-debat",
      titre: L("Faut-il construire dans le parc Springuel ?", "Чи треба будувати в парку Спрінгюель?", "Czy budować w parku Springuel?", "¿Hay que construir en el parque Springuel?"),
      objectif: L("Je classe des arguments et je dis qui parle.", "Я розподіляю аргументи й кажу, хто говорить.", "Porządkuję argumenty i mówię, kto się wypowiada.", "Clasifico argumentos y digo quién habla."),
      criteres: [
        crit("gv-acteur", "Je dis qui parle et ce qu'il veut.", "Я кажу, хто говорить і чого хоче.", "Mówię, kto mówi i czego chce.", "Digo quién habla y qué quiere."),
        crit("gv-argument", "Je classe des arguments pour et contre.", "Я розподіляю аргументи «за» і «проти».", "Dzielę argumenty na za i przeciw.", "Clasifico argumentos a favor y en contra.")
      ],
      etapes: [
        { type: "ressource", titre: L("Le dossier", "Матеріали справи", "Akta sprawy", "El expediente"),
          contenu: { textes: [
            L("Le projet : un immeuble de 28 appartements (du studio à 3 chambres), avec un rez-de-chaussée et 3 étages, et 35 places de parking. Le terrain est en zone d'habitat. (L'Avenir, 28 août 2026)", "Проєкт: будинок на 28 квартир (від студії до 3 спалень), перший поверх і 3 поверхи, 35 місць для авто. Ділянка в житловій зоні. (L'Avenir, 28 серпня 2026)", "Projekt: budynek z 28 mieszkaniami (od kawalerki do 3 sypialni), parter i 3 piętra, 35 miejsc parkingowych. Działka leży w strefie mieszkaniowej. (L'Avenir, 28 sierpnia 2026)", "El proyecto: un edificio de 28 apartamentos (de estudio a 3 dormitorios), planta baja y 3 pisos, 35 plazas de aparcamiento. El terreno está en zona residencial. (L'Avenir, 28 de agosto de 2026)"),
            L("Des critiques : le bâtiment est trop grand, des arbres seraient coupés, il y a un risque lié à l'eau, il manquerait des places de parking. (Un groupe d'opposition au conseil communal, L'Avenir, 31 août 2026)", "Критика: будинок завеликий, зрубають дерева, є ризик через воду, бракуватиме парковки. (Опозиційна група міської ради, L'Avenir, 31 серпня 2026)", "Krytyka: budynek jest za duży, drzewa zostaną wycięte, jest ryzyko związane z wodą, zabraknie parkingów. (Grupa opozycyjna w radzie gminy, L'Avenir, 31 sierpnia 2026)", "Críticas: el edificio es demasiado grande, se cortarían árboles, hay un riesgo relacionado con el agua y faltarían aparcamientos. (Un grupo de la oposición municipal, L'Avenir, 31 de agosto de 2026)"),
            L("En novembre 2026, le Collège communal (le bourgmestre et les échevins) a dit non au projet tel qu'il est : 22 arbres sur 45 seraient abattus et le bâtiment est trop haut et trop profond. Des logements restent possibles avec un projet plus raisonnable. (L'Avenir, 10 novembre 2026)", "У листопаді 2026 року міська управа (бургомістр і радники) відмовила проєкту в такому вигляді: зрубали б 22 дерева з 45, а будинок зависокий і заглибокий. Житло можливе, якщо проєкт буде помірнішим. (L'Avenir, 10 листопада 2026)", "W listopadzie 2026 zarząd gminy (burmistrz i ławnicy) odrzucił projekt w obecnej formie: wycięto by 22 z 45 drzew, a budynek jest za wysoki i za głęboki. Mieszkania są możliwe przy rozsądniejszym projekcie. (L'Avenir, 10 listopada 2026)", "En noviembre de 2026, el gobierno municipal (alcalde y concejales) rechazó el proyecto tal como está: se talarían 22 de 45 árboles y el edificio es demasiado alto y profundo. Sigue siendo posible construir viviendas con un proyecto más razonable. (L'Avenir, 10 de noviembre de 2026)")
          ] } },
        { type: "activite", activite: "gv-act-debat" },
        { type: "minitest", test: "test-gv-debat" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Avant de construire, il faut un permis.", "Перед будівництвом потрібен дозвіл.", "Przed budową potrzebne jest pozwolenie.", "Antes de construir hace falta un permiso."),
          L("Plusieurs acteurs donnent leur avis : promoteur, habitants, élus, services spécialisés.", "Свою думку висловлюють різні учасники: забудовник, мешканці, обрані посадовці, фахові служби.", "Opinię wyrażają różne strony: deweloper, mieszkańcy, władze, służby specjalistyczne.", "Opinan varios actores: promotor, vecinos, cargos electos y servicios especializados."),
          L("Il faut loger des gens et aussi protéger la nature.", "Треба забезпечити людей житлом і водночас берегти природу.", "Trzeba zapewnić ludziom mieszkania i chronić przyrodę.", "Hay que alojar a la gente y también proteger la naturaleza.")
        ] } }
      ] }
  );

  const SOL_IMG = IMG(SOLP, "Réalisé par T.Marlair. Données : © OpenStreetMap (ODbL), 2026.", "Виконав T.Marlair. Дані: © OpenStreetMap (ODbL), 2026.", "Wykonał T.Marlair. Dane: © OpenStreetMap (ODbL), 2026.", "Hecho por T.Marlair. Datos: © OpenStreetMap (ODbL), 2026.");
  const PTS = () => [pt("eco", 92.7, 20.6), pt("bois", 56.7, 75.6), pt("agr", 83.3, 78.9), pt("hab", 92.7, 38.9)];

  D.activites.push(
    { id: "gv-act-sol", discipline: "geo", picto: null, motsAppris: [],
      titre: L("J'explore le plan", "Я досліджую план", "Badam plan", "Exploro el plano"),
      objectif: L("Je lis l'occupation du sol.", "Я читаю використання землі.", "Odczytuję użytkowanie ziemi.", "Leo los usos del suelo."),
      etapes: [
        CARTE(L("TOUCHE un repère posé sur un BOIS.", "ТОРКНИСЯ позначки в ЛІСІ.", "DOTKNIJ znacznika w LESIE.", "TOCA una marca puesta en un BOSQUE."), SOLP, PTS(), "bois",
          L("Oui ! La couleur verte montre les bois.", "Так! Зелений колір — це ліс.", "Tak! Zielony kolor to las.", "¡Sí! El verde muestra los bosques."),
          L("Pas encore. Cherche la couleur des bois dans la légende.", "Ще ні. Знайди в легенді колір лісу.", "Jeszcze nie. Znajdź w legendzie kolor lasu.", "Todavía no. Busca en la leyenda el color de los bosques."),
          [L("La légende est en bas du plan.", "Легенда внизу плану.", "Legenda jest na dole planu.", "La leyenda está abajo del plano.")]),
        CARTE(L("TOUCHE un repère posé sur des COMMERCES ET INDUSTRIES.", "ТОРКНИСЯ позначки в зоні ТОРГІВЛІ ТА ПРОМИСЛОВОСТІ.", "DOTKNIJ znacznika w strefie HANDLU I PRZEMYSŁU.", "TOCA una marca puesta en COMERCIOS E INDUSTRIAS."), SOLP, PTS(), "eco",
          L("Oui ! La couleur mauve.", "Так! Фіолетовий колір.", "Tak! Kolor fioletowy.", "¡Sí! El color morado."),
          L("Pas encore. Regarde la légende.", "Ще ні. Подивись у легенду.", "Jeszcze nie. Spójrz na legendę.", "Todavía no. Mira la leyenda."),
          [L("Cherche la couleur mauve.", "Шукай фіолетовий колір.", "Szukaj fioletowego.", "Busca el color morado.")]),
        CLASSER(L("CLASSE : sol construit ou sol non construit ?", "РОЗПОДІЛИ: забудована земля чи незабудована?", "PRZYPORZĄDKUJ: teren zabudowany czy niezabudowany?", "CLASIFICA: ¿suelo construido o no construido?"),
          [bac("c", "Construit", "Забудована", "Zabudowany", "Construido"), bac("n", "Non construit", "Незабудована", "Niezabudowany", "No construido")],
          [el("h", "les habitations", "житло", "domy mieszkalne", "las viviendas", "c"), el("e", "les commerces et industries", "торгівля та промисловість", "handel i przemysł", "los comercios e industrias", "c"), el("r", "les routes", "дороги", "drogi", "las carreteras", "c"),
           el("a", "les champs", "поля", "pola", "los campos", "n"), el("b", "les bois", "ліси", "lasy", "los bosques", "n")],
          L("Bravo !", "Молодець!", "Brawo!", "¡Bien!"),
          L("Pas encore. Y a-t-il des bâtiments ou du béton ?", "Ще ні. Чи є там будівлі або бетон?", "Jeszcze nie. Czy są tam budynki albo beton?", "Todavía no. ¿Hay edificios u hormigón?"),
          [L("Construit = bâtiments, routes.", "Забудована = будівлі, дороги.", "Zabudowany = budynki, drogi.", "Construido = edificios, carreteras.")]),
        CHOIX(L("Les grandes zones de commerces et d'industries se trouvent surtout…", "Великі зони торгівлі та промисловості розташовані переважно…", "Duże strefy handlu i przemysłu leżą głównie…", "Las grandes zonas de comercios e industrias están sobre todo…"),
          [opt("m", "le long de la Meuse", "уздовж Маасу", "wzdłuż Mozy", "a lo largo del Mosa", true), opt("b", "au milieu des bois", "посеред лісів", "pośrodku lasów", "en medio de los bosques"), opt("c", "dans les champs les plus éloignés", "у найдальших полях", "na najdalszych polach", "en los campos más alejados")],
          L("Oui : près du fleuve et des routes, les transports sont plus faciles.", "Так: біля річки й доріг перевозити легше.", "Tak: nad rzeką i przy drogach łatwiej o transport.", "Sí: junto al río y las carreteras el transporte es más fácil."),
          L("Pas encore. Suis la bande bleue.", "Ще ні. Прослідкуй за синьою смугою.", "Jeszcze nie. Prześledź niebieski pas.", "Todavía no. Sigue la franja azul."),
          [L("Où vois-tu beaucoup de mauve ?", "Де ти бачиш багато фіолетового?", "Gdzie widzisz dużo fioletu?", "¿Dónde ves mucho morado?")], SOL_IMG),
        AUTO("CHOISIS : est-ce que tu sais lire à quoi sert le sol ?", "ВИБЕРИ: чи вмієш ти визначити, для чого використовують землю?", "WYBIERZ: czy umiesz odczytać, do czego służy ziemia?", "ELIGE: ¿sabes leer para qué se usa el suelo?")
      ] },

    { id: "gv-act-etale", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je compare hier et aujourd'hui", "Я порівнюю минуле й сьогодення", "Porównuję dawniej i dziś", "Comparo ayer y hoy"),
      objectif: L("Je compare deux documents.", "Я порівнюю два документи.", "Porównuję dwa dokumenty.", "Comparo dos documentos."),
      etapes: [
        ORDRE(L("RANGE ces traces de Huy sur la ligne du temps, de la plus ancienne à la plus récente.", "РОЗТАШУЙ ці сліди Юї на стрічці часу від найдавнішого до найновішого.", "UŁÓŻ te ślady Huy na osi czasu od najdawniejszego do najnowszego.", "ORDENA estas huellas de Huy en la línea del tiempo, de la más antigua a la más reciente."),
          [el("t1", "Les remparts de la ville (XIIe siècle)", "Міські мури (XII століття)", "Mury miejskie (XII wiek)", "Las murallas de la ciudad (siglo XII)"),
           el("t2", "La gravure de Huy (vers 1613)", "Гравюра Юї (близько 1613)", "Rycina Huy (około 1613)", "El grabado de Huy (hacia 1613)"),
           el("t3", "La carte de Ferraris (vers 1777)", "Карта Феррариса (близько 1777)", "Mapa Ferrarisa (około 1777)", "El mapa de Ferraris (hacia 1777)"),
           el("t4", "Les photos aériennes de la Wallonie (1971)", "Аерофотознімки Валлонії (1971)", "Zdjęcia lotnicze Walonii (1971)", "Las fotos aéreas de Valonia (1971)"),
           el("t5", "Le plan d'occupation du sol (2026)", "План використання землі (2026)", "Plan użytkowania ziemi (2026)", "El plano de usos del suelo (2026)")],
          L("Bravo !", "Молодець!", "Brawo!", "¡Bien!"),
          L("Pas encore. XIIe siècle = les années 1100.", "Ще ні. XII століття = 1100-ті роки.", "Jeszcze nie. XII wiek = lata 1100.", "Todavía no. Siglo XII = los años 1100."),
          [L("Compare les dates entre parenthèses.", "Порівняй дати в дужках.", "Porównaj daty w nawiasach.", "Compara las fechas entre paréntesis.")]),
        CHOIX(L("Compare la gravure et le plan. Aujourd'hui, les habitations occupent…", "Порівняй гравюру й план. Сьогодні житло займає…", "Porównaj rycinę z planem. Dziś domy zajmują…", "Compara el grabado y el plano. Hoy las viviendas ocupan…"),
          [opt("p", "beaucoup plus de place", "набагато більше місця", "dużo więcej miejsca", "mucho más sitio", true), opt("m", "moins de place", "менше місця", "mniej miejsca", "menos sitio"), opt("i", "la même place", "стільки ж місця", "tyle samo miejsca", "el mismo sitio")],
          L("Oui : la ville s'est étalée.", "Так: місто розрослося.", "Tak: miasto się rozrosło.", "Sí: la ciudad se ha extendido."),
          L("Pas encore. Regarde la couleur des habitations sur le plan.", "Ще ні. Подивись на колір житла на плані.", "Jeszcze nie. Spójrz na kolor domów na planie.", "Todavía no. Mira el color de las viviendas en el plano."),
          [L("Sur la gravure, où s'arrêtent les maisons ?", "Де на гравюрі закінчуються будинки?", "Gdzie na rycinie kończą się domy?", "¿Dónde terminan las casas en el grabado?")], SOL_IMG),
        Object.assign(ECRIRE(L("RECHERCHE : ouvre WalOnMap, cherche « Huy » et utilise « voyage dans le temps ». Compare 1971 et aujourd'hui. ÉCRIS une chose qui a changé.", "ПОШУК: відкрий WalOnMap, знайди «Huy» і скористайся «подорожжю в часі». Порівняй 1971 і сьогодні. НАПИШИ, що змінилося.", "SZUKAJ: otwórz WalOnMap, wyszukaj „Huy” i użyj „podróży w czasie”. Porównaj 1971 z dzisiaj. NAPISZ jedną zmianę.", "BUSCA: abre WalOnMap, escribe «Huy» y usa el «viaje en el tiempo». Compara 1971 y hoy. ESCRIBE una cosa que ha cambiado."),
          ["En 1971, à cet endroit, il y avait", "Aujourd'hui, il y a"], "En 1971, il y avait…",
          [L("Choisis un seul endroit au bord de la ville.", "Вибери одне місце на краю міста.", "Wybierz jedno miejsce na skraju miasta.", "Elige un solo lugar en el borde de la ciudad.")]),
          { lien: { url: "https://geoportail.wallonie.be/walonmap", site: "geoportail.wallonie.be/walonmap", label: L("Ouvrir WalOnMap", "Відкрити WalOnMap", "Otwórz WalOnMap", "Abrir WalOnMap") } }),
        AUTO("CHOISIS : est-ce que tu sais comparer hier et aujourd'hui ?", "ВИБЕРИ: чи вмієш ти порівняти минуле й сьогодення?", "WYBIERZ: czy umiesz porównać dawniej i dziś?", "ELIGE: ¿sabes comparar ayer y hoy?")
      ] },

    { id: "gv-act-debat", discipline: "geo", picto: null, motsAppris: [],
      titre: L("J'étudie le débat", "Я вивчаю суперечку", "Badam spór", "Estudio el debate"),
      objectif: L("Je classe des arguments.", "Я розподіляю аргументи.", "Porządkuję argumenty.", "Clasifico argumentos."),
      etapes: [
        CLASSER(L("CLASSE les arguments : pour ou contre le projet ?", "РОЗПОДІЛИ аргументи: за чи проти проєкту?", "PRZYPORZĄDKUJ argumenty: za czy przeciw projektowi?", "CLASIFICA los argumentos: ¿a favor o en contra del proyecto?"),
          [bac("p", "Pour", "За", "Za", "A favor"), bac("c", "Contre", "Проти", "Przeciw", "En contra")],
          [el("log", "il offre de nouveaux logements", "він дає нове житло", "daje nowe mieszkania", "ofrece viviendas nuevas", "p"),
           el("zone", "le terrain est en zone d'habitat", "ділянка в житловій зоні", "działka jest w strefie mieszkaniowej", "el terreno está en zona residencial", "p"),
           el("arbres", "des arbres seraient coupés", "зрубають дерева", "drzewa zostaną wycięte", "se cortarían árboles", "c"),
           el("grand", "le bâtiment est trop grand", "будинок завеликий", "budynek jest za duży", "el edificio es demasiado grande", "c"),
           el("eau", "il y aurait un risque lié à l'eau", "є ризик через воду", "jest ryzyko związane z wodą", "habría un riesgo relacionado con el agua", "c")],
          L("Bravo !", "Молодець!", "Brawo!", "¡Bien!"),
          L("Pas encore. Demande-toi : est-ce un avantage ou un problème ?", "Ще ні. Запитай себе: це перевага чи проблема?", "Jeszcze nie. Zapytaj siebie: to zaleta czy problem?", "Todavía no. Pregúntate: ¿es una ventaja o un problema?"),
          [L("Pour = en faveur du projet.", "За = на користь проєкту.", "Za = na korzyść projektu.", "A favor = apoya el proyecto.")]),
        CHOIX(L("Qui a dit non au projet tel qu'il est, en novembre 2026 ?", "Хто в листопаді 2026 року відмовив проєкту в такому вигляді?", "Kto w listopadzie 2026 odrzucił projekt w obecnej formie?", "¿Quién rechazó el proyecto tal como está en noviembre de 2026?"),
          [opt("c", "le Collège communal de Huy", "міська управа Юї", "zarząd gminy Huy", "el gobierno municipal de Huy", true), opt("p", "le promoteur", "забудовник", "deweloper", "el promotor"), opt("j", "le journal L'Avenir", "газета L'Avenir", "gazeta L'Avenir", "el periódico L'Avenir")],
          L("Oui : c'est lui qui donne ou refuse le permis ici.", "Так: у цій справі саме вона дає дозвіл або відмовляє.", "Tak: w tej sprawie to on daje lub odmawia pozwolenia.", "Sí: aquí es quien concede o niega el permiso."),
          L("Pas encore. Relis le dossier.", "Ще ні. Перечитай матеріали.", "Jeszcze nie. Przeczytaj akta jeszcze raz.", "Todavía no. Vuelve a leer el expediente."),
          [L("Le journal raconte, il ne décide pas.", "Газета розповідає, а не вирішує.", "Gazeta opisuje, nie decyduje.", "El periódico informa, no decide.")]),
        ECRIRE(L("Et toi, que proposes-tu pour ce terrain ? ÉCRIS ton avis et une raison.", "А ти що пропонуєш для цієї ділянки? НАПИШИ свою думку й одну причину.", "A ty co proponujesz dla tej działki? NAPISZ swoją opinię i jeden powód.", "¿Y tú qué propones para este terreno? ESCRIBE tu opinión y una razón."),
          ["À mon avis, il faut", "parce que"], "À mon avis, il faut…",
          [L("Il n'y a pas une seule bonne réponse. Donne une raison.", "Тут немає єдиної правильної відповіді. Назви причину.", "Nie ma jednej dobrej odpowiedzi. Podaj powód.", "No hay una sola respuesta correcta. Da una razón.")]),
        AUTO("CHOISIS : est-ce que tu sais classer des arguments ?", "ВИБЕРИ: чи вмієш ти розподіляти аргументи?", "WYBIERZ: czy umiesz porządkować argumenty?", "ELIGE: ¿sabes clasificar argumentos?")
      ] }
  );

  const CONSTRUIT = ok => o("les sols artificialisés", "забудовані землі", "tereny przekształcone", "los suelos artificializados", ok);
  P.tests.push(
    { id: "test-gv-sol", titre: L("Mini-test : le sol", "Міні-тест: земля", "Mini-test: ziemia", "Mini-prueba: el suelo"),
      questions: [
        Q("gv-fonction", L("CHOISIS : un champ sert surtout à…", "ВИБЕРИ: поле служить переважно для…", "WYBIERZ: pole służy głównie do…", "ELIGE: un campo sirve sobre todo para…"),
          [o("cultiver", "вирощування", "uprawy", "cultivar", true), o("habiter", "проживання", "mieszkania", "vivir"), o("vendre des vêtements", "продажу одягу", "sprzedaży ubrań", "vender ropa")],
          L("Un champ produit de la nourriture.", "Поле дає їжу.", "Pole daje żywność.", "Un campo produce alimentos.")),
        Q("gv-localiser", L("CHOISIS : sur le plan, la gare se trouve…", "ВИБЕРИ: на плані вокзал розташований…", "WYBIERZ: na planie dworzec leży…", "ELIGE: en el plano, la estación está…"),
          [o("à l'ouest de l'école", "на захід від школи", "na zachód od szkoły", "al oeste de la escuela", true), o("à l'est de l'école", "на схід від школи", "na wschód od szkoły", "al este de la escuela"), o("au nord de l'école", "на північ від школи", "na północ od szkoły", "al norte de la escuela")],
          L("La gare est à gauche de l'école.", "Вокзал ліворуч від школи.", "Dworzec jest po lewej od szkoły.", "La estación está a la izquierda de la escuela."), DOC.sol)
      ] },
    { id: "test-gv-etale", titre: L("Mini-test : la ville s'étale", "Міні-тест: місто розростається", "Mini-test: miasto się rozrasta", "Mini-prueba: la ciudad se extiende"),
      questions: [
        Q("gv-etalement", L("CHOISIS : « la ville s'étale » veut dire qu'elle…", "ВИБЕРИ: «місто розростається» означає, що воно…", "WYBIERZ: „miasto się rozrasta” znaczy, że…", "ELIGE: «la ciudad se extiende» significa que…"),
          [o("occupe de plus en plus de place", "займає дедалі більше місця", "zajmuje coraz więcej miejsca", "ocupa cada vez más sitio", true), o("devient plus petite", "меншає", "maleje", "se hace más pequeña"), o("change de nom", "змінює назву", "zmienia nazwę", "cambia de nombre")],
          L("Elle gagne du terrain.", "Воно захоплює нову землю.", "Zajmuje nowy teren.", "Gana terreno.")),
        Q("gv-comparer", L("CHOISIS : pour comparer hier et aujourd'hui, je regarde…", "ВИБЕРИ: щоб порівняти минуле й сьогодення, я дивлюся…", "WYBIERZ: żeby porównać dawniej i dziś, patrzę na…", "ELIGE: para comparar ayer y hoy, miro…"),
          [o("deux documents de dates différentes", "два документи з різних часів", "dwa dokumenty z różnych dat", "dos documentos de fechas distintas", true), o("un seul document récent", "лише один новий документ", "tylko jeden nowy dokument", "un solo documento reciente"), o("deux fois le même document", "двічі той самий документ", "dwa razy ten sam dokument", "dos veces el mismo documento")],
          L("Il faut un document ancien et un document actuel.", "Потрібен старий і сучасний документ.", "Potrzebny dokument dawny i obecny.", "Hace falta uno antiguo y uno actual."))
      ] },
    { id: "test-gv-debat", titre: L("Mini-test : le débat", "Міні-тест: суперечка", "Mini-test: spór", "Mini-prueba: el debate"),
      questions: [
        Q("gv-argument", L("CHOISIS : quel argument est CONTRE le projet ?", "ВИБЕРИ: який аргумент ПРОТИ проєкту?", "WYBIERZ: który argument jest PRZECIW projektowi?", "ELIGE: ¿qué argumento está EN CONTRA del proyecto?"),
          [o("des arbres seraient coupés", "зрубають дерева", "drzewa zostaną wycięte", "se cortarían árboles", true), o("il offre des logements", "він дає житло", "daje mieszkania", "ofrece viviendas"), o("le terrain est en zone d'habitat", "ділянка в житловій зоні", "działka jest w strefie mieszkaniowej", "el terreno está en zona residencial")],
          L("Couper des arbres est un problème pour la nature.", "Вирубка дерев — проблема для природи.", "Wycinka drzew to problem dla przyrody.", "Talar árboles es un problema para la naturaleza.")),
        Q("gv-acteur", L("CHOISIS : un promoteur est une personne ou une société qui…", "ВИБЕРИ: забудовник — це людина чи фірма, яка…", "WYBIERZ: deweloper to osoba lub firma, która…", "ELIGE: un promotor es una persona o empresa que…"),
          [o("fait construire des logements", "будує житло", "buduje mieszkania", "hace construir viviendas", true), o("décide seul du permis", "сама вирішує про дозвіл", "sama decyduje o pozwoleniu", "decide sola el permiso"), o("écrit dans le journal", "пише в газеті", "pisze w gazecie", "escribe en el periódico")],
          L("Il propose le projet, il ne donne pas le permis.", "Він пропонує проєкт, а дозволу не дає.", "Proponuje projekt, nie daje pozwolenia.", "Propone el proyecto, no concede el permiso."))
      ] },
    { id: "bilan-geo-ville", titre: L("Test de fin : la ville s'étale", "Підсумковий тест: місто розростається", "Test końcowy: miasto się rozrasta", "Prueba final: la ciudad se extiende"),
      questions: [
        Q("gv-comparer", L("CHOISIS : en Wallonie, de 1985 à 2025, qu'est-ce qui a augmenté ?", "ВИБЕРИ: що збільшилося у Валлонії з 1985 до 2025?", "WYBIERZ: co wzrosło w Walonii od 1985 do 2025?", "ELIGE: en Valonia, de 1985 a 2025, ¿qué ha aumentado?"),
          [CONSTRUIT(true), o("les terres cultivées", "оброблювані землі", "grunty uprawne", "las tierras cultivadas"), o("les forêts", "ліси", "lasy", "los bosques")],
          L("+ 613 km² de sols artificialisés.", "+613 км² забудованих земель.", "+613 km² terenów przekształconych.", "+613 km² de suelos artificializados."), DOC.tab),
        Q("gv-fonction", L("CHOISIS : un sol « artificialisé », c'est par exemple…", "ВИБЕРИ: «штучно змінена» земля — це, наприклад…", "WYBIERZ: teren „przekształcony” to na przykład…", "ELIGE: un suelo «artificializado» es, por ejemplo…"),
          [o("une route ou un parking", "дорога чи паркінг", "droga lub parking", "una carretera o un aparcamiento", true), o("une forêt", "ліс", "las", "un bosque"), o("un champ de blé", "пшеничне поле", "pole pszenicy", "un campo de trigo")],
          L("Il n'est plus dans son état naturel, forestier ou agricole.", "Він уже не природний, не лісовий і не сільськогосподарський.", "Nie jest już w stanie naturalnym, leśnym ani rolnym.", "Ya no está en estado natural, forestal ni agrícola.")),
        Q("gv-comparer", L("CHOISIS : quelle surface a le plus diminué ?", "ВИБЕРИ: яка площа зменшилася найбільше?", "WYBIERZ: która powierzchnia zmalała najbardziej?", "ELIGE: ¿qué superficie ha disminuido más?"),
          [o("les terres cultivées", "оброблювані землі", "grunty uprawne", "las tierras cultivadas", true), o("les forêts", "ліси", "lasy", "los bosques"), o("les prairies et friches", "луки й перелоги", "łąki i nieużytki", "los prados y baldíos")],
          L("− 352 km².", "−352 км².", "−352 km².", "−352 km²."), DOC.tab),
        Q("gv-etalement", L("CHOISIS : ce tableau montre que, en Wallonie…", "ВИБЕРИ: ця таблиця показує, що у Валлонії…", "WYBIERZ: ta tabela pokazuje, że w Walonii…", "ELIGE: esta tabla muestra que en Valonia…"),
          [o("on construit sur des terres qui n'étaient pas construites", "забудовують землі, які не були забудовані", "buduje się na terenach niezabudowanych", "se construye sobre tierras que no estaban construidas", true), o("les villes deviennent plus petites", "міста меншають", "miasta maleją", "las ciudades se hacen más pequeñas"), o("rien ne change", "нічого не змінюється", "nic się nie zmienia", "nada cambia")],
          L("Les sols construits augmentent, les terres agricoles diminuent.", "Забудованих земель більшає, сільськогосподарських меншає.", "Terenów zabudowanych przybywa, rolnych ubywa.", "Los suelos construidos aumentan y los agrícolas disminuyen."), DOC.tab),
        Q("gv-localiser", L("CHOISIS : sur le plan, le parc Springuel se trouve par rapport à la gare…", "ВИБЕРИ: на плані парк Спрінгюель щодо вокзалу розташований…", "WYBIERZ: na planie park Springuel względem dworca leży…", "ELIGE: en el plano, respecto a la estación, el parque Springuel está…"),
          [o("à l'est, de l'autre côté de la Meuse", "на сході, по той бік Маасу", "na wschodzie, po drugiej stronie Mozy", "al este, al otro lado del Mosa", true), o("à l'ouest, du même côté", "на заході, з того самого боку", "na zachodzie, po tej samej stronie", "al oeste, en el mismo lado"), o("au milieu de la Meuse", "посеред Маасу", "na środku Mozy", "en medio del Mosa")],
          L("La gare est à gauche, le parc à droite du fleuve.", "Вокзал ліворуч, парк праворуч від річки.", "Dworzec po lewej, park po prawej od rzeki.", "La estación a la izquierda, el parque a la derecha del río."), Object.assign({}, DOC.sol, { n: 2 })),
        Q("gv-argument", L("CHOISIS : quel argument est POUR construire des logements ?", "ВИБЕРИ: який аргумент ЗА будівництво житла?", "WYBIERZ: który argument jest ZA budową mieszkań?", "ELIGE: ¿qué argumento está A FAVOR de construir viviendas?"),
          [o("des personnes ont besoin d'un logement", "людям потрібне житло", "ludzie potrzebują mieszkań", "hay personas que necesitan vivienda", true), o("un champ disparaît", "зникає поле", "znika pole", "desaparece un campo"), o("il y aura moins d'arbres", "буде менше дерев", "będzie mniej drzew", "habrá menos árboles")],
          L("Loger des habitants est une raison de construire.", "Забезпечити людей житлом — причина будувати.", "Zapewnienie mieszkań to powód do budowy.", "Alojar a la gente es una razón para construir."))
      ] }
  );
})();
