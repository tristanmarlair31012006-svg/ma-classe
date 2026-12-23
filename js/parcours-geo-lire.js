/* Géographie, module 1 : je lis un paysage et une carte (± 3 h, 3 séquences + test de fin).
   Référentiel FHGES, géographie S1 : lire un paysage, lire une légende, relever une distance.
   Point de départ : le trajet de la gare à l'école et le GPS du téléphone.
   Ouvert quand le test des rappels de géographie est réussi (verrou). Placé juste après les rappels.
   Plans et dessins : img/geo/ (plan de Huy tracé à partir des données OpenStreetMap). rn = null tant que pas relu. */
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

  const VUES = "img/geo/trois-vues.svg", PLAN = "img/geo/carte-huy-plan.svg", VILLAGE = "img/geo/carte-village.svg";
  const COLL = "img/histoire/ma-collegiale.jpg";

  /* ---------- Documents ---------- */
  const DOC = {
    vues: { n: 1, src: VUES,
      legende: L("Dessin d'une même maison vue de trois façons : au sol (A), en oblique (B) et à la verticale (C).", "Малюнок того самого будинку з трьох точок: із землі (A), під кутом (B) і зверху (C).", "Rysunek tego samego domu widzianego na trzy sposoby: z ziemi (A), ukośnie (B) i pionowo z góry (C).", "Dibujo de una misma casa vista de tres maneras: desde el suelo (A), en oblicuo (B) y en vertical (C)."),
      credit: "Réalisé par T.Marlair" },
    bassinia: { n: 2, src: "img/histoire/mh-bassinia-2005.jpg",
      legende: L("Photographie de la fontaine « Li Bassinia », sur la Grand-Place de Huy, le 1er mai 2005.", "Фотографія фонтана «Лі Басінія» на Гран-Плас у Юї, 1 травня 2005 року.", "Zdjęcie fontanny „Li Bassinia” na Grand-Place w Huy, 1 maja 2005 roku.", "Fotografía de la fuente «Li Bassinia», en la Grand-Place de Huy, el 1 de mayo de 2005."),
      credit: "Photo : Jean-Pol Grandmont, 2005 (Wikimedia Commons, CC BY 3.0)" },
    coll: { n: 3, src: COLL,
      legende: L("Photographie de Huy vue depuis le fort : la collégiale, la Meuse et le pont, en 2021.", "Фотографія Юї з форту: колегіальна церква, річка Маас і міст, 2021 рік.", "Zdjęcie Huy widzianego z fortu: kolegiata, Moza i most, 2021 rok.", "Fotografía de Huy desde el fuerte: la colegiata, el Mosa y el puente, en 2021."),
      credit: "Photo : Nenea hartia, 2021 (Wikimedia Commons, CC BY-SA 4.0)" },
    plan: { n: 4, src: PLAN,
      legende: L("Plan simplifié du centre de Huy, avec sa légende, en 2026.", "Спрощений план центру Юї з легендою, 2026 рік.", "Uproszczony plan centrum Huy z legendą, 2026 rok.", "Plano simplificado del centro de Huy, con su leyenda, en 2026."),
      credit: "Réalisé par T.Marlair sur base des données © les contributeurs d'OpenStreetMap (licence ODbL), 2026" },
    gravure: { n: 5, src: "img/histoire/ma-huy-1595.jpg",
      legende: L("Gravure représentant la ville de Huy lors de sa prise en 1595, faite aux Pays-Bas vers 1613-1615. Rijksmuseum, Amsterdam.", "Гравюра міста Юї під час його захоплення в 1595 році, зроблена в Нідерландах близько 1613–1615 років. Рейксмузеум, Амстердам.", "Rycina przedstawiająca miasto Huy podczas jego zdobycia w 1595 roku, wykonana w Niderlandach około 1613–1615. Rijksmuseum, Amsterdam.", "Grabado de la ciudad de Huy durante su toma en 1595, hecho en los Países Bajos hacia 1613-1615. Rijksmuseum, Ámsterdam."),
      credit: "Rijksmuseum, Amsterdam (domaine public / CC0)" },
    village: { n: 1, src: VILLAGE,
      legende: L("Plan d'un village inventé pour s'exercer, avec sa légende.", "План вигаданого села для вправ, з легендою.", "Plan wymyślonej wsi do ćwiczeń, z legendą.", "Plano de un pueblo inventado para practicar, con su leyenda."),
      credit: "Réalisé par T.Marlair" },
    fort: { n: 2, src: "img/histoire/ma-fort-huy.jpg",
      legende: L("Photographie d'un mur du fort de Huy, construit entre 1818 et 1823.", "Фотографія стіни форту Юї, збудованого між 1818 і 1823 роками.", "Zdjęcie muru fortu w Huy, zbudowanego w latach 1818–1823.", "Fotografía de un muro del fuerte de Huy, construido entre 1818 y 1823."),
      credit: "Photo : Marc Ryckaert, 2008 (Wikimedia Commons, CC BY 3.0)" }
  };

  /* ---------- Chapitre (juste après les rappels de géographie) ---------- */
  const chapitre = { id: "geo-lire", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("1. Je lis un paysage et une carte", "1. Я читаю пейзаж і карту", "1. Czytam krajobraz i mapę", "1. Leo un paisaje y un mapa"),
    dejaVu: [L("De la gare à l'école, avec ou sans GPS : tu vas apprendre à regarder Huy et à lire son plan.", "Від вокзалу до школи, з GPS чи без: ти навчишся дивитися на Юї й читати його план.", "Z dworca do szkoły, z GPS-em lub bez: nauczysz się patrzeć na Huy i czytać jego plan.", "De la estación a la escuela, con o sin GPS: vas a aprender a mirar Huy y a leer su plano.")],
    sequences: ["gl-vues", "gl-legende", "gl-reperer"], bilan: "bilan-geo-lire" };
  const iPr = P.chapitres.findIndex(c => c.id === "pr-geo");
  P.chapitres.splice(iPr + 1, 0, chapitre);

  /* ---------- Séquences ---------- */
  P.sequences.push(
    { id: "gl-vues",
      titre: L("D'où regarde-t-on un paysage ?", "Звідки дивляться на пейзаж?", "Skąd patrzymy na krajobraz?", "¿Desde dónde se mira un paisaje?"),
      objectif: L("Je reconnais les trois vues et je décris un paysage plan par plan.", "Я розпізнаю три види й описую пейзаж план за планом.", "Rozpoznaję trzy widoki i opisuję krajobraz plan po planie.", "Reconozco las tres vistas y describo un paisaje plano por plano."),
      criteres: [
        crit("gl-vue", "Je reconnais une vue au sol, oblique ou verticale.", "Я розпізнаю вид із землі, під кутом і зверху.", "Rozpoznaję widok z ziemi, ukośny i pionowy.", "Reconozco una vista desde el suelo, oblicua o vertical."),
        crit("gl-plans", "Je décris un paysage : premier plan, second plan, arrière-plan.", "Я описую пейзаж: передній, середній і задній план.", "Opisuję krajobraz: pierwszy plan, drugi plan, tło.", "Describo un paisaje: primer plano, segundo plano, fondo.")
      ],
      etapes: [
        { type: "ressource", titre: L("Trois façons de voir", "Три способи бачити", "Trzy sposoby patrzenia", "Tres maneras de ver"),
          contenu: { textes: [
            L("Vue au sol : je suis debout, je vois les façades.", "Вид із землі: я стою й бачу фасади.", "Widok z ziemi: stoję i widzę fasady.", "Vista desde el suelo: estoy de pie y veo las fachadas."),
            L("Vue oblique : je suis plus haut (une colline, un drone), je vois les façades et les toits.", "Вид під кутом: я вище (пагорб, дрон), бачу фасади й дахи.", "Widok ukośny: jestem wyżej (wzgórze, dron), widzę fasady i dachy.", "Vista oblicua: estoy más arriba (una colina, un dron), veo las fachadas y los tejados."),
            L("Vue verticale : je regarde juste au-dessus (avion, satellite), je vois surtout les toits. Un plan est dessiné comme ça.", "Вид зверху: я дивлюся прямо згори (літак, супутник), бачу переважно дахи. Так малюють план.", "Widok pionowy: patrzę prosto z góry (samolot, satelita), widzę głównie dachy. Tak rysuje się plan.", "Vista vertical: miro justo desde arriba (avión, satélite), veo sobre todo los tejados. Un plano se dibuja así.")
          ], docs: [DOC.vues, DOC.bassinia] } },
        { type: "ressource", titre: L("Méthode : lire un paysage", "Метод: читати пейзаж", "Metoda: czytać krajobraz", "Método: leer un paisaje"),
          contenu: { liste: [
            L("Premier plan : ce qui est le plus près de moi.", "Передній план: те, що найближче до мене.", "Pierwszy plan: to, co jest najbliżej mnie.", "Primer plano: lo que está más cerca de mí."),
            L("Second plan : ce qui est au milieu.", "Середній план: те, що посередині.", "Drugi plan: to, co jest pośrodku.", "Segundo plano: lo que está en el medio."),
            L("Arrière-plan : ce qui est loin, au fond.", "Задній план: те, що далеко, в глибині.", "Tło: to, co jest daleko, w głębi.", "Fondo: lo que está lejos."),
            L("Je lis la légende : QUI a fait le document ? QUAND ?", "Я читаю підпис: ХТО зробив документ? КОЛИ?", "Czytam podpis: KTO zrobił dokument? KIEDY?", "Leo la leyenda: ¿QUIÉN hizo el documento? ¿CUÁNDO?")
          ], docs: [DOC.coll] } },
        { type: "activite", activite: "gl-act-vues" },
        { type: "minitest", test: "test-gl-vues" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Trois vues : au sol, oblique, verticale.", "Три види: із землі, під кутом, зверху.", "Trzy widoki: z ziemi, ukośny, pionowy.", "Tres vistas: desde el suelo, oblicua, vertical."),
          L("Un paysage se lit en trois plans : premier plan, second plan, arrière-plan.", "Пейзаж читають у трьох планах: передній, середній, задній.", "Krajobraz czytamy w trzech planach: pierwszy, drugi, tło.", "Un paisaje se lee en tres planos: primer plano, segundo plano, fondo.")
        ] } }
      ] },

    { id: "gl-legende",
      titre: L("Que dit la légende d'un plan ?", "Що розповідає легенда плану?", "Co mówi legenda planu?", "¿Qué dice la leyenda de un plano?"),
      objectif: L("Je lis un plan de Huy grâce à sa légende.", "Я читаю план Юї за допомогою легенди.", "Czytam plan Huy dzięki legendzie.", "Leo un plano de Huy gracias a su leyenda."),
      criteres: [
        crit("gl-legende-lire", "Je trouve un élément sur un plan grâce à la légende.", "Я знаходжу об'єкт на плані за легендою.", "Znajduję element na planie dzięki legendzie.", "Encuentro un elemento en un plano gracias a la leyenda."),
        crit("gl-figures", "Je distingue un point, une ligne et une surface.", "Я розрізняю точку, лінію та площу.", "Odróżniam punkt, linię i powierzchnię.", "Distingo un punto, una línea y una superficie.")
      ],
      etapes: [
        { type: "ressource", titre: L("Points, lignes, surfaces, couleurs", "Точки, лінії, площі, кольори", "Punkty, linie, powierzchnie, kolory", "Puntos, líneas, superficies, colores"),
          contenu: { textes: [
            L("La légende explique les signes du plan. Je la lis AVANT de chercher.", "Легенда пояснює знаки плану. Я читаю її ПЕРЕД пошуком.", "Legenda wyjaśnia znaki na planie. Czytam ją, ZANIM zacznę szukać.", "La leyenda explica los signos del plano. La leo ANTES de buscar."),
            L("Un point montre un lieu précis. Une ligne montre une route, un chemin de fer. Une surface montre un espace : l'eau, un bois, un parc.", "Точка показує конкретне місце. Лінія — дорогу чи залізницю. Площа — простір: воду, ліс, парк.", "Punkt pokazuje konkretne miejsce. Linia — drogę lub kolej. Powierzchnia — obszar: wodę, las, park.", "Un punto muestra un lugar concreto. Una línea, una carretera o una vía de tren. Una superficie, un espacio: el agua, un bosque, un parque."),
            L("La couleur aide : le bleu pour l'eau, le vert pour la végétation.", "Колір допомагає: синій — вода, зелений — рослини.", "Kolor pomaga: niebieski to woda, zielony to roślinność.", "El color ayuda: azul para el agua, verde para la vegetación.")
          ], docs: [DOC.plan] } },
        { type: "activite", activite: "gl-act-legende" },
        { type: "minitest", test: "test-gl-legende" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Je lis la légende avant de lire le plan.", "Я читаю легенду перед тим, як читати план.", "Czytam legendę przed czytaniem planu.", "Leo la leyenda antes de leer el plano."),
          L("Point = lieu. Ligne = voie. Surface = espace.", "Точка = місце. Лінія = шлях. Площа = простір.", "Punkt = miejsce. Linia = droga. Powierzchnia = obszar.", "Punto = lugar. Línea = vía. Superficie = espacio.")
        ] } }
      ] },

    { id: "gl-reperer",
      titre: L("Comment aller de l'école à la gare ?", "Як дійти від школи до вокзалу?", "Jak dojść ze szkoły na dworzec?", "¿Cómo ir de la escuela a la estación?"),
      objectif: L("J'utilise le nord et l'échelle pour me déplacer à Huy.", "Я користуюся північчю й масштабом, щоб пересуватися по Юї.", "Używam północy i skali, żeby poruszać się po Huy.", "Uso el norte y la escala para desplazarme por Huy."),
      criteres: [
        crit("gl-direction", "Je donne une direction : nord, sud, est, ouest.", "Я називаю напрямок: північ, південь, схід, захід.", "Podaję kierunek: północ, południe, wschód, zachód.", "Digo una dirección: norte, sur, este, oeste."),
        crit("gl-distance", "Je mesure une distance avec l'échelle.", "Я вимірюю відстань за масштабом.", "Mierzę odległość za pomocą skali.", "Mido una distancia con la escala.")
      ],
      etapes: [
        { type: "ressource", titre: L("Le nord et l'échelle", "Північ і масштаб", "Północ i skala", "El norte y la escala"),
          contenu: { textes: [
            L("Sur ce plan, la flèche N montre le nord. Le sud est en bas, l'est à droite, l'ouest à gauche.", "На цьому плані стрілка N показує північ. Південь — унизу, схід — праворуч, захід — ліворуч.", "Na tym planie strzałka N pokazuje północ. Południe jest na dole, wschód po prawej, zachód po lewej.", "En este plano, la flecha N indica el norte. El sur está abajo, el este a la derecha, el oeste a la izquierda."),
            L("L'échelle est le petit trait : ici, sa longueur représente 500 mètres en vrai.", "Масштаб — це маленька риска: тут її довжина означає 500 метрів насправді.", "Skala to mała kreska: tutaj jej długość oznacza 500 metrów w rzeczywistości.", "La escala es la rayita: aquí su longitud representa 500 metros en la realidad."),
            L("À vol d'oiseau = en ligne droite. À pied, le chemin est plus long : il faut suivre les rues et prendre un pont.", "«По прямій» — це відстань по прямій лінії. Пішки шлях довший: треба йти вулицями й перейти міст.", "W linii prostej to najkrótsza odległość. Pieszo droga jest dłuższa: trzeba iść ulicami i przejść przez most.", "En línea recta es la distancia más corta. A pie el camino es más largo: hay que seguir las calles y cruzar un puente.")
          ], docs: [DOC.plan] } },
        { type: "ressource", titre: L("De la gravure au GPS", "Від гравюри до GPS", "Od ryciny do GPS", "Del grabado al GPS"),
          contenu: { textes: [
            L("Avant, on dessinait les villes à la main, comme sur cette gravure.", "Раніше міста малювали від руки, як на цій гравюрі.", "Dawniej miasta rysowano ręcznie, jak na tej rycinie.", "Antes las ciudades se dibujaban a mano, como en este grabado."),
            L("Aujourd'hui, des avions et des satellites photographient la Terre. Le GPS du téléphone te place sur le plan.", "Сьогодні літаки й супутники фотографують Землю. GPS у телефоні показує тебе на плані.", "Dziś samoloty i satelity fotografują Ziemię. GPS w telefonie pokazuje cię na planie.", "Hoy aviones y satélites fotografían la Tierra. El GPS del móvil te sitúa en el plano.")
          ], docs: [DOC.gravure] } },
        { type: "activite", activite: "gl-act-reperer" },
        { type: "minitest", test: "test-gl-reperer" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("La flèche N montre le nord.", "Стрілка N показує північ.", "Strzałka N pokazuje północ.", "La flecha N indica el norte."),
          L("L'échelle permet de mesurer une distance réelle.", "Масштаб дає змогу виміряти справжню відстань.", "Skala pozwala zmierzyć prawdziwą odległość.", "La escala permite medir una distancia real."),
          L("À pied, le chemin est plus long qu'à vol d'oiseau.", "Пішки шлях довший, ніж по прямій.", "Pieszo droga jest dłuższa niż w linii prostej.", "A pie el camino es más largo que en línea recta.")
        ] } }
      ] }
  );

  /* ---------- Activités ---------- */
  const PLAN_IMG = { image: PLAN, legendeImage: L("Source : " + DOC.plan.credit + ".",
    "Джерело: план виконав T.Marlair на основі даних © учасників OpenStreetMap (ліцензія ODbL), 2026.",
    "Źródło: plan wykonał T.Marlair na podstawie danych © współtwórców OpenStreetMap (licencja ODbL), 2026.",
    "Fuente: plano hecho por T.Marlair a partir de datos © de los colaboradores de OpenStreetMap (licencia ODbL), 2026.") };
  const SOL = bac("sol", "Vue au sol", "Вид із землі", "Widok z ziemi", "Vista desde el suelo");
  const OBL = bac("obl", "Vue oblique", "Вид під кутом", "Widok ukośny", "Vista oblicua");
  const VER = bac("ver", "Vue verticale", "Вид зверху", "Widok pionowy", "Vista vertical");

  D.activites.push(
    { id: "gl-act-vues", discipline: "geo", picto: null, motsAppris: [],
      titre: L("J'observe Huy", "Я спостерігаю Юї", "Obserwuję Huy", "Observo Huy"),
      objectif: L("Je reconnais les vues et je décris un paysage.", "Я розпізнаю види й описую пейзаж.", "Rozpoznaję widoki i opisuję krajobraz.", "Reconozco las vistas y describo un paisaje."),
      etapes: [
        CLASSER(L("CLASSE les documents : de quelle vue s'agit-il ?", "РОЗПОДІЛИ документи: який це вид?", "PRZYPORZĄDKUJ dokumenty: jaki to widok?", "CLASIFICA los documentos: ¿qué vista es?"),
          [SOL, OBL, VER],
          [el("a", "la fontaine photographiée depuis la Grand-Place", "фонтан, сфотографований з Гран-Плас", "fontanna sfotografowana z Grand-Place", "la fuente fotografiada desde la Grand-Place", "sol"),
           el("b", "Huy photographiée depuis le fort", "Юї, сфотографоване з форту", "Huy sfotografowane z fortu", "Huy fotografiado desde el fuerte", "obl"),
           el("c", "le plan du centre de Huy", "план центру Юї", "plan centrum Huy", "el plano del centro de Huy", "ver"),
           el("d", "une photo prise par un satellite, juste au-dessus", "фото із супутника, прямо згори", "zdjęcie z satelity, prosto z góry", "una foto tomada por un satélite, justo desde arriba", "ver"),
           el("e", "un selfie devant la gare", "селфі перед вокзалом", "selfie przed dworcem", "un selfi delante de la estación", "sol")],
          L("Bravo ! Plus je regarde de haut, plus je vois les toits.", "Молодець! Чим вище дивлюся, тим більше бачу дахів.", "Brawo! Im wyżej patrzę, tym więcej widzę dachów.", "¡Bien! Cuanto más alto miro, más tejados veo."),
          L("Pas encore. Demande-toi : d'où est-ce qu'on regarde ?", "Ще ні. Запитай себе: звідки дивляться?", "Jeszcze nie. Zapytaj siebie: skąd patrzymy?", "Todavía no. Pregúntate: ¿desde dónde se mira?"),
          [L("Debout dans la rue = au sol. En hauteur et de côté = oblique. Juste au-dessus = verticale.", "Стоячи на вулиці = із землі. Згори й збоку = під кутом. Прямо згори = зверху.", "Stojąc na ulicy = z ziemi. Z góry i z boku = ukośny. Prosto z góry = pionowy.", "De pie en la calle = desde el suelo. Desde lo alto y de lado = oblicua. Justo desde arriba = vertical.")]),
        CARTE(L("Observe la photo prise depuis le fort. TOUCHE le repère au PREMIER PLAN.", "Розглянь фото з форту. ТОРКНИСЯ позначки на ПЕРЕДНЬОМУ ПЛАНІ.", "Obejrzyj zdjęcie z fortu. DOTKNIJ znacznika na PIERWSZYM PLANIE.", "Observa la foto tomada desde el fuerte. TOCA la marca del PRIMER PLANO."),
          COLL, [pt("pont", 47, 51), pt("fond", 67, 27), pt("tour", 68, 68), pt("mais", 14, 45)], "tour",
          L("Oui ! La tour de la collégiale est tout près : c'est le premier plan.", "Так! Вежа церкви зовсім близько: це передній план.", "Tak! Wieża kolegiaty jest blisko: to pierwszy plan.", "¡Sí! La torre de la colegiata está muy cerca: es el primer plano."),
          L("Pas encore. Cherche ce qui est le plus près du photographe.", "Ще ні. Шукай те, що найближче до фотографа.", "Jeszcze nie. Szukaj tego, co jest najbliżej fotografa.", "Todavía no. Busca lo que está más cerca del fotógrafo."),
          [L("Le premier plan est souvent en bas de la photo et paraît grand.", "Передній план часто внизу фото й здається великим.", "Pierwszy plan jest często na dole zdjęcia i wydaje się duży.", "El primer plano suele estar abajo en la foto y parece grande.")]),
        { type: "ecrire", picto: null, verbe: "ÉCRIS", image: COLL,
          consigne: L("DÉCRIS la photo en trois phrases : au premier plan, au second plan, à l'arrière-plan.", "ОПИШИ фото трьома реченнями: передній, середній, задній план.", "OPISZ zdjęcie w trzech zdaniach: pierwszy plan, drugi plan, tło.", "DESCRIBE la foto en tres frases: primer plano, segundo plano, fondo."),
          amorces: ["Au premier plan, je vois", "Au second plan, je vois", "À l'arrière-plan, je vois"], placeholder: "Au premier plan, je vois…", astuce: ASTUCE_MICRO,
          aides: [L("Mots utiles : l'église, la Meuse, le pont, les maisons, les collines.", "Корисні слова (французькою): l'église, la Meuse, le pont, les maisons, les collines.", "Przydatne słowa (po francusku): l'église, la Meuse, le pont, les maisons, les collines.", "Palabras útiles (en francés): l'église, la Meuse, le pont, les maisons, les collines.")] },
        AUTO("CHOISIS : est-ce que tu sais reconnaître une vue et décrire un paysage ?", "ВИБЕРИ: чи вмієш ти розпізнати вид і описати пейзаж?", "WYBIERZ: czy umiesz rozpoznać widok i opisać krajobraz?", "ELIGE: ¿sabes reconocer una vista y describir un paisaje?")
      ] },

    { id: "gl-act-legende", discipline: "geo", picto: null, motsAppris: [],
      titre: L("J'enquête sur le plan de Huy", "Я досліджую план Юї", "Badam plan Huy", "Investigo el plano de Huy"),
      objectif: L("J'utilise la légende.", "Я користуюся легендою.", "Korzystam z legendy.", "Uso la leyenda."),
      etapes: [
        CLASSER(L("Sur le plan de Huy, CLASSE : point, ligne ou surface ?", "На плані Юї РОЗПОДІЛИ: точка, лінія чи площа?", "Na planie Huy PRZYPORZĄDKUJ: punkt, linia czy powierzchnia?", "En el plano de Huy, CLASIFICA: ¿punto, línea o superficie?"),
          [bac("p", "Point", "Точка", "Punkt", "Punto"), bac("l", "Ligne", "Лінія", "Linia", "Línea"), bac("s", "Surface", "Площа", "Powierzchnia", "Superficie")],
          [el("gare", "la gare", "вокзал", "dworzec", "la estación", "p"), el("ecole", "l'école", "школа", "szkoła", "la escuela", "p"),
           el("rail", "le chemin de fer", "залізниця", "kolej", "la vía del tren", "l"), el("route", "une route principale", "головна дорога", "główna droga", "una carretera principal", "l"),
           el("meuse", "l'eau de la Meuse", "вода Маасу", "woda Mozy", "el agua del Mosa", "s"), el("bois", "un bois", "ліс", "las", "un bosque", "s")],
          L("Bravo ! Tu lis les trois sortes de signes.", "Молодець! Ти читаєш три види знаків.", "Brawo! Czytasz trzy rodzaje znaków.", "¡Bien! Lees los tres tipos de signos."),
          L("Pas encore. Regarde la légende : entre parenthèses, le type de signe est écrit.", "Ще ні. Дивись у легенду: у дужках написано тип знака.", "Jeszcze nie. Spójrz na legendę: w nawiasie jest rodzaj znaku.", "Todavía no. Mira la leyenda: entre paréntesis está el tipo de signo."),
          [L("Un rond = point. Un trait = ligne. Une zone coloriée = surface.", "Кружечок = точка. Риска = лінія. Зафарбована зона = площа.", "Kółko = punkt. Kreska = linia. Zamalowany obszar = powierzchnia.", "Un círculo = punto. Un trazo = línea. Una zona coloreada = superficie.")]),
        CARTE(L("Avec la légende, TOUCHE le repère posé sur le CHEMIN DE FER.", "За легендою ТОРКНИСЯ позначки на ЗАЛІЗНИЦІ.", "Korzystając z legendy, DOTKNIJ znacznika na KOLEI.", "Con la leyenda, TOCA la marca puesta sobre la VÍA DEL TREN."),
          PLAN, [pt("eau", 44.7, 47.8), pt("route", 14.7, 38.4), pt("rail", 30.6, 17.5), pt("bois", 92, 76.3)], "rail",
          L("Oui ! La ligne noire et blanche est le chemin de fer.", "Так! Чорно-біла лінія — це залізниця.", "Tak! Czarno-biała linia to kolej.", "¡Sí! La línea negra y blanca es la vía del tren."),
          L("Pas encore. Cherche dans la légende le dessin du chemin de fer.", "Ще ні. Знайди в легенді малюнок залізниці.", "Jeszcze nie. Znajdź w legendzie rysunek kolei.", "Todavía no. Busca en la leyenda el dibujo de la vía del tren."),
          [L("C'est une ligne noire avec des traits blancs.", "Це чорна лінія з білими рисками.", "To czarna linia z białymi kreskami.", "Es una línea negra con rayas blancas.")]),
        CARTE(L("TOUCHE le repère posé sur un PARC.", "ТОРКНИСЯ позначки на ПАРКУ.", "DOTKNIJ znacznika na PARKU.", "TOCA la marca puesta sobre un PARQUE."),
          PLAN, [pt("bois", 92, 76.3), pt("parc", 52.7, 49.5), pt("eau", 44.7, 47.8), pt("route", 14.7, 38.4)], "parc",
          L("Oui ! Le parc est en vert clair.", "Так! Парк — світло-зелений.", "Tak! Park jest jasnozielony.", "¡Sí! El parque es verde claro."),
          L("Pas encore. Il y a deux verts : regarde bien la légende.", "Ще ні. Є два зелені: уважно подивись у легенду.", "Jeszcze nie. Są dwie zielenie: dobrze sprawdź legendę.", "Todavía no. Hay dos verdes: mira bien la leyenda."),
          [L("Vert clair = parc. Vert foncé = bois.", "Світло-зелений = парк. Темно-зелений = ліс.", "Jasnozielony = park. Ciemnozielony = las.", "Verde claro = parque. Verde oscuro = bosque.")]),
        CHOIX(L("QUI a fait les données de ce plan ? Lis la source sous le plan.", "ХТО зібрав дані цього плану? Прочитай джерело під планом.", "KTO zebrał dane tego planu? Przeczytaj źródło pod planem.", "¿QUIÉN reunió los datos de este plano? Lee la fuente bajo el plano."),
          [opt("a", "les contributeurs d'OpenStreetMap", "учасники OpenStreetMap", "współtwórcy OpenStreetMap", "los colaboradores de OpenStreetMap", true), opt("b", "le Rijksmuseum", "Рейксмузеум", "Rijksmuseum", "el Rijksmuseum"), opt("c", "un satellite tout seul", "супутник сам по собі", "sam satelita", "un satélite por sí solo")],
          L("Oui ! OpenStreetMap est une carte construite par des volontaires.", "Так! OpenStreetMap — карта, яку створюють добровольці.", "Tak! OpenStreetMap to mapa tworzona przez wolontariuszy.", "¡Sí! OpenStreetMap es un mapa construido por voluntarios."),
          L("Pas encore. Lis la dernière ligne sous le plan.", "Ще ні. Прочитай останній рядок під планом.", "Jeszcze nie. Przeczytaj ostatnią linijkę pod planem.", "Todavía no. Lee la última línea bajo el plano."),
          [L("Cherche « sur base des données ».", "Шукай «sur base des données».", "Szukaj „sur base des données”.", "Busca «sur base des données».")],
          PLAN_IMG),
        AUTO("CHOISIS : est-ce que tu sais lire un plan avec sa légende ?", "ВИБЕРИ: чи вмієш ти читати план за легендою?", "WYBIERZ: czy umiesz czytać plan z legendą?", "ELIGE: ¿sabes leer un plano con su leyenda?")
      ] },

    { id: "gl-act-reperer", discipline: "geo", picto: null, motsAppris: [],
      titre: L("De la gare à l'école", "Від вокзалу до школи", "Z dworca do szkoły", "De la estación a la escuela"),
      objectif: L("Je trouve une direction et une distance.", "Я визначаю напрямок і відстань.", "Znajduję kierunek i odległość.", "Encuentro una dirección y una distancia."),
      etapes: [
        CHOIX(L("Regarde le plan. De l'école, la gare est vers…", "Дивись на план. Від школи вокзал — у напрямку…", "Spójrz na plan. Od szkoły dworzec jest w stronę…", "Mira el plano. Desde la escuela, la estación está hacia…"),
          [opt("o", "l'ouest", "заходу", "zachodu", "el oeste", true), opt("e", "l'est", "сходу", "wschodu", "el este"), opt("n", "le nord", "півночі", "północy", "el norte")],
          L("Oui ! La gare est à gauche de l'école : à l'ouest.", "Так! Вокзал ліворуч від школи: на заході.", "Tak! Dworzec jest po lewej od szkoły: na zachodzie.", "¡Sí! La estación está a la izquierda de la escuela: al oeste."),
          L("Pas encore. Nord en haut, ouest à gauche.", "Ще ні. Північ угорі, захід ліворуч.", "Jeszcze nie. Północ na górze, zachód po lewej.", "Todavía no. El norte arriba, el oeste a la izquierda."),
          [L("Cherche d'abord l'école, puis la gare.", "Спочатку знайди школу, потім вокзал.", "Najpierw znajdź szkołę, potem dworzec.", "Busca primero la escuela y luego la estación.")],
          PLAN_IMG),
        CHOIX(L("L'école et la gare sont à environ deux traits d'échelle. Quelle distance à vol d'oiseau ?", "Між школою та вокзалом приблизно дві риски масштабу. Яка відстань по прямій?", "Między szkołą a dworcem są około dwie kreski skali. Jaka to odległość w linii prostej?", "Entre la escuela y la estación hay unas dos rayas de escala. ¿Qué distancia es en línea recta?"),
          [opt("a", "environ 900 mètres", "приблизно 900 метрів", "około 900 metrów", "unos 900 metros", true), opt("b", "environ 90 mètres", "приблизно 90 метрів", "około 90 metrów", "unos 90 metros"), opt("c", "environ 9 kilomètres", "приблизно 9 кілометрів", "około 9 kilometrów", "unos 9 kilómetros")],
          L("Oui ! Un trait = 500 m. Presque deux traits = environ 900 m.", "Так! Одна риска = 500 м. Майже дві = близько 900 м.", "Tak! Jedna kreska = 500 m. Prawie dwie = około 900 m.", "¡Sí! Una raya = 500 m. Casi dos = unos 900 m."),
          L("Pas encore. Un trait = 500 m. Combien font deux traits ?", "Ще ні. Одна риска = 500 м. Скільки це дві?", "Jeszcze nie. Jedna kreska = 500 m. Ile to dwie?", "Todavía no. Una raya = 500 m. ¿Cuánto son dos?"),
          [L("500 + 500 = 1000. La distance est un peu plus petite.", "500 + 500 = 1000. Відстань трохи менша.", "500 + 500 = 1000. Odległość jest trochę mniejsza.", "500 + 500 = 1000. La distancia es un poco menor.")],
          PLAN_IMG),
        CARTE(L("À pied, tu dois traverser la Meuse. TOUCHE le pont le plus proche entre l'école et la gare.", "Пішки треба перейти Маас. ТОРКНИСЯ найближчого мосту між школою та вокзалом.", "Pieszo musisz przejść przez Mozę. DOTKNIJ najbliższego mostu między szkołą a dworcem.", "A pie tienes que cruzar el Mosa. TOCA el puente más cercano entre la escuela y la estación."),
          PLAN, [pt("sud", 39.8, 58.8), pt("nord", 51.8, 32), pt("eau", 44.7, 47.8), pt("route", 14.7, 38.4)], "nord",
          L("Oui ! Ce pont est entre l'école et la gare.", "Так! Цей міст між школою та вокзалом.", "Tak! Ten most jest między szkołą a dworcem.", "¡Sí! Este puente está entre la escuela y la estación."),
          L("Pas encore. Un pont traverse l'eau. Il y en a deux : prends le plus proche.", "Ще ні. Міст перетинає воду. Їх два: вибери ближчий.", "Jeszcze nie. Most przecina wodę. Są dwa: wybierz bliższy.", "Todavía no. Un puente cruza el agua. Hay dos: elige el más cercano."),
          [L("Les ponts sont en orange, en travers de la Meuse.", "Мости помаранчеві, поперек Маасу.", "Mosty są pomarańczowe, w poprzek Mozy.", "Los puentes son naranjas y cruzan el Mosa.")]),
        ORDRE(L("RANGE sur la ligne du temps. TOUCHE les étiquettes de la plus ancienne à la plus récente.", "РОЗТАШУЙ на стрічці часу. ТОРКАЙСЯ карток від найдавнішої до найновішої.", "UŁÓŻ na osi czasu. DOTYKAJ kart od najstarszej do najnowszej.", "ORDENA en la línea del tiempo. TOCA las etiquetas de la más antigua a la más reciente."),
          [el("t1", "Gravure de Huy dessinée à la main (vers 1613)", "Гравюра Юї, намальована від руки (близько 1613)", "Ręcznie rysowana rycina Huy (około 1613)", "Grabado de Huy dibujado a mano (hacia 1613)"),
           el("t2", "Carte de Ferraris de nos régions (vers 1777)", "Карта Феррариса наших земель (близько 1777)", "Mapa Ferrarisa naszych ziem (około 1777)", "Mapa de Ferraris de nuestras regiones (hacia 1777)"),
           el("t3", "Première photo aérienne, depuis un ballon (1858)", "Перше фото з повітря, з повітряної кулі (1858)", "Pierwsze zdjęcie lotnicze, z balonu (1858)", "Primera foto aérea, desde un globo (1858)"),
           el("t4", "Premier satellite GPS (1978)", "Перший супутник GPS (1978)", "Pierwszy satelita GPS (1978)", "Primer satélite GPS (1978)"),
           el("t5", "Le GPS dans les smartphones (vers 2008)", "GPS у смартфонах (близько 2008)", "GPS w smartfonach (około 2008)", "El GPS en los smartphones (hacia 2008)")],
          L("Bravo ! Du dessin à la main au satellite.", "Молодець! Від малюнка до супутника.", "Brawo! Od rysunku do satelity.", "¡Bien! Del dibujo a mano al satélite."),
          L("Pas encore. Compare les années.", "Ще ні. Порівняй роки.", "Jeszcze nie. Porównaj lata.", "Todavía no. Compara los años."),
          [L("La plus petite année est la plus ancienne.", "Найменший рік — найдавніший.", "Najmniejszy rok jest najdawniejszy.", "El año más pequeño es el más antiguo.")]),
        { type: "ecrire", picto: null, verbe: "CHERCHE",
          consigne: L("RECHERCHE : ouvre WalOnMap, la carte de la Wallonie. Cherche « Quai d'Arona 5, Huy » et choisis la vue aérienne. Essaie aussi « voyage dans le temps ». ÉCRIS ce que tu vois autour de l'école et une chose qui a changé.", "ПОШУК: відкрий WalOnMap, карту Валлонії. Знайди «Quai d'Arona 5, Huy» і вибери вид з повітря. Спробуй також «подорож у часі». НАПИШИ, що ти бачиш навколо школи й що змінилося.", "SZUKAJ: otwórz WalOnMap, mapę Walonii. Wyszukaj „Quai d'Arona 5, Huy” i wybierz widok z lotu ptaka. Wypróbuj też „podróż w czasie”. NAPISZ, co widzisz wokół szkoły i co się zmieniło.", "BUSCA: abre WalOnMap, el mapa de Valonia. Escribe «Quai d'Arona 5, Huy» y elige la vista aérea. Prueba también el «viaje en el tiempo». ESCRIBE lo que ves alrededor de la escuela y una cosa que ha cambiado."),
          lien: { url: "https://geoportail.wallonie.be/walonmap", site: "geoportail.wallonie.be/walonmap", label: L("Ouvrir WalOnMap", "Відкрити WalOnMap", "Otwórz WalOnMap", "Abrir WalOnMap") },
          amorces: ["Autour de l'école, je vois", "Avant, il y avait", "Aujourd'hui, il y a"], placeholder: "Autour de l'école, je vois…", astuce: ASTUCE_MICRO,
          aides: [L("Mots utiles : la Meuse, un pont, une route, des maisons, un bois.", "Корисні слова (французькою): la Meuse, un pont, une route, des maisons, un bois.", "Przydatne słowa (po francusku): la Meuse, un pont, une route, des maisons, un bois.", "Palabras útiles (en francés): la Meuse, un pont, une route, des maisons, un bois.")] },
        AUTO("CHOISIS : est-ce que tu sais trouver une direction et une distance sur un plan ?", "ВИБЕРИ: чи вмієш ти визначити напрямок і відстань на плані?", "WYBIERZ: czy umiesz znaleźć kierunek i odległość na planie?", "ELIGE: ¿sabes encontrar una dirección y una distancia en un plano?")
      ] }
  );

  /* ---------- Mini-tests et test de fin ---------- */
  const oSol = ok => o("au sol", "із землі", "z ziemi", "desde el suelo", ok);
  const oObl = ok => o("oblique", "під кутом", "ukośny", "oblicua", ok);
  const oVer = ok => o("verticale", "зверху", "pionowy", "vertical", ok);

  P.tests.push(
    { id: "test-gl-vues", titre: L("Mini-test : les vues", "Міні-тест: види", "Mini-test: widoki", "Mini-prueba: las vistas"),
      questions: [
        Q("gl-vue", L("CHOISIS : je regarde juste au-dessus. C'est une vue…", "ВИБЕРИ: я дивлюся прямо згори. Це вид…", "WYBIERZ: patrzę prosto z góry. To widok…", "ELIGE: miro justo desde arriba. Es una vista…"),
          [oVer(true), oObl(), oSol()], L("Juste au-dessus = vue verticale.", "Прямо згори = вид зверху.", "Prosto z góry = widok pionowy.", "Justo desde arriba = vista vertical.")),
        Q("gl-vue", L("CHOISIS : la photo de Huy prise depuis le fort est une vue…", "ВИБЕРИ: фото Юї з форту — це вид…", "WYBIERZ: zdjęcie Huy z fortu to widok…", "ELIGE: la foto de Huy desde el fuerte es una vista…"),
          [oObl(true), oSol(), oVer()], L("On voit les façades et les toits : elle est oblique.", "Видно фасади й дахи: вид під кутом.", "Widać fasady i dachy: widok ukośny.", "Se ven fachadas y tejados: es oblicua."), DOC.coll),
        Q("gl-plans", L("CHOISIS : les collines au loin sont…", "ВИБЕРИ: пагорби вдалині — це…", "WYBIERZ: wzgórza w oddali to…", "ELIGE: las colinas a lo lejos están…"),
          [o("à l'arrière-plan", "задній план", "tło", "en el fondo", true), o("au premier plan", "передній план", "pierwszy plan", "en primer plano"), o("au second plan", "середній план", "drugi plan", "en segundo plano")],
          L("Ce qui est loin est à l'arrière-plan.", "Далеке — на задньому плані.", "To, co daleko, jest w tle.", "Lo lejano está en el fondo."), DOC.coll)
      ] },
    { id: "test-gl-legende", titre: L("Mini-test : la légende", "Міні-тест: легенда", "Mini-test: legenda", "Mini-prueba: la leyenda"),
      questions: [
        Q("gl-figures", L("CHOISIS : un bois est dessiné avec…", "ВИБЕРИ: ліс зображають…", "WYBIERZ: las rysuje się jako…", "ELIGE: un bosque se dibuja con…"),
          [o("une surface", "площею", "powierzchnię", "una superficie", true), o("un point", "точкою", "punkt", "un punto"), o("une ligne", "лінією", "linię", "una línea")],
          L("Un bois occupe un espace : c'est une surface.", "Ліс займає простір: це площа.", "Las zajmuje obszar: to powierzchnia.", "Un bosque ocupa un espacio: es una superficie.")),
        Q("gl-legende-lire", L("CHOISIS : sur le plan, le bleu montre…", "ВИБЕРИ: на плані синій колір показує…", "WYBIERZ: na planie kolor niebieski pokazuje…", "ELIGE: en el plano, el azul muestra…"),
          [o("l'eau", "воду", "wodę", "el agua", true), o("les parcs", "парки", "parki", "los parques"), o("les routes", "дороги", "drogi", "las carreteras")],
          L("La légende dit : bleu = eau.", "Легенда: синій = вода.", "Legenda: niebieski = woda.", "La leyenda: azul = agua."), DOC.plan),
        Q("gl-legende-lire", L("CHOISIS : que fais-tu en premier devant un plan ?", "ВИБЕРИ: що ти робиш спочатку з планом?", "WYBIERZ: co robisz najpierw z planem?", "ELIGE: ¿qué haces primero ante un plano?"),
          [o("je lis la légende", "читаю легенду", "czytam legendę", "leo la leyenda", true), o("je devine les couleurs", "вгадую кольори", "zgaduję kolory", "adivino los colores"), o("je compte les routes", "рахую дороги", "liczę drogi", "cuento las carreteras")],
          L("La légende explique les signes.", "Легенда пояснює знаки.", "Legenda wyjaśnia znaki.", "La leyenda explica los signos."))
      ] },
    { id: "test-gl-reperer", titre: L("Mini-test : se repérer", "Міні-тест: орієнтування", "Mini-test: orientacja", "Mini-prueba: orientarse"),
      questions: [
        Q("gl-direction", L("CHOISIS : de l'école, la Grand-Place est vers…", "ВИБЕРИ: від школи Гран-Плас — у напрямку…", "WYBIERZ: od szkoły Grand-Place jest w stronę…", "ELIGE: desde la escuela, la Grand-Place está hacia…"),
          [o("le sud", "півдня", "południa", "el sur", true), o("le nord", "півночі", "północy", "el norte"), o("l'est", "сходу", "wschodu", "el este")],
          L("La Grand-Place est plus bas sur le plan : au sud.", "Гран-Плас нижче на плані: на півдні.", "Grand-Place jest niżej na planie: na południu.", "La Grand-Place está más abajo en el plano: al sur."), DOC.plan),
        Q("gl-distance", L("CHOISIS : à quoi sert l'échelle ?", "ВИБЕРИ: для чого масштаб?", "WYBIERZ: do czego służy skala?", "ELIGE: ¿para qué sirve la escala?"),
          [o("à mesurer une distance réelle", "вимірювати справжню відстань", "do mierzenia prawdziwej odległości", "para medir una distancia real", true), o("à trouver le nord", "знаходити північ", "do znajdowania północy", "para encontrar el norte"), o("à donner la date", "показувати дату", "do podawania daty", "para dar la fecha")],
          L("L'échelle compare le plan et la réalité.", "Масштаб порівнює план і дійсність.", "Skala porównuje plan z rzeczywistością.", "La escala compara el plano con la realidad."))
      ] },
    { id: "bilan-geo-lire", titre: L("Test de fin : paysage et carte", "Підсумковий тест: пейзаж і карта", "Test końcowy: krajobraz i mapa", "Prueba final: paisaje y mapa"),
      questions: [
        Q("gl-vue", L("CHOISIS : cette photo du fort est une vue…", "ВИБЕРИ: це фото форту — вид…", "WYBIERZ: to zdjęcie fortu to widok…", "ELIGE: esta foto del fuerte es una vista…"),
          [oSol(true), oObl(), oVer()], L("Le photographe est en bas et voit la façade du mur.", "Фотограф унизу й бачить стіну спереду.", "Fotograf jest na dole i widzi mur z przodu.", "El fotógrafo está abajo y ve el muro de frente."), DOC.fort),
        Q("gl-vue", L("CHOISIS : un plan est dessiné comme une vue…", "ВИБЕРИ: план малюють як вид…", "WYBIERZ: plan rysuje się jak widok…", "ELIGE: un plano se dibuja como una vista…"),
          [oVer(true), oSol(), oObl()], L("Un plan montre l'espace vu du dessus.", "План показує простір згори.", "Plan pokazuje przestrzeń z góry.", "Un plano muestra el espacio visto desde arriba.")),
        Q("gl-plans", L("CHOISIS : dans un paysage, ce qui est le plus près est…", "ВИБЕРИ: у пейзажі найближче — це…", "WYBIERZ: w krajobrazie to, co najbliżej, to…", "ELIGE: en un paisaje, lo más cercano está…"),
          [o("au premier plan", "передній план", "pierwszy plan", "en primer plano", true), o("à l'arrière-plan", "задній план", "tło", "en el fondo"), o("au second plan", "середній план", "drugi plan", "en segundo plano")],
          L("Le premier plan est le plus proche.", "Передній план найближчий.", "Pierwszy plan jest najbliżej.", "El primer plano es el más cercano.")),
        Q("gl-legende-lire", L("CHOISIS : de l'école à la gare, tu traverses une surface bleue. C'est…", "ВИБЕРИ: від школи до вокзалу ти перетинаєш синю площу. Це…", "WYBIERZ: od szkoły do dworca przecinasz niebieską powierzchnię. To…", "ELIGE: de la escuela a la estación cruzas una superficie azul. Es…"),
          [o("une rivière", "річка", "rzeka", "un río", true), o("un bois", "ліс", "las", "un bosque"), o("un chemin de fer", "залізниця", "kolej", "una vía de tren")],
          L("La légende dit : bleu = rivière.", "Легенда: синій = річка.", "Legenda: niebieski = rzeka.", "La leyenda: azul = río."), DOC.village),
        Q("gl-figures", L("CHOISIS : sur ce plan, le chemin de fer est…", "ВИБЕРИ: на цьому плані залізниця — це…", "WYBIERZ: na tym planie kolej to…", "ELIGE: en este plano, la vía del tren es…"),
          [o("une ligne", "лінія", "linia", "una línea", true), o("une surface", "площа", "powierzchnia", "una superficie"), o("un point", "точка", "punkt", "un punto")],
          L("Une voie se dessine avec une ligne.", "Шлях малюють лінією.", "Drogę rysuje się linią.", "Una vía se dibuja con una línea."), DOC.village),
        Q("gl-direction", L("CHOISIS : de l'école, la gare est vers…", "ВИБЕРИ: від школи вокзал — у напрямку…", "WYBIERZ: od szkoły dworzec jest w stronę…", "ELIGE: desde la escuela, la estación está hacia…"),
          [o("le sud", "півдня", "południa", "el sur", true), o("le nord", "півночі", "północy", "el norte"), o("l'ouest", "заходу", "zachodu", "el oeste")],
          L("La gare est en dessous de l'école : au sud.", "Вокзал нижче школи: на півдні.", "Dworzec jest poniżej szkoły: na południu.", "La estación está debajo de la escuela: al sur."), DOC.village),
        Q("gl-direction", L("CHOISIS : la piscine est dans la partie…", "ВИБЕРИ: басейн знаходиться в частині…", "WYBIERZ: basen leży w części…", "ELIGE: la piscina está en la parte…"),
          [o("ouest", "західній", "zachodniej", "oeste", true), o("est", "східній", "wschodniej", "este")],
          L("La piscine est à gauche : à l'ouest.", "Басейн ліворуч: на заході.", "Basen jest po lewej: na zachodzie.", "La piscina está a la izquierda: al oeste."), DOC.village),
        Q("gl-distance", L("CHOISIS : sur ce plan, de l'école à la gare à vol d'oiseau, il y a environ…", "ВИБЕРИ: на цьому плані від школи до вокзалу по прямій приблизно…", "WYBIERZ: na tym planie od szkoły do dworca w linii prostej jest około…", "ELIGE: en este plano, de la escuela a la estación en línea recta hay unos…"),
          [o("300 mètres", "300 метрів", "300 metrów", "300 metros", true), o("50 mètres", "50 метрів", "50 metrów", "50 metros"), o("3 kilomètres", "3 кілометри", "3 kilometry", "3 kilómetros")],
          L("Le trait vaut 200 m. Il y a environ un trait et demi : 300 m.", "Риска = 200 м. Приблизно півтори риски: 300 м.", "Kreska = 200 m. Około półtorej kreski: 300 m.", "La raya vale 200 m. Hay una raya y media: 300 m."), DOC.village)
      ] }
  );
})();
