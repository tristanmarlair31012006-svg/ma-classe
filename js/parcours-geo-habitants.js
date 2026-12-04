/* Géographie, module 2 : nous sommes de plus en plus nombreux (3 séquences + test de fin).
   Référentiel FHGES, géographie S1 : relever et annoter ; répartition et évolution de la population.
   Point de départ : les chiffres Statbel publiés en juin 2026. rn = null tant que pas relu. */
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
  const MAPD = "img/geo/carte-wallonie-densite.svg", GRAPH = "img/geo/graphique-population-belgique.svg";
  const IMG = (src, fr, uk, pl, es) => ({ image: src, legendeImage: L(fr, uk, pl, es) });
  const CNA = "Réalisé par T.Marlair. ";

  /* Chiffres vérifiés le 4 décembre 2026 : Statbel (population au 1er janvier 2026), Eurostat demo_r_d3dens (densités 2024),
     Connaître la Wallonie / IWEPS (densités 2026), recensements repris de Wikipédia en anglais (graphique 1846-2011),
     Wikipédia en français (Huy 1992-2024). Les actualités sont datées : à remplacer quand elles vieillissent. */
  const DOC = {
    regions: { n: 1, src: "img/geo/tableau-regions-2026.svg",
      legende: L("Tableau de la population de la Belgique et de ses trois régions au 1er janvier 2026.", "Таблиця населення Бельгії та трьох її регіонів на 1 січня 2026 року.", "Tabela ludności Belgii i jej trzech regionów na 1 stycznia 2026.", "Tabla de la población de Bélgica y sus tres regiones a 1 de enero de 2026."),
      credit: CNA + "Données : Statbel, l'office belge de statistique (publiées en juin 2026)" },
    graph: { n: 2, src: GRAPH,
      legende: L("Graphique de l'évolution de la population de la Belgique de 1846 à 2026.", "Графік зміни населення Бельгії з 1846 до 2026 року.", "Wykres zmian ludności Belgii od 1846 do 2026 roku.", "Gráfico de la evolución de la población de Bélgica de 1846 a 2026."),
      credit: CNA + "Données : recensements (repris de Wikipédia) et Statbel (2026)" },
    carte: { n: 3, src: MAPD,
      legende: L("Carte de la densité de population des cinq provinces wallonnes en 2024.", "Карта густоти населення п'яти валлонських провінцій у 2024 році.", "Mapa gęstości zaludnienia pięciu prowincji Walonii w 2024 roku.", "Mapa de la densidad de población de las cinco provincias valonas en 2024."),
      credit: CNA + "Densités : Eurostat ; limites : © les contributeurs d'OpenStreetMap (ODbL)" },
    huy: { n: 1, src: "img/geo/tableau-huy.svg",
      legende: L("Tableau du nombre d'habitants de la commune de Huy de 1992 à 2024.", "Таблиця кількості мешканців комуни Юї з 1992 до 2024 року.", "Tabela liczby mieszkańców gminy Huy od 1992 do 2024.", "Tabla del número de habitantes del municipio de Huy de 1992 a 2024."),
      credit: CNA + "Données : Wikipédia, article « Huy », consulté le 4 décembre 2026" },
    densreg: { n: 2, src: "img/geo/tableau-densite-regions.svg",
      legende: L("Tableau de la densité de population des trois régions belges en 2026.", "Таблиця густоти населення трьох регіонів Бельгії у 2026 році.", "Tabela gęstości zaludnienia trzech regionów Belgii w 2026.", "Tabla de la densidad de población de las tres regiones belgas en 2026."),
      credit: CNA + "Données : « Connaître la Wallonie » (wallonie.be), IWEPS" }
  };

  /* ---------- Chapitre (après le module 1) ---------- */
  const chapitre = { id: "geo-habitants", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("2. Nous sommes de plus en plus nombreux", "2. Нас дедалі більше", "2. Jest nas coraz więcej", "2. Somos cada vez más"),
    dejaVu: [L("Tu sais lire une légende. Ici, tu lis des chiffres, un graphique et une carte : où y a-t-il beaucoup d'habitants ?", "Ти вмієш читати легенду. Тут ти читатимеш числа, графік і карту: де багато мешканців?", "Umiesz czytać legendę. Tutaj czytasz liczby, wykres i mapę: gdzie mieszka dużo ludzi?", "Sabes leer una leyenda. Aquí lees cifras, un gráfico y un mapa: ¿dónde hay muchos habitantes?")],
    sequences: ["gh-combien", "gh-evolution", "gh-repartition"], bilan: "bilan-geo-habitants" };
  P.chapitres.splice(P.chapitres.findIndex(c => c.id === "geo-lire") + 1, 0, chapitre);

  P.sequences.push(
    { id: "gh-combien",
      titre: L("Combien sommes-nous ?", "Скільки нас?", "Ilu nas jest?", "¿Cuántos somos?"),
      objectif: L("Je relève un nombre d'habitants et je dis d'où il vient.", "Я знаходжу кількість мешканців і кажу, звідки ці дані.", "Odczytuję liczbę mieszkańców i mówię, skąd pochodzi.", "Anoto un número de habitantes y digo de dónde viene."),
      criteres: [
        crit("gh-nombre", "Je relève un nombre dans un tableau.", "Я знаходжу число в таблиці.", "Odczytuję liczbę z tabeli.", "Anoto una cifra de una tabla."),
        crit("gh-source", "Je dis qui donne le chiffre et à quelle date.", "Я кажу, хто дає цифру і за яку дату.", "Mówię, kto podaje liczbę i z jakiej daty.", "Digo quién da la cifra y de qué fecha.")
      ],
      etapes: [
        { type: "ressource", titre: L("L'actualité : les nouveaux chiffres", "Новини: нові цифри", "Aktualności: nowe liczby", "La actualidad: las nuevas cifras"),
          contenu: { textes: [
            L("En juin 2026, Statbel, l'office belge de statistique, a publié un nouveau chiffre : au 1er janvier 2026, la Belgique comptait 11 867 634 habitants.", "У червні 2026 року Statbel, бельгійська служба статистики, опублікувала нову цифру: на 1 січня 2026 року в Бельгії було 11 867 634 мешканці.", "W czerwcu 2026 Statbel, belgijski urząd statystyczny, opublikował nową liczbę: 1 stycznia 2026 Belgia miała 11 867 634 mieszkańców.", "En junio de 2026, Statbel, la oficina belga de estadística, publicó una nueva cifra: a 1 de enero de 2026, Bélgica tenía 11 867 634 habitantes."),
            L("C'est 42 083 habitants de plus qu'un an avant.", "Це на 42 083 мешканці більше, ніж роком раніше.", "To o 42 083 mieszkańców więcej niż rok wcześniej.", "Son 42 083 habitantes más que un año antes."),
            L("Plus d'habitants, cela veut dire plus de logements, de places à l'école et dans les bus.", "Більше мешканців — це більше житла, місць у школі та в автобусах.", "Więcej mieszkańców to więcej mieszkań, miejsc w szkole i w autobusach.", "Más habitantes significa más viviendas y más plazas en la escuela y en el autobús.")
          ], docs: [DOC.regions] } },
        { type: "ressource", titre: L("Et dans le monde ?", "А у світі?", "A na świecie?", "¿Y en el mundo?"),
          contenu: { textes: [L("Dans le monde aussi, le nombre d'habitants a fortement augmenté. Ces dates sont des estimations.", "У світі кількість людей теж дуже зросла. Ці дати — приблизні оцінки.", "Na świecie liczba ludzi też mocno wzrosła. Te daty to szacunki.", "En el mundo la población también ha aumentado mucho. Estas fechas son estimaciones.")],
            liste: [
              L("vers 1800 : 1 milliard", "близько 1800: 1 мільярд", "około 1800: 1 miliard", "hacia 1800: 1000 millones"),
              L("1927 : 2 milliards", "1927: 2 мільярди", "1927: 2 miliardy", "1927: 2000 millones"),
              L("1960 : 3 milliards", "1960: 3 мільярди", "1960: 3 miliardy", "1960: 3000 millones"),
              L("1974 : 4 milliards", "1974: 4 мільярди", "1974: 4 miliardy", "1974: 4000 millones"),
              L("1987 : 5 milliards", "1987: 5 мільярдів", "1987: 5 miliardów", "1987: 5000 millones"),
              L("1999 : 6 milliards", "1999: 6 мільярдів", "1999: 6 miliardów", "1999: 6000 millones"),
              L("2011 : 7 milliards", "2011: 7 мільярдів", "2011: 7 miliardów", "2011: 7000 millones"),
              L("2022 : 8 milliards", "2022: 8 мільярдів", "2022: 8 miliardów", "2022: 8000 millones")
            ] } },
        { type: "activite", activite: "gh-act-combien" },
        { type: "minitest", test: "test-gh-combien" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("En 2026, la Belgique compte presque 11,9 millions d'habitants.", "У 2026 році в Бельгії майже 11,9 мільйона мешканців.", "W 2026 Belgia ma prawie 11,9 miliona mieszkańców.", "En 2026 Bélgica tiene casi 11,9 millones de habitantes."),
          L("Dans le monde, nous sommes plus de 8 milliards.", "У світі нас понад 8 мільярдів.", "Na świecie jest nas ponad 8 miliardów.", "En el mundo somos más de 8000 millones."),
          L("Un chiffre a toujours une source et une date.", "Цифра завжди має джерело й дату.", "Liczba zawsze ma źródło i datę.", "Una cifra siempre tiene una fuente y una fecha.")
        ] } }
      ] },

    { id: "gh-evolution",
      titre: L("La population a-t-elle toujours augmenté ?", "Чи населення завжди зростало?", "Czy ludność zawsze rosła?", "¿La población siempre ha aumentado?"),
      objectif: L("Je lis un graphique et je dis comment la population change.", "Я читаю графік і кажу, як змінюється населення.", "Czytam wykres i mówię, jak zmienia się ludność.", "Leo un gráfico y digo cómo cambia la población."),
      criteres: [
        crit("gh-graphique", "Je lis une valeur sur un graphique.", "Я зчитую значення на графіку.", "Odczytuję wartość z wykresu.", "Leo un valor en un gráfico."),
        crit("gh-tendance", "Je dis si cela augmente, diminue ou reste stable.", "Я кажу, чи зростає, зменшується чи не змінюється.", "Mówię, czy rośnie, maleje czy się nie zmienia.", "Digo si aumenta, disminuye o se mantiene.")
      ],
      etapes: [
        { type: "ressource", titre: L("Méthode : lire un graphique", "Метод: читати графік", "Metoda: czytać wykres", "Método: leer un gráfico"),
          contenu: { liste: [
            L("Je lis le titre : de quoi parle le graphique ?", "Читаю назву: про що графік?", "Czytam tytuł: o czym jest wykres?", "Leo el título: ¿de qué habla el gráfico?"),
            L("Je lis les deux axes : en bas les années, à gauche les millions d'habitants.", "Читаю дві осі: внизу роки, ліворуч мільйони мешканців.", "Czytam dwie osie: na dole lata, po lewej miliony mieszkańców.", "Leo los dos ejes: abajo los años, a la izquierda los millones de habitantes."),
            L("Je suis la courbe de gauche à droite : elle monte, descend ou reste plate ?", "Стежу за кривою зліва направо: вона йде вгору, вниз чи рівно?", "Śledzę krzywą od lewej do prawej: rośnie, spada czy jest płaska?", "Sigo la curva de izquierda a derecha: ¿sube, baja o se mantiene?"),
            L("Je lis la source sous le graphique.", "Читаю джерело під графіком.", "Czytam źródło pod wykresem.", "Leo la fuente bajo el gráfico.")
          ], docs: [DOC.graph] } },
        { type: "activite", activite: "gh-act-evolution" },
        { type: "minitest", test: "test-gh-evolution" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("De 1846 à 2026, la population de la Belgique a beaucoup augmenté.", "З 1846 до 2026 року населення Бельгії дуже зросло.", "Od 1846 do 2026 ludność Belgii bardzo wzrosła.", "De 1846 a 2026 la población de Bélgica ha aumentado mucho."),
          L("Elle est passée d'environ 4 millions à presque 12 millions.", "Вона зросла приблизно з 4 мільйонів до майже 12.", "Wzrosła z około 4 milionów do prawie 12.", "Ha pasado de unos 4 millones a casi 12.")
        ] } }
      ] },

    { id: "gh-repartition",
      titre: L("Où vit-on très nombreux ?", "Де живе дуже багато людей?", "Gdzie mieszka bardzo dużo ludzi?", "¿Dónde vive mucha gente?"),
      objectif: L("Je compare des lieux très peuplés et peu peuplés avec une carte.", "Я порівнюю густо й рідко заселені місця за картою.", "Porównuję miejsca gęsto i słabo zaludnione na mapie.", "Comparo lugares muy y poco poblados con un mapa."),
      criteres: [
        crit("gh-densite", "J'explique ce que veut dire « densité de population ».", "Я пояснюю, що таке «густота населення».", "Wyjaśniam, co to „gęstość zaludnienia”.", "Explico qué significa «densidad de población»."),
        crit("gh-carte", "Je compare des provinces avec la légende d'une carte.", "Я порівнюю провінції за легендою карти.", "Porównuję prowincje za pomocą legendy mapy.", "Comparo provincias con la leyenda de un mapa.")
      ],
      etapes: [
        { type: "ressource", titre: L("La densité de population", "Густота населення", "Gęstość zaludnienia", "La densidad de población"),
          contenu: { textes: [
            L("La densité, c'est le nombre d'habitants sur 1 km² (un carré de 1 km de côté).", "Густота — це кількість мешканців на 1 км² (квадрат зі стороною 1 км).", "Gęstość to liczba mieszkańców na 1 km² (kwadrat o boku 1 km).", "La densidad es el número de habitantes en 1 km² (un cuadrado de 1 km de lado)."),
            L("Sur la carte, plus la couleur est foncée, plus il y a d'habitants par km².", "На карті: чим темніший колір, тим більше мешканців на км².", "Na mapie: im ciemniejszy kolor, tym więcej mieszkańców na km².", "En el mapa, cuanto más oscuro es el color, más habitantes por km²."),
            L("Exemples : à Saint-Nicolas, près de Liège, il y a 3 552 habitants par km². À Vresse-sur-Semois, dans la province de Namur, il y en a 24.", "Приклади: у Сен-Нікола біля Льєжа — 3 552 мешканці на км². У Врес-сюр-Семуа в провінції Намюр — 24.", "Przykłady: w Saint-Nicolas koło Liège jest 3 552 mieszkańców na km². W Vresse-sur-Semois w prowincji Namur — 24.", "Ejemplos: en Saint-Nicolas, cerca de Lieja, hay 3 552 habitantes por km². En Vresse-sur-Semois, en la provincia de Namur, hay 24.")
          ], docs: [DOC.carte] } },
        { type: "activite", activite: "gh-act-repartition" },
        { type: "minitest", test: "test-gh-repartition" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Densité = nombre d'habitants par km².", "Густота = кількість мешканців на км².", "Gęstość = liczba mieszkańców na km².", "Densidad = número de habitantes por km²."),
          L("Les habitants ne sont pas répartis partout de la même façon.", "Мешканці розподілені нерівномірно.", "Ludzie nie są rozmieszczeni wszędzie tak samo.", "Los habitantes no están repartidos igual en todas partes."),
          L("En Wallonie, la province de Luxembourg est la moins dense.", "У Валлонії найменш густо заселена провінція Люксембург.", "W Walonii najsłabiej zaludniona jest prowincja Luksemburg.", "En Valonia, la provincia de Luxemburgo es la menos densa.")
        ] } }
      ] }
  );

  const REG = IMG("img/geo/tableau-regions-2026.svg", "Source : Statbel, population au 1er janvier 2026.", "Джерело: Statbel, населення на 1 січня 2026 року.", "Źródło: Statbel, ludność na 1 stycznia 2026.", "Fuente: Statbel, población a 1 de enero de 2026.");
  const GR = IMG(GRAPH, "Réalisé par T.Marlair. Sources : recensements et Statbel.", "Виконав T.Marlair. Джерела: переписи та Statbel.", "Wykonał T.Marlair. Źródła: spisy i Statbel.", "Hecho por T.Marlair. Fuentes: censos y Statbel.");
  const MP = IMG(MAPD, "Densités : Eurostat, 2024. Limites : © OpenStreetMap.", "Густота: Eurostat, 2024. Межі: © OpenStreetMap.", "Gęstość: Eurostat, 2024. Granice: © OpenStreetMap.", "Densidades: Eurostat, 2024. Límites: © OpenStreetMap.");

  D.activites.push(
    { id: "gh-act-combien", discipline: "geo", picto: null, motsAppris: [],
      titre: L("J'enquête sur les chiffres", "Я досліджую цифри", "Badam liczby", "Investigo las cifras"),
      objectif: L("Je relève des chiffres et leur source.", "Я знаходжу цифри та їхнє джерело.", "Odczytuję liczby i ich źródło.", "Anoto cifras y su fuente."),
      etapes: [
        CHOIX(L("Quelle région compte le PLUS d'habitants ?", "У якому регіоні НАЙБІЛЬШЕ мешканців?", "W którym regionie jest NAJWIĘCEJ mieszkańców?", "¿Qué región tiene MÁS habitantes?"),
          [opt("f", "la Région flamande", "Фламандський регіон", "Region Flamandzki", "la Región flamenca", true), opt("w", "la Région wallonne", "Валлонський регіон", "Region Waloński", "la Región valona"), opt("b", "Bruxelles", "Брюссель", "Bruksela", "Bruselas")],
          L("Oui : 6 898 350 habitants.", "Так: 6 898 350 мешканців.", "Tak: 6 898 350 mieszkańców.", "Sí: 6 898 350 habitantes."),
          L("Pas encore. Compare le nombre de chiffres, puis le premier chiffre.", "Ще ні. Порівняй кількість цифр, потім першу цифру.", "Jeszcze nie. Porównaj liczbę cyfr, potem pierwszą cyfrę.", "Todavía no. Compara cuántas cifras hay y luego la primera."),
          [L("Cherche le plus grand nombre (sans compter le total).", "Шукай найбільше число (не рахуючи суми).", "Szukaj największej liczby (bez sumy).", "Busca el número más grande (sin contar el total).")], REG),
        CHOIX(L("Combien d'habitants compte la Région wallonne ?", "Скільки мешканців у Валлонському регіоні?", "Ilu mieszkańców ma Region Waloński?", "¿Cuántos habitantes tiene la Región valona?"),
          [opt("a", "environ 3,7 millions", "близько 3,7 мільйона", "około 3,7 miliona", "unos 3,7 millones", true), opt("b", "environ 11,9 millions", "близько 11,9 мільйона", "około 11,9 miliona", "unos 11,9 millones"), opt("c", "environ 37 000", "близько 37 000", "około 37 000", "unos 37 000")],
          L("Oui : 3 713 450, c'est environ 3,7 millions.", "Так: 3 713 450 — це близько 3,7 мільйона.", "Tak: 3 713 450 to około 3,7 miliona.", "Sí: 3 713 450 son unos 3,7 millones."),
          L("Pas encore. Lis la ligne « Région wallonne ».", "Ще ні. Прочитай рядок «Région wallonne».", "Jeszcze nie. Przeczytaj wiersz „Région wallonne”.", "Todavía no. Lee la línea «Région wallonne»."),
          [L("1 million = 1 000 000.", "1 мільйон = 1 000 000.", "1 milion = 1 000 000.", "1 millón = 1 000 000.")], REG),
        CHOIX(L("QUI donne ces chiffres ?", "ХТО дає ці цифри?", "KTO podaje te liczby?", "¿QUIÉN da estas cifras?"),
          [opt("s", "Statbel, l'office belge de statistique", "Statbel, бельгійська служба статистики", "Statbel, belgijski urząd statystyczny", "Statbel, la oficina belga de estadística", true), opt("j", "un joueur de football", "футболіст", "piłkarz", "un futbolista"), opt("p", "une publicité", "реклама", "reklama", "un anuncio")],
          L("Oui : c'est un organisme officiel.", "Так: це офіційна установа.", "Tak: to oficjalna instytucja.", "Sí: es un organismo oficial."),
          L("Pas encore. Lis la source sous le tableau.", "Ще ні. Прочитай джерело під таблицею.", "Jeszcze nie. Przeczytaj źródło pod tabelą.", "Todavía no. Lee la fuente bajo la tabla."),
          [L("La source est écrite sous le document.", "Джерело написано під документом.", "Źródło jest pod dokumentem.", "La fuente está bajo el documento.")], REG),
        ORDRE(L("RANGE les nombres d'habitants dans le monde, du plus ancien au plus récent.", "РОЗТАШУЙ кількість людей у світі від найдавнішої до найновішої.", "UŁÓŻ liczby ludności świata od najdawniejszej do najnowszej.", "ORDENA la población mundial de la más antigua a la más reciente."),
          [el("m1", "1 milliard d'habitants", "1 мільярд мешканців", "1 miliard mieszkańców", "1000 millones de habitantes"),
           el("m2", "2 milliards", "2 мільярди", "2 miliardy", "2000 millones"),
           el("m4", "4 milliards", "4 мільярди", "4 miliardy", "4000 millones"),
           el("m7", "7 milliards", "7 мільярдів", "7 miliardów", "7000 millones"),
           el("m8", "8 milliards", "8 мільярдів", "8 miliardów", "8000 millones")],
          L("Bravo ! La population mondiale a augmenté.", "Молодець! Населення світу зросло.", "Brawo! Ludność świata rosła.", "¡Bien! La población mundial ha aumentado."),
          L("Pas encore. La population a augmenté avec le temps.", "Ще ні. З часом населення зростало.", "Jeszcze nie. Z czasem ludność rosła.", "Todavía no. La población ha aumentado con el tiempo."),
          [L("Le plus petit nombre est le plus ancien.", "Найменше число — найдавніше.", "Najmniejsza liczba jest najdawniejsza.", "El número más pequeño es el más antiguo.")]),
        CHOIX(L("De 1 à 2 milliards : de vers 1800 à 1927. De 7 à 8 milliards : de 2011 à 2022. Qu'est-ce que tu remarques ?", "Від 1 до 2 мільярдів: приблизно з 1800 до 1927. Від 7 до 8: з 2011 до 2022. Що ти помічаєш?", "Od 1 do 2 miliardów: od około 1800 do 1927. Od 7 do 8: od 2011 do 2022. Co zauważasz?", "De 1000 a 2000 millones: de hacia 1800 a 1927. De 7000 a 8000: de 2011 a 2022. ¿Qué observas?"),
          [opt("v", "le dernier milliard est arrivé beaucoup plus vite", "останній мільярд додався набагато швидше", "ostatni miliard przybył dużo szybciej", "los últimos 1000 millones llegaron mucho más rápido", true), opt("l", "le dernier milliard a été plus lent", "останній мільярд додавався повільніше", "ostatni miliard przybywał wolniej", "los últimos 1000 millones fueron más lentos"), opt("m", "il a fallu le même temps", "знадобилося стільки ж часу", "trwało to tyle samo", "tardaron lo mismo")],
          L("Oui : environ 127 ans, puis seulement 11 ans.", "Так: близько 127 років, а потім лише 11.", "Tak: około 127 lat, a potem tylko 11.", "Sí: unos 127 años y luego solo 11."),
          L("Pas encore. Calcule : 2022 − 2011.", "Ще ні. Порахуй: 2022 − 2011.", "Jeszcze nie. Policz: 2022 − 2011.", "Todavía no. Calcula: 2022 − 2011."),
          [L("Compare 1927 − 1800 et 2022 − 2011.", "Порівняй 1927 − 1800 і 2022 − 2011.", "Porównaj 1927 − 1800 i 2022 − 2011.", "Compara 1927 − 1800 y 2022 − 2011.")]),
        AUTO("CHOISIS : est-ce que tu sais relever un chiffre et sa source ?", "ВИБЕРИ: чи вмієш ти знайти цифру та її джерело?", "WYBIERZ: czy umiesz odczytać liczbę i jej źródło?", "ELIGE: ¿sabes anotar una cifra y su fuente?")
      ] },

    { id: "gh-act-evolution", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je lis le graphique", "Я читаю графік", "Czytam wykres", "Leo el gráfico"),
      objectif: L("Je lis des valeurs et je décris l'évolution.", "Я зчитую значення й описую зміни.", "Odczytuję wartości i opisuję zmiany.", "Leo valores y describo la evolución."),
      etapes: [
        CARTE(L("TOUCHE le repère posé sur l'année 1961.", "ТОРКНИСЯ позначки на 1961 році.", "DOTKNIJ znacznika przy roku 1961.", "TOCA la marca del año 1961."),
          GRAPH, [pt("a1900", 35.5, 51.6), pt("a1930", 49.4, 44.1), pt("a1961", 63.7, 38.3), pt("a2001", 82.2, 32.3)], "a1961",
          L("Oui ! 1961 est après 1950, un peu à droite.", "Так! 1961 — після 1950, трохи праворуч.", "Tak! 1961 jest po 1950, trochę w prawo.", "¡Sí! 1961 está después de 1950, un poco a la derecha."),
          L("Pas encore. Regarde l'axe du bas : les années.", "Ще ні. Дивись на нижню вісь: роки.", "Jeszcze nie. Spójrz na dolną oś: lata.", "Todavía no. Mira el eje de abajo: los años."),
          [L("Cherche 1950, puis va un peu à droite.", "Знайди 1950 і трохи правіше.", "Znajdź 1950 i idź trochę w prawo.", "Busca 1950 y ve un poco a la derecha.")]),
        CHOIX(L("En 1961, la Belgique compte environ…", "У 1961 році в Бельгії приблизно…", "W 1961 Belgia ma około…", "En 1961 Bélgica tiene unos…"),
          [opt("a", "9 millions d'habitants", "9 мільйонів мешканців", "9 milionów mieszkańców", "9 millones de habitantes", true), opt("b", "4 millions d'habitants", "4 мільйони мешканців", "4 miliony mieszkańców", "4 millones de habitantes"), opt("c", "12 millions d'habitants", "12 мільйонів мешканців", "12 milionów mieszkańców", "12 millones de habitantes")],
          L("Oui : le point est un peu au-dessus de la ligne du 8, près de 9.", "Так: точка вище лінії 8, біля 9.", "Tak: punkt jest nad linią 8, blisko 9.", "Sí: el punto está por encima de la línea del 8, cerca del 9."),
          L("Pas encore. Va du point vers la gauche et lis le nombre.", "Ще ні. Веди від точки ліворуч і прочитай число.", "Jeszcze nie. Idź od punktu w lewo i odczytaj liczbę.", "Todavía no. Ve del punto hacia la izquierda y lee el número."),
          [L("Les nombres à gauche sont des millions.", "Числа ліворуч — це мільйони.", "Liczby po lewej to miliony.", "Los números de la izquierda son millones.")], GR),
        CHOIX(L("De 1846 à 2026, la courbe…", "З 1846 до 2026 року крива…", "Od 1846 do 2026 krzywa…", "De 1846 a 2026 la curva…"),
          [opt("m", "monte", "йде вгору", "rośnie", "sube", true), opt("d", "descend", "йде вниз", "spada", "baja"), opt("p", "reste plate", "залишається рівною", "jest płaska", "se mantiene")],
          L("Oui : la population augmente.", "Так: населення зростає.", "Tak: ludność rośnie.", "Sí: la población aumenta."),
          L("Pas encore. Suis la ligne avec ton doigt, de gauche à droite.", "Ще ні. Проведи пальцем по лінії зліва направо.", "Jeszcze nie. Prowadź palcem po linii od lewej do prawej.", "Todavía no. Sigue la línea con el dedo, de izquierda a derecha."),
          [L("Compare le premier point et le dernier.", "Порівняй першу й останню точки.", "Porównaj pierwszy i ostatni punkt.", "Compara el primer punto y el último.")], GR),
        Object.assign(ECRIRE(L("DÉCRIS le graphique en deux phrases : de quoi il parle, puis comment la courbe change.", "ОПИШИ графік двома реченнями: про що він і як змінюється крива.", "OPISZ wykres dwoma zdaniami: o czym jest i jak zmienia się krzywa.", "DESCRIBE el gráfico en dos frases: de qué habla y cómo cambia la curva."),
          ["Ce graphique montre", "De 1846 à 2026, la population"], "Ce graphique montre…",
          [L("Mots utiles : augmente, diminue, la population, la Belgique, millions.", "Корисні слова (французькою): augmente, diminue, la population, la Belgique, millions.", "Przydatne słowa (po francusku): augmente, diminue, la population, la Belgique, millions.", "Palabras útiles (en francés): augmente, diminue, la population, la Belgique, millions.")]), GR),
        AUTO("CHOISIS : est-ce que tu sais lire un graphique ?", "ВИБЕРИ: чи вмієш ти читати графік?", "WYBIERZ: czy umiesz czytać wykres?", "ELIGE: ¿sabes leer un gráfico?")
      ] },

    { id: "gh-act-repartition", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je compare des lieux", "Я порівнюю місця", "Porównuję miejsca", "Comparo lugares"),
      objectif: L("Je lis la carte des densités.", "Я читаю карту густоти.", "Czytam mapę gęstości.", "Leo el mapa de densidades."),
      etapes: [
        CARTE(L("Avec la légende, TOUCHE la province la MOINS dense.", "За легендою ТОРКНИСЯ НАЙМЕНШ густо заселеної провінції.", "Z legendą DOTKNIJ NAJSŁABIEJ zaludnionej prowincji.", "Con la leyenda, TOCA la provincia MENOS densa."),
          MAPD, [pt("hai", 29.8, 25.6), pt("bw", 49.3, 14.4), pt("nam", 54.8, 35.7), pt("lg", 79.7, 20.6), pt("lux", 73.8, 55.4)], "lux",
          L("Oui ! Le Luxembourg a la couleur la plus claire.", "Так! У Люксембургу найсвітліший колір.", "Tak! Luksemburg ma najjaśniejszy kolor.", "¡Sí! Luxemburgo tiene el color más claro."),
          L("Pas encore. Cherche la couleur la plus claire.", "Ще ні. Шукай найсвітліший колір.", "Jeszcze nie. Szukaj najjaśniejszego koloru.", "Todavía no. Busca el color más claro."),
          [L("Clair = peu d'habitants par km².", "Світлий = мало мешканців на км².", "Jasny = mało mieszkańców na km².", "Claro = pocos habitantes por km².")]),
        CHOIX(L("Dans la province de Liège, où se trouve Huy, il y a en moyenne…", "У провінції Льєж, де розташоване Юї, в середньому…", "W prowincji Liège, gdzie leży Huy, jest średnio…", "En la provincia de Lieja, donde está Huy, hay de media…"),
          [opt("b", "de 100 à 300 habitants par km²", "від 100 до 300 мешканців на км²", "od 100 do 300 mieszkańców na km²", "de 100 a 300 habitantes por km²", true), opt("a", "moins de 100 habitants par km²", "менш як 100 мешканців на км²", "mniej niż 100 mieszkańców na km²", "menos de 100 habitantes por km²"), opt("c", "plus de 300 habitants par km²", "понад 300 мешканців на км²", "ponad 300 mieszkańców na km²", "más de 300 habitantes por km²")],
          L("Oui : c'est la couleur du milieu.", "Так: це середній колір.", "Tak: to środkowy kolor.", "Sí: es el color intermedio."),
          L("Pas encore. Regarde la couleur autour de Huy, puis la légende.", "Ще ні. Подивись на колір навколо Юї, потім у легенду.", "Jeszcze nie. Zobacz kolor wokół Huy, potem legendę.", "Todavía no. Mira el color alrededor de Huy y luego la leyenda."),
          [L("Huy est le point rouge.", "Юї — червона точка.", "Huy to czerwony punkt.", "Huy es el punto rojo.")], MP),
        CLASSER(L("CLASSE ces lieux : très peuplé ou peu peuplé ? Les nombres sont des habitants par km².", "РОЗПОДІЛИ місця: густо чи рідко заселені? Числа — мешканці на км².", "PRZYPORZĄDKUJ miejsca: gęsto czy słabo zaludnione? Liczby to mieszkańcy na km².", "CLASIFICA los lugares: ¿muy poblado o poco poblado? Las cifras son habitantes por km²."),
          [bac("t", "Très peuplé", "Густо заселене", "Gęsto zaludnione", "Muy poblado"), bac("p", "Peu peuplé", "Рідко заселене", "Słabo zaludnione", "Poco poblado")],
          [el("sn", "Saint-Nicolas : 3 552", "Saint-Nicolas: 3 552", "Saint-Nicolas: 3 552", "Saint-Nicolas: 3 552", "t"),
           el("li", "la ville de Liège : 2 886", "місто Льєж: 2 886", "miasto Liège: 2 886", "la ciudad de Lieja: 2 886", "t"),
           el("ch", "Charleroi : 2 010", "Шарлеруа: 2 010", "Charleroi: 2 010", "Charleroi: 2 010", "t"),
           el("vr", "Vresse-sur-Semois : 24", "Vresse-sur-Semois: 24", "Vresse-sur-Semois: 24", "Vresse-sur-Semois: 24", "p"),
           el("da", "Daverdisse : 25", "Daverdisse: 25", "Daverdisse: 25", "Daverdisse: 25", "p")],
          L("Bravo ! Les villes sont très peuplées.", "Молодець! Міста густо заселені.", "Brawo! Miasta są gęsto zaludnione.", "¡Bien! Las ciudades están muy pobladas."),
          L("Pas encore. Compare les nombres.", "Ще ні. Порівняй числа.", "Jeszcze nie. Porównaj liczby.", "Todavía no. Compara los números."),
          [L("Plus le nombre est grand, plus le lieu est peuplé.", "Чим більше число, тим густіше заселення.", "Im większa liczba, tym gęściej.", "Cuanto mayor es la cifra, más poblado.")]),
        Object.assign(ECRIRE(L("COMPARE le Hainaut et le Luxembourg avec la carte. Écris deux phrases.", "ПОРІВНЯЙ Ено і Люксембург за картою. Напиши два речення.", "PORÓWNAJ Hainaut i Luksemburg na mapie. Napisz dwa zdania.", "COMPARA Henao y Luxemburgo con el mapa. Escribe dos frases."),
          ["Le Hainaut est plus", "On le voit parce que la couleur"], "Le Hainaut est plus…",
          [L("Mots utiles : dense, foncée, claire, habitants.", "Корисні слова (французькою): dense, foncée, claire, habitants.", "Przydatne słowa (po francusku): dense, foncée, claire, habitants.", "Palabras útiles (en francés): dense, foncée, claire, habitants.")]), MP),
        Object.assign(ECRIRE(L("RECHERCHE : ouvre WalStat, le site des statistiques de la Wallonie. Cherche la commune de Huy. ÉCRIS un chiffre sur Huy, son année et la source.", "ПОШУК: відкрий WalStat, сайт статистики Валлонії. Знайди комуну Huy. НАПИШИ одну цифру про Юї, її рік і джерело.", "SZUKAJ: otwórz WalStat, stronę statystyk Walonii. Znajdź gminę Huy. NAPISZ jedną liczbę o Huy, jej rok i źródło.", "BUSCA: abre WalStat, la web de estadísticas de Valonia. Busca el municipio de Huy. ESCRIBE una cifra sobre Huy, su año y la fuente."),
          ["À Huy, il y a", "C'est un chiffre de l'année", "La source est"], "À Huy, il y a…",
          [L("Demande de l'aide au professeur si tu ne trouves pas la commune.", "Якщо не знаходиш комуну, попроси допомоги у вчителя.", "Jeśli nie znajdziesz gminy, poproś nauczyciela o pomoc.", "Si no encuentras el municipio, pide ayuda al profesor.")]),
          { lien: { url: "https://walstat.iweps.be/", site: "walstat.iweps.be", label: L("Ouvrir WalStat", "Відкрити WalStat", "Otwórz WalStat", "Abrir WalStat") } }),
        AUTO("CHOISIS : est-ce que tu sais comparer des lieux avec une carte ?", "ВИБЕРИ: чи вмієш ти порівнювати місця за картою?", "WYBIERZ: czy umiesz porównywać miejsca na mapie?", "ELIGE: ¿sabes comparar lugares con un mapa?")
      ] }
  );

  const UP = ok => o("a augmenté", "зросло", "wzrosła", "ha aumentado", ok);
  P.tests.push(
    { id: "test-gh-combien", titre: L("Mini-test : combien ?", "Міні-тест: скільки?", "Mini-test: ilu?", "Mini-prueba: ¿cuántos?"),
      questions: [
        Q("gh-nombre", L("CHOISIS : en 2026, la Belgique compte environ…", "ВИБЕРИ: у 2026 році в Бельгії приблизно…", "WYBIERZ: w 2026 Belgia ma około…", "ELIGE: en 2026 Bélgica tiene unos…"),
          [o("11,9 millions d'habitants", "11,9 мільйона мешканців", "11,9 miliona mieszkańców", "11,9 millones de habitantes", true), o("1,2 million d'habitants", "1,2 мільйона мешканців", "1,2 miliona mieszkańców", "1,2 millones de habitantes"), o("8 milliards d'habitants", "8 мільярдів мешканців", "8 miliardów mieszkańców", "8000 millones de habitantes")],
          L("11 867 634, soit environ 11,9 millions.", "11 867 634, тобто близько 11,9 мільйона.", "11 867 634, czyli około 11,9 miliona.", "11 867 634, unos 11,9 millones."), DOC.regions),
        Q("gh-source", L("CHOISIS : pour vérifier un chiffre, je regarde…", "ВИБЕРИ: щоб перевірити цифру, я дивлюся…", "WYBIERZ: żeby sprawdzić liczbę, patrzę na…", "ELIGE: para comprobar una cifra, miro…"),
          [o("la source et la date", "джерело й дату", "źródło i datę", "la fuente y la fecha", true), o("la couleur du texte", "колір тексту", "kolor tekstu", "el color del texto"), o("la taille de l'image", "розмір картинки", "rozmiar obrazka", "el tamaño de la imagen")],
          L("La source dit qui ; la date dit quand.", "Джерело каже хто, дата — коли.", "Źródło mówi kto, data — kiedy.", "La fuente dice quién; la fecha, cuándo.")),
        Q("gh-nombre", L("CHOISIS : dans le monde, en 2022, nous étions…", "ВИБЕРИ: у світі в 2022 році нас було…", "WYBIERZ: na świecie w 2022 było nas…", "ELIGE: en el mundo, en 2022, éramos…"),
          [o("8 milliards", "8 мільярдів", "8 miliardów", "8000 millones", true), o("8 millions", "8 мільйонів", "8 milionów", "8 millones"), o("80 milliards", "80 мільярдів", "80 miliardów", "80 000 millones")],
          L("Le cap des 8 milliards a été passé en 2022.", "Позначку 8 мільярдів пройдено в 2022 році.", "Próg 8 miliardów przekroczono w 2022.", "Se superaron los 8000 millones en 2022."))
      ] },
    { id: "test-gh-evolution", titre: L("Mini-test : le graphique", "Міні-тест: графік", "Mini-test: wykres", "Mini-prueba: el gráfico"),
      questions: [
        Q("gh-graphique", L("CHOISIS : vers 2001, la Belgique compte environ…", "ВИБЕРИ: близько 2001 року в Бельгії приблизно…", "WYBIERZ: około 2001 Belgia ma około…", "ELIGE: hacia 2001 Bélgica tiene unos…"),
          [o("10 millions", "10 мільйонів", "10 milionów", "10 millones", true), o("6 millions", "6 мільйонів", "6 milionów", "6 millones"), o("14 millions", "14 мільйонів", "14 milionów", "14 millones")],
          L("Le point de 2001 est juste au-dessus de la ligne du 10.", "Точка 2001 року трохи вище лінії 10.", "Punkt z 2001 jest tuż nad linią 10.", "El punto de 2001 está justo encima de la línea del 10."), DOC.graph),
        Q("gh-tendance", L("CHOISIS : de 1900 à 2026, la population de la Belgique…", "ВИБЕРИ: з 1900 до 2026 населення Бельгії…", "WYBIERZ: od 1900 do 2026 ludność Belgii…", "ELIGE: de 1900 a 2026 la población de Bélgica…"),
          [UP(true), o("a diminué", "зменшилося", "zmalała", "ha disminuido"), o("n'a pas changé", "не змінилося", "się nie zmieniła", "no ha cambiado")],
          L("De 6,7 à 11,9 millions.", "Від 6,7 до 11,9 мільйона.", "Z 6,7 do 11,9 miliona.", "De 6,7 a 11,9 millones."), DOC.graph)
      ] },
    { id: "test-gh-repartition", titre: L("Mini-test : la densité", "Міні-тест: густота", "Mini-test: gęstość", "Mini-prueba: la densidad"),
      questions: [
        Q("gh-densite", L("CHOISIS : la densité de population, c'est…", "ВИБЕРИ: густота населення — це…", "WYBIERZ: gęstość zaludnienia to…", "ELIGE: la densidad de población es…"),
          [o("le nombre d'habitants par km²", "кількість мешканців на км²", "liczba mieszkańców na km²", "el número de habitantes por km²", true), o("le nombre de maisons", "кількість будинків", "liczba domów", "el número de casas"), o("la taille d'une ville", "розмір міста", "wielkość miasta", "el tamaño de una ciudad")],
          L("On compte les habitants sur 1 km².", "Рахуємо мешканців на 1 км².", "Liczymy mieszkańców na 1 km².", "Se cuentan los habitantes en 1 km².")),
        Q("gh-carte", L("CHOISIS : quelle province est plus dense que Namur ?", "ВИБЕРИ: яка провінція густіше заселена, ніж Намюр?", "WYBIERZ: która prowincja jest gęściej zaludniona niż Namur?", "ELIGE: ¿qué provincia es más densa que Namur?"),
          [o("le Hainaut", "Ено", "Hainaut", "Henao", true), o("le Luxembourg", "Люксембург", "Luksemburg", "Luxemburgo")],
          L("Le Hainaut a une couleur plus foncée.", "В Ено темніший колір.", "Hainaut ma ciemniejszy kolor.", "Henao tiene un color más oscuro."), DOC.carte)
      ] },
    { id: "bilan-geo-habitants", titre: L("Test de fin : la population", "Підсумковий тест: населення", "Test końcowy: ludność", "Prueba final: la población"),
      questions: [
        Q("gh-nombre", L("CHOISIS : en 2024, la commune de Huy compte…", "ВИБЕРИ: у 2024 році в комуні Юї…", "WYBIERZ: w 2024 gmina Huy ma…", "ELIGE: en 2024 el municipio de Huy tiene…"),
          [o("21 706 habitants", "21 706 мешканців", "21 706 mieszkańców", "21 706 habitantes", true), o("18 372 habitants", "18 372 мешканці", "18 372 mieszkańców", "18 372 habitantes"), o("19 758 habitants", "19 758 мешканців", "19 758 mieszkańców", "19 758 habitantes")],
          L("Il faut lire la ligne 2024.", "Треба читати рядок 2024.", "Trzeba przeczytać wiersz 2024.", "Hay que leer la línea 2024."), DOC.huy),
        Q("gh-tendance", L("CHOISIS : à Huy, de 1992 à 2024, le nombre d'habitants…", "ВИБЕРИ: у Юї з 1992 до 2024 кількість мешканців…", "WYBIERZ: w Huy od 1992 do 2024 liczba mieszkańców…", "ELIGE: en Huy, de 1992 a 2024, el número de habitantes…"),
          [UP(true), o("a diminué", "зменшилася", "zmalała", "ha disminuido"), o("est resté le même", "не змінилася", "się nie zmieniła", "se ha mantenido")],
          L("De 18 372 à 21 706.", "Від 18 372 до 21 706.", "Z 18 372 do 21 706.", "De 18 372 a 21 706."), DOC.huy),
        Q("gh-source", L("CHOISIS : d'où viennent les chiffres de ce tableau ?", "ВИБЕРИ: звідки цифри в цій таблиці?", "WYBIERZ: skąd są liczby w tej tabeli?", "ELIGE: ¿de dónde vienen las cifras de esta tabla?"),
          [o("de Wikipédia", "з Вікіпедії", "z Wikipedii", "de Wikipedia", true), o("d'un journal télévisé", "з телевізійних новин", "z wiadomości telewizyjnych", "de un telediario"), o("d'une publicité", "з реклами", "z reklamy", "de un anuncio")],
          L("La source est écrite sous le tableau.", "Джерело написано під таблицею.", "Źródło jest pod tabelą.", "La fuente está bajo la tabla."), DOC.huy),
        Q("gh-carte", L("CHOISIS : quelle région est la plus dense ?", "ВИБЕРИ: який регіон найгустіше заселений?", "WYBIERZ: który region jest najgęściej zaludniony?", "ELIGE: ¿qué región es la más densa?"),
          [o("Bruxelles-Capitale", "Брюссель-столиця", "Bruksela-Stolica", "Bruselas-Capital", true), o("la Wallonie", "Валлонія", "Walonia", "Valonia"), o("la Flandre", "Фландрія", "Flandria", "Flandes")],
          L("7 732 habitants par km².", "7 732 мешканці на км².", "7 732 mieszkańców na km².", "7 732 habitantes por km²."), DOC.densreg),
        Q("gh-densite", L("CHOISIS : en Wallonie, sur 1 km², il y a en moyenne…", "ВИБЕРИ: у Валлонії на 1 км² в середньому…", "WYBIERZ: w Walonii na 1 km² jest średnio…", "ELIGE: en Valonia, en 1 km² hay de media…"),
          [o("220 habitants", "220 мешканців", "220 mieszkańców", "220 habitantes", true), o("506 habitants", "506 мешканців", "506 mieszkańców", "506 habitantes"), o("7 732 habitants", "7 732 мешканці", "7 732 mieszkańców", "7 732 habitantes")],
          L("Il faut lire la ligne de la Région wallonne.", "Треба читати рядок Валлонії.", "Trzeba przeczytać wiersz Walonii.", "Hay que leer la línea de la Región valona."), DOC.densreg),
        Q("gh-graphique", L("CHOISIS : en 1846, la Belgique compte environ…", "ВИБЕРИ: у 1846 році в Бельгії приблизно…", "WYBIERZ: w 1846 Belgia ma około…", "ELIGE: en 1846 Bélgica tiene unos…"),
          [o("4 millions d'habitants", "4 мільйони мешканців", "4 miliony mieszkańców", "4 millones de habitantes", true), o("8 millions d'habitants", "8 мільйонів мешканців", "8 milionów mieszkańców", "8 millones de habitantes"), o("12 millions d'habitants", "12 мільйонів мешканців", "12 milionów mieszkańców", "12 millones de habitantes")],
          L("Le premier point indique 4,3 millions.", "Перша точка показує 4,3 мільйона.", "Pierwszy punkt to 4,3 miliona.", "El primer punto indica 4,3 millones."), Object.assign({}, DOC.graph, { n: 3 }))
      ] }
  );
})();
