/* Mon musée : chaque module réussi apporte son document.
   Avant de l'exposer, l'élève fait le travail du conservateur : il lit la légende et complète le cartel (nature, date, lieu).
   Il peut ensuite écrire ce que le document lui apprend. Tout reste sur l'iPad (S.musee).
   Pour ajouter une pièce : une ligne dans PIECES. L'image doit être un document du module (la légende et le crédit sont repris de là). */
(function () {
  "use strict";
  const A = window.APP, P = window.PARCOURS;
  const { ic, esc, fr, ligneTrad, texte, cadre, boutonsSon } = A;
  const L = (f, uk, pl, es) => ({ fr: f, uk, pl, es, rn: null });
  const N = x => L(x, x, x, x); // une date ou un nom qui ne se traduit pas

  const T = {
    titre: L("Mon musée", "Мій музей", "Moje muzeum", "Mi museo"),
    intro: L("Réussis le test de fin d'un module : son document entre dans ton musée.", "Склади підсумковий тест модуля, і його документ з'явиться у твоєму музеї.", "Zalicz test na koniec modułu, a jego dokument trafi do twojego muzeum.", "Aprueba la prueba de fin de módulo: su documento entra en tu museo."),
    aClasser: L("À classer", "Треба описати", "Do opisania", "Por clasificar"),
    parModule: L("Par module", "За модулями", "Według modułów", "Por módulo"),
    parDate: L("Par date", "За датами", "Według dat", "Por fecha"),
    consigne: L("LIS la légende. COMPLÈTE le cartel (l'étiquette du musée).", "ПРОЧИТАЙ підпис. ЗАПОВНИ музейну етикетку.", "PRZECZYTAJ podpis. UZUPEŁNIJ etykietę muzealną.", "LEE la leyenda. COMPLETA la cartela (la etiqueta del museo)."),
    nature: L("Nature", "Що це?", "Rodzaj", "Naturaleza"),
    date: L("Date", "Дата", "Data", "Fecha"),
    donnees: L("Date des données", "Дата даних", "Data danych", "Fecha de los datos"),
    lieu: L("Lieu", "Місце", "Miejsce", "Lugar"),
    territoire: L("Territoire", "Територія", "Terytorium", "Territorio"),
    relis: L("Pas encore. Relis la légende.", "Ще ні. Прочитай підпис ще раз.", "Jeszcze nie. Przeczytaj podpis jeszcze raz.", "Todavía no. Vuelve a leer la leyenda."),
    exposer: L("Exposer dans mon musée", "Виставити в моєму музеї", "Wystaw w moim muzeum", "Exponer en mi museo"),
    apprend: L("ÉCRIS ce que ce document t'apprend.", "НАПИШИ, що ти дізнався з цього документа.|НАПИШИ, що ти дізналася з цього документа.", "NAPISZ, czego dowiadujesz się z tego dokumentu.", "ESCRIBE lo que este documento te enseña."),
    amorce1: L("Ce document m'apprend que", "Цей документ розповідає мені, що", "Ten dokument mówi mi, że", "Este documento me enseña que"),
    amorce2: L("Je vois", "Я бачу", "Widzę", "Veo"),
    amorce3: L("Il a été fait pour", "Його зробили, щоб", "Zrobiono go, żeby", "Se hizo para"),
    enregistrer: L("Enregistrer", "Зберегти", "Zapisz", "Guardar"),
    enregistre: L("C'est enregistré.", "Збережено.", "Zapisano.", "Guardado."),
    nouveau: L("Un nouveau document entre dans ton musée.", "У твоєму музеї новий документ.", "W twoim muzeum jest nowy dokument.", "Un nuevo documento entra en tu museo."),
    voir: L("Voir le document", "Переглянути документ", "Zobacz dokument", "Ver el documento"),
    documents: L("documents", "документів", "dokumentów", "documentos"),
    ferme: L("Ce document n'est pas encore dans ton musée.", "Цього документа ще немає у твоєму музеї.", "Tego dokumentu nie ma jeszcze w twoim muzeum.", "Este documento todavía no está en tu museo.")
  };

  const NAT = {
    objet: L("Objet", "Предмет", "Przedmiot", "Objeto"), monument: L("Monument", "Пам'ятка", "Zabytek", "Monumento"), sculpture: L("Sculpture", "Скульптура", "Rzeźba", "Escultura"),
    peinture: L("Peinture", "Картина", "Obraz", "Pintura"), gravure: L("Gravure ou lithographie", "Гравюра або літографія", "Rycina lub litografia", "Grabado o litografía"), photo: L("Photographie", "Фотографія", "Fotografia", "Fotografía"),
    affiche: L("Affiche", "Плакат", "Plakat", "Cartel"), carte: L("Carte ou plan", "Карта або план", "Mapa lub plan", "Mapa o plano"), graphique: L("Graphique", "Графік", "Wykres", "Gráfico"), tableau: L("Tableau", "Таблиця", "Tabela", "Tabla"), frise: L("Frise", "Стрічка часу", "Oś czasu", "Línea del tiempo")
  };
  const LIEU = {
    presles: L("Presles-et-Boves (France)", "Прель-е-Бов (Франція)", "Presles-et-Boves (Francja)", "Presles-et-Boves (Francia)"), reims: L("Reims (France)", "Реймс (Франція)", "Reims (Francja)", "Reims (Francia)"),
    jemdet: L("Jemdet Nasr (Irak)", "Джемдет-Наср (Ірак)", "Dżemdet Nasr (Irak)", "Yemdet Nasr (Irak)"), oxford: L("Oxford (Royaume-Uni)", "Оксфорд (Велика Британія)", "Oksford (Wielka Brytania)", "Oxford (Reino Unido)"),
    tongres: L("Tongres (Belgique)", "Тонгерен (Бельгія)", "Tongeren (Belgia)", "Tongeren (Bélgica)"), rome: L("Rome (Italie)", "Рим (Італія)", "Rzym (Włochy)", "Roma (Italia)"),
    huy: L("Huy", "Юї", "Huy", "Huy"), liege: L("Liège", "Льєж", "Liège", "Lieja"), bxl: L("Bruxelles", "Брюссель", "Bruksela", "Bruselas"), anvers: L("Anvers", "Антверпен", "Antwerpia", "Amberes"),
    seraing: L("Seraing", "Серен", "Seraing", "Seraing"), kinshasa: L("Kinshasa (Congo)", "Кіншаса (Конго)", "Kinszasa (Kongo)", "Kinsasa (Congo)"), italie: L("Italie", "Італія", "Włochy", "Italia"), belgique: L("Belgique", "Бельгія", "Belgia", "Bélgica"),
    usa: L("États-Unis", "США", "Stany Zjednoczone", "Estados Unidos"), france: L("France", "Франція", "Francja", "Francia"), wallonie: L("Wallonie", "Валлонія", "Walonia", "Valonia"), europe: L("Europe", "Європа", "Europa", "Europa"), monde: L("Monde", "Світ", "Świat", "Mundo"),
    ivoire: L("Côte d'Ivoire", "Кот-д'Івуар", "Wybrzeże Kości Słoniowej", "Costa de Marfil"), bresil: L("Brésil", "Бразилія", "Brazylia", "Brasil"), lairport: L("Liège Airport", "Аеропорт Льєжа", "Lotnisko w Liège", "Aeropuerto de Lieja"), chine: L("Chine", "Китай", "Chiny", "China"),
    colombie: L("Colombie", "Колумбія", "Kolumbia", "Colombia"), uccle: L("Uccle (Belgique)", "Уккел (Бельгія)", "Uccle (Belgia)", "Uccle (Bélgica)"), japon: L("Japon", "Японія", "Japonia", "Japón"), usaNY: L("New York", "Нью-Йорк", "Nowy Jork", "Nueva York")
  };
  const mois = { aout: ["août", "серпня", "sierpnia", "de agosto de"], janv: ["janvier", "січня", "stycznia", "de enero de"] };
  const jourMois = (j, m, a) => L(`${j} ${mois[m][0]} ${a}`, `${j} ${mois[m][1]} ${a}`, `${j} ${mois[m][2]} ${a}`, `${j} ${mois[m][3]} ${a}`);
  const vers = a => L(`vers ${a}`, `близько ${a}`, `około ${a}`, `hacia ${a}`);

  /* ch : module ; an : pour ranger par date ; n, d, l : bonnes réponses en premier, puis les pièges (souvent d'autres dates ou lieux de la légende). */
  const PIECES = [
    { ch: "hist-prehistoire", src: "img/histoire/pre-biface.jpg", an: -400000, t: L("Un biface en silex", "Кремінне рубило", "Pięściak z krzemienia", "Un bifaz de sílex"), n: ["objet", "peinture", "monument"],
      d: [L("Paléolithique", "Палеоліт", "Paleolit", "Paleolítico"), L("Moyen Âge", "Середньовіччя", "Średniowiecze", "Edad Media"), N("2016")], l: ["presles", "reims", "huy"],
      note: L("L'objet est vieux de plusieurs centaines de milliers d'années. La photo, elle, date de 2016.", "Предмету кілька сотень тисяч років. А фотографію зроблено 2016 року.", "Przedmiot ma kilkaset tysięcy lat. Zdjęcie zrobiono w 2016 roku.", "El objeto tiene varios cientos de miles de años. La foto es de 2016.") },
    { ch: "hist-ecriture", src: "img/histoire/ecr-tablette-jemdet-nasr.jpg", an: -3000, t: L("Une tablette d'argile", "Глиняна табличка", "Gliniana tabliczka", "Una tablilla de arcilla"), n: ["objet", "affiche", "peinture"],
      d: [vers("− 3000"), vers("3000"), N("2022")], l: ["jemdet", "oxford", "liege"],
      note: L("Elle a été trouvée en Irak, mais on peut la voir aujourd'hui dans un musée d'Oxford.", "Її знайшли в Іраку, але сьогодні вона в музеї Оксфорда.", "Znaleziono ją w Iraku, ale dziś można ją zobaczyć w muzeum w Oksfordzie.", "Se encontró en Irak, pero hoy se puede ver en un museo de Oxford.") },
    { ch: "hist-romains", src: "img/histoire/rom-ambiorix.jpg", an: 1866, t: L("La statue d'Ambiorix", "Статуя Амбіорікса", "Posąg Ambioryksa", "La estatua de Ambiórix"), n: ["sculpture", "peinture", "affiche"],
      d: [N("1866"), L("Antiquité", "Античність", "Starożytność", "Antigüedad"), N("2012")], l: ["tongres", "rome", "bxl"],
      note: L("Attention : Ambiorix vit dans l'Antiquité, mais sa statue est faite presque 2000 ans plus tard. Elle montre comment on l'imagine en 1866.", "Увага: Амбіорікс жив в античності, але статую зроблено майже через 2000 років. Вона показує, яким його уявляли 1866 року.", "Uwaga: Ambioryks żył w starożytności, ale posąg powstał prawie 2000 lat później. Pokazuje, jak wyobrażano go sobie w 1866 roku.", "Atención: Ambiórix vive en la Antigüedad, pero su estatua se hace casi 2000 años después. Muestra cómo lo imaginaban en 1866.") },
    { ch: "hist-moyen-age", src: "img/histoire/ma-collegiale.jpg", an: 1311, t: L("La collégiale de Huy", "Колегіальна церква в Юї", "Kolegiata w Huy", "La colegiata de Huy"), n: ["monument", "objet", "affiche"],
      d: [L("commencée en 1311", "почали будувати 1311 року", "budowa od 1311 roku", "empezada en 1311"), N("2021"), N("1789")], l: ["huy", "liege", "bxl"],
      note: L("La photo est de 2021, mais l'église est une trace du Moyen Âge.", "Фото зроблено 2021 року, але церква — слід Середньовіччя.", "Zdjęcie jest z 2021 roku, ale kościół to ślad średniowiecza.", "La foto es de 2021, pero la iglesia es una huella de la Edad Media.") },
    { ch: "hist-decouvertes", src: "img/histoire/gd-ortelius-1570.jpg", an: 1570, t: L("La carte du monde d'Ortelius", "Карта світу Ортелія", "Mapa świata Orteliusa", "El mapamundi de Ortelius"), n: ["carte", "photo", "monument"],
      d: [N("1570"), N("1492"), N("1830")], l: ["anvers", "rome", "huy"],
      note: L("C'est une carte du premier atlas moderne. Cherche ce qui est différent des cartes d'aujourd'hui.", "Це карта з першого сучасного атласу. Знайди, чим вона відрізняється від сьогоднішніх карт.", "To mapa z pierwszego nowoczesnego atlasu. Poszukaj, czym różni się od dzisiejszych map.", "Es un mapa del primer atlas moderno. Busca qué es diferente de los mapas de hoy.") },
    { ch: "hist-belgique", src: "img/belgique/soubre-1878.jpg", an: 1878, t: L("Le départ des volontaires de Liège", "Вирушають добровольці з Льєжа", "Wymarsz ochotników z Liège", "La salida de los voluntarios de Lieja"), n: ["peinture", "photo", "gravure"],
      d: [N("1878"), N("1830"), N("1821")], l: ["liege", "bxl", "huy"],
      note: L("Le tableau montre septembre 1830, mais il est peint 48 ans plus tard. Le peintre n'a pas vu la scène comme on la voit ici.", "Картина показує вересень 1830 року, але намальована через 48 років. Художник не бачив цю сцену саме такою.", "Obraz pokazuje wrzesień 1830 roku, ale namalowano go 48 lat później. Malarz nie widział tej sceny właśnie tak.", "El cuadro muestra septiembre de 1830, pero se pinta 48 años después. El pintor no vio la escena tal como la vemos aquí.") },
    { ch: "hist-industrie", src: "img/histoire/ind-seraing-1830.jpg", an: 1830, t: L("Le château de Seraing", "Замок у Серені", "Zamek w Seraing", "El castillo de Seraing"), n: ["gravure", "photo", "affiche"],
      d: [vers("1830"), N("1817"), N("1980")], l: ["seraing", "anvers", "huy"],
      note: L("Un palais de prince-évêque devient une usine : l'image garde la trace de ce changement.", "Палац князя-єпископа стає заводом: зображення зберігає слід цієї зміни.", "Pałac księcia-biskupa staje się fabryką: obraz zachowuje ślad tej zmiany.", "Un palacio de príncipe-obispo se convierte en fábrica: la imagen guarda la huella de ese cambio.") },
    { ch: "hist-congo", src: "img/histoire/cg-lumumba-1960.jpg", an: 1960, t: L("Patrice Lumumba à Bruxelles", "Патріс Лумумба в Брюсселі", "Patrice Lumumba w Brukseli", "Patrice Lumumba en Bruselas"), n: ["photo", "peinture", "gravure"],
      d: [jourMois(26, "janv", 1960), N("1885"), N("2020")], l: ["bxl", "kinshasa", "liege"],
      note: L("La photo est prise pendant la conférence qui prépare l'indépendance du Congo.", "Фото зроблено під час конференції, яка готує незалежність Конго.", "Zdjęcie zrobiono podczas konferencji przygotowującej niepodległość Konga.", "La foto se toma durante la conferencia que prepara la independencia del Congo.") },
    { ch: "hist-migrations", src: "img/histoire/mig-affiche-1946.jpg", an: 1946, t: L("L'affiche pour les mines belges", "Плакат про бельгійські шахти", "Plakat o belgijskich kopalniach", "El cartel de las minas belgas"), n: ["affiche", "photo", "carte"],
      d: [N("1946"), N("1956"), N("1830")], l: ["italie", "belgique", "france"],
      note: L("L'affiche veut convaincre. Elle parle du salaire, pas du danger : un historien se demande toujours qui parle, et pourquoi.", "Плакат хоче переконати. Він говорить про зарплату, а не про небезпеку: історик завжди питає, хто говорить і навіщо.", "Plakat chce przekonać. Mówi o zarobkach, nie o niebezpieczeństwie: historyk zawsze pyta, kto mówi i po co.", "El cartel quiere convencer. Habla del salario, no del peligro: un historiador siempre se pregunta quién habla y por qué.") },
    { ch: "hist-europe", src: "img/histoire/eu-berlaymont-2026.jpg", an: 2026, t: L("Le Berlaymont", "Будівля Берлемон", "Budynek Berlaymont", "El edificio Berlaymont"), n: ["photo", "peinture", "gravure"],
      d: [jourMois(21, "aout", 2026), N("1949"), N("1957")], l: ["bxl", "liege", "france"],
      note: L("Une photo d'aujourd'hui sera, dans cent ans, une trace de notre époque.", "Сьогоднішнє фото через сто років стане слідом нашої епохи.", "Dzisiejsze zdjęcie za sto lat będzie śladem naszej epoki.", "Una foto de hoy será, dentro de cien años, una huella de nuestra época.") },
    { ch: "hist-droits", src: "img/histoire/dr-onu-1949.jpg", an: 1949, t: L("Eleanor Roosevelt et la Déclaration", "Елеонора Рузвельт і Декларація", "Eleanor Roosevelt i Deklaracja", "Eleanor Roosevelt y la Declaración"), n: ["photo", "peinture", "gravure"],
      d: [L("novembre 1949", "листопад 1949", "listopad 1949", "noviembre de 1949"), N("1893"), N("1789")], l: ["usa", "bxl", "france"],
      note: L("La Déclaration est votée en décembre 1948. La photo est prise presque un an après.", "Декларацію ухвалили в грудні 1948 року. Фото зроблено майже через рік.", "Deklarację przyjęto w grudniu 1948 roku. Zdjęcie zrobiono prawie rok później.", "La Declaración se vota en diciembre de 1948. La foto se toma casi un año después.") },
    { ch: "hist-historien", src: "img/histoire/mh-bassinia-2005.jpg", an: 1406, t: L("Li Bassinia", "Лі Бассінья", "Li Bassinia", "Li Bassinia"), n: ["monument", "peinture", "affiche"],
      d: [N("1406"), N("2005"), N("1766")], l: ["huy", "liege", "tongres"],
      aide: L("La fontaine est construite en 1406 (tu l'as vu dans le module 12).", "Фонтан збудували 1406 року (ти бачив це в модулі 12).|Фонтан збудували 1406 року (ти бачила це в модулі 12).", "Fontannę zbudowano w 1406 roku (widziałeś to w module 12).|Fontannę zbudowano w 1406 roku (widziałaś to w module 12).", "La fuente se construye en 1406 (lo viste en el módulo 12)."),
      note: L("Tu passes peut-être devant chaque semaine : cette fontaine a plus de 600 ans.", "Можливо, ти щотижня проходиш повз: цьому фонтану понад 600 років.", "Może mijasz ją co tydzień: ta fontanna ma ponad 600 lat.", "Quizás pasas por delante cada semana: esta fuente tiene más de 600 años.") },

    { ch: "geo-lire", src: "img/geo/carte-huy-plan.svg", an: 1, t: L("Le plan de Huy", "План Юї", "Plan Huy", "El plano de Huy"), n: ["carte", "graphique", "tableau"], d: [N("2026"), N("1595"), N("1830")], l: ["huy", "liege", "belgique"] },
    { ch: "geo-habitants", src: "img/geo/graphique-population-belgique.svg", an: 2, t: L("La population de la Belgique", "Населення Бельгії", "Ludność Belgii", "La población de Bélgica"), n: ["graphique", "carte", "tableau"], d: [L("de 1846 à 2026", "від 1846 до 2026", "od 1846 do 2026", "de 1846 a 2026"), L("seulement 2026", "лише 2026", "tylko 2026", "solo 2026"), L("de 1830 à 1846", "від 1830 до 1846", "od 1830 do 1846", "de 1830 a 1846")], l: ["belgique", "wallonie", "europe"] },
    { ch: "geo-ville", src: "img/geo/carte-huy-sol.svg", an: 3, t: L("À quoi sert le sol à Huy", "Як використовують землю в Юї", "Do czego służy ziemia w Huy", "Para qué sirve el suelo en Huy"), n: ["carte", "tableau", "frise"], d: [N("2026"), N("1989"), N("1595")], l: ["huy", "bxl", "wallonie"] },
    { ch: "geo-foret", src: "img/geo/graphique-foret-cote-ivoire.svg", an: 4, t: L("La forêt de Côte d'Ivoire", "Ліс Кот-д'Івуару", "Las Wybrzeża Kości Słoniowej", "El bosque de Costa de Marfil"), n: ["graphique", "carte", "frise"], d: [L("1960 et 2021", "1960 і 2021", "1960 i 2021", "1960 y 2021"), L("1866 et 1980", "1866 і 1980", "1866 i 1980", "1866 y 1980"), N("2026")], l: ["ivoire", "bresil", "wallonie"] },
    { ch: "geo-agri", src: "img/geo/graphique-fermes-wallonie.svg", an: 5, t: L("Les fermes en Wallonie", "Ферми у Валлонії", "Gospodarstwa w Walonii", "Las granjas de Valonia"), n: ["graphique", "tableau", "carte"], d: [L("1990 et 2023", "1990 і 2023", "1990 i 2023", "1990 y 2023"), L("1830 et 1846", "1830 і 1846", "1830 i 1846", "1830 y 1846"), N("2026")], l: ["wallonie", "europe", "france"] },
    { ch: "geo-situer", src: "img/geo/tableau-heures-monde.svg", an: 6, t: L("L'heure dans le monde", "Час у світі", "Godziny na świecie", "La hora en el mundo"), n: ["tableau", "graphique", "carte"], d: [L("été 2026", "літо 2026", "lato 2026", "verano de 2026"), L("hiver 2026", "зима 2026", "zima 2026", "invierno de 2026"), N("1884")], l: ["monde", "belgique", "europe"] },
    { ch: "geo-colis", src: "img/geo/graphique-colis-liege.svg", an: 7, t: L("Les petits colis à Liège", "Малі посилки в Льєжі", "Małe paczki w Liège", "Los paquetes pequeños en Lieja"), n: ["graphique", "carte", "frise"], d: [L("2025 et 2026", "2025 і 2026", "2025 i 2026", "2025 y 2026"), L("1990 et 2023", "1990 і 2023", "1990 i 2023", "1990 y 2023"), N("2021")], l: ["lairport", "chine", "anvers"] },
    { ch: "geo-ports", src: "img/geo/graphique-ports-europe.svg", an: 8, t: L("Trois grands ports", "Три великі порти", "Trzy duże porty", "Tres grandes puertos"), n: ["graphique", "tableau", "frise"], d: [L("1er semestre 2026", "перше півріччя 2026", "pierwsze półrocze 2026", "primer semestre de 2026"), L("toute l'année 1960", "увесь 1960 рік", "cały rok 1960", "todo el año 1960"), N("2021")], l: ["europe", "chine", "wallonie"] },
    { ch: "geo-seismes", src: "img/geo/carte-seisme-colombie.svg", an: 9, t: L("Le séisme en Colombie", "Землетрус у Колумбії", "Trzęsienie ziemi w Kolumbii", "El terremoto de Colombia"), n: ["carte", "graphique", "tableau"], d: [jourMois(10, "aout", 2026), N("1985"), N("2021")], l: ["colombie", "japon", "italie"] },
    { ch: "geo-inondations", src: "img/geo/graphique-pluie-2021.svg", an: 10, t: L("La pluie de juillet 2021", "Дощі липня 2021 року", "Deszcz w lipcu 2021", "La lluvia de julio de 2021"), n: ["graphique", "carte", "frise"], d: [L("juillet 2021", "липень 2021", "lipiec 2021", "julio de 2021"), L("mai 2026", "травень 2026", "maj 2026", "mayo de 2026"), L("juillet 1926", "липень 1926", "lipiec 1926", "julio de 1926")], l: ["belgique", "france", "italie"] },
    { ch: "geo-climat", src: "img/geo/frise-vagues-chaleur-2026.svg", an: 11, t: L("Trois vagues de chaleur", "Три хвилі спеки", "Trzy fale upałów", "Tres olas de calor"), n: ["frise", "carte", "tableau"], d: [L("été 2026", "літо 2026", "lato 2026", "verano de 2026"), L("été 1976", "літо 1976", "lato 1976", "verano de 1976"), L("hiver 2026", "зима 2026", "zima 2026", "invierno de 2026")], l: ["uccle", "liege", "monde"] },
    { ch: "geo-geographe", src: "img/geo/carte-huy-mystere.svg", an: 12, t: L("La carte mystère de Huy", "Таємнича карта Юї", "Tajemnicza mapa Huy", "El mapa misterioso de Huy"), n: ["carte", "graphique", "tableau"], d: [N("2026"), N("1913"), N("2005")], l: ["huy", "seraing", "bxl"] }
  ];
  const piece = ch => PIECES.find(p => p.ch === ch);
  const chap = p => P.chapitres.find(c => c.id === p.ch);
  const etat = () => (A.S.musee = A.S.musee || {});
  const demo = () => !!(A.S.profil && A.S.profil.demo);
  const gagne = p => { const c = chap(p); return !!c && (demo() || window.LECONS.reussi(c.bilan)); };
  const expose = p => !!(etat()[p.ch] && etat()[p.ch].ok);

  /* Légende et crédit : ceux du module. */
  function docDe(src) {
    for (const s of P.sequences) for (const e of s.etapes) for (const d of (e.contenu && e.contenu.docs) || []) if (d.src === src) return d;
    for (const t of P.tests) for (const q of t.questions) if (q.doc && q.doc.src === src) return q.doc;
    return null;
  }
  const docP = p => { // la légende la plus complète, dans le module de la pièce si possible
    const c = chap(p);
    for (const sid of c.sequences) { const s = P.sequences.find(x => x.id === sid); if (!s) continue; for (const e of s.etapes) for (const d of (e.contenu && e.contenu.docs) || []) if (d.src === p.src) return d; }
    return docDe(p.src) || { legende: p.t, credit: "" };
  };

  /* ---------- Les salles ---------- */
  let parDate = false;
  const tete = (titre, retour, extra) => `<div class="bandeau neutre"><a class="rond retour" href="#${retour}" aria-label="Retour">${ic("gauche")}</a><div><h1>${esc(fr(titre))}</h1>${ligneTrad(titre)}</div>${extra || ""}</div>`;
  function cadreP(p) {
    const c = chap(p), num = fr(c.titre).match(/^\d+/);
    if (!gagne(p)) return `<li class="place"><span class="place-vide"><b>${num ? num[0] : ""}</b><span>${esc(fr(c.titre).replace(/^\d+\.\s*/, "").split(/\s*:\s*/)[0])}</span></span></li>`;
    const e = etat()[p.ch] || {};
    return `<li class="place"><a class="tableau ${expose(p) ? "" : "a-classer"}" href="#musee-${p.ch}">
      <span class="tableau-cadre"><img src="${p.src}" alt="" loading="lazy">${expose(p) ? "" : `<span class="a-classer-txt">${esc(fr(T.aClasser))}</span>`}</span>
      <span class="cartel"><b>${esc(fr(p.t))}</b>${expose(p) ? `<span>${esc(fr(NAT[p.n[0]]))}, ${esc(fr(p.d[0]))}</span><span>${esc(fr(LIEU[p.l[0]]))}</span>${e.phrase ? `<q>${esc(e.phrase)}</q>` : ""}` : ""}</span></a></li>`;
  }
  function ecranSalles() {
    const total = PIECES.length, ex = PIECES.filter(expose).length;
    const salles = A.D.disciplines.map(d => {
      let l = PIECES.filter(p => chap(p) && chap(p).discipline === d.id);
      if (!l.length) return "";
      const ordre = P.chapitres.map(c => c.id);
      l.sort((a, b) => ordre.indexOf(a.ch) - ordre.indexOf(b.ch));
      const tri = d.id === "histoire" && l.filter(expose).length > 1;
      if (tri && parDate) l = l.filter(expose).sort((a, b) => a.an - b.an);
      return `<section class="salle" data-espace="${d.id}"><header><h2>${esc(fr(d.t))}</h2><span class="salle-nb">${l.filter(expose).length} / ${PIECES.filter(p => chap(p) && chap(p).discipline === d.id).length}</span>
          ${tri ? `<span class="salle-tri" role="group"><button data-musee-tri="0" aria-pressed="${!parDate}">${esc(fr(T.parModule))}</button><button data-musee-tri="1" aria-pressed="${parDate}">${esc(fr(T.parDate))}</button></span>` : ""}</header>
        <ul class="mur ${tri && parDate ? "mur-date" : ""}">${l.map(cadreP).join("")}</ul></section>`;
    }).join("");
    cadre(tete(T.titre, "accueil", `<span class="musee-total">${ex} / ${total} ${esc(fr(T.documents))}</span>`) + `<p class="consigne-texte bloc">${texte(T.intro)}</p>${salles}`, "", "accueil");
  }

  /* ---------- Une pièce : classer, puis exposer ---------- */
  const C = {}; // choix en cours : C[ch] = { ordre: {n,d,l}, choix: {n,d,l} }
  function melange(n) { const t = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; }
  function ecranPiece(id) {
    const p = piece(id);
    if (!p) return A.aller("musee");
    if (!gagne(p)) return cadre(tete(T.titre, "musee") + `<p class="carte-plate bloc consigne-texte">${texte(T.ferme)}<br>${texte(T.intro)}</p>`, "", "accueil");
    const c = chap(p), d = docP(p), geo = c.discipline !== "histoire", e = etat()[id] || {};
    const image = `<figure class="piece-image"><div class="tableau-cadre"><img src="${p.src}" alt="${esc(fr(p.t))}"></div>
      <figcaption><div class="paragraphe"><p>${texte(d.legende)}</p><div class="sons">${boutonsSon(d.legende)}</div></div>${p.aide ? `<p class="petit">${texte(p.aide)}</p>` : ""}<p class="doc-credit">${esc(d.credit || "")}</p></figcaption></figure>`;
    const lignes = [["n", T.nature, p.n.map(k => NAT[k])], ["d", geo ? T.donnees : T.date, p.d], ["l", geo ? T.territoire : T.lieu, p.l.map(k => LIEU[k])]];
    let droite;
    if (expose(p)) {
      droite = `<div class="cartel cartel-grand"><h2>${esc(fr(p.t))}</h2>${ligneTrad(p.t)}
          <dl>${lignes.map(([, t, o]) => `<dt>${esc(fr(t))}</dt><dd>${esc(fr(o[0]))}${ligneTrad(o[0])}</dd>`).join("")}</dl>
          ${p.note ? `<div class="paragraphe piece-note"><p>${texte(p.note)}</p><div class="sons">${boutonsSon(p.note)}</div></div>` : ""}</div>
        <div class="piece-ecrire"><p class="consigne-texte">${texte(T.apprend, { gras: true })}</p>
          <div class="amorces">${[T.amorce1, T.amorce2, T.amorce3].map(a => `<button class="amorce" data-musee-amorce="${esc(fr(a))}">${esc(fr(a))}…</button>`).join("")}</div>
          <textarea class="ecrit" id="musee-phrase" maxlength="240">${esc(e.phrase || "")}</textarea>
          <button class="btn btn-principal" data-musee-ecrire="${id}">${ic("ok")} ${esc(fr(T.enregistrer))}</button> <span class="petit" id="musee-dit" role="status"></span></div>`;
    } else {
      const k = C[id] = C[id] || { ordre: { n: melange(3), d: melange(3), l: melange(3) }, choix: {} };
      const tout = ["n", "d", "l"].every(x => k.choix[x] === 0);
      droite = `<div class="cartel cartel-grand"><p class="consigne-texte">${texte(T.consigne, { gras: true })}</p>
          ${lignes.map(([x, t, o]) => `<fieldset class="champ-cartel"><legend>${esc(fr(t))}${ligneTrad(t)}</legend>
            <div class="choix-cartel">${k.ordre[x].map(i => `<button data-musee-choix="${id}:${x}:${i}" aria-pressed="${k.choix[x] === i}" class="${k.choix[x] === i ? (i === 0 ? "juste" : "faux") : ""}" ${k.choix[x] === 0 ? "disabled" : ""}>${esc(fr(o[i]))}${ligneTrad(o[i]) && fr(o[i]) !== A.tr(o[i]) ? ligneTrad(o[i]) : ""}</button>`).join("")}</div>
            ${k.choix[x] > 0 ? `<p class="relis">${ic("x")} <span>${texte(T.relis)}</span></p>` : ""}</fieldset>`).join("")}
          <button class="btn btn-principal" data-musee-exposer="${id}" ${tout ? "" : "disabled"}>${esc(fr(T.exposer))}</button></div>`;
    }
    cadre(tete(p.t, "musee") + `<div class="piece bloc" data-espace="${c.discipline}">${image}<div class="piece-droite">${droite}</div></div>`, c.discipline, "accueil");
  }

  const gere = r => r === "musee" || r.startsWith("musee-");
  const ecran = r => r === "musee" ? ecranSalles() : ecranPiece(r.slice(6));

  /* Après un test de fin de module réussi pour la première fois. */
  function annonce(ch) {
    const p = piece(ch);
    if (!p) return "";
    return `<a class="annonce-musee" href="#musee-${ch}"><img src="${p.src}" alt=""><span><b>${esc(fr(T.nouveau))}</b>${ligneTrad(T.nouveau)}<span class="lien">${esc(fr(T.voir))}</span></span></a>`;
  }
  /* Entrée depuis l'accueil */
  function porte() {
    const g = PIECES.filter(gagne), attente = g.filter(p => !expose(p)).length;
    return `<a class="porte" href="#musee"><span class="porte-ico">${ic("cadre")}</span><span><b>${esc(fr(T.titre))}</b>${ligneTrad(T.titre)}
      <span class="petit">${PIECES.filter(expose).length} / ${PIECES.length}${attente ? `, ${attente} ${esc(fr(T.aClasser).toLowerCase())}` : ""}</span></span></a>`;
  }

  document.addEventListener("click", ev => {
    const b = ev.target.closest("button"); if (!b) return;
    const d = b.dataset;
    if (d.museeTri !== undefined) { parDate = d.museeTri === "1"; const y = window.scrollY; A.rendre(); return window.scrollTo(0, y); }
    if (d.museeChoix) { const [id, x, i] = d.museeChoix.split(":"); C[id].choix[x] = +i; const y = window.scrollY; A.rendre(); return window.scrollTo(0, y); }
    if (d.museeExposer) { etat()[d.museeExposer] = Object.assign(etat()[d.museeExposer] || {}, { ok: true, j: new Date().toISOString().slice(0, 10) }); A.sauver(); A.rendre(); return window.scrollTo(0, 0); }
    if (d.museeAmorce) { const z = document.getElementById("musee-phrase"); if (z) { z.value = (z.value ? z.value.replace(/\s*$/, " ") : "") + d.museeAmorce + " "; z.focus(); } return; }
    if (d.museeEcrire) { const z = document.getElementById("musee-phrase"); etat()[d.museeEcrire].phrase = z.value.trim(); A.sauver(); document.getElementById("musee-dit").textContent = fr(T.enregistre); }
  });
  A.ajouterIcones({ cadre: '<rect x="3" y="6" width="18" height="15" rx="1"/><path d="m8 6 4-4 4 4"/><path d="m6.500 18 4-5 3 3.500 2-2.500 2.500 4"/>' });

  window.MUSEE = { gere, ecran, annonce, porte, docDe, PIECES };
})();
