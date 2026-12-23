/* Géographie, module 5 : l'agriculture change (3 séquences + test de fin).
   Référentiel FHGES, géographie S1 : lire et annoter ; activités humaines, espaces ruraux.
   Point de départ : l'année agricole 2026 en Wallonie (pommes de terre à 0 € la tonne, sécheresse) et la tomate en hiver. rn = null tant que pas relu. */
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

  const TOMATE = "img/geo/tableau-tomate.svg", FERMES = "img/geo/graphique-fermes-wallonie.svg", CHAMPS = "img/geo/carte-huy-hesbaye-champs.svg",
    TERRES = "img/geo/graphique-terres-wallonie.svg", FRISE = "img/geo/frise-agricole-2026.svg";

  /* Vérifié le 7 décembre 2026. Sources : SPW, État de l'environnement wallon (AGRI 1) : 29 178 fermes (1990) → 12 423 (2023), −57,4 % ; surface moyenne 25,8 → 59,1 ha.
     SAU 2024 (SPW, État de l'agriculture wallonne, d'après Statbel) : prairies permanentes 41,7 %, céréales 22,9 %, cultures fourragères 14,1 %, cultures industrielles 9,5 %, pommes de terre 6,2 %, horticulture comestible 2,6 %, autres 2,9 %.
     Tomate : Test-Achats (fiche tomate : surtout cultivée sous serre ; hors saison, serres chauffées ou frigos = énergie en plus) ; La Libre, 15/05/2022 (tomates consommées en Belgique surtout produites chez nous ; exportations > 261 500 t en 2020, Eurostat) ;
     RetailDetail 2022 (gaz cher : pas de tomates belges d'hiver chez Delhaize). Frise 2026 : RTBF 15/04 (pommes de terre à 0 €/t, prix Belgapom depuis le 3 avril : DH 08/04) ; L'Avenir 02/08 (vergers de Hannut) ; RTBF 15/09 (pommes) ; RTBF 13/10 (betteraves).
     Carte : OpenStreetMap (ODbL), parcelles landuse. Hesbaye = région limoneuse au nord de la Meuse ; Condroz au sud (SPW). rn = null tant que pas relu. */
  const DOC = {
    tomate: { n: 1, src: TOMATE,
      legende: L("Tableau : comment obtenir une tomate en été, et en hiver (serre chauffée ou frigo), avec l'énergie ajoutée.", "Таблиця: як отримати помідор улітку та взимку (опалювана теплиця або холодильник) і яка додаткова енергія потрібна.", "Tabela: jak uzyskać pomidora latem i zimą (ogrzewana szklarnia lub lodówka) i ile dodatkowej energii potrzeba.", "Tabla: cómo obtener un tomate en verano y en invierno (invernadero calefactado o nevera), con la energía añadida."),
      credit: "Réalisé par T.Marlair d'après Test-Achats (fiche « Tomate », fruits et légumes de saison)" },
    fermes: { n: 1, src: FERMES,
      legende: L("Deux graphiques : le nombre de fermes en Wallonie et la surface moyenne d'une ferme, en 1990 et en 2023.", "Два графіки: кількість ферм у Валлонії та середня площа ферми у 1990 і 2023 роках.", "Dwa wykresy: liczba gospodarstw w Walonii i średnia powierzchnia gospodarstwa w 1990 i 2023 roku.", "Dos gráficos: el número de granjas en Valonia y la superficie media de una granja, en 1990 y en 2023."),
      credit: "Réalisé par T.Marlair. Données : SPW (État de l'environnement wallon) ; Statbel" },
    champs: { n: 1, src: CHAMPS,
      legende: L("Carte des champs, des prairies et des bois autour de Huy : la Hesbaye au nord de la Meuse, le Condroz au sud.", "Карта полів, лук і лісів навколо Юї: Хесбе на північ від Маасу, Кондро на південь.", "Mapa pól, łąk i lasów wokół Huy: Hesbaye na północ od Mozy, Condroz na południe.", "Mapa de los campos, prados y bosques alrededor de Huy: la Hesbaya al norte del Mosa, el Condroz al sur."),
      credit: "Réalisé par T.Marlair. Données : OpenStreetMap (© contributeurs OpenStreetMap, licence ODbL)" },
    terres: { n: 2, src: TERRES,
      legende: L("Graphique : à quoi sert la terre agricole en Wallonie (prairies, céréales, pommes de terre…), en pourcentage, en 2024.", "Графік: для чого використовують сільськогосподарські землі у Валлонії (луки, зернові, картопля…), у відсотках, 2024.", "Wykres: do czego służy ziemia rolna w Walonii (łąki, zboża, ziemniaki…), w procentach, 2024.", "Gráfico: para qué sirve la tierra agrícola en Valonia (prados, cereales, patatas…), en porcentaje, 2024."),
      credit: "Réalisé par T.Marlair. Données : SPW (État de l'agriculture wallonne), d'après Statbel (2024)" },
    frise: { n: 3, src: FRISE,
      legende: L("Frise : quatre moments de l'année agricole 2026 en Wallonie, d'avril à octobre.", "Стрічка часу: чотири моменти сільськогосподарського 2026 року у Валлонії, з квітня до жовтня.", "Oś czasu: cztery momenty roku rolniczego 2026 w Walonii, od kwietnia do października.", "Línea del tiempo: cuatro momentos del año agrícola 2026 en Valonia, de abril a octubre."),
      credit: "Réalisé par T.Marlair. Sources : RTBF (15 avril, 15 septembre, 13 octobre 2026) ; L'Avenir (2 août 2026)" }
  };

  /* ---------- Chapitre (après le module 4) ---------- */
  const chapitre = { id: "geo-agri", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("5. L'agriculture change", "5. Сільське господарство змінюється", "5. Rolnictwo się zmienia", "5. La agricultura cambia"),
    dejaVu: [L("Tu sais lire une carte, un graphique et comparer. Ici, tu regardes ce que l'on cultive, pourquoi il y a moins de fermes, et ce qui s'est passé en 2026.", "Ти вмієш читати карту, графік і порівнювати. Тут ти дивишся, що вирощують, чому ферм стає менше і що сталося у 2026 році.", "Umiesz czytać mapę, wykres i porównywać. Tu patrzysz, co się uprawia, dlaczego jest mniej gospodarstw i co się stało w 2026 roku.", "Sabes leer un mapa, un gráfico y comparar. Aquí miras qué se cultiva, por qué hay menos granjas y qué pasó en 2026.")],
    sequences: ["gag-saison", "gag-fermes", "gag-hesbaye"], bilan: "bilan-geo-agri" };
  P.chapitres.splice(P.chapitres.findIndex(c => c.id === "geo-foret") + 1, 0, chapitre);

  P.sequences.push(
    { id: "gag-saison",
      titre: L("Une tomate en décembre : comment est-ce possible ?", "Помідор у грудні: як це можливо?", "Pomidor w grudniu: jak to możliwe?", "Un tomate en diciembre: ¿cómo es posible?"),
      objectif: L("Je relie un produit de mon assiette à la saison et à l'énergie.", "Я пов'язую продукт зі своєї тарілки з порою року та енергією.", "Łączę produkt z mojego talerza z porą roku i energią.", "Relaciono un producto de mi plato con la estación y la energía."),
      criteres: [
        crit("gag-saison", "Je relie un produit à la saison où il pousse.", "Я пов'язую продукт із порою року, коли він росте.", "Łączę produkt z porą roku, w której rośnie.", "Relaciono un producto con la estación en que crece."),
        crit("gag-energie", "Je dis quand il faut de l'énergie en plus.", "Я кажу, коли потрібна додаткова енергія.", "Mówię, kiedy potrzeba dodatkowej energii.", "Digo cuándo hace falta más energía.")
      ],
      etapes: [
        { type: "ressource", titre: L("La tomate", "Помідор", "Pomidor", "El tomate"),
          contenu: { textes: [
            L("En décembre, tu trouves des tomates au magasin. Pourtant, la tomate aime le soleil et la chaleur. En Belgique, elle est surtout cultivée sous serre. (Source : Test-Achats.)", "У грудні ти знаходиш помідори в магазині. Але помідор любить сонце й тепло. У Бельгії його вирощують переважно в теплицях. (Джерело: Test-Achats.)", "W grudniu w sklepie są pomidory. A pomidor lubi słońce i ciepło. W Belgii uprawia się go głównie w szklarniach. (Źródło: Test-Achats.)", "En diciembre hay tomates en la tienda. Sin embargo, al tomate le gustan el sol y el calor. En Bélgica se cultiva sobre todo en invernadero. (Fuente: Test-Achats.)"),
            L("Hors saison, les tomates poussent dans des serres chauffées, ou on les garde dans des frigos pour qu'elles durent plus longtemps. Cela demande de l'énergie en plus. (Source : Test-Achats.)", "Не в сезон помідори ростуть в опалюваних теплицях або їх зберігають у холодильниках, щоб вони довше трималися. Для цього потрібно більше енергії. (Джерело: Test-Achats.)", "Poza sezonem pomidory rosną w ogrzewanych szklarniach albo trzyma się je w lodówkach, żeby dłużej wytrzymały. To wymaga dodatkowej energii. (Źródło: Test-Achats.)", "Fuera de temporada, los tomates crecen en invernaderos calefactados o se guardan en neveras para que duren más. Eso necesita energía extra. (Fuente: Test-Achats.)"),
            L("Beaucoup de tomates vendues en Belgique sont produites chez nous : en 2020, la Belgique en a même exporté plus de 260 000 tonnes. (Source : La Libre, d'après Eurostat.)", "Багато помідорів, що продаються в Бельгії, вирощені в нас: у 2020 році Бельгія навіть експортувала понад 260 000 тонн. (Джерело: La Libre, за даними Eurostat.)", "Wiele pomidorów sprzedawanych w Belgii jest wyprodukowanych u nas: w 2020 roku Belgia wyeksportowała ich nawet ponad 260 000 ton. (Źródło: La Libre, na podstawie Eurostatu.)", "Muchos tomates que se venden en Bélgica se producen aquí: en 2020 Bélgica exportó incluso más de 260 000 toneladas. (Fuente: La Libre, según Eurostat.)"),
            L("En 2022, le gaz était très cher. Des producteurs ont arrêté de chauffer l'hiver, et les magasins ont acheté des tomates plus au sud. (Source : RetailDetail, 2022.)", "У 2022 році газ був дуже дорогий. Виробники перестали опалювати взимку, і магазини купували помідори далі на південь. (Джерело: RetailDetail, 2022.)", "W 2022 roku gaz był bardzo drogi. Producenci przestali ogrzewać zimą, a sklepy kupowały pomidory bardziej na południu. (Źródło: RetailDetail, 2022.)", "En 2022 el gas era muy caro. Algunos productores dejaron de calentar en invierno y las tiendas compraron tomates más al sur. (Fuente: RetailDetail, 2022.)")
          ], docs: [DOC.tomate] } },
        { type: "activite", activite: "gag-act-saison" },
        { type: "minitest", test: "test-gag-saison" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("La tomate aime le soleil et la chaleur. En Belgique, elle pousse surtout sous serre.", "Помідор любить сонце й тепло. У Бельгії він росте переважно в теплицях.", "Pomidor lubi słońce i ciepło. W Belgii rośnie głównie w szklarniach.", "Al tomate le gustan el sol y el calor. En Bélgica crece sobre todo en invernadero."),
          L("Une tomate en hiver demande de l'énergie en plus : chauffage, lumière ou frigo.", "Помідор узимку потребує додаткової енергії: опалення, світла чи холодильника.", "Pomidor zimą wymaga dodatkowej energii: ogrzewania, światła albo lodówki.", "Un tomate en invierno necesita energía extra: calefacción, luz o nevera."),
          L("Quand l'énergie coûte très cher, certains producteurs arrêtent de produire en hiver.", "Коли енергія дуже дорога, деякі виробники припиняють виробництво взимку.", "Gdy energia jest bardzo droga, niektórzy producenci przestają produkować zimą.", "Cuando la energía es muy cara, algunos productores dejan de producir en invierno.")
        ] } }
      ] },

    { id: "gag-fermes",
      titre: L("Pourquoi y a-t-il de moins en moins de fermes ?", "Чому ферм стає дедалі менше?", "Dlaczego jest coraz mniej gospodarstw?", "¿Por qué hay cada vez menos granjas?"),
      objectif: L("Je lis un graphique et j'explique un changement.", "Я читаю графік і пояснюю зміну.", "Odczytuję wykres i wyjaśniam zmianę.", "Leo un gráfico y explico un cambio."),
      criteres: [
        crit("gag-graphique", "Je lis un graphique et je donne une valeur.", "Я читаю графік і називаю значення.", "Odczytuję wykres i podaję wartość.", "Leo un gráfico y doy un valor."),
        crit("gag-explique", "J'explique un changement avec une cause.", "Я пояснюю зміну, називаючи причину.", "Wyjaśniam zmianę, podając przyczynę.", "Explico un cambio con una causa.")
      ],
      etapes: [
        { type: "ressource", titre: L("Les fermes de Wallonie", "Ферми Валлонії", "Gospodarstwa w Walonii", "Las granjas de Valonia"),
          contenu: { textes: [
            L("En 1990, la Wallonie comptait 29 178 fermes. En 2023, il en reste 12 423 : c'est 57 % de moins. (Source : SPW, État de l'environnement wallon.)", "У 1990 році у Валлонії було 29 178 ферм. У 2023 році залишилося 12 423: це на 57 % менше. (Джерело: SPW, Стан довкілля Валлонії.)", "W 1990 roku w Walonii było 29 178 gospodarstw. W 2023 roku zostało 12 423: to o 57 % mniej. (Źródło: SPW, Stan środowiska Walonii.)", "En 1990 Valonia tenía 29 178 granjas. En 2023 quedan 12 423: un 57 % menos. (Fuente: SPW, Estado del medio ambiente valón.)"),
            L("Mais les fermes qui restent sont plus grandes. La surface moyenne est passée de 25,8 à 59,1 hectares. Un hectare, c'est un carré de 100 mètres de côté. (Source : SPW.)", "Але ферми, що залишилися, більші. Середня площа збільшилася з 25,8 до 59,1 гектара. Гектар — це квадрат зі стороною 100 метрів. (Джерело: SPW.)", "Ale gospodarstwa, które zostały, są większe. Średnia powierzchnia wzrosła z 25,8 do 59,1 hektara. Hektar to kwadrat o boku 100 metrów. (Źródło: SPW.)", "Pero las granjas que quedan son más grandes. La superficie media pasó de 25,8 a 59,1 hectáreas. Una hectárea es un cuadrado de 100 metros de lado. (Fuente: SPW.)"),
            L("Quand une ferme disparaît, ses terres sont souvent reprises par d'autres fermes. Parmi les causes : les crises, les prix qui changent beaucoup, la difficulté de trouver des terres et la charge de travail. (Source : SPW, État de l'agriculture wallonne.)", "Коли ферма зникає, її землі часто беруть інші ферми. Серед причин: кризи, ціни, що сильно змінюються, труднощі зі знаходженням землі та велике навантаження. (Джерело: SPW, Стан сільського господарства Валлонії.)", "Gdy gospodarstwo znika, jego ziemię często przejmują inne gospodarstwa. Wśród przyczyn: kryzysy, mocno zmieniające się ceny, trudność ze znalezieniem ziemi i duże obciążenie pracą. (Źródło: SPW, Stan rolnictwa Walonii.)", "Cuando una granja desaparece, otras granjas suelen quedarse con sus tierras. Entre las causas: las crisis, los precios que cambian mucho, la dificultad para encontrar tierras y la carga de trabajo. (Fuente: SPW, Estado de la agricultura valona.)")
          ], docs: [DOC.fermes] } },
        { type: "activite", activite: "gag-act-fermes" },
        { type: "minitest", test: "test-gag-fermes" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("En Wallonie, il y a 57 % de fermes en moins qu'en 1990 : 29 178 fermes en 1990, 12 423 en 2023.", "У Валлонії ферм на 57 % менше, ніж у 1990 році: 29 178 ферм у 1990, 12 423 у 2023.", "W Walonii jest o 57 % mniej gospodarstw niż w 1990 roku: 29 178 w 1990, 12 423 w 2023.", "En Valonia hay un 57 % menos de granjas que en 1990: 29 178 en 1990, 12 423 en 2023."),
          L("Les fermes qui restent sont plus grandes : 25,8 hectares en 1990, 59,1 hectares en 2023.", "Ферми, що залишилися, більші: 25,8 гектара у 1990, 59,1 гектара у 2023.", "Gospodarstwa, które zostały, są większe: 25,8 hektara w 1990, 59,1 hektara w 2023.", "Las granjas que quedan son más grandes: 25,8 hectáreas en 1990, 59,1 hectáreas en 2023."),
          L("Quand une ferme disparaît, ses terres sont souvent reprises par d'autres fermes.", "Коли ферма зникає, її землі часто беруть інші ферми.", "Gdy gospodarstwo znika, jego ziemię często przejmują inne.", "Cuando una granja desaparece, otras suelen quedarse con sus tierras.")
        ] } }
      ] },

    { id: "gag-hesbaye",
      titre: L("Que cultive-t-on autour de Huy, et que s'est-il passé en 2026 ?", "Що вирощують навколо Юї і що сталося у 2026 році?", "Co uprawia się wokół Huy i co się stało w 2026 roku?", "¿Qué se cultiva alrededor de Huy y qué pasó en 2026?"),
      objectif: L("Je lis une carte et une frise pour comprendre une année agricole.", "Я читаю карту й стрічку часу, щоб зрозуміти сільськогосподарський рік.", "Czytam mapę i oś czasu, żeby zrozumieć rok rolniczy.", "Leo un mapa y una línea del tiempo para entender un año agrícola."),
      criteres: [
        crit("gag-carte", "Je lis une carte et je distingue les champs, les prairies et les bois.", "Я читаю карту й розрізняю поля, луки та ліси.", "Czytam mapę i odróżniam pola, łąki i lasy.", "Leo un mapa y distingo campos, prados y bosques."),
        crit("gag-frise", "Je lis une frise et je dis ce qui s'est passé et pourquoi.", "Я читаю стрічку часу й кажу, що сталося і чому.", "Czytam oś czasu i mówię, co się stało i dlaczego.", "Leo una línea del tiempo y digo qué pasó y por qué.")
      ],
      etapes: [
        { type: "ressource", titre: L("La Hesbaye, le Condroz et 2026", "Хесбе, Кондро і 2026 рік", "Hesbaye, Condroz i rok 2026", "La Hesbaya, el Condroz y 2026"),
          contenu: { textes: [
            L("Autour de Huy, la Meuse sépare deux régions agricoles : la Hesbaye au nord, le Condroz au sud. Sur la carte, les champs sont en jaune, les prairies en vert clair et les bois en vert foncé.", "Навколо Юї Маас розділяє два сільськогосподарські регіони: Хесбе на півночі, Кондро на півдні. На карті поля жовті, луки світло-зелені, ліси темно-зелені.", "Wokół Huy Moza oddziela dwa regiony rolnicze: Hesbaye na północy i Condroz na południu. Na mapie pola są żółte, łąki jasnozielone, a lasy ciemnozielone.", "Alrededor de Huy, el Mosa separa dos regiones agrícolas: la Hesbaya al norte y el Condroz al sur. En el mapa, los campos son amarillos, los prados verde claro y los bosques verde oscuro."),
            L("La Hesbaye est surtout plantée de céréales, de betteraves et de pommes de terre. Dans le Condroz, il y a beaucoup de prairies, avec des cultures et des bois. (Source : SPW, État de l'environnement wallon.)", "Хесбе засаджене переважно зерновими, буряком і картоплею. У Кондро багато лук, а також поля й ліси. (Джерело: SPW, Стан довкілля Валлонії.)", "Hesbaye jest obsadzona głównie zbożami, burakami i ziemniakami. W Condroz jest dużo łąk, a także uprawy i lasy. (Źródło: SPW, Stan środowiska Walonii.)", "La Hesbaya se cultiva sobre todo con cereales, remolachas y patatas. En el Condroz hay muchos prados, con cultivos y bosques. (Fuente: SPW, Estado del medio ambiente valón.)"),
            L("En Wallonie, les prairies occupent le plus de place : 41,7 % de la terre agricole. Les céréales suivent avec 22,9 %. (Source : SPW, d'après Statbel, 2024.)", "У Валлонії найбільше місця займають луки: 41,7 % сільськогосподарської землі. Далі йдуть зернові — 22,9 %. (Джерело: SPW за даними Statbel, 2024.)", "W Walonii najwięcej miejsca zajmują łąki: 41,7 % ziemi rolnej. Potem są zboża z 22,9 %. (Źródło: SPW, na podstawie Statbel, 2024.)", "En Valonia los prados ocupan más sitio: el 41,7 % de la tierra agrícola. Siguen los cereales con el 22,9 %. (Fuente: SPW, según Statbel, 2024.)"),
            L("L'année 2026 a été difficile. Au printemps, les pommes de terre se vendaient à 0 € la tonne sur le marché libre, à cause d'un surplus. En été, la sécheresse a touché les vergers, puis les pommes et les betteraves. La frise montre quatre moments. (Sources : RTBF, L'Avenir.)", "2026 рік був важким. Навесні картопля продавалася по 0 € за тонну на вільному ринку через надлишок. Влітку посуха вдарила по садах, потім по яблуках і буряку. Стрічка часу показує чотири моменти. (Джерела: RTBF, L'Avenir.)", "Rok 2026 był trudny. Wiosną ziemniaki sprzedawano po 0 € za tonę na wolnym rynku z powodu nadwyżki. Latem susza dotknęła sady, potem jabłka i buraki. Oś czasu pokazuje cztery momenty. (Źródła: RTBF, L'Avenir.)", "El año 2026 fue difícil. En primavera las patatas se vendían a 0 € la tonelada en el mercado libre por un excedente. En verano la sequía golpeó los huertos, luego las manzanas y las remolachas. La línea del tiempo muestra cuatro momentos. (Fuentes: RTBF, L'Avenir.)")
          ], docs: [DOC.champs, DOC.terres, DOC.frise] } },
        { type: "activite", activite: "gag-act-hesbaye" },
        { type: "minitest", test: "test-gag-hesbaye" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Autour de Huy, la Meuse sépare la Hesbaye (surtout des champs) et le Condroz (prairies, champs et bois).", "Навколо Юї Маас розділяє Хесбе (переважно поля) і Кондро (луки, поля й ліси).", "Wokół Huy Moza oddziela Hesbaye (głównie pola) i Condroz (łąki, pola i lasy).", "Alrededor de Huy, el Mosa separa la Hesbaya (sobre todo campos) y el Condroz (prados, campos y bosques)."),
          L("En Wallonie, les prairies sont la première occupation de la terre agricole (41,7 %).", "У Валлонії луки — головне використання сільськогосподарської землі (41,7 %).", "W Walonii łąki to główne użytkowanie ziemi rolnej (41,7 %).", "En Valonia, los prados son el primer uso de la tierra agrícola (41,7 %)."),
          L("En 2026, des prix très bas au printemps puis la sécheresse en été ont rendu l'année difficile pour les agriculteurs.", "У 2026 році дуже низькі ціни навесні, а потім посуха влітку зробили рік важким для фермерів.", "W 2026 roku bardzo niskie ceny wiosną, a potem susza latem sprawiły, że rok był trudny dla rolników.", "En 2026, los precios muy bajos en primavera y luego la sequía en verano hicieron difícil el año para los agricultores.")
        ] } }
      ] }
  );

  const TOM_IMG = IMG(TOMATE, "Réalisé par T.Marlair d'après Test-Achats.", "Виконав T.Marlair за даними Test-Achats.", "Wykonał T.Marlair na podstawie Test-Achats.", "Hecho por T.Marlair según Test-Achats.");
  const FER_IMG = IMG(FERMES, "Réalisé par T.Marlair. Données : SPW ; Statbel.", "Виконав T.Marlair. Дані: SPW; Statbel.", "Wykonał T.Marlair. Dane: SPW; Statbel.", "Hecho por T.Marlair. Datos: SPW; Statbel.");
  const TER_IMG = IMG(TERRES, "Réalisé par T.Marlair. Données : SPW ; Statbel (2024).", "Виконав T.Marlair. Дані: SPW; Statbel (2024).", "Wykonał T.Marlair. Dane: SPW; Statbel (2024).", "Hecho por T.Marlair. Datos: SPW; Statbel (2024).");
  const FRI_IMG = IMG(FRISE, "Réalisé par T.Marlair. Sources : RTBF ; L'Avenir (2026).", "Виконав T.Marlair. Джерела: RTBF; L'Avenir (2026).", "Wykonał T.Marlair. Źródła: RTBF; L'Avenir (2026).", "Hecho por T.Marlair. Fuentes: RTBF; L'Avenir (2026).");
  const PTS_F = () => [pt("f90", 14.4, 28.7), pt("f23", 35.6, 60.5), pt("s90", 62.2, 60.2), pt("s23", 83.3, 29.7)];
  const PTS_C = () => [pt("huy", 47.8, 84.1), pt("war", 51.4, 12.0), pt("han", 12.8, 21.8)];
  const PTS_C2 = () => [pt("champ", 22.2, 48.4), pt("bois", 41.3, 68.9), pt("meuse", 76.9, 63.9)];
  const PTS_FR = () => [pt("avr", 13.8, 56.8), pt("aou", 61.8, 56.8), pt("sep", 80.4, 56.8), pt("oct", 93.1, 56.8)];
  const BRAVO = L("Bravo !", "Молодець!", "Brawo!", "¡Bien!");

  D.activites.push(
    { id: "gag-act-saison", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je suis la tomate", "Я слідкую за помідором", "Śledzę pomidora", "Sigo al tomate"),
      objectif: L("Je relie une tomate à la saison et à l'énergie.", "Я пов'язую помідор із порою року та енергією.", "Łączę pomidora z porą roku i energią.", "Relaciono un tomate con la estación y la energía."),
      etapes: [
        CHOIX(L("D'après le tableau, qu'ajoute-t-on à une serre pour cultiver des tomates en hiver ?", "За таблицею, що додають до теплиці, щоб вирощувати помідори взимку?", "Według tabeli, co dodaje się do szklarni, żeby uprawiać pomidory zimą?", "Según la tabla, ¿qué se añade a un invernadero para cultivar tomates en invierno?"),
          [opt("c", "du chauffage et de la lumière", "опалення й світло", "ogrzewanie i światło", "calefacción y luz", true), opt("n", "de la neige", "сніг", "śnieg", "nieve"), opt("r", "rien du tout", "нічого", "nic", "nada")],
          L("Oui : il faut de l'énergie en plus.", "Так: потрібна додаткова енергія.", "Tak: potrzebna jest dodatkowa energia.", "Sí: hace falta energía extra."),
          L("Pas encore. Regarde la ligne « En hiver, serre chauffée ».", "Ще ні. Подивись на рядок «Взимку, опалювана теплиця».", "Jeszcze nie. Spójrz na wiersz „Zimą, ogrzewana szklarnia”.", "Todavía no. Mira la fila «En invierno, invernadero calefactado»."),
          [L("La colonne « Comment ? » donne la réponse.", "Відповідь дає стовпчик «Як?».", "Odpowiedź daje kolumna „Jak?”.", "La columna «¿Cómo?» da la respuesta.")], TOM_IMG),
        CLASSER(L("CLASSE : est-ce que cette tomate demande peu d'énergie en plus, ou de l'énergie en plus ?", "РОЗПОДІЛИ: цей помідор потребує мало додаткової енергії чи додаткову енергію?", "PRZYPORZĄDKUJ: czy ten pomidor wymaga mało dodatkowej energii, czy dodatkowej energii?", "CLASIFICA: ¿este tomate necesita poca energía extra o energía extra?"),
          [bac("p", "Presque pas d'énergie en plus", "Майже без додаткової енергії", "Prawie bez dodatkowej energii", "Casi sin energía extra"), bac("e", "De l'énergie en plus", "Додаткова енергія", "Dodatkowa energia", "Energía extra")],
          [el("a", "une tomate cultivée en été avec le soleil", "помідор, вирощений улітку на сонці", "pomidor uprawiany latem na słońcu", "un tomate cultivado en verano con el sol", "p"), el("b", "une tomate cultivée en janvier dans une serre chauffée", "помідор, вирощений у січні в опалюваній теплиці", "pomidor uprawiany w styczniu w ogrzewanej szklarni", "un tomate cultivado en enero en un invernadero calefactado", "e"),
           el("c", "une tomate gardée au frigo en hiver", "помідор, що зберігається в холодильнику взимку", "pomidor trzymany zimą w lodówce", "un tomate guardado en la nevera en invierno", "e"), el("d", "une tomate mangée en août, cultivée sous serre en été", "помідор, з'їдений у серпні, вирощений улітку в теплиці", "pomidor zjedzony w sierpniu, uprawiany latem w szklarni", "un tomate comido en agosto, cultivado en invernadero en verano", "p"),
           el("f", "une tomate cultivée en hiver sous des lampes", "помідор, вирощений узимку під лампами", "pomidor uprawiany zimą pod lampami", "un tomate cultivado en invierno bajo lámparas", "e")],
          BRAVO,
          L("Pas encore. Demande-toi : y a-t-il du chauffage, de la lumière ou du froid ajoutés ?", "Ще ні. Запитай себе: чи додано опалення, світло або холод?", "Jeszcze nie. Zapytaj siebie: czy dodano ogrzewanie, światło albo chłód?", "Todavía no. Pregúntate: ¿se añade calefacción, luz o frío?"),
          [L("Le tableau du dossier te montre les trois cas.", "Таблиця в матеріалах показує три випадки.", "Tabela w materiałach pokazuje trzy przypadki.", "La tabla del dossier muestra los tres casos.")]),
        CHOIX(L("En 2022, le gaz était très cher. Que se passe-t-il pour les tomates d'hiver ?", "У 2022 році газ був дуже дорогий. Що відбувається з зимовими помідорами?", "W 2022 roku gaz był bardzo drogi. Co dzieje się z zimowymi pomidorami?", "En 2022 el gas era muy caro. ¿Qué pasa con los tomates de invierno?"),
          [opt("a", "des producteurs arrêtent de chauffer l'hiver", "виробники припиняють опалювати взимку", "producenci przestają ogrzewać zimą", "algunos productores dejan de calentar en invierno", true), opt("m", "les tomates deviennent gratuites", "помідори стають безкоштовними", "pomidory stają się darmowe", "los tomates se vuelven gratis"), opt("n", "il y a plus de tomates belges en hiver", "взимку більше бельгійських помідорів", "zimą jest więcej belgijskich pomidorów", "hay más tomates belgas en invierno")],
          L("Oui : le chauffage coûte trop cher.", "Так: опалення надто дороге.", "Tak: ogrzewanie jest zbyt drogie.", "Sí: la calefacción es demasiado cara."),
          L("Pas encore. Relis le dernier texte du dossier.", "Ще ні. Перечитай останній текст матеріалів.", "Jeszcze nie. Przeczytaj ostatni tekst akt.", "Todavía no. Vuelve a leer el último texto del dossier."),
          [L("Cherche le mot « gaz » dans le texte.", "Знайди в тексті слово «газ».", "Znajdź w tekście słowo „gaz”.", "Busca la palabra «gas» en el texto.")]),
        ECRIRE(L("RECHERCHE : regarde un fruit ou un légume (à la maison ou au magasin). ÉCRIS son nom, d'où il vient (regarde l'étiquette) et si c'est la saison.", "ПОШУК: подивись на фрукт чи овоч (вдома або в магазині). НАПИШИ його назву, звідки він (подивись на етикетку) і чи це його сезон.", "WYSZUKAJ: spójrz na owoc lub warzywo (w domu albo w sklepie). NAPISZ jego nazwę, skąd pochodzi (spójrz na etykietę) i czy to jego sezon.", "BUSCA: mira una fruta o una verdura (en casa o en la tienda). ESCRIBE su nombre, de dónde viene (mira la etiqueta) y si es su temporada."),
          ["Le produit s'appelle", "Il vient de", "C'est / ce n'est pas la saison"], "Le produit s'appelle…",
          [L("L'étiquette indique souvent le pays d'origine.", "На етикетці часто вказана країна походження.", "Na etykiecie często jest kraj pochodzenia.", "La etiqueta suele indicar el país de origen.")]),
        AUTO("CHOISIS : est-ce que tu sais dire quand un produit demande de l'énergie en plus ?", "ВИБЕРИ: чи вмієш ти сказати, коли продукт потребує додаткової енергії?", "WYBIERZ: czy umiesz powiedzieć, kiedy produkt wymaga dodatkowej energii?", "ELIGE: ¿sabes decir cuándo un producto necesita energía extra?")
      ] },

    { id: "gag-act-fermes", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je lis les graphiques des fermes", "Я читаю графіки ферм", "Czytam wykresy gospodarstw", "Leo los gráficos de las granjas"),
      objectif: L("Je lis des chiffres et j'explique un changement.", "Я читаю цифри й пояснюю зміну.", "Odczytuję liczby i wyjaśniam zmianę.", "Leo cifras y explico un cambio."),
      etapes: [
        CARTE(L("TOUCHE le repère posé sur la barre où il y avait le plus de FERMES (premier graphique).", "ТОРКНИСЯ позначки на стовпчику, де було найбільше ФЕРМ (перший графік).", "DOTKNIJ znacznika na słupku, gdzie było najwięcej GOSPODARSTW (pierwszy wykres).", "TOCA la marca puesta en la barra donde había más GRANJAS (primer gráfico)."), FERMES, PTS_F(), "f90",
          L("Oui ! En 1990 : 29 178 fermes.", "Так! У 1990: 29 178 ферм.", "Tak! W 1990: 29 178 gospodarstw.", "¡Sí! En 1990: 29 178 granjas."),
          L("Pas encore. Cherche la barre la plus haute du premier graphique.", "Ще ні. Шукай найвищий стовпчик першого графіка.", "Jeszcze nie. Szukaj najwyższego słupka na pierwszym wykresie.", "Todavía no. Busca la barra más alta del primer gráfico."),
          [L("Le premier graphique est à gauche : il compte les fermes.", "Перший графік ліворуч: він рахує ферми.", "Pierwszy wykres jest po lewej: liczy gospodarstwa.", "El primer gráfico está a la izquierda: cuenta las granjas.")]),
        CARTE(L("TOUCHE le repère posé sur la barre de la SURFACE MOYENNE d'une ferme en 2023 (deuxième graphique).", "ТОРКНИСЯ позначки на стовпчику СЕРЕДНЬОЇ ПЛОЩІ ферми у 2023 році (другий графік).", "DOTKNIJ znacznika na słupku ŚREDNIEJ POWIERZCHNI gospodarstwa w 2023 roku (drugi wykres).", "TOCA la marca puesta en la barra de la SUPERFICIE MEDIA de una granja en 2023 (segundo gráfico)."), FERMES, PTS_F(), "s23",
          L("Oui ! 59,1 hectares en 2023.", "Так! 59,1 гектара у 2023.", "Tak! 59,1 hektara w 2023.", "¡Sí! 59,1 hectáreas en 2023."),
          L("Pas encore. Le deuxième graphique est à droite. Cherche 2023.", "Ще ні. Другий графік праворуч. Шукай 2023.", "Jeszcze nie. Drugi wykres jest po prawej. Szukaj 2023.", "Todavía no. El segundo gráfico está a la derecha. Busca 2023."),
          [L("La barre de 2023 est la plus haute du deuxième graphique.", "Стовпчик 2023 найвищий на другому графіку.", "Słupek 2023 jest najwyższy na drugim wykresie.", "La barra de 2023 es la más alta del segundo gráfico.")]),
        CHOIX(L("Entre 1990 et 2023, le nombre de fermes en Wallonie a…", "Між 1990 і 2023 роками кількість ферм у Валлонії…", "Między 1990 a 2023 rokiem liczba gospodarstw w Walonii…", "Entre 1990 y 2023, el número de granjas en Valonia…"),
          [opt("d", "beaucoup diminué", "сильно зменшилася", "mocno zmalała", "disminuyó mucho", true), opt("a", "beaucoup augmenté", "сильно збільшилася", "mocno wzrosła", "aumentó mucho"), opt("s", "à peu près gardé le même nombre", "майже не змінилася", "prawie się nie zmieniła", "se mantuvo casi igual")],
          L("Oui : de 29 178 à 12 423 fermes.", "Так: від 29 178 до 12 423 ферм.", "Tak: z 29 178 do 12 423 gospodarstw.", "Sí: de 29 178 a 12 423 granjas."),
          L("Pas encore. Compare la hauteur des deux barres.", "Ще ні. Порівняй висоту двох стовпчиків.", "Jeszcze nie. Porównaj wysokość dwóch słupków.", "Todavía no. Compara la altura de las dos barras."),
          [L("Quelle barre est la plus haute : 1990 ou 2023 ?", "Який стовпчик вищий: 1990 чи 2023?", "Który słupek jest wyższy: 1990 czy 2023?", "¿Qué barra es más alta: 1990 o 2023?")], FER_IMG),
        CLASSER(L("CLASSE chaque chiffre : est-ce 1990 ou 2023 ?", "РОЗПОДІЛИ кожну цифру: це 1990 чи 2023?", "PRZYPORZĄDKUJ każdą liczbę: to 1990 czy 2023?", "CLASIFICA cada cifra: ¿es 1990 o 2023?"),
          [bac("a", "1990", "1990", "1990", "1990"), bac("b", "2023", "2023", "2023", "2023")],
          [el("n1", "29 178 fermes", "29 178 ферм", "29 178 gospodarstw", "29 178 granjas", "a"), el("n2", "12 423 fermes", "12 423 ферми", "12 423 gospodarstwa", "12 423 granjas", "b"),
           el("s1", "25,8 hectares en moyenne par ferme", "25,8 гектара в середньому на ферму", "25,8 hektara średnio na gospodarstwo", "25,8 hectáreas de media por granja", "a"), el("s2", "59,1 hectares en moyenne par ferme", "59,1 гектара в середньому на ферму", "59,1 hektara średnio na gospodarstwo", "59,1 hectáreas de media por granja", "b")],
          BRAVO,
          L("Pas encore. En 1990, il y avait plus de fermes, mais elles étaient plus petites.", "Ще ні. У 1990 було більше ферм, але вони були меншими.", "Jeszcze nie. W 1990 było więcej gospodarstw, ale były mniejsze.", "Todavía no. En 1990 había más granjas, pero eran más pequeñas."),
          [L("Regarde les deux graphiques du dossier.", "Подивись на два графіки в матеріалах.", "Spójrz na dwa wykresy w materiałach.", "Mira los dos gráficos del dossier.")]),
        ECRIRE(L("EXPLIQUE : il y a moins de fermes, mais elles sont plus grandes. ÉCRIS pourquoi, avec tes mots.", "ПОЯСНИ: ферм стало менше, але вони більші. НАПИШИ чому, своїми словами.", "WYJAŚNIJ: jest mniej gospodarstw, ale są większe. NAPISZ dlaczego, własnymi słowami.", "EXPLICA: hay menos granjas, pero son más grandes. ESCRIBE por qué, con tus palabras."),
          ["Quand une ferme disparaît,", "Les fermes qui restent"], "Quand une ferme disparaît…",
          [L("Regarde la fin du texte du dossier : que deviennent les terres ?", "Подивись на кінець тексту в матеріалах: що стається із землею?", "Spójrz na koniec tekstu w materiałach: co dzieje się z ziemią?", "Mira el final del texto del dossier: ¿qué pasa con las tierras?")]),
        AUTO("CHOISIS : est-ce que tu sais lire un graphique et expliquer un changement ?", "ВИБЕРИ: чи вмієш ти читати графік і пояснювати зміну?", "WYBIERZ: czy umiesz czytać wykres i wyjaśniać zmianę?", "ELIGE: ¿sabes leer un gráfico y explicar un cambio?")
      ] },

    { id: "gag-act-hesbaye", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je lis la carte et la frise", "Я читаю карту й стрічку часу", "Czytam mapę i oś czasu", "Leo el mapa y la línea del tiempo"),
      objectif: L("Je lis une carte et une frise de l'année 2026.", "Я читаю карту й стрічку часу 2026 року.", "Czytam mapę i oś czasu roku 2026.", "Leo un mapa y una línea del tiempo del año 2026."),
      etapes: [
        CARTE(L("TOUCHE le repère posé sur HUY (point violet).", "ТОРКНИСЯ позначки на ЮЇ (фіолетова крапка).", "DOTKNIJ znacznika na HUY (fioletowa kropka).", "TOCA la marca puesta en HUY (punto morado)."), CHAMPS, PTS_C(), "huy",
          L("Oui ! Huy est au bord de la Meuse.", "Так! Юї розташована на березі Маасу.", "Tak! Huy leży nad Mozą.", "¡Sí! Huy está a orillas del Mosa."),
          L("Pas encore. Huy est écrit à côté d'un point violet, près de la grande rivière.", "Ще ні. Юї написано біля фіолетової крапки, поруч із великою річкою.", "Jeszcze nie. Huy jest napisane obok fioletowej kropki, blisko dużej rzeki.", "Todavía no. Huy está escrito junto a un punto morado, cerca del gran río."),
          [L("Huy est dans la partie basse de la carte.", "Юї в нижній частині карти.", "Huy jest w dolnej części mapy.", "Huy está en la parte baja del mapa.")]),
        CARTE(L("TOUCHE le repère posé sur un CHAMP (en jaune).", "ТОРКНИСЯ позначки на ПОЛІ (жовтим).", "DOTKNIJ znacznika na POLU (na żółto).", "TOCA la marca puesta en un CAMPO (en amarillo)."), CHAMPS, PTS_C2(), "champ",
          L("Oui ! Les champs sont en jaune. Ils sont très nombreux en Hesbaye, au nord.", "Так! Поля жовті. Їх дуже багато в Хесбе, на півночі.", "Tak! Pola są żółte. Jest ich bardzo dużo w Hesbaye, na północy.", "¡Sí! Los campos son amarillos. Hay muchísimos en la Hesbaya, al norte."),
          L("Pas encore. Regarde les couleurs de la légende.", "Ще ні. Подивись на кольори легенди.", "Jeszcze nie. Spójrz na kolory legendy.", "Todavía no. Mira los colores de la leyenda."),
          [L("La légende est en bas à gauche. Les champs sont jaunes.", "Легенда внизу ліворуч. Поля жовті.", "Legenda jest w lewym dolnym rogu. Pola są żółte.", "La leyenda está abajo a la izquierda. Los campos son amarillos.")]),
        CHOIX(L("En Wallonie, quelle utilisation de la terre agricole occupe le plus de place ?", "Яке використання сільськогосподарської землі у Валлонії займає найбільше місця?", "Które użytkowanie ziemi rolnej w Walonii zajmuje najwięcej miejsca?", "En Valonia, ¿qué uso de la tierra agrícola ocupa más sitio?"),
          [opt("p", "les prairies permanentes", "постійні луки", "łąki trwałe", "los prados permanentes", true), opt("c", "les céréales", "зернові", "zboża", "los cereales"), opt("t", "les pommes de terre", "картопля", "ziemniaki", "las patatas")],
          L("Oui : 41,7 %.", "Так: 41,7 %.", "Tak: 41,7 %.", "Sí: 41,7 %."),
          L("Pas encore. Cherche la barre la plus longue.", "Ще ні. Шукай найдовший стовпчик.", "Jeszcze nie. Szukaj najdłuższego słupka.", "Todavía no. Busca la barra más larga."),
          [L("Plus la barre est longue, plus la place est grande.", "Що довший стовпчик, то більше місця.", "Im dłuższy słupek, tym więcej miejsca.", "Cuanto más larga la barra, más sitio.")], TER_IMG),
        CLASSER(L("CLASSE : est-ce la Hesbaye ou le Condroz ?", "РОЗПОДІЛИ: це Хесбе чи Кондро?", "PRZYPORZĄDKUJ: to Hesbaye czy Condroz?", "CLASIFICA: ¿es la Hesbaya o el Condroz?"),
          [bac("h", "Hesbaye", "Хесбе", "Hesbaye", "Hesbaya"), bac("c", "Condroz", "Кондро", "Condroz", "Condroz")],
          [el("a", "au nord de la Meuse", "на північ від Маасу", "na północ od Mozy", "al norte del Mosa", "h"), el("b", "au sud de la Meuse", "на південь від Маасу", "na południe od Mozy", "al sur del Mosa", "c"),
           el("c", "surtout des céréales, des betteraves et des pommes de terre", "переважно зернові, буряк і картопля", "głównie zboża, buraki i ziemniaki", "sobre todo cereales, remolachas y patatas", "h"), el("d", "des prairies, des champs et des bois mélangés", "луки, поля й ліси впереміш", "łąki, pola i lasy wymieszane", "prados, campos y bosques mezclados", "c"),
           el("f", "des vergers de pommes et de poires, par exemple à Hannut", "яблуневі й грушеві сади, наприклад у Hannut", "sady jabłoni i grusz, na przykład w Hannut", "huertos de manzanas y peras, por ejemplo en Hannut", "h")],
          BRAVO,
          L("Pas encore. Regarde la carte : où est la Meuse ? Où est Hannut ?", "Ще ні. Подивись на карту: де Маас? Де Hannut?", "Jeszcze nie. Spójrz na mapę: gdzie jest Moza? Gdzie jest Hannut?", "Todavía no. Mira el mapa: ¿dónde está el Mosa? ¿Dónde está Hannut?"),
          [L("Hannut est en haut à gauche de la carte, donc au nord.", "Hannut угорі ліворуч на карті, тобто на півночі.", "Hannut jest w lewym górnym rogu mapy, czyli na północy.", "Hannut está arriba a la izquierda del mapa, es decir, al norte.")]),
        CARTE(L("TOUCHE le repère posé sur le moment où les agriculteurs ont planté des pommes de terre malgré un prix de 0 € (frise).", "ТОРКНИСЯ позначки на моменті, коли фермери садили картоплю попри ціну 0 € (стрічка часу).", "DOTKNIJ znacznika na momencie, gdy rolnicy sadzili ziemniaki mimo ceny 0 € (oś czasu).", "TOCA la marca puesta en el momento en que los agricultores plantaron patatas a pesar de un precio de 0 € (línea del tiempo)."), FRISE, PTS_FR(), "avr",
          L("Oui ! C'était le 15 avril 2026.", "Так! Це було 15 квітня 2026.", "Tak! To było 15 kwietnia 2026.", "¡Sí! Fue el 15 de abril de 2026."),
          L("Pas encore. Cherche le texte avec les pommes de terre.", "Ще ні. Шукай текст про картоплю.", "Jeszcze nie. Szukaj tekstu o ziemniakach.", "Todavía no. Busca el texto sobre las patatas."),
          [L("Les mois sont écrits sous la ligne. Le premier est avril.", "Місяці написані під лінією. Перший — квітень.", "Miesiące są napisane pod linią. Pierwszy to kwiecień.", "Los meses están escritos bajo la línea. El primero es abril.")]),
        Object.assign(ECRIRE(L("CHOISIS un moment de la frise. ÉCRIS ce qui s'est passé et la cause.", "ОБЕРИ один момент зі стрічки часу. НАПИШИ, що сталося, і причину.", "WYBIERZ jeden moment z osi czasu. NAPISZ, co się stało, i przyczynę.", "ELIGE un momento de la línea del tiempo. ESCRIBE qué pasó y la causa."),
          ["En…", "Il s'est passé que", "C'est à cause de"], "En…",
          [L("Mots utiles : sécheresse, prix, récolte, surplus.", "Корисні слова (французькою): sécheresse, prix, récolte, surplus.", "Przydatne słowa (po francusku): sécheresse, prix, récolte, surplus.", "Palabras útiles (en francés): sécheresse, prix, récolte, surplus.")]), FRI_IMG),
        AUTO("CHOISIS : est-ce que tu sais lire une carte et une frise ?", "ВИБЕРИ: чи вмієш ти читати карту й стрічку часу?", "WYBIERZ: czy umiesz czytać mapę i oś czasu?", "ELIGE: ¿sabes leer un mapa y una línea del tiempo?")
      ] }
  );

  P.tests.push(
    { id: "test-gag-saison", titre: L("Mini-test : la tomate", "Міні-тест: помідор", "Mini-test: pomidor", "Mini-prueba: el tomate"),
      questions: [
        Q("gag-saison", L("CHOISIS : en Belgique, la tomate est surtout cultivée…", "ВИБЕРИ: у Бельгії помідор вирощують переважно…", "WYBIERZ: w Belgii pomidor uprawia się głównie…", "ELIGE: en Bélgica el tomate se cultiva sobre todo…"),
          [o("sous serre", "в теплицях", "w szklarniach", "en invernadero", true), o("dans les forêts", "в лісах", "w lasach", "en los bosques"), o("sur les montagnes", "в горах", "w górach", "en las montañas")],
          L("La serre garde la chaleur du soleil.", "Теплиця зберігає тепло сонця.", "Szklarnia zatrzymuje ciepło słońca.", "El invernadero guarda el calor del sol."), DOC.tomate),
        Q("gag-energie", L("CHOISIS : une tomate cultivée en janvier dans une serre chauffée demande…", "ВИБЕРИ: помідор, вирощений у січні в опалюваній теплиці, потребує…", "WYBIERZ: pomidor uprawiany w styczniu w ogrzewanej szklarni wymaga…", "ELIGE: un tomate cultivado en enero en un invernadero calefactado necesita…"),
          [o("de l'énergie en plus", "додаткової енергії", "dodatkowej energii", "energía extra", true), o("moins d'énergie qu'en été", "менше енергії, ніж улітку", "mniej energii niż latem", "menos energía que en verano"), o("aucune énergie", "жодної енергії", "żadnej energii", "ninguna energía")],
          L("Il faut du chauffage et de la lumière.", "Потрібні опалення й світло.", "Potrzebne są ogrzewanie i światło.", "Hacen falta calefacción y luz."), DOC.tomate),
        Q("gag-energie", L("CHOISIS : garder des tomates au frigo pour qu'elles durent plus longtemps demande…", "ВИБЕРИ: зберігання помідорів у холодильнику, щоб вони довше трималися, потребує…", "WYBIERZ: trzymanie pomidorów w lodówce, żeby dłużej wytrzymały, wymaga…", "ELIGE: guardar tomates en la nevera para que duren más necesita…"),
          [o("de l'énergie en plus", "додаткової енергії", "dodatkowej energii", "energía extra", true), o("du bois", "деревини", "drewna", "madera"), o("de la neige", "снігу", "śniegu", "nieve")],
          L("Le froid demande de l'électricité.", "Холод потребує електрики.", "Chłód wymaga prądu.", "El frío necesita electricidad."), DOC.tomate)
      ] },

    { id: "test-gag-fermes", titre: L("Mini-test : les fermes", "Міні-тест: ферми", "Mini-test: gospodarstwa", "Mini-prueba: las granjas"),
      questions: [
        Q("gag-graphique", L("CHOISIS : en 2023, il y a en Wallonie environ…", "ВИБЕРИ: у 2023 році у Валлонії приблизно…", "WYBIERZ: w 2023 roku w Walonii jest około…", "ELIGE: en 2023 hay en Valonia unas…"),
          [o("12 400 fermes", "12 400 ферм", "12 400 gospodarstw", "12 400 granjas", true), o("29 200 fermes", "29 200 ферм", "29 200 gospodarstw", "29 200 granjas"), o("59 fermes", "59 ферм", "59 gospodarstw", "59 granjas")],
          L("Le premier graphique donne 12 423.", "Перший графік дає 12 423.", "Pierwszy wykres podaje 12 423.", "El primer gráfico da 12 423."), DOC.fermes),
        Q("gag-graphique", L("CHOISIS : en 1990, la surface moyenne d'une ferme wallonne était de…", "ВИБЕРИ: у 1990 році середня площа валлонської ферми становила…", "WYBIERZ: w 1990 roku średnia powierzchnia walońskiego gospodarstwa wynosiła…", "ELIGE: en 1990 la superficie media de una granja valona era de…"),
          [o("25,8 hectares", "25,8 гектара", "25,8 hektara", "25,8 hectáreas", true), o("59,1 hectares", "59,1 гектара", "59,1 hektara", "59,1 hectáreas"), o("12,4 hectares", "12,4 гектара", "12,4 hektara", "12,4 hectáreas")],
          L("Le deuxième graphique, barre de 1990.", "Другий графік, стовпчик 1990.", "Drugi wykres, słupek 1990.", "Segundo gráfico, barra de 1990."), DOC.fermes),
        Q("gag-explique", L("CHOISIS : pourquoi les fermes qui restent sont-elles plus grandes ?", "ВИБЕРИ: чому ферми, що залишилися, більші?", "WYBIERZ: dlaczego gospodarstwa, które zostały, są większe?", "ELIGE: ¿por qué las granjas que quedan son más grandes?"),
          [o("Elles reprennent souvent les terres des fermes qui disparaissent", "Вони часто беруть землі ферм, що зникають", "Często przejmują ziemię gospodarstw, które znikają", "A menudo se quedan con las tierras de las granjas que desaparecen", true), o("Les vaches sont devenues plus grosses", "Корови стали більшими", "Krowy stały się większe", "Las vacas se han vuelto más grandes"), o("La Wallonie est devenue plus grande", "Валлонія стала більшою", "Walonia stała się większa", "Valonia se ha hecho más grande")],
          L("C'est écrit à la fin du texte du dossier.", "Це написано в кінці тексту матеріалів.", "Jest to napisane na końcu tekstu w materiałach.", "Está escrito al final del texto del dossier."))
      ] },

    { id: "test-gag-hesbaye", titre: L("Mini-test : la carte et la frise", "Міні-тест: карта й стрічка часу", "Mini-test: mapa i oś czasu", "Mini-prueba: el mapa y la línea del tiempo"),
      questions: [
        Q("gag-carte", L("CHOISIS : autour de Huy, la Meuse sépare…", "ВИБЕРИ: навколо Юї Маас розділяє…", "WYBIERZ: wokół Huy Moza oddziela…", "ELIGE: alrededor de Huy, el Mosa separa…"),
          [o("la Hesbaye (au nord) et le Condroz (au sud)", "Хесбе (на півночі) і Кондро (на півдні)", "Hesbaye (na północy) i Condroz (na południu)", "la Hesbaya (al norte) y el Condroz (al sur)", true), o("la Belgique et la Chine", "Бельгію й Китай", "Belgię i Chiny", "Bélgica y China"), o("deux océans", "два океани", "dwa oceany", "dos océanos")],
          L("Regarde les deux noms écrits sur la carte.", "Подивись на дві назви, написані на карті.", "Spójrz na dwie nazwy napisane na mapie.", "Mira los dos nombres escritos en el mapa."), DOC.champs),
        Q("gag-carte", L("CHOISIS : sur la carte, la couleur jaune représente…", "ВИБЕРИ: на карті жовтий колір означає…", "WYBIERZ: na mapie kolor żółty oznacza…", "ELIGE: en el mapa, el color amarillo representa…"),
          [o("les champs", "поля", "pola", "los campos", true), o("les bois", "ліси", "lasy", "los bosques"), o("les rivières", "річки", "rzeki", "los ríos")],
          L("La légende donne la réponse.", "Легенда дає відповідь.", "Legenda podaje odpowiedź.", "La leyenda da la respuesta."), DOC.champs),
        Q("gag-frise", L("CHOISIS : d'après la frise, en octobre 2026, la récolte de betteraves a été…", "ВИБЕРИ: за стрічкою часу, у жовтні 2026 року урожай буряка був…", "WYBIERZ: według osi czasu, w październiku 2026 roku zbiór buraków był…", "ELIGE: según la línea del tiempo, en octubre de 2026 la cosecha de remolachas fue…"),
          [o("mauvaise, à cause de la sécheresse", "поганим через посуху", "zły z powodu suszy", "mala, por la sequía", true), o("très bonne, grâce à la pluie", "дуже добрим завдяки дощу", "bardzo dobry dzięki deszczowi", "muy buena, gracias a la lluvia"), o("annulée à cause de la neige", "скасований через сніг", "odwołany z powodu śniegu", "cancelada por la nieve")],
          L("Regarde le dernier repère, à droite de la frise.", "Подивись на останню позначку праворуч на стрічці часу.", "Spójrz na ostatni znacznik po prawej stronie osi czasu.", "Mira la última marca, a la derecha de la línea del tiempo."), DOC.frise)
      ] },

    { id: "bilan-geo-agri", titre: L("Test de fin : l'agriculture change", "Підсумковий тест: сільське господарство змінюється", "Test końcowy: rolnictwo się zmienia", "Prueba final: la agricultura cambia"),
      questions: [
        Q("gag-saison", L("CHOISIS : en hiver, une tomate cultivée en Belgique vient souvent…", "ВИБЕРИ: узимку помідор, вирощений у Бельгії, часто походить…", "WYBIERZ: zimą pomidor uprawiany w Belgii pochodzi często…", "ELIGE: en invierno, un tomate cultivado en Bélgica viene a menudo…"),
          [o("d'une serre chauffée", "з опалюваної теплиці", "z ogrzewanej szklarni", "de un invernadero calefactado", true), o("d'un champ de neige", "зі снігового поля", "z pola śniegu", "de un campo de nieve"), o("d'une forêt", "з лісу", "z lasu", "de un bosque")],
          L("Le tableau le montre : chauffage et lumière.", "Таблиця це показує: опалення й світло.", "Tabela to pokazuje: ogrzewanie i światło.", "La tabla lo muestra: calefacción y luz."), Object.assign({}, DOC.tomate, { n: 1 })),
        Q("gag-energie", L("CHOISIS : quelle tomate demande le moins d'énergie en plus ?", "ВИБЕРИ: який помідор потребує найменше додаткової енергії?", "WYBIERZ: który pomidor wymaga najmniej dodatkowej energii?", "ELIGE: ¿qué tomate necesita menos energía extra?"),
          [o("celle cultivée en été avec le soleil", "вирощений улітку на сонці", "uprawiany latem na słońcu", "el cultivado en verano con el sol", true), o("celle cultivée en janvier sous des lampes", "вирощений у січні під лампами", "uprawiany w styczniu pod lampami", "el cultivado en enero bajo lámparas"), o("celle gardée longtemps au frigo", "що довго зберігається в холодильнику", "długo trzymany w lodówce", "el guardado mucho tiempo en la nevera")],
          L("En été, le soleil chauffe gratuitement.", "Улітку сонце гріє безкоштовно.", "Latem słońce ogrzewa za darmo.", "En verano el sol calienta gratis."), Object.assign({}, DOC.tomate, { n: 1 })),
        Q("gag-graphique", L("CHOISIS : entre 1990 et 2023, le nombre de fermes en Wallonie est passé de…", "ВИБЕРИ: між 1990 і 2023 роками кількість ферм у Валлонії змінилася з…", "WYBIERZ: między 1990 a 2023 rokiem liczba gospodarstw w Walonii zmieniła się z…", "ELIGE: entre 1990 y 2023, el número de granjas en Valonia pasó de…"),
          [o("29 178 à 12 423", "29 178 до 12 423", "29 178 do 12 423", "29 178 a 12 423", true), o("12 423 à 29 178", "12 423 до 29 178", "12 423 do 29 178", "12 423 a 29 178"), o("25,8 à 59,1", "25,8 до 59,1", "25,8 do 59,1", "25,8 a 59,1")],
          L("Il y a beaucoup moins de fermes.", "Ферм стало набагато менше.", "Gospodarstw jest dużo mniej.", "Hay muchas menos granjas."), Object.assign({}, DOC.fermes, { n: 2 })),
        Q("gag-explique", L("CHOISIS : la surface moyenne d'une ferme a augmenté parce que…", "ВИБЕРИ: середня площа ферми збільшилася, бо…", "WYBIERZ: średnia powierzchnia gospodarstwa wzrosła, ponieważ…", "ELIGE: la superficie media de una granja ha aumentado porque…"),
          [o("les fermes qui restent reprennent des terres", "ферми, що залишилися, беруть землі", "gospodarstwa, które zostały, przejmują ziemię", "las granjas que quedan se quedan con tierras", true), o("il y a plus de fermes", "ферм стало більше", "jest więcej gospodarstw", "hay más granjas"), o("on a coupé les champs en petits morceaux", "поля розрізали на маленькі шматки", "pocięto pola na małe kawałki", "se han cortado los campos en trozos pequeños")],
          L("Quand une ferme disparaît, ses terres sont reprises.", "Коли ферма зникає, її землі беруть інші.", "Gdy gospodarstwo znika, jego ziemię przejmują inne.", "Cuando una granja desaparece, otras se quedan con sus tierras."), Object.assign({}, DOC.fermes, { n: 2 })),
        Q("gag-graphique", L("CHOISIS : en Wallonie, la plus grande part de la terre agricole sert aux…", "ВИБЕРИ: у Валлонії найбільша частина сільськогосподарської землі йде під…", "WYBIERZ: w Walonii największa część ziemi rolnej służy…", "ELIGE: en Valonia, la mayor parte de la tierra agrícola sirve para los…"),
          [o("prairies permanentes", "постійні луки", "łąki trwałe", "prados permanentes", true), o("pommes de terre", "картоплю", "ziemniaków", "patatas"), o("légumes et fruits", "овочі та фрукти", "warzyw i owoców", "verduras y frutas")],
          L("La barre la plus longue : 41,7 %.", "Найдовший стовпчик: 41,7 %.", "Najdłuższy słupek: 41,7 %.", "La barra más larga: 41,7 %."), Object.assign({}, DOC.terres, { n: 3 })),
        Q("gag-frise", L("CHOISIS : d'après la frise, la sécheresse de l'été 2026 a touché…", "ВИБЕРИ: за стрічкою часу, посуха літа 2026 року вразила…", "WYBIERZ: według osi czasu, susza lata 2026 dotknęła…", "ELIGE: según la línea del tiempo, la sequía del verano de 2026 afectó…"),
          [o("les vergers, les pommes et les betteraves", "сади, яблука й буряк", "sady, jabłka i buraki", "los huertos, las manzanas y las remolachas", true), o("seulement les forêts", "лише ліси", "tylko lasy", "solo los bosques"), o("aucune culture", "жодну культуру", "żadnej uprawy", "ningún cultivo")],
          L("Trois repères de la frise parlent de la sécheresse.", "Три позначки на стрічці часу говорять про посуху.", "Trzy znaczniki na osi czasu mówią o suszy.", "Tres marcas de la línea del tiempo hablan de la sequía."), Object.assign({}, DOC.frise, { n: 4 }))
      ] }
  );
})();
