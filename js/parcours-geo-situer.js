/* Géographie, module 6 : je me situe sur la Terre (3 séquences + test de fin).
   Référentiel FHGES, géographie S2 : se situer (latitude, longitude, hémisphères, fuseaux horaires, continents et océans).
   Point de départ : la finale de la Coupe du monde 2026 (15 h à New York, 21 h en Belgique). rn = null tant que pas relu. */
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
  const IMG = (src, fr, uk, pl, es) => ({ image: src, legendeImage: L(fr, uk, pl, es) });

  const REP = "img/geo/carte-reperes-terre.svg", COO = "img/geo/tableau-coordonnees-villes.svg", HEU = "img/geo/tableau-heures-monde.svg", CON = "img/geo/carte-continents-oceans.svg";

  /* Vérifié le 7 décembre 2026. Finale de la Coupe du monde 2026 : dimanche 19 juillet, MetLife Stadium (New Jersey, région de New York), coup d'envoi à 15 h heure de la côte Est (FIFA, inside.fifa.com, 18/07/2026), soit 21 h en Belgique (La Presse, 19/07/2026).
     Coupe du monde organisée aux États-Unis, au Mexique et au Canada (L'Avenir, 04/05/2026). Les heures du tableau sont calculées pour l'été (UTC+2 à Huy, −4 New York, −6 Mexico, −7 Los Angeles, +9 Tokyo).
     Coordonnées : OpenStreetMap (Huy 50,52° N 5,24° E ; New York 40,7° N 74,0° O ; Mexico 19,4° N 99,1° O ; Los Angeles 34,05° N 118,2° O ; Tokyo 35,7° N 139,7° E). Fonds de carte : Natural Earth (domaine public). rn = null tant que pas relu. */
  const DOC = {
    reperes: { n: 1, src: REP,
      legende: L("Carte du monde avec l'équateur, le méridien de Greenwich, les tropiques, les deux hémisphères et cinq villes, dont Huy.", "Карта світу з екватором, Грінвічським меридіаном, тропіками, двома півкулями та п'ятьма містами, серед яких Юї.", "Mapa świata z równikiem, południkiem Greenwich, zwrotnikami, dwiema półkulami i pięcioma miastami, w tym Huy.", "Mapa del mundo con el ecuador, el meridiano de Greenwich, los trópicos, los dos hemisferios y cinco ciudades, entre ellas Huy."),
      credit: "Réalisé par T.Marlair sur un fond de carte Natural Earth (domaine public)" },
    coord: { n: 2, src: COO,
      legende: L("Tableau : la latitude et la longitude de Huy, New York, Mexico, Los Angeles et Tokyo.", "Таблиця: широта і довгота Юї, Нью-Йорка, Мехіко, Лос-Анджелеса й Токіо.", "Tabela: szerokość i długość geograficzna Huy, Nowego Jorku, miasta Meksyk, Los Angeles i Tokio.", "Tabla: la latitud y la longitud de Huy, Nueva York, Ciudad de México, Los Ángeles y Tokio."),
      credit: "Réalisé par T.Marlair. Données : OpenStreetMap (© contributeurs OpenStreetMap, licence ODbL)" },
    heures: { n: 1, src: HEU,
      legende: L("Tableau : quand il est 21 h à Huy en été, l'heure qu'il est à New York, Mexico, Los Angeles et Tokyo.", "Таблиця: яка година в Нью-Йорку, Мехіко, Лос-Анджелесі й Токіо, коли в Юї влітку 21:00.", "Tabela: która godzina jest w Nowym Jorku, mieście Meksyk, Los Angeles i Tokio, gdy w Huy latem jest 21:00.", "Tabla: qué hora es en Nueva York, Ciudad de México, Los Ángeles y Tokio cuando en Huy son las 21 h en verano."),
      credit: "Calculs de T.Marlair (heure d'été, 2026). Coup d'envoi de la finale : FIFA" },
    continents: { n: 1, src: CON,
      legende: L("Carte du monde avec le nom des sept continents et de quatre océans. Le point violet est Huy.", "Карта світу з назвами семи континентів і чотирьох океанів. Фіолетова крапка — це Юї.", "Mapa świata z nazwami siedmiu kontynentów i czterech oceanów. Fioletowa kropka to Huy.", "Mapa del mundo con el nombre de los siete continentes y de cuatro océanos. El punto morado es Huy."),
      credit: "Réalisé par T.Marlair sur un fond de carte Natural Earth (domaine public)" }
  };

  /* ---------- Chapitre (après le module 5) ---------- */
  const chapitre = { id: "geo-situer", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("6. Je me situe sur la Terre", "6. Я визначаю своє місце на Землі", "6. Określam swoje miejsce na Ziemi", "6. Me sitúo en la Tierra"),
    dejaVu: [L("Tu sais lire une carte et comparer. Ici, tu apprends à te situer sur la Terre avec des lignes, des nombres et des heures.", "Ти вмієш читати карту й порівнювати. Тут ти вчишся визначати місце на Землі за лініями, числами та годинами.", "Umiesz czytać mapę i porównywać. Tu uczysz się określać miejsce na Ziemi za pomocą linii, liczb i godzin.", "Sabes leer un mapa y comparar. Aquí aprendes a situarte en la Tierra con líneas, números y horas.")],
    sequences: ["g6-coord", "g6-heure", "g6-reperes"], bilan: "bilan-geo-situer" };
  P.chapitres.splice(P.chapitres.findIndex(c => c.id === "geo-agri") + 1, 0, chapitre);

  P.sequences.push(
    { id: "g6-coord",
      titre: L("Où est Huy sur la Terre ?", "Де розташована Юї на Землі?", "Gdzie na Ziemi leży Huy?", "¿Dónde está Huy en la Tierra?"),
      objectif: L("Je me situe avec l'équateur, Greenwich, la latitude et la longitude.", "Я визначаю місце за допомогою екватора, Грінвіча, широти й довготи.", "Określam miejsce za pomocą równika, Greenwich, szerokości i długości geograficznej.", "Me sitúo con el ecuador, Greenwich, la latitud y la longitud."),
      criteres: [
        crit("g6c-hemisphere", "Je dis dans quel hémisphère se trouve un lieu.", "Я кажу, у якій півкулі розташоване місце.", "Mówię, na której półkuli leży miejsce.", "Digo en qué hemisferio está un lugar."),
        crit("g6c-coord", "Je lis une latitude et une longitude.", "Я читаю широту і довготу.", "Odczytuję szerokość i długość geograficzną.", "Leo una latitud y una longitud.")
      ],
      etapes: [
        { type: "ressource", titre: L("Les lignes de la Terre", "Лінії Землі", "Linie Ziemi", "Las líneas de la Tierra"),
          contenu: { textes: [
            L("En 2026, la Coupe du monde de football a eu lieu aux États-Unis, au Mexique et au Canada. Sur la carte, tu vois trois villes qui ont accueilli des matchs : New York, Mexico et Los Angeles. (Source : L'Avenir, 2026.)", "У 2026 році чемпіонат світу з футболу відбувся в США, Мексиці та Канаді. На карті ти бачиш три міста, які приймали матчі: Нью-Йорк, Мехіко та Лос-Анджелес. (Джерело: L'Avenir, 2026.)", "W 2026 roku mistrzostwa świata w piłce nożnej odbyły się w Stanach Zjednoczonych, Meksyku i Kanadzie. Na mapie widzisz trzy miasta, które gościły mecze: Nowy Jork, miasto Meksyk i Los Angeles. (Źródło: L'Avenir, 2026.)", "En 2026, el Mundial de fútbol se jugó en Estados Unidos, México y Canadá. En el mapa ves tres ciudades que acogieron partidos: Nueva York, Ciudad de México y Los Ángeles. (Fuente: L'Avenir, 2026.)"),
            L("Pour se situer sur la Terre, on utilise des lignes imaginaires. L'équateur (ligne rouge) fait le tour de la Terre au milieu. Au nord de l'équateur, c'est l'hémisphère nord. Au sud, c'est l'hémisphère sud. Huy est dans l'hémisphère nord.", "Щоб визначити місце на Землі, використовують уявні лінії. Екватор (червона лінія) обіймає Землю посередині. На північ від екватора — північна півкуля. На південь — південна півкуля. Юї — у північній півкулі.", "Żeby określić miejsce na Ziemi, używa się wyimaginowanych linii. Równik (czerwona linia) opasuje Ziemię pośrodku. Na północ od równika jest półkula północna. Na południe — półkula południowa. Huy leży na półkuli północnej.", "Para situarse en la Tierra se usan líneas imaginarias. El ecuador (línea roja) rodea la Tierra por el medio. Al norte del ecuador está el hemisferio norte. Al sur, el hemisferio sur. Huy está en el hemisferio norte."),
            L("Le méridien de Greenwich (ligne bleue) va du pôle Nord au pôle Sud. À partir de lui, on compte vers l'est ou vers l'ouest. Huy est un tout petit peu à l'est de Greenwich.", "Грінвічський меридіан (синя лінія) іде від Північного полюса до Південного. Від нього рахують на схід або на захід. Юї трохи на схід від Грінвіча.", "Południk Greenwich (niebieska linia) biegnie od bieguna północnego do południowego. Od niego liczy się na wschód albo na zachód. Huy leży troszkę na wschód od Greenwich.", "El meridiano de Greenwich (línea azul) va del polo norte al polo sur. A partir de él se cuenta hacia el este o hacia el oeste. Huy está un poquito al este de Greenwich."),
            L("La latitude dit si on est au nord ou au sud de l'équateur. La longitude dit si on est à l'est ou à l'ouest de Greenwich. Huy : 50,5° nord et 5,2° est. (Source : OpenStreetMap.)", "Широта показує, чи ми на північ або на південь від екватора. Довгота показує, чи ми на схід або на захід від Грінвіча. Юї: 50,5° північної широти і 5,2° східної довготи. (Джерело: OpenStreetMap.)", "Szerokość geograficzna mówi, czy jesteśmy na północ, czy na południe od równika. Długość geograficzna mówi, czy jesteśmy na wschód, czy na zachód od Greenwich. Huy: 50,5° na północ i 5,2° na wschód. (Źródło: OpenStreetMap.)", "La latitud dice si estamos al norte o al sur del ecuador. La longitud dice si estamos al este o al oeste de Greenwich. Huy: 50,5° norte y 5,2° este. (Fuente: OpenStreetMap.)")
          ], docs: [DOC.reperes, DOC.coord] } },
        { type: "activite", activite: "g6-act-coord" },
        { type: "minitest", test: "test-g6-coord" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("L'équateur sépare l'hémisphère nord et l'hémisphère sud. Huy est dans l'hémisphère nord.", "Екватор розділяє північну й південну півкулі. Юї — у північній півкулі.", "Równik oddziela półkulę północną i południową. Huy leży na półkuli północnej.", "El ecuador separa el hemisferio norte y el hemisferio sur. Huy está en el hemisferio norte."),
          L("Le méridien de Greenwich sert de départ pour compter vers l'est ou vers l'ouest.", "Грінвічський меридіан — відправна точка для відліку на схід або на захід.", "Południk Greenwich jest punktem wyjścia do liczenia na wschód albo na zachód.", "El meridiano de Greenwich sirve de punto de partida para contar hacia el este o hacia el oeste."),
          L("Latitude + longitude = l'adresse d'un lieu sur la Terre. Huy : 50,5° nord, 5,2° est.", "Широта + довгота = адреса місця на Землі. Юї: 50,5° півн. ш., 5,2° сх. д.", "Szerokość + długość geograficzna = adres miejsca na Ziemi. Huy: 50,5° N, 5,2° E.", "Latitud + longitud = la dirección de un lugar en la Tierra. Huy: 50,5° norte, 5,2° este.")
        ] } }
      ] },

    { id: "g6-heure",
      titre: L("Quelle heure est-il là-bas ?", "Котра там година?", "Która tam jest godzina?", "¿Qué hora es allí?"),
      objectif: L("Je calcule l'heure d'une ville avec la longitude.", "Я обчислюю час у місті за довготою.", "Obliczam godzinę w mieście na podstawie długości geograficznej.", "Calculo la hora de una ciudad con la longitud."),
      criteres: [
        crit("g6h-decalage", "Je calcule une heure avec le décalage.", "Я обчислюю час за різницею.", "Obliczam godzinę na podstawie różnicy czasu.", "Calculo una hora con la diferencia horaria."),
        crit("g6h-ouest", "Je dis si un lieu est à l'est ou à l'ouest.", "Я кажу, чи місце на сході, чи на заході.", "Mówię, czy miejsce jest na wschodzie, czy na zachodzie.", "Digo si un lugar está al este o al oeste.")
      ],
      etapes: [
        { type: "ressource", titre: L("La finale et les fuseaux horaires", "Фінал і часові пояси", "Finał i strefy czasowe", "La final y los husos horarios"),
          contenu: { textes: [
            L("La finale de la Coupe du monde 2026 a eu lieu le dimanche 19 juillet à New York (stade du New Jersey). Le coup d'envoi a été donné à 15 h, heure de la côte Est des États-Unis. (Source : FIFA.)", "Фінал чемпіонату світу 2026 відбувся в неділю, 19 липня, у Нью-Йорку (стадіон у Нью-Джерсі). Стартовий свисток пролунав о 15:00 за часом східного узбережжя США. (Джерело: FIFA.)", "Finał mistrzostw świata 2026 odbył się w niedzielę 19 lipca w Nowym Jorku (stadion w New Jersey). Pierwszy gwizdek zabrzmiał o 15:00 czasu wschodniego wybrzeża USA. (Źródło: FIFA.)", "La final del Mundial 2026 se jugó el domingo 19 de julio en Nueva York (estadio de Nueva Jersey). El saque inicial fue a las 15 h, hora de la costa este de Estados Unidos. (Fuente: FIFA.)"),
            L("En Belgique, le coup d'envoi était à 21 h. Pourquoi cette différence ? (Source : La Presse, 19 juillet 2026.)", "У Бельгії стартовий свисток був о 21:00. Чому така різниця? (Джерело: La Presse, 19 липня 2026.)", "W Belgii pierwszy gwizdek był o 21:00. Dlaczego ta różnica? (Źródło: La Presse, 19 lipca 2026.)", "En Bélgica, el saque inicial fue a las 21 h. ¿Por qué esta diferencia? (Fuente: La Presse, 19 de julio de 2026.)"),
            L("La Terre tourne sur elle-même. Quand il fait jour chez nous, il fait nuit ailleurs. On a donc découpé la Terre en fuseaux horaires. Plus on va vers l'ouest, plus il est tôt. Plus on va vers l'est, plus il est tard.", "Земля обертається навколо своєї осі. Коли в нас день, десь інде ніч. Тому Землю поділили на часові пояси. Чим далі на захід, тим раніше. Чим далі на схід, тим пізніше.", "Ziemia obraca się wokół własnej osi. Gdy u nas jest dzień, gdzie indziej jest noc. Dlatego podzielono Ziemię na strefy czasowe. Im dalej na zachód, tym wcześniej. Im dalej na wschód, tym później.", "La Tierra gira sobre sí misma. Cuando aquí es de día, en otro lugar es de noche. Por eso se dividió la Tierra en husos horarios. Cuanto más al oeste, más temprano. Cuanto más al este, más tarde."),
            L("En été, quand il est 21 h à Huy, il est 15 h à New York, 13 h à Mexico et 12 h à Los Angeles. À Tokyo, il est 4 h du matin le lendemain. Le tableau et la carte te montrent où sont ces villes.", "Влітку, коли в Юї 21:00, у Нью-Йорку 15:00, у Мехіко 13:00, у Лос-Анджелесі 12:00. У Токіо — 4:00 ранку наступного дня. Таблиця й карта показують, де ці міста.", "Latem, gdy w Huy jest 21:00, w Nowym Jorku jest 15:00, w mieście Meksyk 13:00, a w Los Angeles 12:00. W Tokio jest 4:00 rano następnego dnia. Tabela i mapa pokazują, gdzie są te miasta.", "En verano, cuando en Huy son las 21 h, en Nueva York son las 15 h, en Ciudad de México las 13 h y en Los Ángeles las 12 h. En Tokio son las 4 h de la madrugada del día siguiente. La tabla y el mapa te muestran dónde están esas ciudades.")
          ], docs: [DOC.heures, Object.assign({}, DOC.reperes, { n: 2 })] } },
        { type: "activite", activite: "g6-act-heure" },
        { type: "minitest", test: "test-g6-heure" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("La Terre tourne : l'heure change selon la longitude.", "Земля обертається: час змінюється залежно від довготи.", "Ziemia się obraca: godzina zmienia się zależnie od długości geograficznej.", "La Tierra gira: la hora cambia según la longitud."),
          L("Vers l'ouest, il est plus tôt. Vers l'est, il est plus tard.", "На захід — раніше. На схід — пізніше.", "Na zachód jest wcześniej. Na wschód jest później.", "Hacia el oeste es más temprano. Hacia el este es más tarde."),
          L("En été, quand il est 21 h à Huy, il est 15 h à New York : 6 heures de moins.", "Влітку, коли в Юї 21:00, у Нью-Йорку 15:00: на 6 годин менше.", "Latem, gdy w Huy jest 21:00, w Nowym Jorku jest 15:00: o 6 godzin mniej.", "En verano, cuando en Huy son las 21 h, en Nueva York son las 15 h: 6 horas menos.")
        ] } }
      ] },

    { id: "g6-reperes",
      titre: L("Quels sont les grands repères du monde ?", "Які головні орієнтири світу?", "Jakie są główne punkty orientacyjne świata?", "¿Cuáles son los grandes puntos de referencia del mundo?"),
      objectif: L("Je situe les continents et les océans.", "Я визначаю місце континентів і океанів.", "Lokalizuję kontynenty i oceany.", "Sitúo los continentes y los océanos."),
      criteres: [
        crit("g6r-continent", "Je reconnais les continents et les océans.", "Я впізнаю континенти й океани.", "Rozpoznaję kontynenty i oceany.", "Reconozco los continentes y los océanos."),
        crit("g6r-situer", "Je situe un lieu avec plusieurs repères.", "Я визначаю місце за кількома орієнтирами.", "Lokalizuję miejsce za pomocą kilku punktów orientacyjnych.", "Sitúo un lugar con varios puntos de referencia.")
      ],
      etapes: [
        { type: "ressource", titre: L("Les continents et les océans", "Континенти й океани", "Kontynenty i oceany", "Los continentes y los océanos"),
          contenu: { textes: [
            L("On compte souvent sept continents : l'Europe, l'Asie, l'Afrique, l'Amérique du Nord, l'Amérique du Sud, l'Océanie et l'Antarctique.", "Зазвичай налічують сім континентів: Європа, Азія, Африка, Північна Америка, Південна Америка, Океанія й Антарктида.", "Zwykle liczy się siedem kontynentów: Europę, Azję, Afrykę, Amerykę Północną, Amerykę Południową, Oceanię i Antarktydę.", "Se suelen contar siete continentes: Europa, Asia, África, América del Norte, América del Sur, Oceanía y la Antártida."),
            L("Entre les continents, il y a les océans : l'océan Atlantique, l'océan Pacifique, l'océan Indien et l'océan Arctique.", "Між континентами лежать океани: Атлантичний, Тихий, Індійський і Північний Льодовитий.", "Między kontynentami leżą oceany: Atlantycki, Spokojny, Indyjski i Arktyczny.", "Entre los continentes están los océanos: el océano Atlántico, el océano Pacífico, el océano Índico y el océano Ártico."),
            L("La Belgique est en Europe, dans l'hémisphère nord. La Coupe du monde 2026 s'est jouée en Amérique du Nord, de l'autre côté de l'océan Atlantique.", "Бельгія — у Європі, у північній півкулі. Чемпіонат світу 2026 відбувся в Північній Америці, по той бік Атлантичного океану.", "Belgia leży w Europie, na półkuli północnej. Mistrzostwa świata 2026 odbyły się w Ameryce Północnej, po drugiej stronie Oceanu Atlantyckiego.", "Bélgica está en Europa, en el hemisferio norte. El Mundial 2026 se jugó en América del Norte, al otro lado del océano Atlántico.")
          ], docs: [DOC.continents] } },
        { type: "activite", activite: "g6-act-reperes" },
        { type: "minitest", test: "test-g6-reperes" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Il y a sept continents. Huy est en Europe.", "Є сім континентів. Юї — у Європі.", "Jest siedem kontynentów. Huy leży w Europie.", "Hay siete continentes. Huy está en Europa."),
          L("Les océans séparent les continents : Atlantique, Pacifique, Indien, Arctique.", "Океани розділяють континенти: Атлантичний, Тихий, Індійський, Північний Льодовитий.", "Oceany oddzielają kontynenty: Atlantycki, Spokojny, Indyjski, Arktyczny.", "Los océanos separan los continentes: Atlántico, Pacífico, Índico, Ártico."),
          L("Pour situer un lieu, je donne plusieurs repères : le continent, l'hémisphère, le pays.", "Щоб визначити місце, я називаю кілька орієнтирів: континент, півкулю, країну.", "Żeby określić miejsce, podaję kilka punktów orientacyjnych: kontynent, półkulę, kraj.", "Para situar un lugar, doy varios puntos de referencia: el continente, el hemisferio, el país.")
        ] } }
      ] }
  );

  const REP_IMG = IMG(REP, "Réalisé par T.Marlair. Fonds de carte : Natural Earth.", "Виконав T.Marlair. Основа карти: Natural Earth.", "Wykonał T.Marlair. Mapa podkładowa: Natural Earth.", "Hecho por T.Marlair. Mapa base: Natural Earth.");
  const COO_IMG = IMG(COO, "Réalisé par T.Marlair. Données : OpenStreetMap.", "Виконав T.Marlair. Дані: OpenStreetMap.", "Wykonał T.Marlair. Dane: OpenStreetMap.", "Hecho por T.Marlair. Datos: OpenStreetMap.");
  const HEU_IMG = IMG(HEU, "Calculs de T.Marlair (heure d'été).", "Обчислення T.Marlair (літній час).", "Obliczenia T.Marlair (czas letni).", "Cálculos de T.Marlair (hora de verano).");
  const CON_IMG = IMG(CON, "Réalisé par T.Marlair. Fonds de carte : Natural Earth.", "Виконав T.Marlair. Основа карти: Natural Earth.", "Wykonał T.Marlair. Mapa podkładowa: Natural Earth.", "Hecho por T.Marlair. Mapa base: Natural Earth.");
  const PTS_V = () => [pt("huy", 51.2, 23.8), pt("ny", 32.2, 29.0), pt("mx", 23.8, 41.9), pt("la", 20.5, 32.9), pt("tk", 84.6, 31.9)];
  const PTS_L = () => [pt("equ", 22.8, 54.5), pt("gre", 50.0, 79.5), pt("tro", 42.2, 39.3)];
  const PTS_K = () => [pt("eur", 56.9, 25.6), pt("afr", 55.4, 50.5), pt("nam", 26.4, 26.1), pt("atl", 41.4, 45.3), pt("ind", 70.5, 68.7)];
  const BRAVO = L("Bravo !", "Молодець!", "Brawo!", "¡Bien!");
  const MICRO_AIDE = L("Si tu es bloqué, relis le texte du dossier.", "Якщо застряг, перечитай текст у матеріалах.", "Jeśli utkniesz, przeczytaj tekst w aktach.", "Si te atascas, vuelve a leer el texto del dossier.");

  D.activites.push(
    { id: "g6-act-coord", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je trouve les lignes de la Terre", "Я знаходжу лінії Землі", "Znajduję linie Ziemi", "Encuentro las líneas de la Tierra"),
      objectif: L("Je me situe avec les lignes et les nombres.", "Я визначаю місце за лініями й числами.", "Określam miejsce za pomocą linii i liczb.", "Me sitúo con las líneas y los números."),
      etapes: [
        CARTE(L("TOUCHE le repère posé sur HUY (point violet).", "ТОРКНИСЯ позначки на ЮЇ (фіолетова крапка).", "DOTKNIJ znacznika na HUY (fioletowa kropka).", "TOCA la marca puesta en HUY (punto morado)."), REP, PTS_V(), "huy",
          L("Oui ! Huy est en Europe, au nord de l'équateur.", "Так! Юї — у Європі, на північ від екватора.", "Tak! Huy leży w Europie, na północ od równika.", "¡Sí! Huy está en Europa, al norte del ecuador."),
          L("Pas encore. Cherche le point violet, près de la ligne bleue.", "Ще ні. Шукай фіолетову крапку біля синьої лінії.", "Jeszcze nie. Szukaj fioletowej kropki blisko niebieskiej linii.", "Todavía no. Busca el punto morado, cerca de la línea azul."),
          [L("Huy est en haut de la carte, près du centre.", "Юї вгорі карти, ближче до центру.", "Huy jest u góry mapy, blisko środka.", "Huy está arriba en el mapa, cerca del centro.")]),
        CARTE(L("TOUCHE le repère posé sur l'ÉQUATEUR (ligne rouge).", "ТОРКНИСЯ позначки на ЕКВАТОРІ (червона лінія).", "DOTKNIJ znacznika na RÓWNIKU (czerwona linia).", "TOCA la marca puesta en el ECUADOR (línea roja)."), REP, PTS_L(), "equ",
          L("Oui ! L'équateur partage la Terre en deux hémisphères.", "Так! Екватор ділить Землю на дві півкулі.", "Tak! Równik dzieli Ziemię na dwie półkule.", "¡Sí! El ecuador divide la Tierra en dos hemisferios."),
          L("Pas encore. L'équateur est la ligne rouge, au milieu de la carte.", "Ще ні. Екватор — це червона лінія посередині карти.", "Jeszcze nie. Równik to czerwona linia pośrodku mapy.", "Todavía no. El ecuador es la línea roja, en medio del mapa."),
          [L("La légende donne le nom des lignes.", "Назви ліній написані на карті.", "Nazwy linii są napisane na mapie.", "Los nombres de las líneas están escritos en el mapa.")]),
        CARTE(L("TOUCHE le repère posé sur le MÉRIDIEN DE GREENWICH (ligne bleue).", "ТОРКНИСЯ позначки на ГРІНВІЧСЬКОМУ МЕРИДІАНІ (синя лінія).", "DOTKNIJ znacznika na POŁUDNIKU GREENWICH (niebieska linia).", "TOCA la marca puesta en el MERIDIANO DE GREENWICH (línea azul)."), REP, PTS_L(), "gre",
          L("Oui ! Greenwich est la ligne de départ pour la longitude.", "Так! Грінвіч — вихідна лінія для довготи.", "Tak! Greenwich to linia początkowa dla długości geograficznej.", "¡Sí! Greenwich es la línea de partida para la longitud."),
          L("Pas encore. Cherche la ligne bleue qui va de haut en bas.", "Ще ні. Шукай синю лінію, що йде зверху вниз.", "Jeszcze nie. Szukaj niebieskiej linii biegnącej z góry na dół.", "Todavía no. Busca la línea azul que va de arriba abajo."),
          [MICRO_AIDE]),
        CLASSER(L("CLASSE chaque latitude : hémisphère nord ou hémisphère sud ?", "РОЗПОДІЛИ кожну широту: північна чи південна півкуля?", "PRZYPORZĄDKUJ każdą szerokość: półkula północna czy południowa?", "CLASIFICA cada latitud: ¿hemisferio norte o hemisferio sur?"),
          [bac("n", "Hémisphère nord", "Північна півкуля", "Półkula północna", "Hemisferio norte"), bac("s", "Hémisphère sud", "Південна півкуля", "Półkula południowa", "Hemisferio sur")],
          [el("a", "50,5° Nord (Huy)", "50,5° півн. ш. (Юї)", "50,5° N (Huy)", "50,5° norte (Huy)", "n"), el("b", "33,9° Sud", "33,9° півд. ш.", "33,9° S", "33,9° sur", "s"), el("c", "40,7° Nord (New York)", "40,7° півн. ш. (Нью-Йорк)", "40,7° N (Nowy Jork)", "40,7° norte (Nueva York)", "n"),
           el("d", "12,0° Sud", "12,0° півд. ш.", "12,0° S", "12,0° sur", "s"), el("e", "19,4° Nord (Mexico)", "19,4° півн. ш. (Мехіко)", "19,4° N (miasto Meksyk)", "19,4° norte (Ciudad de México)", "n")],
          BRAVO,
          L("Pas encore. Regarde le mot après le nombre : Nord ou Sud.", "Ще ні. Подивись на слово після числа: північ чи південь.", "Jeszcze nie. Spójrz na słowo po liczbie: Północ albo Południe.", "Todavía no. Mira la palabra después del número: Norte o Sur."),
          [L("Le tableau des coordonnées te donne des exemples.", "Таблиця координат дає приклади.", "Tabela współrzędnych podaje przykłady.", "La tabla de coordenadas da ejemplos.")]),
        CLASSER(L("CLASSE chaque longitude : à l'est ou à l'ouest de Greenwich ?", "РОЗПОДІЛИ кожну довготу: на схід чи на захід від Грінвіча?", "PRZYPORZĄDKUJ każdą długość: na wschód czy na zachód od Greenwich?", "CLASIFICA cada longitud: ¿al este o al oeste de Greenwich?"),
          [bac("e", "À l'est de Greenwich", "На схід від Грінвіча", "Na wschód od Greenwich", "Al este de Greenwich"), bac("o", "À l'ouest de Greenwich", "На захід від Грінвіча", "Na zachód od Greenwich", "Al oeste de Greenwich")],
          [el("a", "5,2° Est (Huy)", "5,2° сх. д. (Юї)", "5,2° E (Huy)", "5,2° este (Huy)", "e"), el("b", "74,0° Ouest (New York)", "74,0° зх. д. (Нью-Йорк)", "74,0° W (Nowy Jork)", "74,0° oeste (Nueva York)", "o"), el("c", "139,7° Est (Tokyo)", "139,7° сх. д. (Токіо)", "139,7° E (Tokio)", "139,7° este (Tokio)", "e"),
           el("d", "118,2° Ouest (Los Angeles)", "118,2° зх. д. (Лос-Анджелес)", "118,2° W (Los Angeles)", "118,2° oeste (Los Ángeles)", "o"), el("f", "99,1° Ouest (Mexico)", "99,1° зх. д. (Мехіко)", "99,1° W (miasto Meksyk)", "99,1° oeste (Ciudad de México)", "o")],
          BRAVO,
          L("Pas encore. Regarde le mot après le nombre : Est ou Ouest.", "Ще ні. Подивись на слово після числа: схід чи захід.", "Jeszcze nie. Spójrz na słowo po liczbie: Wschód albo Zachód.", "Todavía no. Mira la palabra después del número: Este u Oeste."),
          [L("Les villes d'Amérique sont à l'ouest de Greenwich.", "Міста Америки — на захід від Грінвіча.", "Miasta Ameryki są na zachód od Greenwich.", "Las ciudades de América están al oeste de Greenwich.")]),
        Object.assign(ECRIRE(L("RECHERCHE : ouvre OpenStreetMap et cherche « Athénée royal de Huy ». Dans l'adresse du site, après #map=, il y a trois nombres : le zoom, la latitude et la longitude. ÉCRIS la latitude et la longitude de ton école.", "ПОШУК: відкрий OpenStreetMap і знайди «Athénée royal de Huy». В адресі сайту після #map= є три числа: масштаб, широта й довгота. НАПИШИ широту і довготу своєї школи.", "WYSZUKAJ: otwórz OpenStreetMap i wyszukaj „Athénée royal de Huy”. W adresie strony po #map= są trzy liczby: przybliżenie, szerokość i długość geograficzna. NAPISZ szerokość i długość geograficzną swojej szkoły.", "BUSCA: abre OpenStreetMap y busca «Athénée royal de Huy». En la dirección del sitio, después de #map=, hay tres números: el zoom, la latitud y la longitud. ESCRIBE la latitud y la longitud de tu escuela."),
          ["La latitude de l'école est", "La longitude de l'école est"], "La latitude de l'école est…",
          [L("Le premier nombre est le zoom : ne l'écris pas.", "Перше число — це масштаб: не пиши його.", "Pierwsza liczba to przybliżenie: nie wpisuj jej.", "El primer número es el zoom: no lo escribas.")]),
          { lien: { url: "https://www.openstreetmap.org/", site: "openstreetmap.org", label: L("Ouvrir OpenStreetMap", "Відкрити OpenStreetMap", "Otwórz OpenStreetMap", "Abrir OpenStreetMap") } }),
        AUTO("CHOISIS : est-ce que tu sais te situer avec la latitude et la longitude ?", "ВИБЕРИ: чи вмієш ти визначати місце за широтою й довготою?", "WYBIERZ: czy umiesz określać miejsce za pomocą szerokości i długości geograficznej?", "ELIGE: ¿sabes situarte con la latitud y la longitud?")
      ] },

    { id: "g6-act-heure", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je calcule l'heure dans le monde", "Я обчислюю час у світі", "Obliczam godzinę na świecie", "Calculo la hora en el mundo"),
      objectif: L("Je calcule une heure avec le décalage.", "Я обчислюю час за різницею.", "Obliczam godzinę na podstawie różnicy czasu.", "Calculo una hora con la diferencia horaria."),
      etapes: [
        CHOIX(L("Quand il est 21 h à Huy, quelle heure est-il à New York ?", "Коли в Юї 21:00, котра година в Нью-Йорку?", "Gdy w Huy jest 21:00, która jest godzina w Nowym Jorku?", "Cuando en Huy son las 21 h, ¿qué hora es en Nueva York?"),
          [opt("a", "15 h", "15:00", "15:00", "15 h", true), opt("b", "21 h", "21:00", "21:00", "21 h"), opt("c", "3 h du matin", "3:00 ранку", "3:00 rano", "3 h de la madrugada")],
          L("Oui : New York est 6 heures en arrière.", "Так: Нью-Йорк на 6 годин позаду.", "Tak: Nowy Jork jest 6 godzin do tyłu.", "Sí: Nueva York va 6 horas por detrás."),
          L("Pas encore. Regarde la ligne New York dans le tableau.", "Ще ні. Подивись на рядок «Нью-Йорк» у таблиці.", "Jeszcze nie. Spójrz na wiersz „Nowy Jork” w tabeli.", "Todavía no. Mira la fila «Nueva York» en la tabla."),
          [L("La colonne « Différence avec Huy » aide.", "Допомагає стовпчик «Різниця з Юї».", "Pomaga kolumna „Różnica z Huy”.", "La columna «Diferencia con Huy» ayuda.")], HEU_IMG),
        CARTE(L("TOUCHE le repère posé sur la ville où il est le plus TÔT (12 h).", "ТОРКНИСЯ позначки на місті, де найРАНІШЕ (12:00).", "DOTKNIJ znacznika na mieście, gdzie jest NAJWCZEŚNIEJ (12:00).", "TOCA la marca puesta en la ciudad donde es más TEMPRANO (12 h)."), REP, PTS_V(), "la",
          L("Oui ! Los Angeles est la ville la plus à l'ouest : il y est 12 h.", "Так! Лос-Анджелес — найзахідніше місто: там 12:00.", "Tak! Los Angeles to miasto najbardziej na zachód: jest tam 12:00.", "¡Sí! Los Ángeles es la ciudad más al oeste: allí son las 12 h."),
          L("Pas encore. Cherche la ville qui a l'heure la plus petite dans le tableau.", "Ще ні. Знайди місто з найменшим часом у таблиці.", "Jeszcze nie. Znajdź miasto z najmniejszą godziną w tabeli.", "Todavía no. Busca la ciudad con la hora más pequeña en la tabla."),
          [L("Plus une ville est à l'ouest, plus il y est tôt.", "Чим місто західніше, тим раніше там.", "Im miasto bardziej na zachód, tym wcześniej.", "Cuanto más al oeste está una ciudad, más temprano es allí.")]),
        Object.assign(ORDRE(L("RANGE ces villes de la plus à l'OUEST à la plus à l'EST (regarde la carte).", "РОЗТАШУЙ ці міста від найзахіднішого до найсхіднішого (подивись на карту).", "UŁÓŻ te miasta od najbardziej na ZACHÓD do najbardziej na WSCHÓD (spójrz na mapę).", "ORDENA estas ciudades de la más al OESTE a la más al ESTE (mira el mapa)."),
          [el("la", "Los Angeles", "Лос-Анджелес", "Los Angeles", "Los Ángeles"), el("mx", "Mexico", "Мехіко", "miasto Meksyk", "Ciudad de México"), el("ny", "New York", "Нью-Йорк", "Nowy Jork", "Nueva York"), el("huy", "Huy", "Юї", "Huy", "Huy"), el("tk", "Tokyo", "Токіо", "Tokio", "Tokio")],
          L("Bravo ! Et l'heure monte aussi de l'ouest vers l'est.", "Молодець! І час теж збільшується із заходу на схід.", "Brawo! Godzina też rośnie z zachodu na wschód.", "¡Bien! Y la hora también sube del oeste al este."),
          L("Pas encore. Le début de la liste est tout à gauche de la carte.", "Ще ні. Початок списку — найлівіше місто на карті.", "Jeszcze nie. Początek listy to miasto najbardziej na lewo na mapie.", "Todavía no. El principio de la lista es la ciudad más a la izquierda del mapa."),
          [L("L'ouest est à gauche de la carte, l'est à droite.", "Захід ліворуч на карті, схід праворуч.", "Zachód jest po lewej stronie mapy, wschód po prawej.", "El oeste está a la izquierda del mapa, el este a la derecha.")]),
          { debut: L("la plus à l'ouest", "найзахідніше", "najbardziej na zachód", "la más al oeste"), fin: L("la plus à l'est", "найсхідніше", "najbardziej na wschód", "la más al este") }),
        CHOIX(L("Plus on va vers l'est, l'heure est…", "Чим далі на схід, тим час…", "Im dalej na wschód, tym godzina jest…", "Cuanto más al este, la hora es…"),
          [opt("t", "plus tardive", "пізніший", "późniejsza", "más tardía", true), opt("p", "plus tôt", "ранішій", "wcześniejsza", "más temprana"), opt("m", "la même partout", "однаковий скрізь", "wszędzie taka sama", "la misma en todas partes")],
          L("Oui : Tokyo est à l'est de Huy, et il y est plus tard.", "Так: Токіо на схід від Юї, і там пізніше.", "Tak: Tokio jest na wschód od Huy i jest tam później.", "Sí: Tokio está al este de Huy y allí es más tarde."),
          L("Pas encore. Compare Tokyo (4 h le lendemain) et Huy (21 h).", "Ще ні. Порівняй Токіо (4:00 наступного дня) і Юї (21:00).", "Jeszcze nie. Porównaj Tokio (4:00 następnego dnia) i Huy (21:00).", "Todavía no. Compara Tokio (4 h del día siguiente) y Huy (21 h)."),
          [L("Tokyo est à droite de Huy sur la carte.", "Токіо праворуч від Юї на карті.", "Tokio jest na prawo od Huy na mapie.", "Tokio está a la derecha de Huy en el mapa.")]),
        ECRIRE(L("CALCULE : un match commence à 18 h à Mexico. Quelle heure est-il à Huy en été ? ÉCRIS ta réponse et ton calcul.", "ОБЧИСЛИ: матч починається о 18:00 у Мехіко. Котра година в Юї влітку? НАПИШИ відповідь і свої обчислення.", "OBLICZ: mecz zaczyna się o 18:00 w mieście Meksyk. Która jest wtedy godzina w Huy latem? NAPISZ odpowiedź i obliczenie.", "CALCULA: un partido empieza a las 18 h en Ciudad de México. ¿Qué hora es en Huy en verano? ESCRIBE tu respuesta y tu cálculo."),
          ["À Mexico il est 18 h, donc à Huy il est", "Mon calcul :"], "À Mexico il est 18 h, donc à Huy…",
          [L("Le tableau dit que Mexico a 8 heures de moins que Huy. Donc Huy a 8 heures de plus.", "Таблиця каже, що в Мехіко на 8 годин менше, ніж в Юї. Отже, в Юї на 8 годин більше.", "Tabela mówi, że w mieście Meksyk jest o 8 godzin mniej niż w Huy. Zatem w Huy jest o 8 godzin więcej.", "La tabla dice que en Ciudad de México hay 8 horas menos que en Huy. Entonces en Huy hay 8 horas más.")]),
        AUTO("CHOISIS : est-ce que tu sais calculer une heure dans une autre ville ?", "ВИБЕРИ: чи вмієш ти обчислити час в іншому місті?", "WYBIERZ: czy umiesz obliczyć godzinę w innym mieście?", "ELIGE: ¿sabes calcular una hora en otra ciudad?")
      ] },

    { id: "g6-act-reperes", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je situe les continents et les océans", "Я визначаю місце континентів і океанів", "Lokalizuję kontynenty i oceany", "Sitúo los continentes y los océanos"),
      objectif: L("Je reconnais les continents et les océans.", "Я впізнаю континенти й океани.", "Rozpoznaję kontynenty i oceany.", "Reconozco los continentes y los océanos."),
      etapes: [
        CARTE(L("TOUCHE le repère posé sur l'EUROPE.", "ТОРКНИСЯ позначки на ЄВРОПІ.", "DOTKNIJ znacznika na EUROPIE.", "TOCA la marca puesta en EUROPA."), CON, PTS_K(), "eur",
          L("Oui ! Huy est en Europe.", "Так! Юї — у Європі.", "Tak! Huy leży w Europie.", "¡Sí! Huy está en Europa."),
          L("Pas encore. Cherche le nom EUROPE, à côté du point violet.", "Ще ні. Шукай назву ЄВРОПА поруч із фіолетовою крапкою.", "Jeszcze nie. Szukaj nazwy EUROPA obok fioletowej kropki.", "Todavía no. Busca el nombre EUROPA, junto al punto morado."),
          [L("Le point violet est Huy.", "Фіолетова крапка — це Юї.", "Fioletowa kropka to Huy.", "El punto morado es Huy.")]),
        CARTE(L("TOUCHE le repère posé sur l'OCÉAN ATLANTIQUE.", "ТОРКНИСЯ позначки на АТЛАНТИЧНОМУ ОКЕАНІ.", "DOTKNIJ znacznika na OCEANIE ATLANTYCKIM.", "TOCA la marca puesta en el OCÉANO ATLÁNTICO."), CON, PTS_K(), "atl",
          L("Oui ! C'est l'océan entre l'Europe, l'Afrique et l'Amérique.", "Так! Це океан між Європою, Африкою й Америкою.", "Tak! To ocean między Europą, Afryką i Ameryką.", "¡Sí! Es el océano entre Europa, África y América."),
          L("Pas encore. Cherche le nom de l'océan, en bleu.", "Ще ні. Шукай назву океану синім кольором.", "Jeszcze nie. Szukaj nazwy oceanu na niebiesko.", "Todavía no. Busca el nombre del océano, en azul."),
          [L("L'Atlantique est entre l'Europe et l'Amérique du Nord.", "Атлантичний океан між Європою та Північною Америкою.", "Atlantyk leży między Europą a Ameryką Północną.", "El Atlántico está entre Europa y América del Norte.")]),
        CARTE(L("TOUCHE le repère posé sur l'AMÉRIQUE DU NORD, où a eu lieu la Coupe du monde 2026.", "ТОРКНИСЯ позначки на ПІВНІЧНІЙ АМЕРИЦІ, де відбувся чемпіонат світу 2026.", "DOTKNIJ znacznika na AMERYCE PÓŁNOCNEJ, gdzie odbyły się mistrzostwa świata 2026.", "TOCA la marca puesta en AMÉRICA DEL NORTE, donde se jugó el Mundial 2026."), CON, PTS_K(), "nam",
          L("Oui ! Les États-Unis, le Mexique et le Canada sont en Amérique du Nord.", "Так! США, Мексика й Канада — у Північній Америці.", "Tak! Stany Zjednoczone, Meksyk i Kanada leżą w Ameryce Północnej.", "¡Sí! Estados Unidos, México y Canadá están en América del Norte."),
          L("Pas encore. L'Amérique du Nord est à gauche de la carte, en haut.", "Ще ні. Північна Америка ліворуч на карті, вгорі.", "Jeszcze nie. Ameryka Północna jest po lewej stronie mapy, u góry.", "Todavía no. América del Norte está a la izquierda del mapa, arriba."),
          [L("New York est dans ce continent.", "Нью-Йорк — на цьому континенті.", "Nowy Jork leży na tym kontynencie.", "Nueva York está en este continente.")]),
        CLASSER(L("CLASSE chaque nom : continent ou océan ?", "РОЗПОДІЛИ кожну назву: континент чи океан?", "PRZYPORZĄDKUJ każdą nazwę: kontynent czy ocean?", "CLASIFICA cada nombre: ¿continente u océano?"),
          [bac("c", "Continent", "Континент", "Kontynent", "Continente"), bac("o", "Océan", "Океан", "Ocean", "Océano")],
          [el("a", "Afrique", "Африка", "Afryka", "África", "c"), el("b", "océan Pacifique", "Тихий океан", "Ocean Spokojny", "océano Pacífico", "o"), el("c", "Asie", "Азія", "Azja", "Asia", "c"),
           el("d", "océan Indien", "Індійський океан", "Ocean Indyjski", "océano Índico", "o"), el("e", "Europe", "Європа", "Europa", "Europa", "c"), el("f", "océan Arctique", "Північний Льодовитий океан", "Ocean Arktyczny", "océano Ártico", "o")],
          BRAVO,
          L("Pas encore. Un océan est une grande étendue d'eau.", "Ще ні. Океан — це велика водойма.", "Jeszcze nie. Ocean to wielka połać wody.", "Todavía no. Un océano es una gran extensión de agua."),
          [L("Les océans sont écrits en bleu sur la carte.", "Океани написані синім кольором на карті.", "Oceany są napisane na niebiesko na mapie.", "Los océanos están escritos en azul en el mapa.")]),
        CHOIX(L("Pour aller en avion de Huy à New York, on traverse l'océan…", "Щоб летіти літаком із Юї до Нью-Йорка, перетинають океан…", "Żeby lecieć samolotem z Huy do Nowego Jorku, przelatuje się nad oceanem…", "Para ir en avión de Huy a Nueva York, se cruza el océano…"),
          [opt("a", "Atlantique", "Атлантичний", "Atlantyckim", "Atlántico", true), opt("p", "Pacifique", "Тихий", "Spokojnym", "Pacífico"), opt("i", "Indien", "Індійський", "Indyjskim", "Índico")],
          L("Oui : New York est de l'autre côté de l'Atlantique.", "Так: Нью-Йорк по той бік Атлантики.", "Tak: Nowy Jork leży po drugiej stronie Atlantyku.", "Sí: Nueva York está al otro lado del Atlántico."),
          L("Pas encore. Regarde la carte : que trouve-t-on entre l'Europe et l'Amérique du Nord ?", "Ще ні. Подивись на карту: що лежить між Європою та Північною Америкою?", "Jeszcze nie. Spójrz na mapę: co leży między Europą a Ameryką Północną?", "Todavía no. Mira el mapa: ¿qué hay entre Europa y América del Norte?"),
          [MICRO_AIDE], CON_IMG),
        ECRIRE(L("DÉCRIS où est Huy sur la Terre avec trois repères : le continent, l'hémisphère et un océan proche.", "ОПИШИ, де розташована Юї на Землі, за трьома орієнтирами: континент, півкуля й найближчий океан.", "OPISZ, gdzie na Ziemi leży Huy, za pomocą trzech punktów orientacyjnych: kontynentu, półkuli i pobliskiego oceanu.", "DESCRIBE dónde está Huy en la Tierra con tres puntos de referencia: el continente, el hemisferio y un océano cercano."),
          ["Huy est en", "dans l'hémisphère", "L'océan le plus proche est"], "Huy est en…",
          [L("Regarde la carte : le point violet est Huy.", "Подивись на карту: фіолетова крапка — це Юї.", "Spójrz na mapę: fioletowa kropka to Huy.", "Mira el mapa: el punto morado es Huy.")]),
        AUTO("CHOISIS : est-ce que tu sais situer un lieu avec plusieurs repères ?", "ВИБЕРИ: чи вмієш ти визначати місце за кількома орієнтирами?", "WYBIERZ: czy umiesz lokalizować miejsce za pomocą kilku punktów orientacyjnych?", "ELIGE: ¿sabes situar un lugar con varios puntos de referencia?")
      ] }
  );

  P.tests.push(
    { id: "test-g6-coord", titre: L("Mini-test : les lignes de la Terre", "Міні-тест: лінії Землі", "Mini-test: linie Ziemi", "Mini-prueba: las líneas de la Tierra"),
      questions: [
        Q("g6c-hemisphere", L("CHOISIS : Huy est dans l'hémisphère…", "ВИБЕРИ: Юї розташована в півкулі…", "WYBIERZ: Huy leży na półkuli…", "ELIGE: Huy está en el hemisferio…"),
          [o("nord", "північній", "północnej", "norte", true), o("sud", "південній", "południowej", "sur"), o("est", "східній", "wschodniej", "este")],
          L("Huy est au nord de l'équateur.", "Юї на північ від екватора.", "Huy leży na północ od równika.", "Huy está al norte del ecuador."), DOC.reperes),
        Q("g6c-hemisphere", L("CHOISIS : la ligne rouge de la carte est…", "ВИБЕРИ: червона лінія на карті — це…", "WYBIERZ: czerwona linia na mapie to…", "ELIGE: la línea roja del mapa es…"),
          [o("l'équateur", "екватор", "równik", "el ecuador", true), o("le méridien de Greenwich", "Грінвічський меридіан", "południk Greenwich", "el meridiano de Greenwich"), o("le tropique du Cancer", "тропік Рака", "zwrotnik Raka", "el trópico de Cáncer")],
          L("La légende de la carte donne les noms.", "Назви подано на карті.", "Nazwy są podane na mapie.", "Los nombres están en el mapa."), DOC.reperes),
        Q("g6c-coord", L("CHOISIS : les coordonnées de Huy sont…", "ВИБЕРИ: координати Юї —…", "WYBIERZ: współrzędne Huy to…", "ELIGE: las coordenadas de Huy son…"),
          [o("50,5° Nord et 5,2° Est", "50,5° півн. ш. і 5,2° сх. д.", "50,5° N i 5,2° E", "50,5° norte y 5,2° este", true), o("5,2° Nord et 50,5° Est", "5,2° півн. ш. і 50,5° сх. д.", "5,2° N i 50,5° E", "5,2° norte y 50,5° este"), o("50,5° Sud et 5,2° Ouest", "50,5° півд. ш. і 5,2° зх. д.", "50,5° S i 5,2° W", "50,5° sur y 5,2° oeste")],
          L("La ligne « Huy » du tableau donne la réponse.", "Рядок «Юї» у таблиці дає відповідь.", "Wiersz „Huy” w tabeli podaje odpowiedź.", "La fila «Huy» de la tabla da la respuesta."), Object.assign({}, DOC.coord, { n: 1 }))
      ] },

    { id: "test-g6-heure", titre: L("Mini-test : l'heure dans le monde", "Міні-тест: час у світі", "Mini-test: godzina na świecie", "Mini-prueba: la hora en el mundo"),
      questions: [
        Q("g6h-decalage", L("CHOISIS : quand il est 21 h à Huy en été, à Los Angeles il est…", "ВИБЕРИ: коли в Юї влітку 21:00, у Лос-Анджелесі…", "WYBIERZ: gdy w Huy latem jest 21:00, w Los Angeles jest…", "ELIGE: cuando en Huy son las 21 h en verano, en Los Ángeles son las…"),
          [o("12 h", "12:00", "12:00", "12 h", true), o("21 h", "21:00", "21:00", "21 h"), o("6 h", "6:00", "6:00", "6 h")],
          L("Los Angeles a 9 heures de moins.", "У Лос-Анджелесі на 9 годин менше.", "W Los Angeles jest o 9 godzin mniej.", "En Los Ángeles hay 9 horas menos."), DOC.heures),
        Q("g6h-decalage", L("CHOISIS : quand il est 21 h à Huy en été, à Tokyo il est…", "ВИБЕРИ: коли в Юї влітку 21:00, у Токіо…", "WYBIERZ: gdy w Huy latem jest 21:00, w Tokio jest…", "ELIGE: cuando en Huy son las 21 h en verano, en Tokio son las…"),
          [o("4 h du matin, le lendemain", "4:00 ранку наступного дня", "4:00 rano następnego dnia", "4 h de la madrugada del día siguiente", true), o("14 h", "14:00", "14:00", "14 h"), o("21 h, le même jour", "21:00 того самого дня", "21:00 tego samego dnia", "21 h, el mismo día")],
          L("Tokyo a 7 heures de plus.", "У Токіо на 7 годин більше.", "W Tokio jest o 7 godzin więcej.", "En Tokio hay 7 horas más."), DOC.heures),
        Q("g6h-ouest", L("CHOISIS : le coup d'envoi de la finale a été donné à 15 h à New York et à 21 h en Belgique, parce que la Belgique est…", "ВИБЕРИ: стартовий свисток фіналу пролунав о 15:00 у Нью-Йорку й о 21:00 в Бельгії, бо Бельгія розташована…", "WYBIERZ: pierwszy gwizdek finału zabrzmiał o 15:00 w Nowym Jorku i o 21:00 w Belgii, ponieważ Belgia leży…", "ELIGE: el saque inicial de la final fue a las 15 h en Nueva York y a las 21 h en Bélgica porque Bélgica está…"),
          [o("plus à l'est que New York", "далі на схід, ніж Нью-Йорк", "bardziej na wschód niż Nowy Jork", "más al este que Nueva York", true), o("plus à l'ouest que New York", "далі на захід, ніж Нью-Йорк", "bardziej na zachód niż Nowy Jork", "más al oeste que Nueva York"), o("dans l'hémisphère sud", "у південній півкулі", "na półkuli południowej", "en el hemisferio sur")],
          L("Vers l'est, il est plus tard.", "На схід — пізніше.", "Na wschodzie jest później.", "Hacia el este es más tarde."), Object.assign({}, DOC.reperes, { n: 2 }))
      ] },

    { id: "test-g6-reperes", titre: L("Mini-test : continents et océans", "Міні-тест: континенти й океани", "Mini-test: kontynenty i oceany", "Mini-prueba: continentes y océanos"),
      questions: [
        Q("g6r-continent", L("CHOISIS : Huy est sur le continent…", "ВИБЕРИ: Юї розташована на континенті…", "WYBIERZ: Huy leży na kontynencie…", "ELIGE: Huy está en el continente…"),
          [o("européen", "європейському", "europejskim", "europeo", true), o("africain", "африканському", "afrykańskim", "africano"), o("asiatique", "азійському", "azjatyckim", "asiático")],
          L("Le point violet est en Europe.", "Фіолетова крапка — у Європі.", "Fioletowa kropka jest w Europie.", "El punto morado está en Europa."), DOC.continents),
        Q("g6r-situer", L("CHOISIS : pour aller de Huy à New York, on traverse l'océan…", "ВИБЕРИ: щоб потрапити з Юї до Нью-Йорка, перетинають океан…", "WYBIERZ: żeby dostać się z Huy do Nowego Jorku, przekracza się ocean…", "ELIGE: para ir de Huy a Nueva York se cruza el océano…"),
          [o("Atlantique", "Атлантичний", "Atlantycki", "Atlántico", true), o("Pacifique", "Тихий", "Spokojny", "Pacífico"), o("Arctique", "Північний Льодовитий", "Arktyczny", "Ártico")],
          L("Il est entre l'Europe et l'Amérique du Nord.", "Він між Європою та Північною Америкою.", "Leży między Europą a Ameryką Północną.", "Está entre Europa y América del Norte."), DOC.continents),
        Q("g6r-continent", L("CHOISIS : la Coupe du monde 2026 s'est jouée aux États-Unis, au Mexique et au Canada, sur le continent…", "ВИБЕРИ: чемпіонат світу 2026 відбувся в США, Мексиці й Канаді, на континенті…", "WYBIERZ: mistrzostwa świata 2026 odbyły się w Stanach Zjednoczonych, Meksyku i Kanadzie, na kontynencie…", "ELIGE: el Mundial 2026 se jugó en Estados Unidos, México y Canadá, en el continente…"),
          [o("Amérique du Nord", "Північна Америка", "Ameryka Północna", "América del Norte", true), o("Amérique du Sud", "Південна Америка", "Ameryka Południowa", "América del Sur"), o("Océanie", "Океанія", "Oceania", "Oceanía")],
          L("Ces trois pays sont en Amérique du Nord.", "Ці три країни — у Північній Америці.", "Te trzy kraje leżą w Ameryce Północnej.", "Estos tres países están en América del Norte."), DOC.continents)
      ] },

    { id: "bilan-geo-situer", titre: L("Test de fin : je me situe sur la Terre", "Підсумковий тест: я визначаю своє місце на Землі", "Test końcowy: określam swoje miejsce na Ziemi", "Prueba final: me sitúo en la Tierra"),
      questions: [
        Q("g6c-hemisphere", L("CHOISIS : la latitude 33,9° Sud est dans l'hémisphère…", "ВИБЕРИ: широта 33,9° південної знаходиться в півкулі…", "WYBIERZ: szerokość 33,9° S leży na półkuli…", "ELIGE: la latitud 33,9° sur está en el hemisferio…"),
          [o("sud", "південній", "południowej", "sur", true), o("nord", "північній", "północnej", "norte"), o("ouest", "західній", "zachodniej", "oeste")],
          L("Le mot « Sud » indique l'hémisphère sud.", "Слово «південна» вказує на південну півкулю.", "Słowo „S” oznacza półkulę południową.", "La palabra «sur» indica el hemisferio sur."), DOC.reperes),
        Q("g6c-coord", L("CHOISIS : New York est à 74,0° Ouest. Cela veut dire qu'elle est…", "ВИБЕРИ: Нью-Йорк на 74,0° західної довготи. Це означає, що вона…", "WYBIERZ: Nowy Jork leży na 74,0° W. To znaczy, że jest…", "ELIGE: Nueva York está a 74,0° oeste. Eso quiere decir que está…"),
          [o("à l'ouest de Greenwich", "на захід від Грінвіча", "na zachód od Greenwich", "al oeste de Greenwich", true), o("à l'est de Greenwich", "на схід від Грінвіча", "na wschód od Greenwich", "al este de Greenwich"), o("sur l'équateur", "на екваторі", "na równiku", "en el ecuador")],
          L("Ouest = à gauche de Greenwich sur la carte.", "Захід = ліворуч від Грінвіча на карті.", "Zachód = na lewo od Greenwich na mapie.", "Oeste = a la izquierda de Greenwich en el mapa."), Object.assign({}, DOC.coord, { n: 1 })),
        Q("g6h-decalage", L("CHOISIS : quand il est 21 h à Huy en été, à Mexico il est…", "ВИБЕРИ: коли в Юї влітку 21:00, у Мехіко…", "WYBIERZ: gdy w Huy latem jest 21:00, w mieście Meksyk jest…", "ELIGE: cuando en Huy son las 21 h en verano, en Ciudad de México son las…"),
          [o("13 h", "13:00", "13:00", "13 h", true), o("5 h", "5:00", "5:00", "5 h"), o("21 h", "21:00", "21:00", "21 h")],
          L("Mexico a 8 heures de moins.", "У Мехіко на 8 годин менше.", "W mieście Meksyk jest o 8 godzin mniej.", "En Ciudad de México hay 8 horas menos."), Object.assign({}, DOC.heures, { n: 2 })),
        Q("g6h-ouest", L("CHOISIS : quand on va vers l'ouest, l'heure est…", "ВИБЕРИ: коли рухаємося на захід, час…", "WYBIERZ: gdy jedziemy na zachód, godzina jest…", "ELIGE: cuando vamos hacia el oeste, la hora es…"),
          [o("plus tôt", "ранішій", "wcześniejsza", "más temprana", true), o("plus tardive", "пізніший", "późniejsza", "más tardía"), o("la même", "той самий", "taka sama", "la misma")],
          L("Los Angeles, à l'ouest, est en retard sur Huy.", "Лос-Анджелес на заході відстає від Юї.", "Los Angeles na zachodzie jest do tyłu względem Huy.", "Los Ángeles, al oeste, va por detrás de Huy."), Object.assign({}, DOC.heures, { n: 2 })),
        Q("g6r-continent", L("CHOISIS : sur la carte des continents, le continent d'Huy est…", "ВИБЕРИ: на карті континентів континент Юї —…", "WYBIERZ: na mapie kontynentów kontynent Huy to…", "ELIGE: en el mapa de los continentes, el continente de Huy es…"),
          [o("l'Europe", "Європа", "Europa", "Europa", true), o("l'Océanie", "Океанія", "Oceania", "Oceanía"), o("l'Antarctique", "Антарктида", "Antarktyda", "la Antártida")],
          L("Le point violet est dans le nom EUROPE.", "Фіолетова крапка біля назви ЄВРОПА.", "Fioletowa kropka jest przy nazwie EUROPA.", "El punto morado está junto al nombre EUROPA."), Object.assign({}, DOC.continents, { n: 3 })),
        Q("g6r-situer", L("CHOISIS : l'océan entre l'Europe et l'Amérique du Nord est…", "ВИБЕРИ: океан між Європою та Північною Америкою —…", "WYBIERZ: ocean między Europą a Ameryką Północną to…", "ELIGE: el océano entre Europa y América del Norte es…"),
          [o("l'océan Atlantique", "Атлантичний океан", "Ocean Atlantycki", "el océano Atlántico", true), o("l'océan Pacifique", "Тихий океан", "Ocean Spokojny", "el océano Pacífico"), o("l'océan Indien", "Індійський океан", "Ocean Indyjski", "el océano Índico")],
          L("L'Atlantique est entre les deux continents.", "Атлантичний океан між двома континентами.", "Atlantyk leży między tymi dwoma kontynentami.", "El Atlántico está entre los dos continentes."), Object.assign({}, DOC.continents, { n: 3 }))
      ] }
  );
})();
