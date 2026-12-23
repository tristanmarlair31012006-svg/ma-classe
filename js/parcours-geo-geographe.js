/* Géographie, module 12 : je fais le géographe (module final, 3 séquences + test de fin).
   Référentiel FHGES, géographie S3 : construire une légende, expliquer, justifier, mener une petite enquête.
   Point de départ : la carte de pluie du téléphone (sans légende, une couleur ne veut rien dire). Fil rouge : Huy.
   Plan de Huy tracé à partir des données OpenStreetMap (© les contributeurs d'OpenStreetMap, ODbL). rn = null tant que pas relu. */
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

  const MYST = "img/geo/carte-huy-mystere.svg", SOL = "img/geo/carte-huy-sol.svg", PLAN = "img/geo/carte-huy-plan.svg";

  /* Vérifié sur le dessin : échelle 500 m = 90,8 px ; Parc Springuel (581 ; 412) – École (510 ; 313) : 122 px ≈ 670 m ; Gare (360 ; 369) – Centre (441 ; 521) : 172 px ≈ 950 m. Le Centre est le lieu le plus au sud, la Gare le plus à l'ouest. */
  const CRED = "Réalisé par T.Marlair sur base des données © les contributeurs d'OpenStreetMap (licence ODbL), 2026";
  const DOC = {
    myst: { n: 1, src: MYST,
      legende: L("Carte de Huy en 2026, mais la légende est à compléter : chaque couleur est remplacée par une lettre.", "Карта Юї 2026 року, але легенду треба доповнити: кожен колір замінено літерою.", "Mapa Huy z 2026 roku, ale legendę trzeba uzupełnić: każdy kolor zastąpiono literą.", "Mapa de Huy en 2026, pero la leyenda está por completar: cada color se ha sustituido por una letra."),
      credit: CRED },
    sol: { n: 1, src: SOL,
      legende: L("Carte de Huy en 2026, avec sa légende : habitations, commerces et industries, champs et prairies, bois, eau, routes principales.", "Карта Юї 2026 року з легендою: житло, торгівля й промисловість, поля й луки, ліс, вода, головні дороги.", "Mapa Huy z 2026 roku z legendą: domy, handel i przemysł, pola i łąki, las, woda, główne drogi.", "Mapa de Huy en 2026, con su leyenda: viviendas, comercios e industrias, campos y prados, bosque, agua, carreteras principales."),
      credit: CRED },
    plan: { n: 1, src: PLAN,
      legende: L("Plan simplifié du centre de Huy, avec sa légende, en 2026.", "Спрощений план центру Юї з легендою, 2026 рік.", "Uproszczony plan centrum Huy z legendą, 2026 rok.", "Plano simplificado del centro de Huy, con su leyenda, en 2026."),
      credit: CRED }
  };

  /* ---------- Chapitre (après le module 11) ---------- */
  const chapitre = { id: "geo-geographe", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("12. Je fais le géographe", "12. Я працюю географом", "12. Pracuję jak geograf", "12. Hago de geógrafo"),
    dejaVu: [L("Tu as lu des cartes, des graphiques et des frises. Ici, tu mènes une petite enquête sur Huy comme un géographe.", "Ти читав карти, графіки й стрічки часу. Тут ти проводиш невелике дослідження про Юї, як географ.", "Czytałeś mapy, wykresy i osie czasu. Tu prowadzisz małe badanie o Huy jak geograf.", "Has leído mapas, gráficos y líneas del tiempo. Aquí haces una pequeña investigación sobre Huy como un geógrafo.")],
    sequences: ["g12-legende", "g12-explique", "g12-projet"], bilan: "bilan-geo-geographe" };
  P.chapitres.splice(P.chapitres.findIndex(c => c.id === "geo-climat") + 1, 0, chapitre);

  P.sequences.push(
    { id: "g12-legende",
      titre: L("Que veulent dire les couleurs ?", "Що означають кольори?", "Co oznaczają kolory?", "¿Qué significan los colores?"),
      objectif: L("Je construis la légende d'une carte à partir d'indices.", "Я будую легенду карти за підказками.", "Buduję legendę mapy na podstawie wskazówek.", "Construyo la leyenda de un mapa a partir de pistas."),
      criteres: [
        crit("g12l-legende", "Je construis une légende à partir d'indices.", "Я будую легенду за підказками.", "Buduję legendę na podstawie wskazówek.", "Construyo una leyenda a partir de pistas."),
        crit("g12l-lire", "Je me repère sur une carte avec le nord et l'échelle.", "Я орієнтуюся на карті за допомогою півночі й масштабу.", "Orientuję się na mapie za pomocą północy i skali.", "Me oriento en un mapa con el norte y la escala.")
      ],
      etapes: [
        { type: "ressource", titre: L("Une carte sans légende", "Карта без легенди", "Mapa bez legendy", "Un mapa sin leyenda"),
          contenu: { textes: [
            L("Sur ton téléphone, une carte de la pluie utilise des couleurs. Sans légende, tu ne sais pas si le violet veut dire un peu de pluie ou beaucoup de pluie. Une carte sans légende ne dit presque rien.", "На твоєму телефоні карта дощу використовує кольори. Без легенди ти не знаєш, чи фіолетовий означає трохи дощу, чи багато дощу. Карта без легенди майже нічого не говорить.", "Na twoim telefonie mapa deszczu używa kolorów. Bez legendy nie wiesz, czy fiolet oznacza trochę deszczu, czy dużo deszczu. Mapa bez legendy prawie nic nie mówi.", "En tu teléfono, un mapa de la lluvia usa colores. Sin leyenda, no sabes si el violeta significa poca lluvia o mucha lluvia. Un mapa sin leyenda casi no dice nada."),
            L("Voici la carte de Huy que tu connais, mais la légende est cachée. Tu vas la reconstruire avec des indices : la forme des taches, leur place et les noms sur la carte. Le nord est en haut. L'échelle est en bas : 500 m.", "Ось карта Юї, яку ти знаєш, але легенда схована. Ти відновиш її за підказками: форма плям, їхнє розташування й назви на карті. Північ угорі. Масштаб унизу: 500 м.", "Oto mapa Huy, którą znasz, ale legenda jest ukryta. Odtworzysz ją na podstawie wskazówek: kształtu plam, ich położenia i nazw na mapie. Północ jest u góry. Skala jest na dole: 500 m.", "Aquí está el mapa de Huy que conoces, pero la leyenda está oculta. La reconstruirás con pistas: la forma de las manchas, su lugar y los nombres del mapa. El norte está arriba. La escala está abajo: 500 m."),
            L("Indices : le bleu suit une grande courbe. Le rose est très serré autour du Centre et le long des rues. Le vert couvre de grandes zones au sud. Le violet est près de la gare et le long de la Meuse. Le jaune clair est autour de la ville. Le trait gris relie les quartiers.", "Підказки: синій іде довгою кривою. Рожевий дуже щільний навколо Центру й уздовж вулиць. Зелений вкриває великі ділянки на півдні. Фіолетовий — біля вокзалу й уздовж Маасу. Світло-жовтий — навколо міста. Сіра лінія з'єднує квартали.", "Wskazówki: niebieski biegnie długim zakrętem. Różowy jest bardzo gęsty wokół Centrum i wzdłuż ulic. Zielony pokrywa duże obszary na południu. Fiolet jest przy dworcu i wzdłuż Mozy. Jasnożółty jest wokół miasta. Szara linia łączy dzielnice.", "Pistas: el azul sigue una gran curva. El rosa está muy apretado alrededor del Centro y a lo largo de las calles. El verde cubre grandes zonas al sur. El violeta está cerca de la estación y a lo largo del Mosa. El amarillo claro está alrededor de la ciudad. La línea gris une los barrios.")
          ], docs: [DOC.myst] } },
        { type: "activite", activite: "g12-act-legende" },
        { type: "minitest", test: "test-g12-legende" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Une légende explique les couleurs et les signes. Sans elle, une carte ne se lit pas.", "Легенда пояснює кольори й знаки. Без неї карту не прочитати.", "Legenda wyjaśnia kolory i znaki. Bez niej mapy nie da się odczytać.", "Una leyenda explica los colores y los signos. Sin ella, un mapa no se puede leer."),
          L("Pour construire une légende, je cherche des indices : la forme, la place, les noms.", "Щоб побудувати легенду, я шукаю підказки: форму, розташування, назви.", "Żeby zbudować legendę, szukam wskazówek: kształtu, położenia, nazw.", "Para construir una leyenda, busco pistas: la forma, el lugar, los nombres."),
          L("Le nord est en haut. L'échelle me permet de mesurer une distance.", "Північ угорі. Масштаб дозволяє виміряти відстань.", "Północ jest u góry. Skala pozwala zmierzyć odległość.", "El norte está arriba. La escala me permite medir una distancia.")
        ] } }
      ] },

    { id: "g12-explique",
      titre: L("Pourquoi la ville est-elle ici ?", "Чому місто саме тут?", "Dlaczego miasto jest właśnie tu?", "¿Por qué está la ciudad aquí?"),
      objectif: L("J'explique ce que je vois sur une carte avec « parce que ».", "Я пояснюю те, що бачу на карті, словами «тому що».", "Wyjaśniam to, co widzę na mapie, słowami „ponieważ”.", "Explico lo que veo en un mapa con «porque»."),
      criteres: [
        crit("g12e-observer", "Je distingue ce que je vois de ce que j'explique.", "Я розрізняю те, що бачу, і те, що пояснюю.", "Odróżniam to, co widzę, od tego, co wyjaśniam.", "Distingo lo que veo de lo que explico."),
        crit("g12e-expliquer", "J'explique avec une cause et une conséquence.", "Я пояснюю за допомогою причини й наслідку.", "Wyjaśniam za pomocą przyczyny i skutku.", "Explico con una causa y una consecuencia.")
      ],
      etapes: [
        { type: "ressource", titre: L("Observer, puis expliquer", "Спостерігати, потім пояснювати", "Obserwować, potem wyjaśniać", "Observar y luego explicar"),
          contenu: { textes: [
            L("Sur la carte de Huy, on voit que la Meuse fait de grandes courbes. Les maisons (rose) sont très nombreuses près de la Meuse et le long des routes. Les bois (vert) couvrent de grandes zones, surtout au sud. Les champs et prairies (jaune) entourent la ville.", "На карті Юї видно, що Маас робить великі вигини. Будинків (рожевий) дуже багато біля Маасу та вздовж доріг. Ліс (зелений) вкриває великі ділянки, переважно на півдні. Поля й луки (жовтий) оточують місто.", "Na mapie Huy widać, że Moza tworzy duże zakola. Domów (różowy) jest bardzo dużo blisko Mozy i wzdłuż dróg. Lasy (zielony) pokrywają duże obszary, głównie na południu. Pola i łąki (żółty) otaczają miasto.", "En el mapa de Huy se ve que el Mosa hace grandes curvas. Las casas (rosa) son muy numerosas cerca del Mosa y a lo largo de las carreteras. Los bosques (verde) cubren grandes zonas, sobre todo al sur. Los campos y prados (amarillo) rodean la ciudad."),
            L("Un géographe ne dit pas seulement ce qu'il voit. Il explique avec « parce que ». Dans les modules précédents, tu as vu que beaucoup de villes se sont installées près de l'eau, sur un terrain assez plat, et que les pentes raides sont plus difficiles à construire. Elles restent souvent boisées.", "Географ не лише каже, що бачить. Він пояснює словами «тому що». У попередніх модулях ти бачив, що багато міст виникли біля води, на досить рівній місцевості, а круті схили складніше забудовувати. Вони часто залишаються вкритими лісом.", "Geograf nie tylko mówi, co widzi. Wyjaśnia słowami „ponieważ”. W poprzednich modułach widziałeś, że wiele miast powstało blisko wody, na dość płaskim terenie, a strome zbocza trudniej zabudować. Często pozostają zalesione.", "Un geógrafo no solo dice lo que ve. Explica con «porque». En los módulos anteriores viste que muchas ciudades se instalaron cerca del agua, en un terreno bastante llano, y que las pendientes fuertes son más difíciles de construir. A menudo siguen siendo boscosas."),
            L("Être près de l'eau a des avantages et des risques. En juillet 2021, l'eau de la Vesdre est entrée dans des maisons proches de la rivière. Une ville doit donc choisir où construire et comment se protéger.", "Бути біля води має переваги й ризики. У липні 2021 року вода з Везде зайшла в будинки поблизу річки. Тож місто має вибирати, де будувати і як захищатися.", "Bycie blisko wody ma zalety i ryzyka. W lipcu 2021 roku woda z Vesdre weszła do domów blisko rzeki. Miasto musi więc wybierać, gdzie budować i jak się chronić.", "Estar cerca del agua tiene ventajas y riesgos. En julio de 2021, el agua del Vesdre entró en casas cercanas al río. Una ciudad debe, por tanto, elegir dónde construir y cómo protegerse.")
          ], docs: [DOC.sol] } },
        { type: "activite", activite: "g12-act-explique" },
        { type: "minitest", test: "test-g12-explique" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Je vois : une information sur la carte. J'explique : je dis pourquoi, avec « parce que ».", "Я бачу: інформація на карті. Я пояснюю: кажу, чому, словами «тому що».", "Widzę: informację na mapie. Wyjaśniam: mówię dlaczego, słowami „ponieważ”.", "Veo: una información del mapa. Explico: digo por qué, con «porque»."),
          L("Une ville s'installe souvent près de l'eau et sur un terrain assez plat. Les pentes raides restent souvent boisées.", "Місто часто виникає біля води й на досить рівній місцевості. Круті схили часто залишаються вкритими лісом.", "Miasto często powstaje blisko wody i na dość płaskim terenie. Strome zbocza często pozostają zalesione.", "Una ciudad se instala a menudo cerca del agua y en un terreno bastante llano. Las pendientes fuertes suelen seguir siendo boscosas."),
          L("Près de l'eau, il y a des avantages et des risques. Une ville doit choisir et se protéger.", "Біля води є переваги й ризики. Місто має вибирати й захищатися.", "Blisko wody są zalety i ryzyka. Miasto musi wybierać i się chronić.", "Cerca del agua hay ventajas y riesgos. Una ciudad debe elegir y protegerse.")
        ] } }
      ] },

    { id: "g12-projet",
      titre: L("Comment mener ma petite enquête ?", "Як провести моє невелике дослідження?", "Jak poprowadzić moje małe badanie?", "¿Cómo hago mi pequeña investigación?"),
      objectif: L("Je planifie une enquête de géographe : une question, des documents, une légende, une conclusion avec preuves.", "Я планую дослідження географа: питання, документи, легенда, висновок із доказами.", "Planuję badanie geografa: pytanie, dokumenty, legenda, wniosek z dowodami.", "Planifico una investigación de geógrafo: una pregunta, documentos, una leyenda, una conclusión con pruebas."),
      criteres: [
        crit("g12p-demarche", "Je connais les étapes d'une enquête de géographe.", "Я знаю етапи дослідження географа.", "Znam etapy badania geografa.", "Conozco las etapas de una investigación de geógrafo."),
        crit("g12p-source", "Je vérifie un document : auteur, date, source.", "Я перевіряю документ: автор, дата, джерело.", "Sprawdzam dokument: autor, data, źródło.", "Verifico un documento: autor, fecha, fuente.")
      ],
      etapes: [
        { type: "ressource", titre: L("La démarche du géographe", "Метод географа", "Metoda geografa", "El método del geógrafo"),
          contenu: { textes: [
            L("Un géographe suit des étapes. 1. Il pose une question. 2. Il cherche des documents : cartes, chiffres, photos. 3. Il vérifie chaque document : qui l'a fait, quand, avec quelle source. 4. Il lit la légende et l'échelle. 5. Il conclut avec une phrase et une preuve.", "Географ іде за етапами. 1. Він ставить питання. 2. Він шукає документи: карти, цифри, фотографії. 3. Він перевіряє кожен документ: хто його зробив, коли, з яким джерелом. 4. Він читає легенду й масштаб. 5. Він робить висновок одним реченням і наводить доказ.", "Geograf postępuje według etapów. 1. Zadaje pytanie. 2. Szuka dokumentów: map, liczb, zdjęć. 3. Sprawdza każdy dokument: kto go zrobił, kiedy, z jakim źródłem. 4. Czyta legendę i skalę. 5. Wyciąga wniosek jednym zdaniem i podaje dowód.", "Un geógrafo sigue etapas. 1. Plantea una pregunta. 2. Busca documentos: mapas, cifras, fotos. 3. Verifica cada documento: quién lo hizo, cuándo, con qué fuente. 4. Lee la leyenda y la escala. 5. Concluye con una frase y una prueba."),
            L("Exemple de bonne question : « Où et pourquoi la ville de Huy s'étale-t-elle ? » Une bonne question commence par où, pourquoi, comment ou combien. On peut y répondre avec des documents.", "Приклад гарного питання: «Де і чому місто Юї розростається?» Гарне питання починається зі слів де, чому, як або скільки. На нього можна відповісти за допомогою документів.", "Przykład dobrego pytania: „Gdzie i dlaczego miasto Huy się rozrasta?” Dobre pytanie zaczyna się od słów gdzie, dlaczego, jak lub ile. Można na nie odpowiedzieć za pomocą dokumentów.", "Ejemplo de buena pregunta: «¿Dónde y por qué se extiende la ciudad de Huy?» Una buena pregunta empieza por dónde, por qué, cómo o cuánto. Se puede responder con documentos."),
            L("Ce plan de Huy a un titre, une légende, une échelle, une date (2026) et une source : les données d'OpenStreetMap, un projet de cartographie ouvert à tous. Comme chacun peut y contribuer, un géographe compare ces données avec une autre source avant de conclure.", "Цей план Юї має заголовок, легенду, масштаб, дату (2026) і джерело: дані OpenStreetMap, картографічного проєкту, відкритого для всіх. Оскільки будь-хто може в ньому брати участь, географ порівнює ці дані з іншим джерелом, перш ніж робити висновок.", "Ten plan Huy ma tytuł, legendę, skalę, datę (2026) i źródło: dane OpenStreetMap, projektu mapowania otwartego dla wszystkich. Ponieważ każdy może w nim uczestniczyć, geograf porównuje te dane z innym źródłem, zanim wyciągnie wniosek.", "Este plano de Huy tiene título, leyenda, escala, fecha (2026) y fuente: los datos de OpenStreetMap, un proyecto de cartografía abierto a todos. Como cualquiera puede contribuir, un geógrafo compara estos datos con otra fuente antes de concluir.")
          ], docs: [DOC.plan] } },
        { type: "activite", activite: "g12-act-projet" },
        { type: "minitest", test: "test-g12-projet" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Les 5 étapes : question, documents, vérification, légende et échelle, conclusion avec preuve.", "5 етапів: питання, документи, перевірка, легенда й масштаб, висновок із доказом.", "5 etapów: pytanie, dokumenty, sprawdzenie, legenda i skala, wniosek z dowodem.", "Las 5 etapas: pregunta, documentos, verificación, leyenda y escala, conclusión con prueba."),
          L("Je vérifie un document : qui l'a fait, quand, avec quelle source.", "Я перевіряю документ: хто його зробив, коли, з яким джерелом.", "Sprawdzam dokument: kto go zrobił, kiedy, z jakim źródłem.", "Verifico un documento: quién lo hizo, cuándo, con qué fuente."),
          L("Une bonne question commence par où, pourquoi, comment ou combien.", "Гарне питання починається зі слів де, чому, як або скільки.", "Dobre pytanie zaczyna się od słów gdzie, dlaczego, jak lub ile.", "Una buena pregunta empieza por dónde, por qué, cómo o cuánto.")
        ] } }
      ] }
  );

  const MYST_IMG = IMG(MYST, CRED + ".", "Виконав T.Marlair на основі даних © учасників OpenStreetMap (ліцензія ODbL), 2026.", "Wykonał T.Marlair na podstawie danych © współtwórców OpenStreetMap (licencja ODbL), 2026.", "Hecho por T.Marlair con datos © los colaboradores de OpenStreetMap (licencia ODbL), 2026.");
  const PTS_L = () => [pt("gare", 40.0, 34.2), pt("ecole", 56.7, 29.0), pt("parc", 64.6, 38.2), pt("centre", 49.0, 48.2)];
  const BRAVO = L("Bravo !", "Молодець!", "Brawo!", "¡Bien!");
  const MICRO_AIDE = L("Si tu es bloqué, relis le texte du dossier.", "Якщо застряг, перечитай текст у матеріалах.", "Jeśli utkniesz, przeczytaj tekst w aktach.", "Si te atascas, vuelve a leer el texto del dossier.");

  D.activites.push(
    { id: "g12-act-legende", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je construis la légende de Huy", "Я будую легенду Юї", "Buduję legendę Huy", "Construyo la leyenda de Huy"),
      objectif: L("Je trouve le sens des couleurs avec des indices et je me repère avec le nord et l'échelle.", "Я знаходжу значення кольорів за підказками й орієнтуюся за північчю та масштабом.", "Znajduję znaczenie kolorów na podstawie wskazówek i orientuję się za pomocą północy i skali.", "Encuentro el sentido de los colores con pistas y me oriento con el norte y la escala."),
      etapes: [
        CHOIX(L("Que veut dire la couleur E (bleu), qui suit une grande courbe ?", "Що означає колір E (синій), що йде довгою кривою?", "Co oznacza kolor E (niebieski), który biegnie długim zakrętem?", "¿Qué significa el color E (azul), que sigue una gran curva?"),
          [opt("a", "L'eau (la Meuse)", "Вода (Маас)", "Woda (Moza)", "El agua (el Mosa)", true), opt("b", "Les bois", "Ліс", "Las", "El bosque"), opt("c", "Les habitations", "Житло", "Domy", "Las viviendas")],
          L("Oui : une grande courbe bleue, c'est une rivière.", "Так: велика синя крива — це річка.", "Tak: duży niebieski zakręt to rzeka.", "Sí: una gran curva azul es un río."),
          L("Pas encore. Pense à la forme : une longue courbe.", "Ще ні. Подумай про форму: довга крива.", "Jeszcze nie. Pomyśl o kształcie: długi zakręt.", "Todavía no. Piensa en la forma: una larga curva."),
          [MICRO_AIDE], MYST_IMG),
        CHOIX(L("La couleur A (rose-orangé) est très serrée autour du Centre et le long des rues. Que veut-elle dire ?", "Колір A (рожево-оранжевий) дуже щільний навколо Центру й уздовж вулиць. Що він означає?", "Kolor A (różowo-pomarańczowy) jest bardzo gęsty wokół Centrum i wzdłuż ulic. Co oznacza?", "El color A (rosa anaranjado) está muy apretado alrededor del Centro y a lo largo de las calles. ¿Qué significa?"),
          [opt("a", "Les habitations", "Житло", "Domy", "Las viviendas", true), opt("b", "Les champs", "Поля", "Pola", "Los campos"), opt("c", "L'eau", "Вода", "Woda", "El agua")],
          L("Oui : les maisons sont serrées près du centre et des rues.", "Так: будинки щільно стоять біля центру й вулиць.", "Tak: domy stoją gęsto blisko centrum i ulic.", "Sí: las casas están apretadas cerca del centro y de las calles."),
          L("Pas encore. Où y a-t-il beaucoup de monde ? Près des rues.", "Ще ні. Де багато людей? Біля вулиць.", "Jeszcze nie. Gdzie jest dużo ludzi? Przy ulicach.", "Todavía no. ¿Dónde hay mucha gente? Cerca de las calles."),
          [L("Les champs ne sont pas dans le centre.", "Полів немає в центрі.", "Pól nie ma w centrum.", "Los campos no están en el centro.")], null),
        CLASSER(L("CLASSE chaque couleur dans le bon groupe : zones construites, nature ou eau.", "РОЗПОДІЛИ кожен колір у правильну групу: забудовані зони, природа чи вода.", "PRZYPORZĄDKUJ każdy kolor do właściwej grupy: tereny zabudowane, przyroda lub woda.", "CLASIFICA cada color en el grupo correcto: zonas construidas, naturaleza o agua."),
          [bac("b", "Zones construites", "Забудовані зони", "Tereny zabudowane", "Zonas construidas"), bac("n", "Nature (bois, champs)", "Природа (ліс, поля)", "Przyroda (las, pola)", "Naturaleza (bosque, campos)"), bac("e", "Eau", "Вода", "Woda", "Agua")],
          [el("a", "A : rose (habitations)", "A: рожевий (житло)", "A: różowy (domy)", "A: rosa (viviendas)", "b"), el("b", "B : violet (commerces et industries)", "B: фіолетовий (торгівля й промисловість)", "B: fiolet (handel i przemysł)", "B: violeta (comercios e industrias)", "b"), el("c", "C : jaune clair (champs et prairies)", "C: світло-жовтий (поля й луки)", "C: jasnożółty (pola i łąki)", "C: amarillo claro (campos y prados)", "n"), el("d", "D : vert (bois)", "D: зелений (ліс)", "D: zielony (las)", "D: verde (bosque)", "n"), el("e", "E : bleu (eau)", "E: синій (вода)", "E: niebieski (woda)", "E: azul (agua)", "e")],
          BRAVO,
          L("Pas encore. Les maisons, les commerces et les industries sont construits. Les bois et les champs sont de la nature.", "Ще ні. Будинки, магазини й підприємства — це забудова. Ліс і поля — природа.", "Jeszcze nie. Domy, sklepy i przemysł to zabudowa. Las i pola to przyroda.", "Todavía no. Las casas, los comercios y las industrias están construidos. Los bosques y los campos son naturaleza."),
          [L("Le bleu est l'eau.", "Синій — це вода.", "Niebieski to woda.", "El azul es el agua.")]),
        CHOIX(L("Le trait gris F relie les quartiers et passe près de la gare. Que veut-il dire ?", "Сіра лінія F з'єднує квартали й проходить біля вокзалу. Що вона означає?", "Szara linia F łączy dzielnice i przechodzi blisko dworca. Co oznacza?", "La línea gris F une los barrios y pasa cerca de la estación. ¿Qué significa?"),
          [opt("a", "Une route principale", "Головна дорога", "Główna droga", "Una carretera principal", true), opt("b", "Une rivière", "Річка", "Rzeka", "Un río"), opt("c", "Un bois", "Ліс", "Las", "Un bosque")],
          L("Oui : c'est la route principale.", "Так: це головна дорога.", "Tak: to główna droga.", "Sí: es la carretera principal."),
          L("Pas encore. Une rivière est bleue.", "Ще ні. Річка синя.", "Jeszcze nie. Rzeka jest niebieska.", "Todavía no. Un río es azul."),
          [MICRO_AIDE], null),
        CARTE(L("TOUCHE le lieu qui est le plus au SUD (le nord est en haut de la carte).", "ТОРКНИСЯ місця, яке найпівденніше (північ угорі карти).", "DOTKNIJ miejsca położonego najbardziej na POŁUDNIU (północ jest u góry mapy).", "TOCA el lugar que está más al SUR (el norte está arriba en el mapa)."), MYST, PTS_L(), "centre",
          L("Oui ! Le Centre est le plus bas sur la carte, donc le plus au sud.", "Так! Центр найнижче на карті, отже найпівденніший.", "Tak! Centrum jest najniżej na mapie, więc najbardziej na południe.", "¡Sí! El Centro es el más bajo en el mapa, por tanto el más al sur."),
          L("Pas encore. Le sud est vers le bas de la carte.", "Ще ні. Південь — унизу карти.", "Jeszcze nie. Południe jest na dole mapy.", "Todavía no. El sur está hacia abajo del mapa."),
          [L("Cherche le point le plus bas.", "Шукай найнижчу точку.", "Szukaj najniższego punktu.", "Busca el punto más bajo.")]),
        CHOIX(L("L'échelle dit : 500 m ≈ 91 px. Du parc Springuel à l'école, il y a environ 120 px. Quelle est la distance à vol d'oiseau ?", "Масштаб: 500 м ≈ 91 пікс. Від парку Спрінгюель до школи близько 120 пікс. Яка відстань по прямій?", "Skala mówi: 500 m ≈ 91 px. Od parku Springuel do szkoły jest około 120 px. Jaka jest odległość w linii prostej?", "La escala dice: 500 m ≈ 91 px. Del parque Springuel a la escuela hay unos 120 px. ¿Cuál es la distancia en línea recta?"),
          [opt("a", "Environ 650 m", "Близько 650 м", "Około 650 m", "Unos 650 m", true), opt("b", "Environ 65 m", "Близько 65 м", "Około 65 m", "Unos 65 m"), opt("c", "Environ 6,5 km", "Близько 6,5 км", "Około 6,5 km", "Unos 6,5 km")],
          L("Oui : 120 px est un peu plus que 91 px, donc un peu plus de 500 m.", "Так: 120 пікс трохи більше за 91 пікс, отже трохи більше 500 м.", "Tak: 120 px to trochę więcej niż 91 px, więc trochę ponad 500 m.", "Sí: 120 px es un poco más que 91 px, por tanto un poco más de 500 m."),
          L("Pas encore. 91 px = 500 m. 120 px, c'est un peu plus.", "Ще ні. 91 пікс = 500 м. 120 пікс — трохи більше.", "Jeszcze nie. 91 px = 500 m. 120 px to trochę więcej.", "Todavía no. 91 px = 500 m. 120 px es un poco más."),
          [L("Compare 120 avec 91.", "Порівняй 120 з 91.", "Porównaj 120 z 91.", "Compara 120 con 91.")], null),
        ECRIRE(L("CONSTRUIS la légende : pour A, B, C, D, E et F, écris ce que chaque lettre veut dire. Ajoute un indice pour deux lettres.", "ПОБУДУЙ легенду: для A, B, C, D, E і F напиши, що означає кожна літера. Додай підказку для двох літер.", "ZBUDUJ legendę: dla A, B, C, D, E i F napisz, co oznacza każda litera. Dodaj wskazówkę dla dwóch liter.", "CONSTRUYE la leyenda: para A, B, C, D, E y F, escribe qué significa cada letra. Añade una pista para dos letras."),
          ["A = …", "B = …", "C = …, D = …, E = …, F = …", "Mon indice pour … : …"], "A = …",
          [L("Relis les indices du dossier : forme, place, noms.", "Перечитай підказки в матеріалах: форма, розташування, назви.", "Przeczytaj wskazówki w aktach: kształt, położenie, nazwy.", "Vuelve a leer las pistas del dossier: forma, lugar, nombres.")]),
        AUTO("CHOISIS : est-ce que tu sais construire une légende avec des indices ?", "ВИБЕРИ: чи вмієш ти будувати легенду за підказками?", "WYBIERZ: czy umiesz zbudować legendę na podstawie wskazówek?", "ELIGE: ¿sabes construir una leyenda con pistas?")
      ] },

    { id: "g12-act-explique", discipline: "geo", picto: null, motsAppris: [],
      titre: L("J'explique la carte de Huy", "Я пояснюю карту Юї", "Wyjaśniam mapę Huy", "Explico el mapa de Huy"),
      objectif: L("Je distingue ce que je vois de ce que j'explique et j'écris une explication.", "Я розрізняю те, що бачу, і те, що пояснюю, і пишу пояснення.", "Odróżniam to, co widzę, od tego, co wyjaśniam, i piszę wyjaśnienie.", "Distingo lo que veo de lo que explico y escribo una explicación."),
      etapes: [
        CLASSER(L("CLASSE chaque phrase : c'est ce que JE VOIS sur la carte ou ce que J'EXPLIQUE ?", "РОЗПОДІЛИ кожне речення: це те, що Я БАЧУ на карті, чи те, що Я ПОЯСНЮЮ?", "PRZYPORZĄDKUJ każde zdanie: to, co WIDZĘ na mapie, czy to, co WYJAŚNIAM?", "CLASIFICA cada frase: ¿es lo que VEO en el mapa o lo que EXPLICO?"),
          [bac("v", "Je vois", "Я бачу", "Widzę", "Veo"), bac("x", "J'explique", "Я пояснюю", "Wyjaśniam", "Explico")],
          [el("a", "Les maisons sont nombreuses près de la Meuse.", "Будинків багато біля Маасу.", "Domów jest dużo blisko Mozy.", "Hay muchas casas cerca del Mosa.", "v"), el("b", "On construit près de l'eau parce que le terrain y est assez plat.", "Будують біля води, тому що там досить рівна місцевість.", "Buduje się blisko wody, ponieważ teren jest tam dość płaski.", "Se construye cerca del agua porque el terreno allí es bastante llano.", "x"), el("c", "Les bois couvrent de grandes zones au sud.", "Ліс вкриває великі ділянки на півдні.", "Lasy pokrywają duże obszary na południu.", "Los bosques cubren grandes zonas al sur.", "v"), el("d", "Les pentes raides restent boisées parce qu'elles sont difficiles à construire.", "Круті схили залишаються вкритими лісом, тому що їх складно забудовувати.", "Strome zbocza pozostają zalesione, ponieważ trudno je zabudować.", "Las pendientes fuertes siguen siendo boscosas porque son difíciles de construir.", "x")],
          BRAVO,
          L("Pas encore. Si la phrase dit « parce que », c'est une explication.", "Ще ні. Якщо в реченні є «тому що», це пояснення.", "Jeszcze nie. Jeśli zdanie ma „ponieważ”, to wyjaśnienie.", "Todavía no. Si la frase dice «porque», es una explicación."),
          [L("Cherche les mots « parce que ».", "Шукай слова «тому що».", "Szukaj słów „ponieważ”.", "Busca las palabras «porque».")]),
        CHOIX(L("Quelle explication va avec : « Il y a beaucoup de bois au sud de la Meuse » ?", "Яке пояснення підходить до: «На південь від Маасу багато лісу»?", "Które wyjaśnienie pasuje do: „Na południe od Mozy jest dużo lasu”?", "¿Qué explicación va con: «Hay mucho bosque al sur del Mosa»?"),
          [opt("a", "Les pentes y sont souvent raides, donc plus difficiles à construire.", "Схили там часто круті, тому їх складніше забудовувати.", "Zbocza są tam często strome, więc trudniej je zabudować.", "Las pendientes allí suelen ser fuertes, por tanto más difíciles de construir.", true), opt("b", "Parce que le vert est une jolie couleur.", "Тому що зелений — гарний колір.", "Ponieważ zielony to ładny kolor.", "Porque el verde es un color bonito."), opt("c", "Parce qu'il n'y a pas d'eau.", "Тому що там немає води.", "Ponieważ nie ma tam wody.", "Porque no hay agua.")],
          L("Oui : c'est une cause qui relie le relief à l'usage du sol.", "Так: це причина, що пов'язує рельєф із використанням землі.", "Tak: to przyczyna łącząca rzeźbę terenu z użytkowaniem ziemi.", "Sí: es una causa que une el relieve con el uso del suelo."),
          L("Pas encore. Cherche une cause qui parle du terrain.", "Ще ні. Шукай причину, яка говорить про місцевість.", "Jeszcze nie. Szukaj przyczyny, która mówi o terenie.", "Todavía no. Busca una causa que hable del terreno."),
          [MICRO_AIDE], null),
        CLASSER(L("CLASSE chaque idée : c'est un AVANTAGE ou un RISQUE de construire près d'une rivière ?", "РОЗПОДІЛИ кожну ідею: це ПЕРЕВАГА чи РИЗИК будівництва біля річки?", "PRZYPORZĄDKUJ każdy pomysł: to ZALETA czy RYZYKO budowania blisko rzeki?", "CLASIFICA cada idea: ¿es una VENTAJA o un RIESGO de construir cerca de un río?"),
          [bac("a", "Avantage", "Перевага", "Zaleta", "Ventaja"), bac("r", "Risque", "Ризик", "Ryzyko", "Riesgo")],
          [el("a", "Le terrain est assez plat.", "Місцевість досить рівна.", "Teren jest dość płaski.", "El terreno es bastante llano.", "a"), el("b", "L'eau peut monter dans les maisons après de fortes pluies.", "Вода може підніматися в будинках після сильних дощів.", "Woda może wlać się do domów po silnych deszczach.", "El agua puede subir en las casas tras fuertes lluvias.", "r"), el("c", "L'eau est proche pour les usages de la ville.", "Вода поряд для потреб міста.", "Woda jest blisko, na potrzeby miasta.", "El agua está cerca para los usos de la ciudad.", "a"), el("d", "Les caves peuvent être inondées.", "Підвали можуть затопити.", "Piwnice mogą zostać zalane.", "Los sótanos pueden inundarse.", "r")],
          BRAVO,
          L("Pas encore. Une inondation est un risque.", "Ще ні. Повінь — це ризик.", "Jeszcze nie. Powódź to ryzyko.", "Todavía no. Una inundación es un riesgo."),
          [L("Pense au module sur les inondations.", "Подумай про модуль про повені.", "Pomyśl o module o powodziach.", "Piensa en el módulo sobre las inundaciones.")]),
        ORDRE(L("RANGE les morceaux pour former une bonne explication.", "РОЗТАШУЙ частини, щоб утворити гарне пояснення.", "UŁÓŻ elementy, żeby utworzyć dobre wyjaśnienie.", "ORDENA las piezas para formar una buena explicación."),
          [el("a", "Je vois : les maisons sont serrées près de la Meuse.", "Я бачу: будинки щільно стоять біля Маасу.", "Widzę: domy stoją gęsto blisko Mozy.", "Veo: las casas están apretadas cerca del Mosa."), el("b", "Cause : le terrain y est assez plat et l'eau est proche.", "Причина: місцевість там досить рівна, а вода поряд.", "Przyczyna: teren jest tam dość płaski, a woda blisko.", "Causa: el terreno allí es bastante llano y el agua está cerca."), el("c", "Conséquence : la ville s'est installée et agrandie là.", "Наслідок: місто виникло й розрослося там.", "Skutek: miasto powstało i rozrosło się tam.", "Consecuencia: la ciudad se instaló y creció allí."), el("d", "Risque : en cas de fortes pluies, l'eau peut monter.", "Ризик: у разі сильних дощів вода може піднятися.", "Ryzyko: w razie silnych deszczów woda może się podnieść.", "Riesgo: en caso de lluvias fuertes, el agua puede subir.")],
          L("Bravo ! Tu as construit une explication complète.", "Молодець! Ти побудував повне пояснення.", "Brawo! Zbudowałeś pełne wyjaśnienie.", "¡Bien! Has construido una explicación completa."),
          L("Pas encore. Commence par ce que tu vois, termine par le risque.", "Ще ні. Почни з того, що бачиш, закінчи ризиком.", "Jeszcze nie. Zacznij od tego, co widzisz, zakończ ryzykiem.", "Todavía no. Empieza por lo que ves y termina con el riesgo."),
          [L("Observation, cause, conséquence, risque.", "Спостереження, причина, наслідок, ризик.", "Obserwacja, przyczyna, skutek, ryzyko.", "Observación, causa, consecuencia, riesgo.")]),
        ECRIRE(L("EXPLIQUE avec « parce que » : pourquoi les champs et prairies entourent-ils la ville de Huy ? Écris deux phrases.", "ПОЯСНИ словами «тому що»: чому поля й луки оточують місто Юї? Напиши два речення.", "WYJAŚNIJ słowami „ponieważ”: dlaczego pola i łąki otaczają miasto Huy? Napisz dwa zdania.", "EXPLICA con «porque»: ¿por qué los campos y prados rodean la ciudad de Huy? Escribe dos frases."),
          ["Je vois que…", "C'est parce que…"], "Je vois que…",
          [L("Pense à la nourriture, à la place disponible et à la distance du centre.", "Подумай про їжу, наявне місце й відстань від центру.", "Pomyśl o jedzeniu, dostępnym miejscu i odległości od centrum.", "Piensa en los alimentos, el espacio disponible y la distancia al centro.")]),
        AUTO("CHOISIS : est-ce que tu sais expliquer ce que tu vois avec « parce que » ?", "ВИБЕРИ: чи вмієш ти пояснювати те, що бачиш, словами «тому що»?", "WYBIERZ: czy umiesz wyjaśniać to, co widzisz, słowami „ponieważ”?", "ELIGE: ¿sabes explicar lo que ves con «porque»?")
      ] },

    { id: "g12-act-projet", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je prépare mon enquête de géographe", "Я готую своє дослідження географа", "Przygotowuję moje badanie geografa", "Preparo mi investigación de geógrafo"),
      objectif: L("Je range les étapes, je vérifie des documents et j'écris le plan d'une petite enquête.", "Я розташовую етапи, перевіряю документи й пишу план невеликого дослідження.", "Układam etapy, sprawdzam dokumenty i piszę plan małego badania.", "Ordeno las etapas, verifico documentos y escribo el plan de una pequeña investigación."),
      etapes: [
        ORDRE(L("RANGE les étapes d'une enquête de géographe.", "РОЗТАШУЙ етапи дослідження географа.", "UŁÓŻ etapy badania geografa.", "ORDENA las etapas de una investigación de geógrafo."),
          [el("a", "Je pose une question.", "Я ставлю питання.", "Zadaję pytanie.", "Planteo una pregunta."), el("b", "Je cherche des documents.", "Я шукаю документи.", "Szukam dokumentów.", "Busco documentos."), el("c", "Je vérifie chaque document : auteur, date, source.", "Я перевіряю кожен документ: автор, дата, джерело.", "Sprawdzam każdy dokument: autor, data, źródło.", "Verifico cada documento: autor, fecha, fuente."), el("d", "Je lis la légende et l'échelle.", "Я читаю легенду й масштаб.", "Czytam legendę i skalę.", "Leo la leyenda y la escala."), el("e", "Je conclus avec une phrase et une preuve.", "Я роблю висновок одним реченням і доказом.", "Wyciągam wniosek jednym zdaniem i dowodem.", "Concluyo con una frase y una prueba.")],
          L("Bravo ! Tu connais la démarche du géographe.", "Молодець! Ти знаєш метод географа.", "Brawo! Znasz metodę geografa.", "¡Bien! Conoces el método del geógrafo."),
          L("Pas encore. Il faut une question avant de chercher.", "Ще ні. Потрібне питання, перш ніж шукати.", "Jeszcze nie. Potrzebne jest pytanie, zanim zaczniesz szukać.", "Todavía no. Hace falta una pregunta antes de buscar."),
          [L("La conclusion vient en dernier.", "Висновок — останній.", "Wniosek jest na końcu.", "La conclusión va al final.")]),
        CLASSER(L("CLASSE chaque document : est-il COMPLET ou à VÉRIFIER ?", "РОЗПОДІЛИ кожен документ: він ПОВНИЙ чи його треба ПЕРЕВІРИТИ?", "PRZYPORZĄDKUJ każdy dokument: czy jest KOMPLETNY, czy trzeba go SPRAWDZIĆ?", "CLASIFICA cada documento: ¿está COMPLETO o hay que VERIFICARLO?"),
          [bac("c", "Complet", "Повний", "Kompletny", "Completo"), bac("v", "À vérifier", "Треба перевірити", "Do sprawdzenia", "Por verificar")],
          [el("a", "Une carte avec titre, légende, échelle, date et source.", "Карта із заголовком, легендою, масштабом, датою й джерелом.", "Mapa z tytułem, legendą, skalą, datą i źródłem.", "Un mapa con título, leyenda, escala, fecha y fuente.", "c"), el("b", "Une photo trouvée sur Internet, sans auteur ni date.", "Фотографія з інтернету без автора й дати.", "Zdjęcie z internetu, bez autora i daty.", "Una foto de Internet, sin autor ni fecha.", "v"), el("c", "Un bilan climatique de l'IRM, avec sa date de publication.", "Кліматичний підсумок IRM із датою публікації.", "Bilans klimatyczny IRM z datą publikacji.", "Un balance climático del IRM, con su fecha de publicación.", "c"), el("d", "Un chiffre dans un message partagé, sans source.", "Цифра в пересланому повідомленні без джерела.", "Liczba w udostępnionej wiadomości, bez źródła.", "Una cifra en un mensaje compartido, sin fuente.", "v")],
          BRAVO,
          L("Pas encore. Cherche l'auteur, la date et la source.", "Ще ні. Шукай автора, дату й джерело.", "Jeszcze nie. Szukaj autora, daty i źródła.", "Todavía no. Busca el autor, la fecha y la fuente."),
          [L("Sans source, on vérifie.", "Без джерела — перевіряємо.", "Bez źródła — sprawdzamy.", "Sin fuente, se verifica.")]),
        CHOIX(L("Quelle est la meilleure question de géographe ?", "Яке питання найкраще для географа?", "Które pytanie jest najlepsze dla geografa?", "¿Cuál es la mejor pregunta de geógrafo?"),
          [opt("a", "Où et pourquoi la ville de Huy s'étale-t-elle ?", "Де і чому місто Юї розростається?", "Gdzie i dlaczego miasto Huy się rozrasta?", "¿Dónde y por qué se extiende la ciudad de Huy?", true), opt("b", "Huy est-elle jolie ?", "Чи гарне Юї?", "Czy Huy jest ładne?", "¿Es bonita Huy?"), opt("c", "Huy, c'est quoi ?", "Юї — що це?", "Huy — co to jest?", "Huy, ¿qué es?")],
          L("Oui : on peut y répondre avec une carte, des chiffres et des explications.", "Так: на нього можна відповісти за допомогою карти, цифр і пояснень.", "Tak: można na nie odpowiedzieć za pomocą mapy, liczb i wyjaśnień.", "Sí: se puede responder con un mapa, cifras y explicaciones."),
          L("Pas encore. Cherche une question avec où, pourquoi, comment ou combien.", "Ще ні. Шукай питання зі словами де, чому, як або скільки.", "Jeszcze nie. Szukaj pytania ze słowami gdzie, dlaczego, jak lub ile.", "Todavía no. Busca una pregunta con dónde, por qué, cómo o cuánto."),
          [MICRO_AIDE], null),
        CHOIX(L("Le plan de Huy vient des données d'OpenStreetMap, où chacun peut contribuer. Que fait un géographe avant de conclure ?", "План Юї походить із даних OpenStreetMap, куди може вносити зміни кожен. Що робить географ, перш ніж зробити висновок?", "Plan Huy pochodzi z danych OpenStreetMap, do których każdy może się przyczynić. Co robi geograf, zanim wyciągnie wniosek?", "El plano de Huy viene de los datos de OpenStreetMap, donde cualquiera puede contribuir. ¿Qué hace un geógrafo antes de concluir?"),
          [opt("a", "Il compare avec une autre source.", "Він порівнює з іншим джерелом.", "Porównuje z innym źródłem.", "Compara con otra fuente.", true), opt("b", "Il jette la carte.", "Він викидає карту.", "Wyrzuca mapę.", "Tira el mapa."), opt("c", "Il croit tout sans vérifier.", "Він вірить усьому без перевірки.", "Wierzy we wszystko bez sprawdzania.", "Se lo cree todo sin verificar.")],
          L("Oui : on compare les sources, on ne les jette pas et on ne les croit pas aveuglément.", "Так: джерела порівнюють, їх не викидають і не вірять їм сліпо.", "Tak: porównuje się źródła, nie wyrzuca się ich i nie wierzy im ślepo.", "Sí: se comparan las fuentes, no se tiran y no se creen a ciegas."),
          L("Pas encore. Une bonne méthode : comparer.", "Ще ні. Гарний метод: порівнювати.", "Jeszcze nie. Dobra metoda: porównywać.", "Todavía no. Un buen método: comparar."),
          [MICRO_AIDE], null),
        ECRIRE(L("ÉCRIS le plan de ta petite enquête sur ton quartier ou sur Huy : ta question, deux documents que tu chercherais, et une chose à vérifier.", "НАПИШИ план свого невеликого дослідження про твій квартал або про Юї: твоє питання, два документи, які ти шукав би, і одну річ для перевірки.", "NAPISZ plan swojego małego badania o twojej dzielnicy lub o Huy: twoje pytanie, dwa dokumenty, których byś szukał, i jedną rzecz do sprawdzenia.", "ESCRIBE el plan de tu pequeña investigación sobre tu barrio o sobre Huy: tu pregunta, dos documentos que buscarías y una cosa que verificar."),
          ["Ma question est…", "Je chercherais… et…", "Je vérifierais…"], "Ma question est…",
          [L("Pense à une carte, à un chiffre, à une photo. Qui l'a fait ? Quand ?", "Подумай про карту, цифру, фотографію. Хто це зробив? Коли?", "Pomyśl o mapie, liczbie, zdjęciu. Kto to zrobił? Kiedy?", "Piensa en un mapa, una cifra, una foto. ¿Quién lo hizo? ¿Cuándo?")]),
        AUTO("CHOISIS : est-ce que tu sais préparer une enquête de géographe ?", "ВИБЕРИ: чи вмієш ти підготувати дослідження географа?", "WYBIERZ: czy umiesz przygotować badanie geografa?", "ELIGE: ¿sabes preparar una investigación de geógrafo?")
      ] }
  );

  P.tests.push(
    { id: "test-g12-legende", titre: L("Mini-test : la légende", "Міні-тест: легенда", "Mini-test: legenda", "Mini-prueba: la leyenda"),
      questions: [
        Q("g12l-legende", L("CHOISIS : le bleu de la carte, qui suit une grande courbe, représente…", "ВИБЕРИ: синій колір на карті, що йде довгою кривою, позначає…", "WYBIERZ: niebieski na mapie, biegnący długim zakrętem, oznacza…", "ELIGE: el azul del mapa, que sigue una gran curva, representa…"),
          [o("l'eau", "воду", "wodę", "el agua", true), o("les bois", "ліс", "las", "el bosque"), o("les champs", "поля", "pola", "los campos")],
          L("Une grande courbe bleue, c'est la Meuse.", "Велика синя крива — це Маас.", "Duży niebieski zakręt to Moza.", "Una gran curva azul es el Mosa."), DOC.myst),
        Q("g12l-legende", L("CHOISIS : à quoi sert une légende ?", "ВИБЕРИ: для чого потрібна легенда?", "WYBIERZ: do czego służy legenda?", "ELIGE: ¿para qué sirve una leyenda?"),
          [o("À expliquer les couleurs et les signes", "Щоб пояснити кольори й знаки", "Żeby wyjaśnić kolory i znaki", "Para explicar los colores y los signos", true), o("À décorer la carte", "Щоб прикрасити карту", "Żeby ozdobić mapę", "Para decorar el mapa"), o("À donner la date", "Щоб вказати дату", "Żeby podać datę", "Para dar la fecha")],
          L("Sans légende, on ne sait pas ce que représentent les couleurs.", "Без легенди не знаєш, що означають кольори.", "Bez legendy nie wiadomo, co oznaczają kolory.", "Sin leyenda no se sabe qué representan los colores."), DOC.myst),
        Q("g12l-lire", L("CHOISIS : sur cette carte, où est le nord ?", "ВИБЕРИ: де на цій карті північ?", "WYBIERZ: gdzie na tej mapie jest północ?", "ELIGE: ¿dónde está el norte en este mapa?"),
          [o("en haut", "угорі", "u góry", "arriba", true), o("en bas", "унизу", "na dole", "abajo"), o("à gauche", "ліворуч", "po lewej", "a la izquierda")],
          L("La flèche N pointe vers le haut de la carte.", "Стрілка N вказує вгору карти.", "Strzałka N wskazuje górę mapy.", "La flecha N apunta hacia arriba del mapa."), DOC.myst)
      ] },

    { id: "test-g12-explique", titre: L("Mini-test : expliquer", "Міні-тест: пояснювати", "Mini-test: wyjaśniać", "Mini-prueba: explicar"),
      questions: [
        Q("g12e-observer", L("CHOISIS : « Les bois couvrent de grandes zones au sud » est…", "ВИБЕРИ: «Ліс вкриває великі ділянки на півдні» — це…", "WYBIERZ: „Lasy pokrywają duże obszary na południu” to…", "ELIGE: «Los bosques cubren grandes zonas al sur» es…"),
          [o("ce que je vois", "те, що я бачу", "to, co widzę", "lo que veo", true), o("une explication", "пояснення", "wyjaśnienie", "una explicación"), o("une opinion", "думка", "opinia", "una opinión")],
          L("C'est une information lue sur la carte.", "Це інформація, прочитана на карті.", "To informacja odczytana z mapy.", "Es una información leída en el mapa."), DOC.sol),
        Q("g12e-expliquer", L("CHOISIS : quel mot annonce une explication ?", "ВИБЕРИ: яке слово вводить пояснення?", "WYBIERZ: które słowo wprowadza wyjaśnienie?", "ELIGE: ¿qué palabra anuncia una explicación?"),
          [o("parce que", "тому що", "ponieważ", "porque", true), o("voici", "ось", "oto", "aquí está"), o("et puis", "а потім", "a potem", "y luego")],
          L("« Parce que » relie une cause à ce qu'on voit.", "«Тому що» пов'язує причину з тим, що бачимо.", "„Ponieważ” łączy przyczynę z tym, co widzimy.", "«Porque» une una causa con lo que se ve."), DOC.sol),
        Q("g12e-expliquer", L("CHOISIS : construire près d'une rivière est un risque quand…", "ВИБЕРИ: будувати біля річки — ризик, коли…", "WYBIERZ: budowanie blisko rzeki jest ryzykiem, gdy…", "ELIGE: construir cerca de un río es un riesgo cuando…"),
          [o("de fortes pluies font monter l'eau", "сильні дощі піднімають воду", "silne deszcze podnoszą wodę", "las lluvias fuertes hacen subir el agua", true), o("le terrain est plat", "місцевість рівна", "teren jest płaski", "el terreno es llano"), o("la carte a une légende", "карта має легенду", "mapa ma legendę", "el mapa tiene leyenda")],
          L("C'est ce qui s'est passé sur la Vesdre en juillet 2021.", "Так сталося на Везді в липні 2021 року.", "Tak stało się na Vesdre w lipcu 2021 roku.", "Es lo que pasó en el Vesdre en julio de 2021."), DOC.sol)
      ] },

    { id: "test-g12-projet", titre: L("Mini-test : l'enquête", "Міні-тест: дослідження", "Mini-test: badanie", "Mini-prueba: la investigación"),
      questions: [
        Q("g12p-demarche", L("CHOISIS : quelle est la première étape d'une enquête de géographe ?", "ВИБЕРИ: який перший етап дослідження географа?", "WYBIERZ: jaki jest pierwszy etap badania geografa?", "ELIGE: ¿cuál es la primera etapa de una investigación de geógrafo?"),
          [o("poser une question", "поставити питання", "zadać pytanie", "plantear una pregunta", true), o("conclure", "зробити висновок", "wyciągnąć wniosek", "concluir"), o("dessiner la carte", "намалювати карту", "narysować mapę", "dibujar el mapa")],
          L("On commence par la question, puis on cherche des documents.", "Починають із питання, потім шукають документи.", "Zaczyna się od pytania, potem szuka dokumentów.", "Se empieza por la pregunta y luego se buscan documentos."), DOC.plan),
        Q("g12p-source", L("CHOISIS : que regarde-t-on pour vérifier un document ?", "ВИБЕРИ: на що дивляться, щоб перевірити документ?", "WYBIERZ: na co patrzy się, żeby sprawdzić dokument?", "ELIGE: ¿qué se mira para verificar un documento?"),
          [o("l'auteur, la date et la source", "автора, дату й джерело", "autora, datę i źródło", "el autor, la fecha y la fuente", true), o("seulement la couleur", "лише колір", "tylko kolor", "solo el color"), o("seulement la taille", "лише розмір", "tylko rozmiar", "solo el tamaño")],
          L("Ces trois informations montrent si on peut faire confiance au document.", "Ці три відомості показують, чи можна довіряти документу.", "Te trzy informacje pokazują, czy można zaufać dokumentowi.", "Estas tres informaciones muestran si se puede confiar en el documento."), DOC.plan),
        Q("g12p-demarche", L("CHOISIS : une bonne question de géographe commence par…", "ВИБЕРИ: гарне питання географа починається зі слів…", "WYBIERZ: dobre pytanie geografa zaczyna się od…", "ELIGE: una buena pregunta de geógrafo empieza por…"),
          [o("où, pourquoi, comment ou combien", "де, чому, як або скільки", "gdzie, dlaczego, jak lub ile", "dónde, por qué, cómo o cuánto", true), o("oui ou non seulement", "лише так або ні", "tylko tak lub nie", "solo sí o no"), o("une opinion", "думку", "opinię", "una opinión")],
          L("Ces mots mènent à des documents et à des explications.", "Ці слова ведуть до документів і пояснень.", "Te słowa prowadzą do dokumentów i wyjaśnień.", "Estas palabras llevan a documentos y explicaciones."), DOC.plan)
      ] },

    { id: "bilan-geo-geographe", titre: L("Test de fin : je fais le géographe", "Підсумковий тест: я працюю географом", "Test końcowy: pracuję jak geograf", "Prueba final: hago de geógrafo"),
      questions: [
        Q("g12l-legende", L("CHOISIS : sur la carte, le trait gris F relie les quartiers. Il représente…", "ВИБЕРИ: на карті сіра лінія F з'єднує квартали. Вона позначає…", "WYBIERZ: na mapie szara linia F łączy dzielnice. Oznacza…", "ELIGE: en el mapa, la línea gris F une los barrios. Representa…"),
          [o("une route principale", "головну дорогу", "główną drogę", "una carretera principal", true), o("une rivière", "річку", "rzekę", "un río"), o("un bois", "ліс", "las", "un bosque")],
          L("Un trait gris qui relie des quartiers, c'est une route.", "Сіра лінія, що з'єднує квартали, — це дорога.", "Szara linia łącząca dzielnice to droga.", "Una línea gris que une barrios es una carretera."), Object.assign({}, DOC.myst, { n: 1 })),
        Q("g12l-lire", L("CHOISIS : l'échelle dit 500 m ≈ 91 px. Une distance de 182 px vaut environ…", "ВИБЕРИ: масштаб: 500 м ≈ 91 пікс. Відстань 182 пікс дорівнює приблизно…", "WYBIERZ: skala mówi 500 m ≈ 91 px. Odległość 182 px to około…", "ELIGE: la escala dice 500 m ≈ 91 px. Una distancia de 182 px equivale a unos…"),
          [o("1 000 m", "1 000 м", "1 000 m", "1 000 m", true), o("250 m", "250 м", "250 m", "250 m"), o("5 000 m", "5 000 м", "5 000 m", "5 000 m")],
          L("182 px = 2 × 91 px, donc 2 × 500 m.", "182 пікс = 2 × 91 пікс, отже 2 × 500 м.", "182 px = 2 × 91 px, więc 2 × 500 m.", "182 px = 2 × 91 px, por tanto 2 × 500 m."), Object.assign({}, DOC.myst, { n: 1 })),
        Q("g12e-observer", L("CHOISIS : « Il y a beaucoup de maisons près de la Meuse parce que le terrain y est assez plat » contient…", "ВИБЕРИ: «Біля Маасу багато будинків, тому що там досить рівна місцевість» містить…", "WYBIERZ: „Blisko Mozy jest dużo domów, ponieważ teren jest tam dość płaski” zawiera…", "ELIGE: «Hay muchas casas cerca del Mosa porque el terreno allí es bastante llano» contiene…"),
          [o("une observation et une explication", "спостереження й пояснення", "obserwację i wyjaśnienie", "una observación y una explicación", true), o("seulement une observation", "лише спостереження", "tylko obserwację", "solo una observación"), o("seulement une opinion", "лише думку", "tylko opinię", "solo una opinión")],
          L("« Il y a beaucoup de maisons » est ce qu'on voit. « Parce que… » explique.", "«Багато будинків» — це те, що бачимо. «Тому що…» пояснює.", "„Jest dużo domów” to to, co widzimy. „Ponieważ…” wyjaśnia.", "«Hay muchas casas» es lo que se ve. «Porque…» explica."), Object.assign({}, DOC.sol, { n: 2 })),
        Q("g12e-expliquer", L("CHOISIS : quel est un risque de construire près d'une rivière ?", "ВИБЕРИ: який ризик будівництва біля річки?", "WYBIERZ: jakie jest ryzyko budowania blisko rzeki?", "ELIGE: ¿cuál es un riesgo de construir cerca de un río?"),
          [o("une inondation après de fortes pluies", "повінь після сильних дощів", "powódź po silnych deszczach", "una inundación tras lluvias fuertes", true), o("un manque de routes", "брак доріг", "brak dróg", "una falta de carreteras"), o("une carte sans légende", "карта без легенди", "mapa bez legendy", "un mapa sin leyenda")],
          L("En juillet 2021, l'eau de la Vesdre est entrée dans des maisons.", "У липні 2021 року вода з Везде зайшла в будинки.", "W lipcu 2021 roku woda z Vesdre weszła do domów.", "En julio de 2021, el agua del Vesdre entró en casas."), Object.assign({}, DOC.sol, { n: 2 })),
        Q("g12p-demarche", L("CHOISIS : quel est le bon ordre pour une enquête de géographe ?", "ВИБЕРИ: який правильний порядок дослідження географа?", "WYBIERZ: jaka jest właściwa kolejność badania geografa?", "ELIGE: ¿cuál es el orden correcto de una investigación de geógrafo?"),
          [o("question, documents, vérification, légende et échelle, conclusion", "питання, документи, перевірка, легенда й масштаб, висновок", "pytanie, dokumenty, sprawdzenie, legenda i skala, wniosek", "pregunta, documentos, verificación, leyenda y escala, conclusión", true), o("conclusion, question, documents", "висновок, питання, документи", "wniosek, pytanie, dokumenty", "conclusión, pregunta, documentos"), o("documents, conclusion, question", "документи, висновок, питання", "dokumenty, wniosek, pytanie", "documentos, conclusión, pregunta")],
          L("On ne conclut qu'à la fin, après avoir vérifié.", "Висновок роблять наприкінці, після перевірки.", "Wniosek wyciąga się na końcu, po sprawdzeniu.", "Se concluye al final, tras verificar."), Object.assign({}, DOC.plan, { n: 3 })),
        Q("g12p-source", L("CHOISIS : un chiffre trouvé dans un message partagé, sans source, est…", "ВИБЕРИ: цифра з пересланого повідомлення без джерела…", "WYBIERZ: liczba z udostępnionej wiadomości, bez źródła, jest…", "ELIGE: una cifra de un mensaje compartido, sin fuente, es…"),
          [o("à vérifier avant de l'utiliser", "її треба перевірити перед використанням", "do sprawdzenia przed użyciem", "por verificar antes de usarla", true), o("toujours exact", "завжди правильна", "zawsze prawidłowa", "siempre exacta"), o("sans importance", "не має значення", "bez znaczenia", "sin importancia")],
          L("Sans source, on ne sait pas d'où vient le chiffre.", "Без джерела невідомо, звідки взялася цифра.", "Bez źródła nie wiadomo, skąd pochodzi liczba.", "Sin fuente, no se sabe de dónde viene la cifra."), Object.assign({}, DOC.plan, { n: 3 }))
      ] }
  );
})();
