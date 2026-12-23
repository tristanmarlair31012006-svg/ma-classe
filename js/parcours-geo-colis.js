/* Géographie, module 7 : le voyage de mon colis (3 séquences + test de fin).
   Référentiel FHGES, géographie S2 : se situer, lire une carte, comparer des chiffres, espaces de production et d'échanges.
   Point de départ : la taxe européenne de 3 € sur les petits colis (1er juillet 2026) et Liège Airport. rn = null tant que pas relu. */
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

  const CHI = "img/geo/carte-colis-chine-liege.svg", EUR = "img/geo/carte-europe-liege.svg", GRA = "img/geo/graphique-colis-liege.svg", TAX = "img/geo/tableau-taxe-colis.svg";

  /* Vérifié le 7 décembre 2026.
     Taxe : droit de douane européen de 3 € par catégorie de produit, colis hors UE de 150 € maximum, du 1er juillet 2026 au 1er juillet 2028 (SPF Chancellerie / news.belgium.be, 16/06/2026 ; Commission européenne, 29/06/2026). Exemples officiels : deux pantalons = 3 € ; pantalon + chaussures + boucles d'oreilles = 9 €.
     Liège Airport : ouvert 24 h/24 et 7 j/7 (Air Cargo Week) ; plus de 5 millions de déclarations par jour au 1er trimestre 2026, +65 % (Belga) ; près de 60 000 articles non conformes détectés depuis début 2026 (news.belgium.be).
     Baisse des petits colis : −53 % en juillet par rapport à juillet 2025 (Douanes via AFP, 03/09/2026) ; −41 % en juillet par rapport à juin (RTBF, 14/08/2026) ; −42 % depuis le 1er juillet (Liège Airport, 14/10/2026 : aviation24, STAT Times).
     Fret total 3e trimestre : 334 467 t en 2026 contre 334 950 t en 2025 (Liège Airport) ; mouvements d'avions −6 % ; exports +18,5 % de janvier à septembre.
     Recettes : 223 millions d'euros du 29 juin au 16 août 2026 (RTBF ; DH 03/09/2026).
     Distances : calculées par T.Marlair en ligne droite (sphère). Fonds de carte : Natural Earth (domaine public). rn = null tant que pas relu. */
  const CRED = "Réalisé par T.Marlair sur un fond de carte Natural Earth (domaine public)";
  const DOC = {
    chine: { n: 1, src: CHI,
      legende: L("Carte du monde : la ligne droite entre la Chine (Shenzhen) et Liège Airport, environ 9 300 km.", "Карта світу: пряма лінія між Китаєм (Шеньчжень) і Liège Airport, близько 9 300 км.", "Mapa świata: linia prosta między Chinami (Shenzhen) a Liège Airport, około 9 300 km.", "Mapa del mundo: la línea recta entre China (Shenzhen) y Liège Airport, unos 9 300 km."),
      credit: CRED },
    europe: { n: 2, src: EUR,
      legende: L("Carte de l'Europe de l'Ouest centrée sur Liège, avec des cercles à 250, 500 et 1 000 km.", "Карта Західної Європи з центром у Льєжі та колами 250, 500 і 1 000 км.", "Mapa Europy Zachodniej wyśrodkowana na Liège, z okręgami 250, 500 i 1 000 km.", "Mapa de Europa occidental centrado en Lieja, con círculos a 250, 500 y 1 000 km."),
      credit: CRED },
    taxe: { n: 1, src: TAX,
      legende: L("Tableau : la taxe de 3 € par catégorie de produit, avec deux exemples.", "Таблиця: податок 3 євро за категорію товару, із двома прикладами.", "Tabela: opłata 3 euro za kategorię produktu, z dwoma przykładami.", "Tabla: la tasa de 3 € por categoría de producto, con dos ejemplos."),
      credit: "Réalisé par T.Marlair. Source : SPF Finances et douane belge, 16 juin 2026 (news.belgium.be)" },
    graphique: { n: 2, src: GRA,
      legende: L("Graphique : trois chiffres de baisse des petits colis à Liège Airport, et le fret total du 3e trimestre.", "Графік: три цифри зменшення кількості малих посилок у Liège Airport і загальний вантаж за 3-й квартал.", "Wykres: trzy liczby spadku małych paczek w Liège Airport i całkowity ładunek w III kwartale.", "Gráfico: tres cifras de la bajada de los paquetes pequeños en Liège Airport y la carga total del tercer trimestre."),
      credit: "Réalisé par T.Marlair. Sources : Douanes (via AFP), RTBF, Liège Airport" }
  };

  /* ---------- Chapitre (après le module 6) ---------- */
  const chapitre = { id: "geo-colis", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("7. Le voyage de mon colis", "7. Подорож моєї посилки", "7. Podróż mojej paczki", "7. El viaje de mi paquete"),
    dejaVu: [L("Tu sais te situer sur la Terre. Ici, tu suis un colis, tu lis une distance et tu compares des chiffres.", "Ти вмієш визначати місце на Землі. Тут ти стежиш за посилкою, читаєш відстань і порівнюєш цифри.", "Umiesz określać miejsce na Ziemi. Tu śledzisz paczkę, odczytujesz odległość i porównujesz liczby.", "Sabes situarte en la Tierra. Aquí sigues un paquete, lees una distancia y comparas cifras.")],
    sequences: ["g7-trajet", "g7-taxe", "g7-panier"], bilan: "bilan-geo-colis" };
  P.chapitres.splice(P.chapitres.findIndex(c => c.id === "geo-situer") + 1, 0, chapitre);

  P.sequences.push(
    { id: "g7-trajet",
      titre: L("Par où passe un colis venu de loin ?", "Яким шляхом їде посилка здалеку?", "Którędy jedzie paczka z daleka?", "¿Por dónde pasa un paquete que viene de lejos?"),
      objectif: L("Je suis le trajet d'un colis et je lis une distance sur une carte.", "Я стежу за маршрутом посилки й читаю відстань на карті.", "Śledzę trasę paczki i odczytuję odległość na mapie.", "Sigo el recorrido de un paquete y leo una distancia en un mapa."),
      criteres: [
        crit("g7t-situer", "Je situe un lieu et je lis une distance sur une carte.", "Я визначаю місце й читаю відстань на карті.", "Lokalizuję miejsce i odczytuję odległość na mapie.", "Sitúo un lugar y leo una distancia en un mapa."),
        crit("g7t-pourquoi", "J'explique pourquoi un lieu est choisi pour une activité.", "Я пояснюю, чому місце обрали для діяльності.", "Wyjaśniam, dlaczego wybrano miejsce do działalności.", "Explico por qué se elige un lugar para una actividad.")
      ],
      etapes: [
        { type: "ressource", titre: L("Un colis, un aéroport, une carte", "Посилка, аеропорт, карта", "Paczka, lotnisko, mapa", "Un paquete, un aeropuerto, un mapa"),
          contenu: { textes: [
            L("Tu commandes un objet sur un site étranger. Il peut arriver de Chine en avion-cargo. Beaucoup de ces colis passent par Liège Airport, à Grâce-Hollogne, tout près de Liège. (Source : Belga, 2026.)", "Ти замовляєш річ на іноземному сайті. Вона може прилетіти з Китаю вантажним літаком. Багато таких посилок проходить через Liège Airport у Грас-Оллонь, зовсім поруч із Льєжем. (Джерело: Belga, 2026.)", "Zamawiasz przedmiot na zagranicznej stronie. Może przylecieć z Chin samolotem cargo. Wiele takich paczek przechodzi przez Liège Airport w Grâce-Hollogne, tuż obok Liège. (Źródło: Belga, 2026.)", "Pides un objeto en una página extranjera. Puede llegar de China en un avión de carga. Muchos de estos paquetes pasan por Liège Airport, en Grâce-Hollogne, muy cerca de Lieja. (Fuente: Belga, 2026.)"),
            L("En ligne droite, il y a environ 9 300 km entre Shenzhen (Chine) et Liège. Au premier trimestre 2026, l'aéroport a reçu plus de 5 millions de déclarations de douane par jour, soit 65 % de plus qu'un an avant. (Source : Belga, 2026.)", "По прямій від Шеньчженя (Китай) до Льєжа близько 9 300 км. У першому кварталі 2026 року аеропорт отримував понад 5 мільйонів митних декларацій на день, на 65 % більше, ніж роком раніше. (Джерело: Belga, 2026.)", "W linii prostej z Shenzhen (Chiny) do Liège jest około 9 300 km. W pierwszym kwartale 2026 roku lotnisko przyjmowało ponad 5 milionów zgłoszeń celnych dziennie, czyli o 65 % więcej niż rok wcześniej. (Źródło: Belga, 2026.)", "En línea recta hay unos 9 300 km entre Shenzhen (China) y Lieja. En el primer trimestre de 2026, el aeropuerto recibió más de 5 millones de declaraciones de aduana al día, un 65 % más que un año antes. (Fuente: Belga, 2026.)"),
            L("Cet aéroport est ouvert 24 heures sur 24 et 7 jours sur 7. Les avions-cargo peuvent donc arriver de nuit. (Source : Air Cargo Week.)", "Цей аеропорт працює 24 години на добу, 7 днів на тиждень. Тому вантажні літаки можуть прилітати вночі. (Джерело: Air Cargo Week.)", "To lotnisko jest czynne 24 godziny na dobę, 7 dni w tygodniu. Samoloty cargo mogą więc przylatywać nocą. (Źródło: Air Cargo Week.)", "Este aeropuerto está abierto las 24 horas del día, los 7 días de la semana. Por eso los aviones de carga pueden llegar de noche. (Fuente: Air Cargo Week.)"),
            L("Sur la carte de l'Europe, Liège est au centre. Bruxelles, Amsterdam, Francfort et Paris sont à moins de 300 km. Un responsable de l'aéroport dit que cette position est un avantage : c'est son avis, pas un chiffre neutre. (Source : Air Cargo Week.)", "На карті Європи Льєж посередині. Брюссель, Амстердам, Франкфурт і Париж — менш ніж за 300 км. Представник аеропорту каже, що це розташування — перевага: це його думка, а не нейтральна цифра. (Джерело: Air Cargo Week.)", "Na mapie Europy Liège leży pośrodku. Bruksela, Amsterdam, Frankfurt i Paryż są mniej niż 300 km stąd. Przedstawiciel lotniska mówi, że takie położenie to zaleta: to jego opinia, a nie neutralna liczba. (Źródło: Air Cargo Week.)", "En el mapa de Europa, Lieja está en el centro. Bruselas, Ámsterdam, Fráncfort y París están a menos de 300 km. Un responsable del aeropuerto dice que esta posición es una ventaja: es su opinión, no una cifra neutral. (Fuente: Air Cargo Week.)")
          ], docs: [DOC.chine, DOC.europe] } },
        { type: "activite", activite: "g7-act-trajet" },
        { type: "minitest", test: "test-g7-trajet" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Beaucoup de colis venus de Chine arrivent en avion à Liège Airport, ouvert jour et nuit.", "Багато посилок із Китаю прилітає літаком до Liège Airport, який працює вдень і вночі.", "Wiele paczek z Chin przylatuje samolotem na Liège Airport, które działa dniem i nocą.", "Muchos paquetes de China llegan en avión a Liège Airport, que está abierto de día y de noche."),
          L("Liège est à environ 9 300 km de Shenzhen, mais près de grandes villes d'Europe.", "Льєж приблизно за 9 300 км від Шеньчженя, але поруч із великими містами Європи.", "Liège jest około 9 300 km od Shenzhen, ale blisko dużych miast Europy.", "Lieja está a unos 9 300 km de Shenzhen, pero cerca de grandes ciudades de Europa."),
          L("Quand une personne parle de son propre aéroport, je me demande : est-ce un fait ou une opinion ?", "Коли людина говорить про свій аеропорт, я питаю себе: це факт чи думка?", "Gdy ktoś mówi o swoim lotnisku, pytam siebie: czy to fakt, czy opinia?", "Cuando una persona habla de su propio aeropuerto, me pregunto: ¿es un hecho o una opinión?")
        ] } }
      ] },

    { id: "g7-taxe",
      titre: L("Que s'est-il passé à Liège en juillet 2026 ?", "Що сталося в Льєжі в липні 2026 року?", "Co stało się w Liège w lipcu 2026 roku?", "¿Qué pasó en Lieja en julio de 2026?"),
      objectif: L("Je lis un graphique et je compare des chiffres qui ne disent pas la même chose.", "Я читаю графік і порівнюю цифри, які кажуть різне.", "Czytam wykres i porównuję liczby, które mówią różne rzeczy.", "Leo un gráfico y comparo cifras que no dicen lo mismo."),
      criteres: [
        crit("g7x-graphique", "Je lis un graphique et je compare des chiffres.", "Я читаю графік і порівнюю цифри.", "Czytam wykres i porównuję liczby.", "Leo un gráfico y comparo cifras."),
        crit("g7x-source", "Je vérifie la période comparée avant de croire un chiffre.", "Я перевіряю, які періоди порівнюють, перш ніж вірити цифрі.", "Sprawdzam, jakie okresy porównano, zanim uwierzę liczbie.", "Compruebo qué periodos se comparan antes de creer una cifra.")
      ],
      etapes: [
        { type: "ressource", titre: L("La taxe et les chiffres", "Податок і цифри", "Opłata i liczby", "La tasa y las cifras"),
          contenu: { textes: [
            L("Depuis le 1er juillet 2026, l'Union européenne applique un droit de douane de 3 € par catégorie de produit sur les petits colis venus de hors UE (150 € maximum). La mesure dure jusqu'au 1er juillet 2028. Avant, ces colis ne payaient pas ce droit. (Sources : SPF et news.belgium.be, 16 juin 2026 ; DH, 3 septembre 2026.)", "Від 1 липня 2026 року Європейський Союз стягує мито 3 євро за категорію товару з малих посилок із країн поза ЄС (до 150 євро). Захід діятиме до 1 липня 2028 року. Раніше такі посилки не платили цього мита. (Джерела: SPF і news.belgium.be, 16 червня 2026; DH, 3 вересня 2026.)", "Od 1 lipca 2026 roku Unia Europejska pobiera cło 3 € za kategorię produktu od małych paczek spoza UE (maksymalnie 150 €). Środek obowiązuje do 1 lipca 2028 roku. Wcześniej takie paczki nie płaciły tego cła. (Źródła: SPF i news.belgium.be, 16 czerwca 2026; DH, 3 września 2026.)", "Desde el 1 de julio de 2026, la Unión Europea aplica un derecho de aduana de 3 € por categoría de producto a los paquetes pequeños de fuera de la UE (máximo 150 €). La medida dura hasta el 1 de julio de 2028. Antes, estos paquetes no pagaban este derecho. (Fuentes: SPF y news.belgium.be, 16 de junio de 2026; DH, 3 de septiembre de 2026.)"),
            L("Entre le 29 juin et le 16 août 2026, cette taxe a rapporté 223 millions d'euros en Belgique. (Source : RTBF.)", "Між 29 червня й 16 серпня 2026 року цей податок приніс у Бельгії 223 мільйони євро. (Джерело: RTBF.)", "Między 29 czerwca a 16 sierpnia 2026 roku ta opłata przyniosła w Belgii 223 miliony euro. (Źródło: RTBF.)", "Entre el 29 de junio y el 16 de agosto de 2026, esta tasa recaudó 223 millones de euros en Bélgica. (Fuente: RTBF.)"),
            L("À Liège Airport, le nombre de petits colis a beaucoup baissé. Mais trois sources donnent trois chiffres : −53 %, −41 % et −42 %. Regarde ce que chaque chiffre compare.", "У Liège Airport кількість малих посилок сильно зменшилася. Але три джерела дають три цифри: −53 %, −41 % і −42 %. Подивись, що порівнює кожна цифра.", "Na Liège Airport liczba małych paczek mocno spadła. Ale trzy źródła podają trzy liczby: −53 %, −41 % i −42 %. Zobacz, co porównuje każda z nich.", "En Liège Airport, el número de paquetes pequeños bajó mucho. Pero tres fuentes dan tres cifras: −53 %, −41 % y −42 %. Mira qué compara cada cifra."),
            L("Le fret total du 3e trimestre est presque pareil : 334 467 tonnes en 2026 contre 334 950 en 2025. Les avions ont été 6 % moins nombreux. Les exportations ont augmenté de 18,5 % entre janvier et septembre. (Source : Liège Airport, octobre 2026.)", "Загальний вантаж за 3-й квартал майже той самий: 334 467 тонн у 2026 році проти 334 950 у 2025-му. Літаків було на 6 % менше. Експорт зріс на 18,5 % із січня по вересень. (Джерело: Liège Airport, жовтень 2026.)", "Całkowity ładunek w III kwartale jest prawie taki sam: 334 467 ton w 2026 roku wobec 334 950 w 2025. Samolotów było o 6 % mniej. Eksport wzrósł o 18,5 % od stycznia do września. (Źródło: Liège Airport, październik 2026.)", "La carga total del tercer trimestre es casi igual: 334 467 toneladas en 2026 frente a 334 950 en 2025. Hubo un 6 % menos de aviones. Las exportaciones subieron un 18,5 % entre enero y septiembre. (Fuente: Liège Airport, octubre de 2026.)")
          ], docs: [DOC.taxe, DOC.graphique] } },
        { type: "activite", activite: "g7-act-taxe" },
        { type: "minitest", test: "test-g7-taxe" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Depuis le 1er juillet 2026, un petit colis venu de hors UE paie 3 € par catégorie de produit.", "Від 1 липня 2026 року мала посилка з-поза ЄС платить 3 євро за категорію товару.", "Od 1 lipca 2026 roku mała paczka spoza UE płaci 3 € za kategorię produktu.", "Desde el 1 de julio de 2026, un paquete pequeño de fuera de la UE paga 3 € por categoría de producto."),
          L("Les petits colis ont fortement baissé à Liège, mais le fret total est resté presque stable.", "Малих посилок у Льєжі стало значно менше, але загальний вантаж майже не змінився.", "Małych paczek w Liège jest znacznie mniej, ale całkowity ładunek został prawie taki sam.", "Los paquetes pequeños bajaron mucho en Lieja, pero la carga total casi no cambió."),
          L("Avant de croire un pourcentage, je regarde quelles périodes on compare.", "Перш ніж вірити відсотку, я дивлюся, які періоди порівнюють.", "Zanim uwierzę w procent, sprawdzam, jakie okresy się porównuje.", "Antes de creer un porcentaje, miro qué periodos se comparan.")
        ] } }
      ] },

    { id: "g7-panier",
      titre: L("Et moi, quand je commande en ligne ?", "А я, коли замовляю онлайн?", "A ja, gdy zamawiam przez internet?", "¿Y yo, cuando pido por internet?"),
      objectif: L("Je calcule la taxe d'un colis et je donne un conseil à un consommateur.", "Я обчислюю податок на посилку й даю пораду споживачеві.", "Obliczam opłatę od paczki i daję radę konsumentowi.", "Calculo la tasa de un paquete y doy un consejo a un consumidor."),
      criteres: [
        crit("g7p-calcul", "Je calcule la taxe d'un colis avec la règle des catégories.", "Я обчислюю податок на посилку за правилом категорій.", "Obliczam opłatę od paczki według reguły kategorii.", "Calculo la tasa de un paquete con la regla de las categorías."),
        crit("g7p-conseil", "Je donne un conseil de consommateur appuyé sur un fait.", "Я даю пораду споживачеві, спираючись на факт.", "Daję radę konsumentowi opartą na fakcie.", "Doy un consejo de consumidor apoyado en un hecho.")
      ],
      etapes: [
        { type: "ressource", titre: L("Ce que je paie, ce que les douanes contrôlent", "Що я плачу і що контролює митниця", "Co płacę i co kontroluje cło", "Lo que pago y lo que controla la aduana"),
          contenu: { textes: [
            L("La taxe se calcule par catégorie de produit, pas par colis. Deux pantalons : une seule catégorie, donc 3 €. Un pantalon, une paire de chaussures et des boucles d'oreilles : trois catégories, donc 9 €. Le transporteur peut aussi ajouter des frais de dédouanement. (Source : news.belgium.be, 16 juin 2026.)", "Податок рахують за категорією товару, а не за посилкою. Дві пари штанів — одна категорія, отже 3 євро. Штани, пара взуття й сережки — три категорії, отже 9 євро. Перевізник може також додати плату за митне оформлення. (Джерело: news.belgium.be, 16 червня 2026.)", "Opłatę liczy się za kategorię produktu, a nie za paczkę. Dwie pary spodni to jedna kategoria, czyli 3 €. Spodnie, buty i kolczyki to trzy kategorie, czyli 9 €. Przewoźnik może też doliczyć opłatę za odprawę celną. (Źródło: news.belgium.be, 16 czerwca 2026.)", "La tasa se calcula por categoría de producto, no por paquete. Dos pantalones: una sola categoría, así que 3 €. Un pantalón, un par de zapatos y unos pendientes: tres categorías, así que 9 €. El transportista también puede añadir gastos de despacho de aduana. (Fuente: news.belgium.be, 16 de junio de 2026.)"),
            L("La douane ne contrôle pas seulement l'argent. À Liège Airport, près de 60 000 articles non conformes ont été repérés depuis le début de 2026, notamment des contrefaçons et des produits dangereux. (Source : news.belgium.be, 2026.)", "Митниця контролює не лише гроші. У Liège Airport з початку 2026 року виявили майже 60 000 невідповідних товарів, зокрема підробки й небезпечні вироби. (Джерело: news.belgium.be, 2026.)", "Cło nie kontroluje tylko pieniędzy. Na Liège Airport od początku 2026 roku wykryto prawie 60 000 niezgodnych artykułów, w tym podróbki i produkty niebezpieczne. (Źródło: news.belgium.be, 2026.)", "La aduana no controla solo el dinero. En Liège Airport se han detectado casi 60 000 artículos no conformes desde principios de 2026, entre ellos falsificaciones y productos peligrosos. (Fuente: news.belgium.be, 2026.)")
          ], docs: [DOC.taxe] } },
        { type: "activite", activite: "g7-act-panier" },
        { type: "minitest", test: "test-g7-panier" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("La taxe de 3 € se paie par catégorie de produit : deux pantalons = 3 €, trois catégories = 9 €.", "Податок 3 євро платять за категорію товару: дві пари штанів = 3 євро, три категорії = 9 євро.", "Opłatę 3 € płaci się za kategorię produktu: dwie pary spodni = 3 €, trzy kategorie = 9 €.", "La tasa de 3 € se paga por categoría de producto: dos pantalones = 3 €, tres categorías = 9 €."),
          L("Avant de payer, je regarde le prix total : produit, taxe et frais éventuels.", "Перш ніж платити, я дивлюся на загальну ціну: товар, податок і можливі витрати.", "Zanim zapłacę, patrzę na cenę całkowitą: produkt, opłata i ewentualne koszty.", "Antes de pagar, miro el precio total: producto, tasa y posibles gastos."),
          L("La douane vérifie aussi la sécurité des produits.", "Митниця перевіряє також безпеку товарів.", "Cło sprawdza także bezpieczeństwo produktów.", "La aduana también comprueba la seguridad de los productos.")
        ] } }
      ] }
  );

  const CHI_IMG = IMG(CHI, "Réalisé par T.Marlair. Fonds de carte : Natural Earth.", "Виконав T.Marlair. Основа карти: Natural Earth.", "Wykonał T.Marlair. Mapa podkładowa: Natural Earth.", "Hecho por T.Marlair. Mapa base: Natural Earth.");
  const EUR_IMG = IMG(EUR, "Réalisé par T.Marlair. Fonds de carte : Natural Earth.", "Виконав T.Marlair. Основа карти: Natural Earth.", "Wykonał T.Marlair. Mapa podkładowa: Natural Earth.", "Hecho por T.Marlair. Mapa base: Natural Earth.");
  const GRA_IMG = IMG(GRA, "Réalisé par T.Marlair. Sources : Douanes (AFP), RTBF, Liège Airport.", "Виконав T.Marlair. Джерела: Митниця (AFP), RTBF, Liège Airport.", "Wykonał T.Marlair. Źródła: Cło (AFP), RTBF, Liège Airport.", "Hecho por T.Marlair. Fuentes: Aduana (AFP), RTBF, Liège Airport.");
  const TAX_IMG = IMG(TAX, "Réalisé par T.Marlair. Source : news.belgium.be.", "Виконав T.Marlair. Джерело: news.belgium.be.", "Wykonał T.Marlair. Źródło: news.belgium.be.", "Hecho por T.Marlair. Fuente: news.belgium.be.");
  const PTS_E = () => [pt("lg", 50.0, 51.6), pt("par", 43.7, 59.1), pt("lon", 39.3, 47.2), pt("ber", 64.9, 42.3), pt("vie", 72.4, 59.8)];
  const BRAVO = L("Bravo !", "Молодець!", "Brawo!", "¡Bien!");
  const MICRO_AIDE = L("Si tu es bloqué, relis le texte du dossier.", "Якщо застряг, перечитай текст у матеріалах.", "Jeśli utkniesz, przeczytaj tekst w aktach.", "Si te atascas, vuelve a leer el texto del dossier.");

  D.activites.push(
    { id: "g7-act-trajet", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je suis le trajet du colis", "Я стежу за маршрутом посилки", "Śledzę trasę paczki", "Sigo el recorrido del paquete"),
      objectif: L("Je lis une distance et je situe Liège en Europe.", "Я читаю відстань і визначаю місце Льєжа в Європі.", "Odczytuję odległość i lokalizuję Liège w Europie.", "Leo una distancia y sitúo Lieja en Europa."),
      etapes: [
        CHOIX(L("Quelle est la distance en ligne droite entre la Chine (Shenzhen) et Liège ?", "Яка відстань по прямій між Китаєм (Шеньчжень) і Льєжем?", "Jaka jest odległość w linii prostej między Chinami (Shenzhen) a Liège?", "¿Cuál es la distancia en línea recta entre China (Shenzhen) y Lieja?"),
          [opt("a", "environ 9 300 km", "близько 9 300 км", "około 9 300 km", "unos 9 300 km", true), opt("b", "environ 930 km", "близько 930 км", "około 930 km", "unos 930 km"), opt("c", "environ 93 000 km", "близько 93 000 км", "około 93 000 km", "unos 93 000 km")],
          L("Oui : c'est la distance écrite sur la carte.", "Так: це відстань, написана на карті.", "Tak: to odległość podana na mapie.", "Sí: es la distancia escrita en el mapa."),
          L("Pas encore. Lis le texte écrit en rouge sur la carte.", "Ще ні. Прочитай червоний текст на карті.", "Jeszcze nie. Przeczytaj czerwony napis na mapie.", "Todavía no. Lee el texto escrito en rojo en el mapa."),
          [L("Le tour de la Terre mesure environ 40 000 km : 93 000 km serait trop.", "Довжина екватора Землі близько 40 000 км: 93 000 км було б забагато.", "Obwód Ziemi to około 40 000 km: 93 000 km to za dużo.", "La vuelta a la Tierra mide unos 40 000 km: 93 000 km sería demasiado.")], CHI_IMG),
        CARTE(L("TOUCHE le repère posé sur LIÈGE, au centre des cercles rouges.", "ТОРКНИСЯ позначки на ЛЬЄЖІ, у центрі червоних кіл.", "DOTKNIJ znacznika na LIÈGE, w środku czerwonych okręgów.", "TOCA la marca puesta en LIEJA, en el centro de los círculos rojos."), EUR, PTS_E(), "lg",
          L("Oui ! Liège est le centre de la carte.", "Так! Льєж — центр карти.", "Tak! Liège jest środkiem mapy.", "¡Sí! Lieja es el centro del mapa."),
          L("Pas encore. Cherche le grand point violet.", "Ще ні. Шукай велику фіолетову крапку.", "Jeszcze nie. Szukaj dużej fioletowej kropki.", "Todavía no. Busca el punto morado grande."),
          [MICRO_AIDE]),
        CLASSER(L("CLASSE chaque ville : à moins de 500 km de Liège ou à plus de 500 km ? (Le cercle plein rouge fait 500 km.)", "РОЗПОДІЛИ кожне місто: менш ніж 500 км від Льєжа чи більш ніж 500 км? (Суцільне червоне коло — 500 км.)", "PRZYPORZĄDKUJ każde miasto: mniej niż 500 km od Liège czy więcej niż 500 km? (Pełny czerwony okrąg to 500 km.)", "CLASIFICA cada ciudad: ¿a menos de 500 km de Lieja o a más de 500 km? (El círculo rojo continuo mide 500 km.)"),
          [bac("m", "Moins de 500 km", "Менш ніж 500 км", "Mniej niż 500 km", "Menos de 500 km"), bac("p", "Plus de 500 km", "Більш ніж 500 км", "Więcej niż 500 km", "Más de 500 km")],
          [el("a", "Bruxelles", "Брюссель", "Bruksela", "Bruselas", "m"), el("b", "Berlin", "Берлін", "Berlin", "Berlín", "p"), el("c", "Amsterdam", "Амстердам", "Amsterdam", "Ámsterdam", "m"), el("d", "Vienne", "Відень", "Wiedeń", "Viena", "p"), el("e", "Paris", "Париж", "Paryż", "París", "m"), el("f", "Londres", "Лондон", "Londyn", "Londres", "m")],
          BRAVO,
          L("Pas encore. Une ville dans le cercle plein est à moins de 500 km.", "Ще ні. Місто всередині суцільного кола — менш ніж за 500 км.", "Jeszcze nie. Miasto wewnątrz pełnego okręgu jest mniej niż 500 km stąd.", "Todavía no. Una ciudad dentro del círculo continuo está a menos de 500 km."),
          [L("Berlin et Vienne sont dehors du cercle plein.", "Берлін і Відень — поза суцільним колом.", "Berlin i Wiedeń są poza pełnym okręgiem.", "Berlín y Viena están fuera del círculo continuo.")]),
        CHOIX(L("Un responsable de Liège Airport dit que la position de l'aéroport est excellente. Cette phrase est…", "Представник Liège Airport каже, що розташування аеропорту чудове. Це речення — …", "Przedstawiciel Liège Airport mówi, że położenie lotniska jest doskonałe. To zdanie jest…", "Un responsable de Liège Airport dice que la posición del aeropuerto es excelente. Esta frase es…"),
          [opt("o", "l'avis de quelqu'un qui défend son aéroport", "думка людини, яка захищає свій аеропорт", "opinią kogoś, kto broni swojego lotniska", "la opinión de alguien que defiende su aeropuerto", true), opt("f", "un fait prouvé par une carte neutre", "доведений факт на нейтральній карті", "udowodniony fakt na neutralnej mapie", "un hecho probado por un mapa neutral"), opt("m", "une erreur", "помилка", "błąd", "un error")],
          L("Oui : la carte montre les distances, mais « excellente » est un avis.", "Так: карта показує відстані, але «чудове» — це думка.", "Tak: mapa pokazuje odległości, ale „doskonałe” to opinia.", "Sí: el mapa muestra distancias, pero «excelente» es una opinión."),
          L("Pas encore. Qui parle ? Pour qui travaille-t-il ?", "Ще ні. Хто говорить? Для кого він працює?", "Jeszcze nie. Kto mówi? Dla kogo pracuje?", "Todavía no. ¿Quién habla? ¿Para quién trabaja?"),
          [L("Regarde la phrase « c'est son avis » dans le dossier.", "Подивись на фразу «це його думка» в матеріалах.", "Spójrz na zdanie „to jego opinia” w aktach.", "Mira la frase «es su opinión» en el dossier.")]),
        ECRIRE(L("EXPLIQUE pourquoi Liège est un bon endroit pour un aéroport de colis. Donne deux raisons : une raison avec l'horaire et une raison avec la carte.", "ПОЯСНИ, чому Льєж — добре місце для аеропорту посилок. Назви дві причини: одну про розклад і одну за картою.", "WYJAŚNIJ, dlaczego Liège to dobre miejsce na lotnisko paczek. Podaj dwa powody: jeden o godzinach pracy i jeden z mapy.", "EXPLICA por qué Lieja es un buen lugar para un aeropuerto de paquetes. Da dos razones: una con el horario y otra con el mapa."),
          ["Première raison (l'horaire) :", "Deuxième raison (la carte) :"], "Première raison…",
          [L("L'aéroport est ouvert jour et nuit. Sur la carte, Liège est près de grandes villes.", "Аеропорт працює вдень і вночі. На карті Льєж поруч із великими містами.", "Lotnisko działa dniem i nocą. Na mapie Liège leży blisko dużych miast.", "El aeropuerto está abierto de día y de noche. En el mapa, Lieja está cerca de grandes ciudades.")]),
        AUTO("CHOISIS : est-ce que tu sais lire une distance et expliquer le choix d'un lieu ?", "ВИБЕРИ: чи вмієш ти читати відстань і пояснювати вибір місця?", "WYBIERZ: czy umiesz odczytać odległość i wyjaśnić wybór miejsca?", "ELIGE: ¿sabes leer una distancia y explicar la elección de un lugar?")
      ] },

    { id: "g7-act-taxe", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je lis les chiffres de la taxe", "Я читаю цифри податку", "Czytam liczby dotyczące opłaty", "Leo las cifras de la tasa"),
      objectif: L("Je lis un graphique et je vérifie les périodes comparées.", "Я читаю графік і перевіряю періоди, які порівнюють.", "Czytam wykres i sprawdzam porównywane okresy.", "Leo un gráfico y compruebo los periodos comparados."),
      etapes: [
        CHOIX(L("Dans le graphique, quelle est la plus grande baisse de petits colis ?", "На графіку яке найбільше зменшення малих посилок?", "Na wykresie, jaki jest największy spadek małych paczek?", "En el gráfico, ¿cuál es la mayor bajada de paquetes pequeños?"),
          [opt("a", "−53 %", "−53 %", "−53 %", "−53 %", true), opt("b", "−42 %", "−42 %", "−42 %", "−42 %"), opt("c", "−41 %", "−41 %", "−41 %", "−41 %")],
          L("Oui : la barre la plus longue est −53 %.", "Так: найдовша смужка — −53 %.", "Tak: najdłuższy słupek to −53 %.", "Sí: la barra más larga es −53 %."),
          L("Pas encore. Cherche la barre la plus longue.", "Ще ні. Шукай найдовшу смужку.", "Jeszcze nie. Szukaj najdłuższego słupka.", "Todavía no. Busca la barra más larga."),
          [MICRO_AIDE], GRA_IMG),
        CHOIX(L("Pourquoi les trois chiffres (−53 %, −41 %, −42 %) sont-ils différents ?", "Чому три цифри (−53 %, −41 %, −42 %) різні?", "Dlaczego trzy liczby (−53 %, −41 %, −42 %) są różne?", "¿Por qué las tres cifras (−53 %, −41 %, −42 %) son diferentes?"),
          [opt("p", "Ils comparent des périodes différentes.", "Вони порівнюють різні періоди.", "Porównują różne okresy.", "Comparan periodos diferentes.", true), opt("e", "Deux sources se sont trompées.", "Два джерела помилилися.", "Dwa źródła się pomyliły.", "Dos fuentes se equivocaron."), opt("h", "Les colis changent de nom.", "Посилки змінюють назву.", "Paczki zmieniają nazwę.", "Los paquetes cambian de nombre.")],
          L("Oui : juillet 2026 comparé à juillet 2025, juillet comparé à juin, ou depuis le 1er juillet.", "Так: липень 2026 проти липня 2025, липень проти червня або від 1 липня.", "Tak: lipiec 2026 z lipcem 2025, lipiec z czerwcem albo od 1 lipca.", "Sí: julio de 2026 con julio de 2025, julio con junio o desde el 1 de julio."),
          L("Pas encore. Relis la ligne en gras sous chaque barre du graphique.", "Ще ні. Перечитай жирний рядок під кожною смужкою графіка.", "Jeszcze nie. Przeczytaj pogrubiony wiersz pod każdym słupkiem wykresu.", "Todavía no. Vuelve a leer la línea en negrita bajo cada barra del gráfico."),
          [L("Compare « juillet 2026 comparé à… » dans les trois lignes.", "Порівняй «липень 2026 проти…» у трьох рядках.", "Porównaj „lipiec 2026 w porównaniu z…” w trzech wierszach.", "Compara «julio de 2026 comparado con…» en las tres líneas.")], GRA_IMG),
        ORDRE(L("RANGE ces événements dans l'ordre du temps.", "РОЗТАШУЙ ці події в порядку часу.", "UŁÓŻ te wydarzenia w kolejności czasu.", "ORDENA estos hechos en orden cronológico."),
          [el("a", "16 juin 2026 : le SPF Finances présente la méthode à Liège Airport", "16 червня 2026: SPF Finances представляє метод у Liège Airport", "16 czerwca 2026: SPF Finances przedstawia metodę na Liège Airport", "16 de junio de 2026: el SPF Finanzas presenta el método en Liège Airport"),
           el("b", "1er juillet 2026 : la taxe de 3 € commence", "1 липня 2026: починає діяти податок 3 євро", "1 lipca 2026: zaczyna obowiązywać opłata 3 €", "1 de julio de 2026: empieza la tasa de 3 €"),
           el("c", "14 août 2026 : la RTBF annonce −41 % en juillet", "14 серпня 2026: RTBF повідомляє про −41 % у липні", "14 sierpnia 2026: RTBF podaje −41 % w lipcu", "14 de agosto de 2026: la RTBF anuncia −41 % en julio"),
           el("d", "3 septembre 2026 : les Douanes donnent −53 % en juillet", "3 вересня 2026: Митниця повідомляє про −53 % у липні", "3 września 2026: Cło podaje −53 % w lipcu", "3 de septiembre de 2026: la Aduana da −53 % en julio"),
           el("e", "14 octobre 2026 : Liège Airport parle de −42 % depuis le 1er juillet", "14 жовтня 2026: Liège Airport говорить про −42 % від 1 липня", "14 października 2026: Liège Airport mówi o −42 % od 1 lipca", "14 de octubre de 2026: Liège Airport habla de −42 % desde el 1 de julio")],
          L("Bravo ! Tu as remonté le fil de l'actualité.", "Молодець! Ти відтворив хід подій.", "Brawo! Odtworzyłeś bieg wydarzeń.", "¡Bien! Has reconstruido el hilo de la actualidad."),
          L("Pas encore. Cherche d'abord la date la plus proche de juin.", "Ще ні. Спочатку знайди дату, найближчу до червня.", "Jeszcze nie. Najpierw znajdź datę najbliższą czerwca.", "Todavía no. Busca primero la fecha más cercana a junio."),
          [L("Les dates sont écrites au début de chaque phrase.", "Дати написані на початку кожного речення.", "Daty są napisane na początku każdego zdania.", "Las fechas están escritas al principio de cada frase.")]),
        ECRIRE(L("Un titre de journal dit : « Le fret de Liège Airport s'effondre ». Est-ce vrai ? ÉCRIS ta réponse avec deux chiffres du graphique.", "Заголовок газети: «Вантажні перевезення Liège Airport рухнули». Це правда? НАПИШИ відповідь із двома цифрами з графіка.", "Tytuł w gazecie: „Ładunki Liège Airport się załamują”. Czy to prawda? NAPISZ odpowiedź z dwiema liczbami z wykresu.", "Un titular dice: «La carga de Liège Airport se hunde». ¿Es verdad? ESCRIBE tu respuesta con dos cifras del gráfico."),
          ["Le titre est vrai pour… mais pas pour…", "Deux chiffres :"], "Le titre est vrai pour…",
          [L("Compare les petits colis et le fret total du 3e trimestre.", "Порівняй малі посилки й загальний вантаж за 3-й квартал.", "Porównaj małe paczki i całkowity ładunek w III kwartale.", "Compara los paquetes pequeños y la carga total del tercer trimestre.")]),
        AUTO("CHOISIS : est-ce que tu penses à regarder la période comparée avant de croire un chiffre ?", "ВИБЕРИ: чи ти дивишся на період порівняння, перш ніж вірити цифрі?", "WYBIERZ: czy sprawdzasz okres porównania, zanim uwierzysz liczbie?", "ELIGE: ¿miras el periodo comparado antes de creer una cifra?")
      ] },

    { id: "g7-act-panier", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je calcule la taxe d'un colis", "Я обчислюю податок на посилку", "Obliczam opłatę od paczki", "Calculo la tasa de un paquete"),
      objectif: L("Je calcule avec la règle des catégories.", "Я обчислюю за правилом категорій.", "Obliczam według reguły kategorii.", "Calculo con la regla de las categorías."),
      etapes: [
        CHOIX(L("Un colis contient deux pantalons. Quelle est la taxe ?", "У посилці дві пари штанів. Який податок?", "W paczce są dwie pary spodni. Jaka jest opłata?", "Un paquete contiene dos pantalones. ¿Cuál es la tasa?"),
          [opt("a", "3 €", "3 євро", "3 €", "3 €", true), opt("b", "6 €", "6 євро", "6 €", "6 €"), opt("c", "9 €", "9 євро", "9 €", "9 €")],
          L("Oui : deux pantalons, c'est une seule catégorie.", "Так: дві пари штанів — це одна категорія.", "Tak: dwie pary spodni to jedna kategoria.", "Sí: dos pantalones son una sola categoría."),
          L("Pas encore. Compte les catégories, pas les objets.", "Ще ні. Рахуй категорії, а не речі.", "Jeszcze nie. Licz kategorie, a nie przedmioty.", "Todavía no. Cuenta las categorías, no los objetos."),
          [L("Regarde la première ligne du tableau.", "Подивись на перший рядок таблиці.", "Spójrz na pierwszy wiersz tabeli.", "Mira la primera fila de la tabla.")], TAX_IMG),
        CHOIX(L("Un colis contient un pantalon, une paire de chaussures et des boucles d'oreilles. Quelle est la taxe ?", "У посилці штани, пара взуття й сережки. Який податок?", "W paczce są spodnie, buty i kolczyki. Jaka jest opłata?", "Un paquete contiene un pantalón, un par de zapatos y unos pendientes. ¿Cuál es la tasa?"),
          [opt("a", "9 €", "9 євро", "9 €", "9 €", true), opt("b", "3 €", "3 євро", "3 €", "3 €"), opt("c", "6 €", "6 євро", "6 €", "6 €")],
          L("Oui : trois catégories × 3 € = 9 €.", "Так: три категорії × 3 євро = 9 євро.", "Tak: trzy kategorie × 3 € = 9 €.", "Sí: tres categorías × 3 € = 9 €."),
          L("Pas encore. Compte les catégories : vêtement, chaussures, bijou.", "Ще ні. Порахуй категорії: одяг, взуття, прикраса.", "Jeszcze nie. Policz kategorie: ubranie, buty, biżuteria.", "Todavía no. Cuenta las categorías: ropa, zapatos, joya."),
          [L("Chaque catégorie coûte 3 €.", "Кожна категорія коштує 3 євро.", "Każda kategoria kosztuje 3 €.", "Cada categoría cuesta 3 €.")], TAX_IMG),
        CHOIX(L("Un colis contient deux pantalons et une paire de chaussures. Quelle est la taxe ?", "У посилці дві пари штанів і пара взуття. Який податок?", "W paczce są dwie pary spodni i buty. Jaka jest opłata?", "Un paquete contiene dos pantalones y un par de zapatos. ¿Cuál es la tasa?"),
          [opt("a", "6 €", "6 євро", "6 €", "6 €", true), opt("b", "9 €", "9 євро", "9 €", "9 €"), opt("c", "3 €", "3 євро", "3 €", "3 €")],
          L("Oui : deux catégories (pantalons, chaussures) × 3 € = 6 €.", "Так: дві категорії (штани, взуття) × 3 євро = 6 євро.", "Tak: dwie kategorie (spodnie, buty) × 3 € = 6 €.", "Sí: dos categorías (pantalones, zapatos) × 3 € = 6 €."),
          L("Pas encore. Les deux pantalons comptent pour une seule catégorie.", "Ще ні. Дві пари штанів рахуються як одна категорія.", "Jeszcze nie. Dwie pary spodni liczą się jako jedna kategoria.", "Todavía no. Los dos pantalones cuentan como una sola categoría."),
          [L("Combien de catégories différentes ? Multiplie par 3 €.", "Скільки різних категорій? Помнож на 3 євро.", "Ile różnych kategorii? Pomnóż przez 3 €.", "¿Cuántas categorías diferentes? Multiplica por 3 €.")]),
        CHOIX(L("Un site étranger affiche « 8 € » pour un objet. Que dois-tu vérifier avant de payer ?", "Закордонний сайт показує «8 євро» за річ. Що треба перевірити перед оплатою?", "Zagraniczna strona pokazuje „8 €” za przedmiot. Co trzeba sprawdzić przed zapłatą?", "Una página extranjera muestra «8 €» por un objeto. ¿Qué debes comprobar antes de pagar?"),
          [opt("t", "le prix total avec la taxe et les frais éventuels", "загальну ціну з податком і можливими витратами", "cenę całkowitą z opłatą i ewentualnymi kosztami", "el precio total con la tasa y los posibles gastos", true), opt("c", "la couleur du site", "колір сайту", "kolor strony", "el color de la página"), opt("n", "rien : le prix affiché est toujours le prix final", "нічого: показана ціна завжди остаточна", "nic: podana cena zawsze jest ostateczna", "nada: el precio mostrado es siempre el final")],
          L("Oui : la taxe de 3 € par catégorie peut doubler ou tripler un petit prix.", "Так: податок 3 євро за категорію може подвоїти або потроїти малу ціну.", "Tak: opłata 3 € za kategorię może podwoić lub potroić małą cenę.", "Sí: la tasa de 3 € por categoría puede duplicar o triplicar un precio pequeño."),
          L("Pas encore. Pense à ce que tu paies en tout.", "Ще ні. Подумай, скільки ти платиш загалом.", "Jeszcze nie. Pomyśl, ile płacisz w sumie.", "Todavía no. Piensa en lo que pagas en total."),
          [MICRO_AIDE]),
        ECRIRE(L("Un ami veut commander trois objets sur un site étranger. ÉCRIS un conseil pour lui. Appuie-toi sur un fait du dossier (la taxe par catégorie ou le contrôle des douanes).", "Друг хоче замовити три речі на іноземному сайті. НАПИШИ йому пораду. Спирайся на факт із матеріалів (податок за категорією або митний контроль).", "Kolega chce zamówić trzy przedmioty na zagranicznej stronie. NAPISZ mu radę. Oprzyj się na fakcie z akt (opłata za kategorię albo kontrola celna).", "Un amigo quiere pedir tres objetos en una página extranjera. ESCRIBE un consejo para él. Apóyate en un hecho del dossier (la tasa por categoría o el control de la aduana)."),
          ["Mon conseil :", "Le fait qui le prouve :"], "Mon conseil…",
          [L("Un fait : « 3 € par catégorie » ou « 60 000 articles non conformes repérés ».", "Факт: «3 євро за категорію» або «виявлено 60 000 невідповідних товарів».", "Fakt: „3 € za kategorię” albo „wykryto 60 000 niezgodnych artykułów”.", "Un hecho: «3 € por categoría» o «60 000 artículos no conformes detectados».")]),
        AUTO("CHOISIS : est-ce que tu sais calculer la taxe d'un colis ?", "ВИБЕРИ: чи вмієш ти обчислити податок на посилку?", "WYBIERZ: czy umiesz obliczyć opłatę od paczki?", "ELIGE: ¿sabes calcular la tasa de un paquete?")
      ] }
  );

  P.tests.push(
    { id: "test-g7-trajet", titre: L("Mini-test : le trajet du colis", "Міні-тест: шлях посилки", "Mini-test: trasa paczki", "Mini-prueba: el recorrido del paquete"),
      questions: [
        Q("g7t-situer", L("CHOISIS : la distance en ligne droite entre Shenzhen et Liège est d'environ…", "ВИБЕРИ: відстань по прямій між Шеньчженем і Льєжем — близько…", "WYBIERZ: odległość w linii prostej między Shenzhen a Liège to około…", "ELIGE: la distancia en línea recta entre Shenzhen y Lieja es de unos…"),
          [o("9 300 km", "9 300 км", "9 300 km", "9 300 km", true), o("930 km", "930 км", "930 km", "930 km"), o("93 km", "93 км", "93 km", "93 km")],
          L("La carte écrit 9 300 km.", "На карті написано 9 300 км.", "Na mapie jest napisane 9 300 km.", "El mapa dice 9 300 km."), DOC.chine),
        Q("g7t-situer", L("CHOISIS : une de ces villes est à plus de 500 km de Liège.", "ВИБЕРИ: одне з цих міст — далі ніж за 500 км від Льєжа.", "WYBIERZ: jedno z tych miast jest dalej niż 500 km od Liège.", "ELIGE: una de estas ciudades está a más de 500 km de Lieja."),
          [o("Vienne", "Відень", "Wiedeń", "Viena", true), o("Bruxelles", "Брюссель", "Bruksela", "Bruselas"), o("Amsterdam", "Амстердам", "Amsterdam", "Ámsterdam")],
          L("Vienne est en dehors du cercle plein de 500 km.", "Відень поза суцільним колом 500 км.", "Wiedeń jest poza pełnym okręgiem 500 km.", "Viena está fuera del círculo continuo de 500 km."), Object.assign({}, DOC.europe, { n: 1 })),
        Q("g7t-pourquoi", L("CHOISIS : quelle raison explique que des avions-cargo puissent arriver de nuit à Liège ?", "ВИБЕРИ: яка причина пояснює, що вантажні літаки можуть прилітати до Льєжа вночі?", "WYBIERZ: jaki powód wyjaśnia, że samoloty cargo mogą przylatywać do Liège nocą?", "ELIGE: ¿qué razón explica que los aviones de carga puedan llegar de noche a Lieja?"),
          [o("L'aéroport est ouvert 24 h sur 24.", "Аеропорт працює 24 години на добу.", "Lotnisko jest czynne 24 godziny na dobę.", "El aeropuerto está abierto las 24 horas.", true), o("Il n'y a jamais de nuit à Liège.", "У Льєжі ніколи не буває ночі.", "W Liège nigdy nie ma nocy.", "En Lieja nunca hay noche."), o("Les colis sont légers.", "Посилки легкі.", "Paczki są lekkie.", "Los paquetes son ligeros.")],
          L("C'est écrit dans le dossier : 24 heures sur 24, 7 jours sur 7.", "Це написано в матеріалах: 24 години на добу, 7 днів на тиждень.", "Jest to napisane w aktach: 24 godziny na dobę, 7 dni w tygodniu.", "Está escrito en el dossier: 24 horas al día, 7 días a la semana."), Object.assign({}, DOC.europe, { n: 1 }))
      ] },

    { id: "test-g7-taxe", titre: L("Mini-test : les chiffres de la taxe", "Міні-тест: цифри податку", "Mini-test: liczby dotyczące opłaty", "Mini-prueba: las cifras de la tasa"),
      questions: [
        Q("g7x-graphique", L("CHOISIS : le fret total du 3e trimestre 2026 par rapport à 2025 est…", "ВИБЕРИ: загальний вантаж за 3-й квартал 2026 року порівняно з 2025-м…", "WYBIERZ: całkowity ładunek w III kwartale 2026 w porównaniu z 2025 jest…", "ELIGE: la carga total del tercer trimestre de 2026 comparada con 2025 es…"),
          [o("presque pareil", "майже такий самий", "prawie taki sam", "casi igual", true), o("deux fois plus petit", "удвічі менший", "dwa razy mniejszy", "dos veces menor"), o("deux fois plus grand", "удвічі більший", "dwa razy większy", "dos veces mayor")],
          L("Les deux barres bleues ont presque la même longueur.", "Дві сині смужки майже однакової довжини.", "Dwa niebieskie słupki mają prawie taką samą długość.", "Las dos barras azules tienen casi la misma longitud."), DOC.graphique),
        Q("g7x-source", L("CHOISIS : le chiffre −41 % compare…", "ВИБЕРИ: цифра −41 % порівнює…", "WYBIERZ: liczba −41 % porównuje…", "ELIGE: la cifra −41 % compara…"),
          [o("juillet 2026 et juin 2026", "липень 2026 і червень 2026", "lipiec 2026 i czerwiec 2026", "julio de 2026 y junio de 2026", true), o("juillet 2026 et juillet 2025", "липень 2026 і липень 2025", "lipiec 2026 i lipiec 2025", "julio de 2026 y julio de 2025"), o("2025 et 2026 en entier", "2025 і 2026 повністю", "cały 2025 i cały 2026", "todo 2025 y todo 2026")],
          L("Le graphique écrit : juillet 2026 comparé à juin 2026.", "На графіку написано: липень 2026 проти червня 2026.", "Wykres podaje: lipiec 2026 w porównaniu z czerwcem 2026.", "El gráfico dice: julio de 2026 comparado con junio de 2026."), DOC.graphique),
        Q("g7x-source", L("CHOISIS : pourquoi faut-il regarder la période comparée ?", "ВИБЕРИ: чому треба дивитися на період порівняння?", "WYBIERZ: dlaczego trzeba sprawdzić porównywany okres?", "ELIGE: ¿por qué hay que mirar el periodo comparado?"),
          [o("Le même fait peut donner des pourcentages différents.", "Той самий факт може дати різні відсотки.", "Ten sam fakt może dać różne procenty.", "El mismo hecho puede dar porcentajes diferentes.", true), o("Les pourcentages sont toujours faux.", "Відсотки завжди хибні.", "Procenty są zawsze fałszywe.", "Los porcentajes siempre son falsos."), o("Les périodes ne comptent pas.", "Періоди не мають значення.", "Okresy nie mają znaczenia.", "Los periodos no cuentan.")],
          L("−53 %, −41 % et −42 % parlent tous de la baisse, avec des comparaisons différentes.", "−53 %, −41 % і −42 % — усе про зменшення, але з різним порівнянням.", "−53 %, −41 % i −42 % dotyczą spadku, ale z różnymi porównaniami.", "−53 %, −41 % y −42 % hablan de la bajada, con comparaciones diferentes."), DOC.graphique)
      ] },

    { id: "test-g7-panier", titre: L("Mini-test : le colis et moi", "Міні-тест: посилка і я", "Mini-test: paczka i ja", "Mini-prueba: el paquete y yo"),
      questions: [
        Q("g7p-calcul", L("CHOISIS : un colis contient trois objets de trois catégories différentes. La taxe est de…", "ВИБЕРИ: у посилці три речі трьох різних категорій. Податок —…", "WYBIERZ: w paczce są trzy przedmioty z trzech różnych kategorii. Opłata wynosi…", "ELIGE: un paquete contiene tres objetos de tres categorías diferentes. La tasa es de…"),
          [o("9 €", "9 євро", "9 €", "9 €", true), o("3 €", "3 євро", "3 €", "3 €"), o("12 €", "12 євро", "12 €", "12 €")],
          L("3 catégories × 3 € = 9 €.", "3 категорії × 3 євро = 9 євро.", "3 kategorie × 3 € = 9 €.", "3 categorías × 3 € = 9 €."), DOC.taxe),
        Q("g7p-calcul", L("CHOISIS : un colis contient quatre t-shirts (même catégorie). La taxe est de…", "ВИБЕРИ: у посилці чотири футболки (одна категорія). Податок —…", "WYBIERZ: w paczce są cztery koszulki (ta sama kategoria). Opłata wynosi…", "ELIGE: un paquete contiene cuatro camisetas (misma categoría). La tasa es de…"),
          [o("3 €", "3 євро", "3 €", "3 €", true), o("12 €", "12 євро", "12 €", "12 €"), o("4 €", "4 євро", "4 €", "4 €")],
          L("Une seule catégorie : 3 €, comme pour les deux pantalons.", "Одна категорія: 3 євро, як і для двох пар штанів.", "Jedna kategoria: 3 €, tak jak przy dwóch parach spodni.", "Una sola categoría: 3 €, como con los dos pantalones."), DOC.taxe),
        Q("g7p-conseil", L("CHOISIS : quel conseil s'appuie sur un fait ?", "ВИБЕРИ: яка порада спирається на факт?", "WYBIERZ: która rada opiera się na fakcie?", "ELIGE: ¿qué consejo se apoya en un hecho?"),
          [o("« Regarde le prix total : la taxe est de 3 € par catégorie. »", "«Дивись на загальну ціну: податок — 3 євро за категорію.»", "„Patrz na cenę całkowitą: opłata to 3 € za kategorię.”", "«Mira el precio total: la tasa es de 3 € por categoría.»", true), o("« Commande, ça ira. »", "«Замовляй, усе буде добре.»", "„Zamawiaj, będzie dobrze.”", "«Pide, ya irá bien.»"), o("« Mon voisin n'aime pas les taxes. »", "«Мій сусід не любить податки.»", "„Mój sąsiad nie lubi opłat.”", "«A mi vecino no le gustan las tasas.»")],
          L("Un bon conseil cite un fait : ici 3 € par catégorie.", "Хороша порада називає факт: тут 3 євро за категорію.", "Dobra rada podaje fakt: tu 3 € za kategorię.", "Un buen consejo cita un hecho: aquí 3 € por categoría."), DOC.taxe)
      ] },

    { id: "bilan-geo-colis", titre: L("Test de fin : le voyage de mon colis", "Підсумковий тест: подорож моєї посилки", "Test końcowy: podróż mojej paczki", "Prueba final: el viaje de mi paquete"),
      questions: [
        Q("g7t-situer", L("CHOISIS : Liège est située…", "ВИБЕРИ: Льєж розташований…", "WYBIERZ: Liège leży…", "ELIGE: Lieja está situada…"),
          [o("à moins de 300 km de Bruxelles, d'Amsterdam et de Paris", "менш ніж за 300 км від Брюсселя, Амстердама й Парижа", "mniej niż 300 km od Brukseli, Amsterdamu i Paryża", "a menos de 300 km de Bruselas, Ámsterdam y París", true), o("à 9 300 km de Bruxelles", "за 9 300 км від Брюсселя", "9 300 km od Brukseli", "a 9 300 km de Bruselas"), o("à plus de 1 000 km d'Amsterdam", "далі ніж за 1 000 км від Амстердама", "dalej niż 1 000 km od Amsterdamu", "a más de 1 000 km de Ámsterdam")],
          L("Ces trois villes sont dans le cercle de 500 km, et même à moins de 300 km.", "Ці три міста в колі 500 км, навіть ближче ніж 300 км.", "Te trzy miasta są w okręgu 500 km, a nawet bliżej niż 300 km.", "Estas tres ciudades están en el círculo de 500 km, y incluso a menos de 300 km."), Object.assign({}, DOC.europe, { n: 1 })),
        Q("g7t-pourquoi", L("CHOISIS : « Notre position est excellente », dit un responsable de l'aéroport. Cette phrase est…", "ВИБЕРИ: «Наше розташування чудове», — каже представник аеропорту. Це речення —…", "WYBIERZ: „Nasze położenie jest doskonałe” — mówi przedstawiciel lotniska. To zdanie jest…", "ELIGE: «Nuestra posición es excelente», dice un responsable del aeropuerto. Esta frase es…"),
          [o("l'avis de quelqu'un qui défend son aéroport", "думка людини, яка захищає свій аеропорт", "opinią osoby broniącej swojego lotniska", "la opinión de alguien que defiende su aeropuerto", true), o("un fait neutre", "нейтральний факт", "neutralnym faktem", "un hecho neutral"), o("une carte", "карта", "mapą", "un mapa")],
          L("Il parle de son propre aéroport : c'est un avis.", "Він говорить про свій аеропорт: це думка.", "Mówi o własnym lotnisku: to opinia.", "Habla de su propio aeropuerto: es una opinión."), DOC.europe),
        Q("g7x-graphique", L("CHOISIS : quelle baisse du graphique est la plus faible ?", "ВИБЕРИ: яке зменшення на графіку найменше?", "WYBIERZ: który spadek na wykresie jest najmniejszy?", "ELIGE: ¿qué bajada del gráfico es la más pequeña?"),
          [o("−41 %", "−41 %", "−41 %", "−41 %", true), o("−42 %", "−42 %", "−42 %", "−42 %"), o("−53 %", "−53 %", "−53 %", "−53 %")],
          L("La barre la plus courte est −41 %.", "Найкоротша смужка — −41 %.", "Najkrótszy słupek to −41 %.", "La barra más corta es −41 %."), Object.assign({}, DOC.graphique, { n: 3 })),
        Q("g7x-source", L("CHOISIS : −53 % compare juillet 2026 avec…", "ВИБЕРИ: −53 % порівнює липень 2026 з…", "WYBIERZ: −53 % porównuje lipiec 2026 z…", "ELIGE: −53 % compara julio de 2026 con…"),
          [o("juillet 2025", "липнем 2025", "lipcem 2025", "julio de 2025", true), o("juin 2026", "червнем 2026", "czerwcem 2026", "junio de 2026"), o("décembre 2026", "груднем 2026", "grudniem 2026", "diciembre de 2026")],
          L("Le graphique le dit : juillet 2026 comparé à juillet 2025.", "Графік це каже: липень 2026 проти липня 2025.", "Wykres to podaje: lipiec 2026 w porównaniu z lipcem 2025.", "El gráfico lo dice: julio de 2026 comparado con julio de 2025."), Object.assign({}, DOC.graphique, { n: 3 })),
        Q("g7p-calcul", L("CHOISIS : un colis contient deux pantalons et des boucles d'oreilles. La taxe est de…", "ВИБЕРИ: у посилці дві пари штанів і сережки. Податок —…", "WYBIERZ: w paczce są dwie pary spodni i kolczyki. Opłata wynosi…", "ELIGE: un paquete contiene dos pantalones y unos pendientes. La tasa es de…"),
          [o("6 €", "6 євро", "6 €", "6 €", true), o("3 €", "3 євро", "3 €", "3 €"), o("9 €", "9 євро", "9 €", "9 €")],
          L("Deux catégories (pantalons, boucles d'oreilles) × 3 € = 6 €.", "Дві категорії (штани, сережки) × 3 євро = 6 євро.", "Dwie kategorie (spodnie, kolczyki) × 3 € = 6 €.", "Dos categorías (pantalones, pendientes) × 3 € = 6 €."), Object.assign({}, DOC.taxe, { n: 4 })),
        Q("g7p-conseil", L("CHOISIS : que contrôle aussi la douane à Liège Airport ?", "ВИБЕРИ: що ще контролює митниця в Liège Airport?", "WYBIERZ: co jeszcze kontroluje cło na Liège Airport?", "ELIGE: ¿qué más controla la aduana en Liège Airport?"),
          [o("la sécurité des produits (contrefaçons, produits dangereux)", "безпеку товарів (підробки, небезпечні вироби)", "bezpieczeństwo produktów (podróbki, produkty niebezpieczne)", "la seguridad de los productos (falsificaciones, productos peligrosos)", true), o("la météo", "погоду", "pogodę", "el tiempo"), o("la couleur des avions", "колір літаків", "kolor samolotów", "el color de los aviones")],
          L("Près de 60 000 articles non conformes ont été repérés depuis le début de 2026.", "З початку 2026 року виявили майже 60 000 невідповідних товарів.", "Od początku 2026 roku wykryto prawie 60 000 niezgodnych artykułów.", "Se han detectado casi 60 000 artículos no conformes desde principios de 2026."), Object.assign({}, DOC.taxe, { n: 4 }))
      ] }
  );
})();
