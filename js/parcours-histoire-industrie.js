/* Histoire, module 7 : la révolution industrielle autour de Liège (± 3 h, 3 séquences). Verrou : test des rappels.
   Placé après le module Belgique (charger APRÈS parcours-histoire-ordre.js).
   Faits vérifiés (sources : RTBF/Wallimage pour Cockerill 1817 ; Blegny-Mine et presse pour 1980/2012 ;
   Chambre des représentants et CARHOP pour la loi du 13 décembre 1889 ; ULiège (TFE) et Wikipédia pour mars 1886).
   Documents numérotés 1 à 5. rn (kirundi) = null tant que pas relu. */
(function () {
  "use strict";
  const P = window.PARCOURS, D = window.DATA;
  const L = (fr, uk, pl, es) => ({ fr, uk, pl, es, rn: null });
  const IMG = "img/histoire/", BELGIQUE = "img/belgique/regions-aujourdhui.jpg";
  const crit = (id, fr, uk, pl, es) => ({ id, t: L(fr, uk, pl, es) });
  const Q = (critere, consigne, options, explication, doc) => Object.assign({ critere, consigne, options, explication }, doc ? { doc } : {});
  const o = (fr, uk, pl, es, ok) => Object.assign({ label: L(fr, uk, pl, es) }, ok ? { correct: true } : {});
  const RETIENS = L("Ce que je retiens", "Що я запам'ятовую", "Co zapamiętuję", "Lo que recuerdo");
  const AUTO = (fr, uk, pl, es) => ({ type: "auto", picto: 3245, verbe: "CHOISIS", consigne: L(fr, uk, pl, es) });
  const el = (id, fr, uk, pl, es, bac) => Object.assign({ id, label: L(fr, uk, pl, es) }, bac ? { bac } : {});
  const opt = (id, fr, uk, pl, es, ok) => Object.assign({ id, label: L(fr, uk, pl, es) }, ok ? { correct: true } : {});
  const pt = (id, x, y) => ({ id, x, y });
  const ASTUCE_MICRO = L("Tu peux aussi toucher le micro du clavier et parler.", "Можеш також натиснути мікрофон на клавіатурі й говорити.", "Możesz też dotknąć mikrofonu na klawiaturze i mówić.", "También puedes tocar el micrófono del teclado y hablar.");
  const CARTE = (consigne, carte, points, bonne, bravo, erreur, aides) => ({ type: "carte", picto: null, verbe: "TOUCHE", consigne, carte, points, bonne, bravo, erreur, aides });
  const CLASSER = (consigne, bacs, elements, bravo, erreur, aides) => ({ type: "classer", picto: null, verbe: "CLASSE", consigne, bacs, elements, bravo, erreur, aides });
  const CHOIX = (verbe, consigne, options, bravo, erreur, aides, plus) => Object.assign({ type: "choix", picto: null, verbe, consigne, options, bravo, erreur, aides }, plus || {});

  /* ---------- Documents (1 à 5) ---------- */
  const DOC = {
    seraing: { n: 1, src: IMG + "ind-seraing-1830.jpg",
      legende: L("Lithographie des frères Jobard montrant le château de Seraing au bord de la Meuse, vers 1830. Ancienne résidence d'été des princes-évêques, il est acheté en 1817 par John Cockerill pour y construire une usine.",
        "Літографія братів Жобар із замком Серен на березі Маасу, близько 1830 року. Колишню літню резиденцію князів-єпископів у 1817 році купив Джон Кокерілл, щоб збудувати там завод.",
        "Litografia braci Jobard przedstawiająca zamek w Seraing nad Mozą, około 1830 roku. Dawną letnią rezydencję książąt-biskupów kupił w 1817 roku John Cockerill, żeby zbudować tam fabrykę.",
        "Litografía de los hermanos Jobard que muestra el castillo de Seraing a orillas del Mosa, hacia 1830. Antigua residencia de verano de los príncipes-obispos, John Cockerill la compra en 1817 para construir allí una fábrica."),
      credit: "Jobard frères, vers 1830 (Wikimedia Commons, domaine public)" },
    blegny: { n: 2, src: IMG + "ind-blegny.jpg",
      legende: L("Photographie du charbonnage de Blegny-Mine (Blegny, province de Liège) : à gauche, le lavoir à charbon ; à droite, la tour d'extraction du puits n°1. La mine ferme en 1980.",
        "Фотографія шахти Бленьї-Мін (Бленьї, провінція Льєж): ліворуч — вуглезбагачувальна фабрика; праворуч — підйомна вежа шахти №1. Шахту закрили в 1980 році.",
        "Zdjęcie kopalni węgla Blegny-Mine (Blegny, prowincja Liège): po lewej płuczka węgla; po prawej wieża wyciągowa szybu nr 1. Kopalnia zostaje zamknięta w 1980 roku.",
        "Fotografía de la mina de carbón de Blegny-Mine (Blegny, provincia de Lieja): a la izquierda, el lavadero de carbón; a la derecha, la torre de extracción del pozo n.º 1. La mina cierra en 1980."),
      credit: "Photo : Norbert Schnitzler, 2002 (Wikimedia Commons, CC BY-SA 3.0)" },
    meunier: { n: 3, src: IMG + "ind-meunier-hiercheuse.jpg",
      legende: L("Peinture de Constantin Meunier, artiste belge (1831-1905), montrant une hiercheuse (une femme qui poussait les wagonnets de charbon) descendant dans la mine, réalisée entre 1870 et 1905.",
        "Картина Константена Меньє, бельгійського художника (1831–1905), що зображує «єршьоз» — жінку, яка штовхала вагонетки з вугіллям, — що спускається в шахту; написана між 1870 і 1905 роками.",
        "Obraz Constantina Meuniera, belgijskiego artysty (1831–1905), przedstawiający „hiercheuse” (kobietę pchającą wagoniki z węglem) schodzącą do kopalni, namalowany między 1870 a 1905 rokiem.",
        "Pintura de Constantin Meunier, artista belga (1831-1905), que muestra a una «hiercheuse» (una mujer que empujaba las vagonetas de carbón) bajando a la mina, realizada entre 1870 y 1905."),
      credit: "Constantin Meunier (Wikimedia Commons, domaine public)" },
    belgique: { n: 4, src: BELGIQUE,
      legende: L("Carte de la Belgique avec Huy et Liège, au bord de la Meuse.", "Карта Бельгії з Юї та Льєжем на березі Маасу.", "Mapa Belgii z Huy i Liège nad Mozą.", "Mapa de Bélgica con Huy y Lieja, a orillas del Mosa."),
      credit: "Réalisé par T.Marlair sur base de la carte de Jules Rohault (Wikimedia Commons, CC BY-SA 4.0)" }
  };
  // Document N°5 : extrait de la loi, affiché comme texte.
  const LOI = L("Document N°5 : Extrait de la loi belge du 13 décembre 1889 sur le travail des femmes, des adolescents et des enfants dans les mines, carrières, usines et fabriques (Moniteur belge). Texte adapté par T.Marlair. — « Article 2. Il est interdit de faire travailler les enfants de moins de 12 ans. » Les jeunes de 12 à 16 ans (et les filles jusqu'à 21 ans) ne peuvent pas travailler plus de 12 heures par jour, ni la nuit.",
    "Документ №5: Уривок із бельгійського закону від 13 грудня 1889 року про працю жінок, підлітків і дітей у шахтах, кар'єрах, на заводах і фабриках («Moniteur belge»). Текст адаптовано. — «Стаття 2. Заборонено змушувати працювати дітей молодше 12 років.» Молодь від 12 до 16 років (а дівчата — до 21 року) не може працювати понад 12 годин на день, ані вночі.",
    "Dokument nr 5: Fragment belgijskiej ustawy z 13 grudnia 1889 roku o pracy kobiet, młodocianych i dzieci w kopalniach, kamieniołomach, zakładach i fabrykach (Moniteur belge). Tekst uproszczony. — „Artykuł 2. Zabrania się zatrudniania dzieci poniżej 12 lat.” Młodzież od 12 do 16 lat (a dziewczęta do 21 lat) nie może pracować dłużej niż 12 godzin dziennie ani w nocy.",
    "Documento N.º 5: Fragmento de la ley belga del 13 de diciembre de 1889 sobre el trabajo de las mujeres, los adolescentes y los niños en las minas, canteras, fábricas y talleres (Moniteur belge). Texto adaptado. — «Artículo 2. Está prohibido hacer trabajar a los niños menores de 12 años.» Los jóvenes de 12 a 16 años (y las chicas hasta los 21) no pueden trabajar más de 12 horas al día, ni de noche.");

  /* ---------- Chapitre : après le module Belgique ---------- */
  const iAv = P.chapitres.findIndex(c => c.id === "hist-belgique");
  P.chapitres.splice(iAv + 1, 0, { id: "hist-industrie", discipline: "histoire", verrou: { test: "bilan-pr-histoire", min: 0.5 },
    titre: L("7. L'industrie autour de Liège", "7. Промисловість навколо Льєжа", "7. Przemysł wokół Liège", "7. La industria alrededor de Lieja"),
    dejaVu: [L("Tu vas découvrir les usines et les mines de la région de Liège, la vie des ouvriers et comment ils ont obtenu leurs premiers droits.", "Ти дізнаєшся про заводи й шахти краю Льєжа, життя робітників і те, як вони здобули перші права.", "Poznasz fabryki i kopalnie regionu Liège, życie robotników i to, jak zdobyli pierwsze prawa.", "Vas a descubrir las fábricas y las minas de la región de Lieja, la vida de los obreros y cómo consiguieron sus primeros derechos.")],
    sequences: ["ind-cockerill", "ind-mine", "ind-droits"], bilan: "bilan-hist-industrie" });

  /* ---------- Séquences ---------- */
  P.sequences.push(
    { id: "ind-cockerill",
      titre: L("Pourquoi la région de Liège devient-elle un grand centre industriel ?", "Чому край Льєжа стає великим промисловим центром?", "Dlaczego region Liège staje się wielkim ośrodkiem przemysłowym?", "¿Por qué la región de Lieja se convierte en un gran centro industrial?"),
      objectif: L("J'explique ce qui fait naître l'industrie près de Liège et je range ses grandes dates.", "Я пояснюю, що породило промисловість біля Льєжа, і впорядковую її головні дати.", "Wyjaśniam, co spowodowało narodziny przemysłu koło Liège, i układam jego najważniejsze daty.", "Explico qué hace nacer la industria cerca de Lieja y ordeno sus grandes fechas."),
      criteres: [
        crit("ind-causes", "Je cite ce qui aide l'industrie : charbon, fer, Meuse, machines.", "Я називаю те, що допомагає промисловості: вугілля, залізо, Маас, машини.", "Wymieniam to, co pomaga przemysłowi: węgiel, żelazo, Moza, maszyny.", "Cito lo que ayuda a la industria: carbón, hierro, el Mosa, máquinas."),
        crit("ind-situer", "Je situe Seraing sur la carte.", "Я знаходжу Серен на карті.", "Znajduję Seraing na mapie.", "Localizo Seraing en el mapa."),
        crit("ind-frise", "Je range les grandes dates de l'industrie.", "Я впорядковую головні дати промисловості.", "Układam najważniejsze daty przemysłu.", "Ordeno las grandes fechas de la industria.")
      ],
      etapes: [
        { type: "ressource", titre: L("Du charbon, du fer et des machines", "Вугілля, залізо й машини", "Węgiel, żelazo i maszyny", "Carbón, hierro y máquinas"),
          contenu: { textes: [
            L("Sous la terre de la région de Liège, il y a du charbon (la houille) et du fer. La Meuse permet de transporter les marchandises en bateau.", "Під землею краю Льєжа є вугілля і залізо. Маас дає змогу перевозити товари човнами.", "Pod ziemią regionu Liège jest węgiel (kamienny) i żelazo. Moza pozwala przewozić towary statkami.", "Bajo la tierra de la región de Lieja hay carbón (hulla) y hierro. El Mosa permite transportar las mercancías en barco."),
            L("Le 29 janvier 1817, un jeune Anglais, John Cockerill, achète le château de Seraing, l'ancienne résidence d'été des princes-évêques de Liège. Il y fabrique des machines à vapeur.", "29 січня 1817 року молодий англієць Джон Кокерілл купує замок Серен, колишню літню резиденцію князів-єпископів Льєжа. Там він виготовляє парові машини.", "29 stycznia 1817 roku młody Anglik, John Cockerill, kupuje zamek w Seraing, dawną letnią rezydencję książąt-biskupów Liège. Produkuje tam maszyny parowe.", "El 29 de enero de 1817, un joven inglés, John Cockerill, compra el castillo de Seraing, la antigua residencia de verano de los príncipes-obispos de Lieja. Allí fabrica máquinas de vapor."),
            L("Seraing devient l'un des plus grands centres de fer et de machines d'Europe. En 1835, le premier train à vapeur du continent roule entre Bruxelles et Malines.", "Серен стає одним із найбільших центрів заліза й машинобудування в Європі. У 1835 році перший паровий потяг континенту їде між Брюсселем і Мехеленом.", "Seraing staje się jednym z największych ośrodków żelaza i maszyn w Europie. W 1835 roku pierwszy pociąg parowy na kontynencie jedzie między Brukselą a Mechelen.", "Seraing se convierte en uno de los mayores centros de hierro y de máquinas de Europa. En 1835, el primer tren de vapor del continente circula entre Bruselas y Malinas.")
          ], docs: [DOC.seraing, DOC.belgique] } },
        { type: "activite", activite: "ind-act-cockerill" },
        { type: "minitest", test: "test-ind-cockerill" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Charbon + fer + Meuse + machines à vapeur = l'industrie se développe autour de Liège.", "Вугілля + залізо + Маас + парові машини = промисловість розвивається навколо Льєжа.", "Węgiel + żelazo + Moza + maszyny parowe = przemysł rozwija się wokół Liège.", "Carbón + hierro + Mosa + máquinas de vapor = la industria se desarrolla alrededor de Lieja."),
          L("1817 : John Cockerill s'installe à Seraing.", "1817: Джон Кокерілл оселяється в Серені.", "1817: John Cockerill osiedla się w Seraing.", "1817: John Cockerill se instala en Seraing."),
          L("La Belgique est un des premiers pays industriels d'Europe.", "Бельгія — одна з перших промислових країн Європи.", "Belgia jest jednym z pierwszych krajów przemysłowych Europy.", "Bélgica es uno de los primeros países industriales de Europa.")
        ] } }
      ] },
    { id: "ind-mine",
      titre: L("Comment vit-on dans une mine de charbon ?", "Як живуть у вугільній шахті?", "Jak żyje się w kopalni węgla?", "¿Cómo se vive en una mina de carbón?"),
      objectif: L("J'observe une mine et une peinture, et je critique ce que montre l'artiste.", "Я розглядаю шахту й картину та аналізую, що показує художник.", "Oglądam kopalnię i obraz oraz analizuję, co pokazuje artysta.", "Observo una mina y una pintura, y analizo lo que muestra el artista."),
      criteres: [
        crit("ind-observer", "Je repère les parties d'une mine sur une photo.", "Я знаходжу частини шахти на фото.", "Znajduję części kopalni na zdjęciu.", "Encuentro las partes de una mina en una foto."),
        crit("ind-calcul", "Je calcule une journée de travail.", "Я обчислюю робочий день.", "Obliczam dzień pracy.", "Calculo una jornada de trabajo."),
        crit("ind-artiste", "Je dis ce qu'une peinture peut montrer et ce qu'elle ne prouve pas.", "Я кажу, що картина може показати, а чого не доводить.", "Mówię, co obraz może pokazać, a czego nie dowodzi.", "Digo lo que una pintura puede mostrar y lo que no demuestra.")
      ],
      etapes: [
        { type: "ressource", titre: L("Au fond, à des centaines de mètres", "Унизу, на глибині сотень метрів", "Na dole, setki metrów pod ziemią", "En el fondo, a cientos de metros"),
          contenu: { textes: [
            L("Dans une mine, la tour d'extraction fait descendre les mineurs et remonter le charbon. Au fond, il fait chaud, noir et humide. Le gaz (le grisou) peut exploser.", "У шахті підйомна вежа спускає шахтарів і піднімає вугілля. Унизу спекотно, темно й волого. Газ (рудниковий газ) може вибухнути.", "W kopalni wieża wyciągowa opuszcza górników i wyciąga węgiel. Na dole jest gorąco, ciemno i wilgotno. Gaz (metan) może wybuchnąć.", "En una mina, la torre de extracción hace bajar a los mineros y subir el carbón. En el fondo hace calor, está oscuro y húmedo. El gas (el grisú) puede explotar."),
            L("Au 19e siècle, des hommes, des femmes et des enfants travaillent dans les mines. Les hiercheuses poussent les wagonnets de charbon.", "У XIX столітті в шахтах працюють чоловіки, жінки й діти. «Єршьоз» штовхають вагонетки з вугіллям.", "W XIX wieku w kopalniach pracują mężczyźni, kobiety i dzieci. „Hiercheuses” pchają wagoniki z węglem.", "En el siglo XIX trabajan en las minas hombres, mujeres y niños. Las «hiercheuses» empujan las vagonetas de carbón."),
            L("À Blegny, près de Liège, on extrait du charbon depuis le 16e siècle. Le dernier charbonnage de la province ferme le 31 mars 1980. Depuis 2012, Blegny-Mine fait partie du patrimoine mondial de l'UNESCO et on peut y descendre.", "У Бленьї, біля Льєжа, вугілля видобувають із XVI століття. Остання шахта провінції закривається 31 березня 1980 року. З 2012 року Бленьї-Мін входить до світової спадщини ЮНЕСКО, і туди можна спуститися.", "W Blegny, koło Liège, węgiel wydobywa się od XVI wieku. Ostatnia kopalnia w prowincji zostaje zamknięta 31 marca 1980 roku. Od 2012 roku Blegny-Mine należy do światowego dziedzictwa UNESCO i można do niej zjechać.", "En Blegny, cerca de Lieja, se extrae carbón desde el siglo XVI. La última mina de la provincia cierra el 31 de marzo de 1980. Desde 2012, Blegny-Mine forma parte del patrimonio mundial de la UNESCO y se puede bajar a ella.")
          ], docs: [DOC.blegny, DOC.meunier] } },
        { type: "activite", activite: "ind-act-mine" },
        { type: "minitest", test: "test-ind-mine" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Le travail dans la mine est dur et dangereux : chaleur, obscurité, grisou.", "Праця в шахті важка й небезпечна: спека, темрява, рудниковий газ.", "Praca w kopalni jest ciężka i niebezpieczna: upał, ciemność, metan.", "El trabajo en la mina es duro y peligroso: calor, oscuridad, grisú."),
          L("Hommes, femmes et enfants y travaillent au 19e siècle.", "У XIX столітті там працюють чоловіки, жінки й діти.", "W XIX wieku pracują tam mężczyźni, kobiety i dzieci.", "En el siglo XIX trabajan allí hombres, mujeres y niños."),
          L("Une peinture d'époque est une trace, mais l'artiste choisit ce qu'il montre.", "Картина тієї епохи — це слід, але художник обирає, що показати.", "Obraz z epoki to ślad, ale artysta wybiera, co pokazuje.", "Una pintura de la época es una huella, pero el artista elige lo que muestra.")
        ] } }
      ] },
    { id: "ind-droits",
      titre: L("Comment les ouvriers obtiennent-ils leurs premiers droits ?", "Як робітники здобувають свої перші права?", "Jak robotnicy zdobywają pierwsze prawa?", "¿Cómo consiguen los obreros sus primeros derechos?"),
      objectif: L("Je relie une cause (les grèves de 1886) à une conséquence (la loi de 1889) et je lis un texte de loi.", "Я пов'язую причину (страйки 1886 року) з наслідком (закон 1889 року) і читаю текст закону.", "Łączę przyczynę (strajki z 1886 roku) ze skutkiem (ustawa z 1889 roku) i czytam tekst ustawy.", "Relaciono una causa (las huelgas de 1886) con una consecuencia (la ley de 1889) y leo un texto de ley."),
      criteres: [
        crit("ind-cause", "Je relie une cause et une conséquence.", "Я пов'язую причину й наслідок.", "Łączę przyczynę i skutek.", "Relaciono una causa y una consecuencia."),
        crit("ind-loi", "Je lis un article de loi et je dis ce qu'il interdit.", "Я читаю статтю закону й кажу, що вона забороняє.", "Czytam artykuł ustawy i mówię, czego zabrania.", "Leo un artículo de ley y digo lo que prohíbe."),
        crit("ind-recherche", "Je trouve une date sur Internet et je la vérifie.", "Я знаходжу дату в інтернеті й перевіряю її.", "Znajduję datę w internecie i ją sprawdzam.", "Encuentro una fecha en Internet y la compruebo.")
      ],
      etapes: [
        { type: "ressource", titre: L("La colère, puis la loi", "Гнів, а потім закон", "Gniew, a potem ustawa", "La ira, y luego la ley"),
          contenu: { textes: [
            L("En 1886, la crise économique frappe : les salaires baissent, beaucoup d'ouvriers perdent leur travail.", "У 1886 році вдаряє економічна криза: зарплати падають, багато робітників втрачають роботу.", "W 1886 roku uderza kryzys gospodarczy: płace spadają, wielu robotników traci pracę.", "En 1886 golpea la crisis económica: los salarios bajan y muchos obreros pierden su trabajo."),
            L("Le 18 mars 1886, une manifestation à Liège se transforme en grève et en émeutes. Le mouvement gagne Seraing puis la région de Charleroi. Le 27 mars, à Roux, l'armée tire sur des grévistes.", "18 березня 1886 року демонстрація в Льєжі переростає в страйк і заворушення. Рух охоплює Серен, а потім край Шарлеруа. 27 березня в Ру армія стріляє в страйкарів.", "18 marca 1886 roku demonstracja w Liège zamienia się w strajk i zamieszki. Ruch obejmuje Seraing, a potem region Charleroi. 27 marca w Roux wojsko strzela do strajkujących.", "El 18 de marzo de 1886, una manifestación en Lieja se convierte en huelga y en disturbios. El movimiento llega a Seraing y luego a la región de Charleroi. El 27 de marzo, en Roux, el ejército dispara contra los huelguistas."),
            L("Après ces révoltes, les politiciens votent des lois sociales. La loi du 13 décembre 1889 protège pour la première fois les enfants qui travaillent.", "Після цих повстань політики ухвалюють соціальні закони. Закон від 13 грудня 1889 року вперше захищає дітей, які працюють.", "Po tych buntach politycy uchwalają ustawy społeczne. Ustawa z 13 grudnia 1889 roku po raz pierwszy chroni pracujące dzieci.", "Después de estas revueltas, los políticos votan leyes sociales. La ley del 13 de diciembre de 1889 protege por primera vez a los niños que trabajan."),
            LOI
          ] } },
        { type: "activite", activite: "ind-act-droits" },
        { type: "minitest", test: "test-ind-droits" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Mars 1886 : grèves et émeutes ouvrières, parties de Liège.", "Березень 1886: робітничі страйки й заворушення, що почалися в Льєжі.", "Marzec 1886: strajki i zamieszki robotnicze, które zaczęły się w Liège.", "Marzo de 1886: huelgas y disturbios obreros, que empezaron en Lieja."),
          L("Conséquence : la loi de 1889 interdit le travail des enfants de moins de 12 ans dans l'industrie.", "Наслідок: закон 1889 року забороняє працю дітей до 12 років у промисловості.", "Skutek: ustawa z 1889 roku zakazuje pracy dzieci poniżej 12 lat w przemyśle.", "Consecuencia: la ley de 1889 prohíbe el trabajo de los niños menores de 12 años en la industria."),
          L("Les droits des travailleurs ont été obtenus petit à petit, souvent après des luttes.", "Права працівників здобували поступово, часто після боротьби.", "Prawa pracowników zdobywano stopniowo, często po walkach.", "Los derechos de los trabajadores se consiguieron poco a poco, a menudo después de luchas.")
        ] } }
      ] }
  );

  /* ---------- Activités ---------- */
  D.activites.push(
    { id: "ind-act-cockerill", discipline: "histoire", picto: null, motsAppris: [],
      titre: L("La naissance d'une ville d'usines", "Народження міста заводів", "Narodziny miasta fabryk", "El nacimiento de una ciudad de fábricas"),
      objectif: L("Je situe Seraing, je trouve les causes et je range les dates.", "Я знаходжу Серен, причини й упорядковую дати.", "Znajduję Seraing, przyczyny i układam daty.", "Localizo Seraing, encuentro las causas y ordeno las fechas."),
      etapes: [
        CARTE(L("Sur la carte (document N°4), TOUCHE le repère de Seraing : au bord de la Meuse, juste avant Liège.", "На карті (документ №4) ТОРКНИСЯ позначки Серена: на березі Маасу, перед Льєжем.", "Na mapie (dokument nr 4) DOTKNIJ znacznika Seraing: nad Mozą, tuż przed Liège.", "En el mapa (documento N.º 4), TOCA la marca de Seraing: a orillas del Mosa, justo antes de Lieja."),
          BELGIQUE, [pt("ost", 10, 24), pt("bxl", 48, 34), pt("ser", 75.5, 46.7), pt("arl", 80, 84)], "ser",
          L("Oui ! Seraing est à environ 10 km de Liège, sur la Meuse, entre Huy et Liège.", "Так! Серен приблизно за 10 км від Льєжа, на Маасі, між Юї та Льєжем.", "Tak! Seraing leży około 10 km od Liège, nad Mozą, między Huy a Liège.", "¡Sí! Seraing está a unos 10 km de Lieja, sobre el Mosa, entre Huy y Lieja."),
          L("Pas encore. Trouve Liège, puis le repère juste à côté, le long de la Meuse.", "Ще ні. Знайди Льєж, потім позначку поруч, уздовж Маасу.", "Jeszcze nie. Znajdź Liège, potem znacznik tuż obok, wzdłuż Mozy.", "Todavía no. Busca Lieja y luego la marca justo al lado, a lo largo del Mosa."),
          [L("Seraing est entre Huy et Liège.", "Серен між Юї та Льєжем.", "Seraing leży między Huy a Liège.", "Seraing está entre Huy y Lieja.")]),
        CLASSER(L("CLASSE : qu'est-ce qui aide l'industrie à naître ici ? Et qu'est-ce qui n'a rien à voir ?", "РОЗПОДІЛИ: що допомагає промисловості виникнути тут? А що тут ні до чого?", "PRZYPORZĄDKUJ: co pomaga narodzinom przemysłu tutaj? A co nie ma z tym nic wspólnego?", "CLASIFICA: ¿qué ayuda a que nazca la industria aquí? ¿Y qué no tiene nada que ver?"),
          [{ id: "aide", label: L("Aide l'industrie", "Допомагає промисловості", "Pomaga przemysłowi", "Ayuda a la industria") }, { id: "rien", label: L("N'a rien à voir", "Ні до чого", "Nie ma związku", "No tiene nada que ver") }],
          [el("charbon", "du charbon sous la terre", "вугілля під землею", "węgiel pod ziemią", "carbón bajo la tierra", "aide"), el("fer", "du fer", "залізо", "żelazo", "hierro", "aide"), el("meuse", "la Meuse pour transporter", "Маас для перевезень", "Moza do transportu", "el Mosa para transportar", "aide"), el("vapeur", "les machines à vapeur", "парові машини", "maszyny parowe", "las máquinas de vapor", "aide"), el("plage", "des plages pour les touristes", "пляжі для туристів", "plaże dla turystów", "playas para los turistas", "rien"), el("neige", "beaucoup de neige", "багато снігу", "dużo śniegu", "mucha nieve", "rien")],
          L("Bravo ! Matières premières + énergie + transport + machines.", "Молодець! Сировина + енергія + транспорт + машини.", "Brawo! Surowce + energia + transport + maszyny.", "¡Bien! Materias primas + energía + transporte + máquinas."),
          L("Pas encore. Relis le premier paragraphe de la leçon.", "Ще ні. Перечитай перший абзац уроку.", "Jeszcze nie. Przeczytaj jeszcze raz pierwszy akapit lekcji.", "Todavía no. Vuelve a leer el primer párrafo de la lección."),
          [L("Une usine a besoin d'énergie et de matières premières.", "Заводу потрібні енергія й сировина.", "Fabryka potrzebuje energii i surowców.", "Una fábrica necesita energía y materias primas.")]),
        CHOIX("OBSERVE", L("OBSERVE la lithographie de 1830 (document N°1). CHOISIS : quel bâtiment Cockerill transforme-t-il en usine ?", "РОЗГЛЯНЬ літографію 1830 року (документ №1). ВИБЕРИ: яку будівлю Кокерілл перетворює на завод?", "OBEJRZYJ litografię z 1830 roku (dokument nr 1). WYBIERZ: jaki budynek Cockerill zamienia w fabrykę?", "OBSERVA la litografía de 1830 (documento N.º 1). ELIGE: ¿qué edificio transforma Cockerill en fábrica?"),
          [opt("a", "une ancienne résidence des princes-évêques", "колишню резиденцію князів-єпископів", "dawną rezydencję książąt-biskupów", "una antigua residencia de los príncipes-obispos", true), opt("b", "une gare", "вокзал", "dworzec", "una estación"), opt("c", "une mine de charbon", "вугільну шахту", "kopalnię węgla", "una mina de carbón")],
          L("Oui ! Un château devient une usine : le monde change.", "Так! Замок стає заводом: світ змінюється.", "Tak! Zamek staje się fabryką: świat się zmienia.", "¡Sí! Un castillo se convierte en fábrica: el mundo cambia."),
          L("Pas encore. Lis la légende du document N°1.", "Ще ні. Прочитай підпис документа №1.", "Jeszcze nie. Przeczytaj podpis dokumentu nr 1.", "Todavía no. Lee la leyenda del documento N.º 1."),
          [L("Les princes-évêques, tu les as vus dans le module sur Huy.", "Князів-єпископів ти бачив(-ла) в модулі про Юї.", "Książąt-biskupów widziałeś/widziałaś w module o Huy.", "A los príncipes-obispos los viste en el módulo sobre Huy.")],
          { image: IMG + "ind-seraing-1830.jpg" }),
        { type: "ordre", picto: null, verbe: "RANGE", debut: L("le plus ancien", "найдавніше", "najdawniejsze", "lo más antiguo"), fin: L("le plus récent", "найновіше", "najnowsze", "lo más reciente"),
          consigne: L("RANGE l'histoire de l'industrie sur la frise. TOUCHE les étiquettes dans l'ordre : la 1re, puis la 2e…", "РОЗТАШУЙ історію промисловості на стрічці часу. ТОРКАЙСЯ карток по порядку: 1-ша, потім 2-га…", "UŁÓŻ historię przemysłu na osi czasu. DOTYKAJ kart po kolei: 1., potem 2.…", "ORDENA la historia de la industria en la línea del tiempo. TOCA las etiquetas en orden: la 1.ª, luego la 2.ª…"),
          elements: [el("i1", "Cockerill à Seraing (1817)", "Кокерілл у Серені (1817)", "Cockerill w Seraing (1817)", "Cockerill en Seraing (1817)"), el("i2", "Naissance de la Belgique (1830)", "Народження Бельгії (1830)", "Narodziny Belgii (1830)", "Nacimiento de Bélgica (1830)"), el("i3", "Premier train du continent (1835)", "Перший потяг континенту (1835)", "Pierwszy pociąg na kontynencie (1835)", "Primer tren del continente (1835)"), el("i4", "Grèves ouvrières (1886)", "Робітничі страйки (1886)", "Strajki robotnicze (1886)", "Huelgas obreras (1886)"), el("i5", "Loi sur le travail des enfants (1889)", "Закон про дитячу працю (1889)", "Ustawa o pracy dzieci (1889)", "Ley sobre el trabajo infantil (1889)"), el("i6", "Fermeture de Blegny-Mine (1980)", "Закриття Бленьї-Мін (1980)", "Zamknięcie Blegny-Mine (1980)", "Cierre de Blegny-Mine (1980)")],
          bravo: L("Bravo ! Plus de 160 ans d'industrie du charbon, de 1817 à 1980.", "Молодець! Понад 160 років вугільної промисловості, від 1817 до 1980.", "Brawo! Ponad 160 lat przemysłu węglowego, od 1817 do 1980.", "¡Bien! Más de 160 años de industria del carbón, de 1817 a 1980."),
          erreur: L("Pas encore. Range les dates de la plus petite à la plus grande.", "Ще ні. Упорядкуй дати від найменшої до найбільшої.", "Jeszcze nie. Ułóż daty od najmniejszej do największej.", "Todavía no. Ordena las fechas de la más pequeña a la más grande."),
          aides: [L("1817 vient avant 1830.", "1817 раніше за 1830.", "1817 jest przed 1830.", "1817 va antes que 1830.")] },
        AUTO("CHOISIS : est-ce que tu sais expliquer pourquoi l'industrie est née près de Liège ?", "ВИБЕРИ: чи вмієш ти пояснити, чому промисловість виникла біля Льєжа?", "WYBIERZ: czy umiesz wyjaśnić, dlaczego przemysł narodził się koło Liège?", "ELIGE: ¿sabes explicar por qué la industria nació cerca de Lieja?")
      ] },

    { id: "ind-act-mine", discipline: "histoire", picto: null, motsAppris: [],
      titre: L("Descente à la mine", "Спуск у шахту", "Zjazd do kopalni", "Bajada a la mina"),
      objectif: L("J'observe la mine, je calcule une journée et je critique une peinture.", "Я розглядаю шахту, рахую робочий день і аналізую картину.", "Oglądam kopalnię, liczę dzień pracy i analizuję obraz.", "Observo la mina, calculo una jornada y analizo una pintura."),
      etapes: [
        CARTE(L("Sur la photo de Blegny-Mine (document N°2), TOUCHE la tour d'extraction : elle fait descendre les mineurs et remonter le charbon.", "На фото Бленьї-Мін (документ №2) ТОРКНИСЯ підйомної вежі: вона спускає шахтарів і піднімає вугілля.", "Na zdjęciu Blegny-Mine (dokument nr 2) DOTKNIJ wieży wyciągowej: opuszcza górników i wyciąga węgiel.", "En la foto de Blegny-Mine (documento N.º 2), TOCA la torre de extracción: hace bajar a los mineros y subir el carbón."),
          IMG + "ind-blegny.jpg", [pt("lavoir", 44, 42), pt("tour", 81, 31), pt("homme", 29, 89), pt("auto", 41, 81)], "tour",
          L("Oui ! La tour, à droite, contient la machine qui fait monter et descendre la cage.", "Так! Вежа праворуч містить машину, що піднімає й опускає кліть.", "Tak! Wieża po prawej mieści maszynę, która podnosi i opuszcza klatkę.", "¡Sí! La torre de la derecha contiene la máquina que sube y baja la jaula."),
          L("Pas encore. Lis la légende : où est la tour d'extraction ?", "Ще ні. Прочитай підпис: де підйомна вежа?", "Jeszcze nie. Przeczytaj podpis: gdzie jest wieża wyciągowa?", "Todavía no. Lee la leyenda: ¿dónde está la torre de extracción?"),
          [L("Le grand bâtiment en bois, à gauche, sert à laver le charbon.", "Велика дерев'яна будівля ліворуч служить для промивання вугілля.", "Duży drewniany budynek po lewej służy do płukania węgla.", "El gran edificio de madera, a la izquierda, sirve para lavar el carbón.")]),
        { type: "nombre", picto: null, verbe: "CALCULE", unite: "h", reponse: 18,
          consigne: L("Après la loi de 1889, un jeune de 14 ans peut encore travailler 12 heures par jour. S'il commence à 6 h du matin, à quelle heure finit-il ?", "Після закону 1889 року 14-річний підліток ще може працювати 12 годин на день. Якщо він починає о 6-й ранку, о котрій він закінчує?", "Po ustawie z 1889 roku 14-latek może jeszcze pracować 12 godzin dziennie. Jeśli zaczyna o 6 rano, o której kończy?", "Después de la ley de 1889, un joven de 14 años todavía puede trabajar 12 horas al día. Si empieza a las 6 de la mañana, ¿a qué hora termina?"),
          bravo: L("Oui ! 6 + 12 = 18 h, soit 6 h du soir. Et c'était déjà un progrès…", "Так! 6 + 12 = 18 год, тобто 6-та вечора. І це вже був прогрес…", "Tak! 6 + 12 = 18, czyli 6 wieczorem. I to był już postęp…", "¡Sí! 6 + 12 = 18 h, es decir, las 6 de la tarde. Y eso ya era un progreso…"),
          erreur: L("Pas encore. Ajoute 12 heures à 6 h.", "Ще ні. Додай 12 годин до 6-ї.", "Jeszcze nie. Dodaj 12 godzin do 6.", "Todavía no. Suma 12 horas a las 6."),
          aides: [L("6 + 12 = ?", "6 + 12 = ?", "6 + 12 = ?", "6 + 12 = ?")] },
        CARTE(L("Sur la peinture de Meunier (document N°3), TOUCHE la hiercheuse : la jeune femme qui descend, au centre.", "На картині Меньє (документ №3) ТОРКНИСЯ «єршьоз» — молодої жінки, що спускається, у центрі.", "Na obrazie Meuniera (dokument nr 3) DOTKNIJ „hiercheuse”: młodej kobiety, która schodzi, w środku.", "En la pintura de Meunier (documento N.º 3), TOCA a la «hiercheuse»: la joven que baja, en el centro."),
          IMG + "ind-meunier-hiercheuse.jpg", [pt("hommes", 19, 19), pt("femme", 52, 30), pt("mineur", 19, 89), pt("tour", 86, 11)], "femme",
          L("Oui ! Elle porte des vêtements de travail et un foulard. Les femmes travaillaient aussi dans les mines.", "Так! Вона в робочому одязі й хустці. Жінки теж працювали в шахтах.", "Tak! Ma na sobie ubranie robocze i chustę. Kobiety też pracowały w kopalniach.", "¡Sí! Lleva ropa de trabajo y un pañuelo. Las mujeres también trabajaban en las minas."),
          L("Pas encore. Cherche la personne debout au milieu des escaliers.", "Ще ні. Шукай людину, що стоїть посеред сходів.", "Jeszcze nie. Szukaj osoby stojącej na środku schodów.", "Todavía no. Busca a la persona de pie en medio de las escaleras."),
          [L("Elle est plus grande que les autres personnages.", "Вона більша за інших персонажів.", "Jest większa niż inne postacie.", "Es más grande que los otros personajes.")]),
        CHOIX("CRITIQUE", L("CRITIQUE la peinture : Constantin Meunier a vécu à l'époque et visitait les mines. Que peut-on dire ?", "ПРОАНАЛІЗУЙ картину: Константен Меньє жив у ту епоху й відвідував шахти. Що можна сказати?", "PRZEANALIZUJ obraz: Constantin Meunier żył w tamtej epoce i odwiedzał kopalnie. Co można powiedzieć?", "ANALIZA la pintura: Constantin Meunier vivió en esa época y visitaba las minas. ¿Qué se puede decir?"),
          [opt("a", "C'est une trace de l'époque, mais l'artiste choisit ce qu'il montre (la fierté, la fatigue…).", "Це слід епохи, але художник обирає, що показати (гордість, втому…).", "To ślad epoki, ale artysta wybiera, co pokazać (dumę, zmęczenie…).", "Es una huella de la época, pero el artista elige lo que muestra (el orgullo, el cansancio…).", true), opt("b", "C'est une photo, donc tout est exact.", "Це фото, тож усе точно.", "To zdjęcie, więc wszystko jest dokładne.", "Es una foto, así que todo es exacto."), opt("c", "C'est faux, car c'est une peinture.", "Це неправда, бо це картина.", "To nieprawda, bo to obraz.", "Es falso, porque es una pintura.")],
          L("Oui ! Meunier voulait montrer la dignité des ouvriers. Une image dit aussi le regard de son auteur.", "Так! Меньє хотів показати гідність робітників. Зображення передає й погляд автора.", "Tak! Meunier chciał pokazać godność robotników. Obraz mówi też o spojrzeniu autora.", "¡Sí! Meunier quería mostrar la dignidad de los obreros. Una imagen también dice la mirada de su autor."),
          L("Pas encore. Une peinture n'est ni « vraie » ni « fausse » : elle a un auteur qui fait des choix.", "Ще ні. Картина не «правдива» й не «хибна»: у неї є автор, який робить вибір.", "Jeszcze nie. Obraz nie jest „prawdziwy” ani „fałszywy”: ma autora, który dokonuje wyborów.", "Todavía no. Una pintura no es ni «verdadera» ni «falsa»: tiene un autor que toma decisiones."),
          [L("Est-ce une photo ? Qui l'a faite ? Quand ?", "Це фото? Хто її зробив? Коли?", "Czy to zdjęcie? Kto je zrobił? Kiedy?", "¿Es una foto? ¿Quién la hizo? ¿Cuándo?")]),
        AUTO("CHOISIS : est-ce que tu sais décrire le travail dans une mine et critiquer une peinture ?", "ВИБЕРИ: чи вмієш ти описати працю в шахті й проаналізувати картину?", "WYBIERZ: czy umiesz opisać pracę w kopalni i przeanalizować obraz?", "ELIGE: ¿sabes describir el trabajo en una mina y analizar una pintura?")
      ] },

    { id: "ind-act-droits", discipline: "histoire", picto: null, motsAppris: [],
      titre: L("De la grève à la loi", "Від страйку до закону", "Od strajku do ustawy", "De la huelga a la ley"),
      objectif: L("Je cherche une date, je relie cause et conséquence et je lis la loi.", "Я шукаю дату, пов'язую причину й наслідок і читаю закон.", "Szukam daty, łączę przyczynę i skutek i czytam ustawę.", "Busco una fecha, relaciono causa y consecuencia y leo la ley."),
      etapes: [
        CHOIX("CHERCHE", L("RECHERCHE : tape « grèves 1886 Liège » dans un moteur de recherche. Vérifie sur DEUX sites. CHOISIS : quel jour commence le mouvement à Liège ?", "ПОШУК: набери «grèves 1886 Liège» у пошуковику. Перевір на ДВОХ сайтах. ВИБЕРИ: якого дня почався рух у Льєжі?", "WYSZUKIWANIE: wpisz „grèves 1886 Liège” w wyszukiwarce. Sprawdź na DWÓCH stronach. WYBIERZ: którego dnia zaczyna się ruch w Liège?", "BÚSQUEDA: escribe «grèves 1886 Liège» en un buscador. Comprueba en DOS sitios. ELIGE: ¿qué día empieza el movimiento en Lieja?"),
          [opt("a", "le 1er mai 1886", "1 травня 1886", "1 maja 1886", "el 1 de mayo de 1886"), opt("b", "le 18 mars 1886", "18 березня 1886", "18 marca 1886", "el 18 de marzo de 1886", true), opt("c", "le 21 juillet 1886", "21 липня 1886", "21 lipca 1886", "el 21 de julio de 1886")],
          L("Oui ! Le 18 mars 1886. Le mouvement dure jusqu'à la fin du mois.", "Так! 18 березня 1886 року. Рух триває до кінця місяця.", "Tak! 18 marca 1886 roku. Ruch trwa do końca miesiąca.", "¡Sí! El 18 de marzo de 1886. El movimiento dura hasta finales de mes."),
          L("Pas encore. Cherche « mars » dans les résultats.", "Ще ні. Шукай «mars» (березень) у результатах.", "Jeszcze nie. Szukaj „mars” (marzec) w wynikach.", "Todavía no. Busca «mars» (marzo) en los resultados."),
          [L("La date est aussi dans la leçon.", "Дата є й в уроці.", "Data jest też w lekcji.", "La fecha también está en la lección.")]),
        CLASSER(L("CLASSE : est-ce une CAUSE des grèves de 1886, ou une CONSÉQUENCE ?", "РОЗПОДІЛИ: це ПРИЧИНА страйків 1886 року чи НАСЛІДОК?", "PRZYPORZĄDKUJ: czy to PRZYCZYNA strajków z 1886 roku, czy SKUTEK?", "CLASIFICA: ¿es una CAUSA de las huelgas de 1886 o una CONSECUENCIA?"),
          [{ id: "cause", label: L("Cause", "Причина", "Przyczyna", "Causa") }, { id: "csq", label: L("Conséquence", "Наслідок", "Skutek", "Consecuencia") }],
          [el("crise", "la crise économique", "економічна криза", "kryzys gospodarczy", "la crisis económica", "cause"), el("salaire", "les salaires qui baissent", "зарплати, що падають", "spadające płace", "los salarios que bajan", "cause"), el("chomage", "beaucoup d'ouvriers sans travail", "багато робітників без роботи", "wielu robotników bez pracy", "muchos obreros sin trabajo", "cause"), el("loi", "la loi de 1889 sur le travail des enfants", "закон 1889 року про дитячу працю", "ustawa z 1889 roku o pracy dzieci", "la ley de 1889 sobre el trabajo infantil", "csq"), el("nuit", "l'interdiction du travail de nuit pour les jeunes", "заборона нічної праці для молоді", "zakaz pracy nocnej dla młodzieży", "la prohibición del trabajo nocturno para los jóvenes", "csq")],
          L("Bravo ! Une cause vient AVANT, une conséquence vient APRÈS.", "Молодець! Причина буває ДО, наслідок — ПІСЛЯ.", "Brawo! Przyczyna jest PRZED, skutek jest PO.", "¡Bien! Una causa va ANTES, una consecuencia va DESPUÉS."),
          L("Pas encore. La loi date de 1889 : avant ou après les grèves ?", "Ще ні. Закон 1889 року: до чи після страйків?", "Jeszcze nie. Ustawa jest z 1889 roku: przed czy po strajkach?", "Todavía no. La ley es de 1889: ¿antes o después de las huelgas?"),
          [L("Demande-toi : « parce que » (cause) ou « donc » (conséquence) ?", "Запитай себе: «тому що» (причина) чи «отже» (наслідок)?", "Zapytaj się: „ponieważ” (przyczyna) czy „więc” (skutek)?", "Pregúntate: ¿«porque» (causa) o «por eso» (consecuencia)?")]),
        CHOIX("LIS", L("LIS l'article 2 de la loi (document N°5). CHOISIS : à partir de 1889, qui ne peut plus travailler dans une usine ou une mine ?", "ПРОЧИТАЙ статтю 2 закону (документ №5). ВИБЕРИ: хто з 1889 року більше не може працювати на заводі чи в шахті?", "PRZECZYTAJ artykuł 2 ustawy (dokument nr 5). WYBIERZ: kto od 1889 roku nie może już pracować w fabryce ani w kopalni?", "LEE el artículo 2 de la ley (documento N.º 5). ELIGE: a partir de 1889, ¿quién ya no puede trabajar en una fábrica o una mina?"),
          [opt("a", "les enfants de moins de 12 ans", "діти до 12 років", "dzieci poniżej 12 lat", "los niños menores de 12 años", true), opt("b", "tous les jeunes de moins de 18 ans", "уся молодь до 18 років", "cała młodzież poniżej 18 lat", "todos los jóvenes menores de 18 años"), opt("c", "les femmes", "жінки", "kobiety", "las mujeres")],
          L("Oui ! Moins de 12 ans. Aujourd'hui, en Belgique, l'école est obligatoire jusqu'à 18 ans.", "Так! До 12 років. Сьогодні в Бельгії школа обов'язкова до 18 років.", "Tak! Poniżej 12 lat. Dziś w Belgii szkoła jest obowiązkowa do 18 lat.", "¡Sí! Menores de 12 años. Hoy, en Bélgica, la escuela es obligatoria hasta los 18 años."),
          L("Pas encore. Relis exactement l'article 2.", "Ще ні. Уважно перечитай статтю 2.", "Jeszcze nie. Przeczytaj dokładnie artykuł 2.", "Todavía no. Vuelve a leer exactamente el artículo 2."),
          [L("Cherche le nombre dans l'article.", "Шукай число в статті.", "Szukaj liczby w artykule.", "Busca el número en el artículo.")]),
        { type: "ecrire", picto: null, verbe: "RÉDIGE", consigne: L("RÉDIGE une pancarte pour la manifestation de 1886 : en une ou deux phrases, ce que les ouvriers réclament.", "СКЛАДИ плакат для демонстрації 1886 року: одним-двома реченнями — чого вимагають робітники.", "NAPISZ transparent na demonstrację z 1886 roku: w jednym lub dwóch zdaniach, czego żądają robotnicy.", "REDACTA una pancarta para la manifestación de 1886: en una o dos frases, lo que reclaman los obreros."),
          amorces: ["Nous voulons", "Assez de", "Pour nos enfants,"], placeholder: "Nous voulons…", astuce: ASTUCE_MICRO,
          aides: [L("Pense aux salaires, aux heures de travail, aux enfants, à la sécurité dans la mine.", "Подумай про зарплати, робочі години, дітей, безпеку в шахті.", "Pomyśl o płacach, godzinach pracy, dzieciach, bezpieczeństwie w kopalni.", "Piensa en los salarios, las horas de trabajo, los niños, la seguridad en la mina.")] },
        AUTO("CHOISIS : est-ce que tu sais relier une cause et une conséquence en histoire ?", "ВИБЕРИ: чи вмієш ти пов'язати причину й наслідок в історії?", "WYBIERZ: czy umiesz połączyć przyczynę i skutek w historii?", "ELIGE: ¿sabes relacionar una causa y una consecuencia en historia?")
      ] }
  );

  /* ---------- Mini-tests et test de fin ---------- */
  P.tests.push(
    { id: "test-ind-cockerill", titre: L("Mini-test : naissance de l'industrie", "Міні-тест: народження промисловості", "Mini-test: narodziny przemysłu", "Mini-prueba: el nacimiento de la industria"),
      questions: [
        Q("ind-causes", L("CHOISIS : quelle ressource se trouve sous la terre près de Liège ?", "ВИБЕРИ: яка копалина є під землею біля Льєжа?", "WYBIERZ: jaki surowiec jest pod ziemią koło Liège?", "ELIGE: ¿qué recurso hay bajo la tierra cerca de Lieja?"),
          [o("le pétrole", "нафта", "ropa naftowa", "el petróleo"), o("le charbon", "вугілля", "węgiel", "el carbón", true), o("l'or", "золото", "złoto", "el oro")],
          L("Le charbon, et aussi du fer.", "Вугілля, а також залізо.", "Węgiel, a także żelazo.", "El carbón, y también hierro.")),
        Q("ind-situer", L("CHOISIS : John Cockerill installe son usine à…", "ВИБЕРИ: Джон Кокерілл ставить свій завод у…", "WYBIERZ: John Cockerill zakłada fabrykę w…", "ELIGE: John Cockerill instala su fábrica en…"),
          [o("Seraing", "Серені", "Seraing", "Seraing", true), o("Ostende", "Остенде", "Ostendzie", "Ostende"), o("Arlon", "Арлоні", "Arlon", "Arlon")],
          L("À Seraing, au bord de la Meuse, près de Liège.", "У Серені, на березі Маасу, біля Льєжа.", "W Seraing, nad Mozą, koło Liège.", "En Seraing, a orillas del Mosa, cerca de Lieja.")),
        Q("ind-frise", L("CHOISIS : Cockerill arrive à Seraing en…", "ВИБЕРИ: Кокерілл прибуває до Серена в…", "WYBIERZ: Cockerill przybywa do Seraing w…", "ELIGE: Cockerill llega a Seraing en…"),
          [o("1066", "1066", "1066", "1066"), o("1817", "1817", "1817", "1817", true), o("1980", "1980", "1980", "1980")],
          L("1817, avant même la naissance de la Belgique.", "1817 — ще до народження Бельгії.", "1817, jeszcze przed narodzinami Belgii.", "1817, incluso antes del nacimiento de Bélgica."))
      ] },
    { id: "test-ind-mine", titre: L("Mini-test : la mine", "Міні-тест: шахта", "Mini-test: kopalnia", "Mini-prueba: la mina"),
      questions: [
        Q("ind-observer", L("CHOISIS : à quoi sert la tour d'extraction ?", "ВИБЕРИ: для чого служить підйомна вежа?", "WYBIERZ: do czego służy wieża wyciągowa?", "ELIGE: ¿para qué sirve la torre de extracción?"),
          [o("à faire descendre les mineurs et remonter le charbon", "щоб спускати шахтарів і піднімати вугілля", "do opuszczania górników i wyciągania węgla", "para bajar a los mineros y subir el carbón", true), o("à fabriquer des trains", "щоб виготовляти потяги", "do produkcji pociągów", "para fabricar trenes"), o("à loger les ouvriers", "щоб селити робітників", "do mieszkania robotników", "para alojar a los obreros")],
          L("Elle fait monter et descendre la cage.", "Вона піднімає й опускає кліть.", "Podnosi i opuszcza klatkę.", "Sube y baja la jaula."), DOC.blegny),
        Q("ind-calcul", L("CALCULE : 6 jours de travail de 12 heures, cela fait…", "ПОРАХУЙ: 6 робочих днів по 12 годин — це…", "POLICZ: 6 dni pracy po 12 godzin to…", "CALCULA: 6 días de trabajo de 12 horas son…"),
          [o("18 heures", "18 годин", "18 godzin", "18 horas"), o("72 heures", "72 години", "72 godziny", "72 horas", true), o("120 heures", "120 годин", "120 godzin", "120 horas")],
          L("6 × 12 = 72 heures par semaine.", "6 × 12 = 72 години на тиждень.", "6 × 12 = 72 godziny tygodniowo.", "6 × 12 = 72 horas por semana.")),
        Q("ind-artiste", L("CHOISIS : la peinture de Meunier…", "ВИБЕРИ: картина Меньє…", "WYBIERZ: obraz Meuniera…", "ELIGE: la pintura de Meunier…"),
          [o("montre le regard d'un artiste de l'époque", "показує погляд художника тієї епохи", "pokazuje spojrzenie artysty z epoki", "muestra la mirada de un artista de la época", true), o("est une photo", "це фото", "jest zdjęciem", "es una foto"), o("a été peinte en 2020", "написана у 2020 році", "została namalowana w 2020 roku", "se pintó en 2020")],
          L("C'est une trace de l'époque, avec les choix de l'artiste.", "Це слід епохи з вибором художника.", "To ślad epoki z wyborami artysty.", "Es una huella de la época, con las decisiones del artista."), DOC.meunier)
      ] },
    { id: "test-ind-droits", titre: L("Mini-test : les premiers droits", "Міні-тест: перші права", "Mini-test: pierwsze prawa", "Mini-prueba: los primeros derechos"),
      questions: [
        Q("ind-cause", L("CHOISIS : la loi de 1889 est…", "ВИБЕРИ: закон 1889 року —…", "WYBIERZ: ustawa z 1889 roku to…", "ELIGE: la ley de 1889 es…"),
          [o("une cause des grèves de 1886", "причина страйків 1886 року", "przyczyna strajków z 1886 roku", "una causa de las huelgas de 1886"), o("une conséquence des grèves de 1886", "наслідок страйків 1886 року", "skutek strajków z 1886 roku", "una consecuencia de las huelgas de 1886", true)],
          L("Elle vient APRÈS les révoltes.", "Він з'являється ПІСЛЯ повстань.", "Pojawia się PO buntach.", "Viene DESPUÉS de las revueltas.")),
        Q("ind-loi", L("CHOISIS : la loi de 1889 interdit le travail des enfants de moins de…", "ВИБЕРИ: закон 1889 року забороняє працю дітей молодше…", "WYBIERZ: ustawa z 1889 roku zakazuje pracy dzieci poniżej…", "ELIGE: la ley de 1889 prohíbe el trabajo de los niños menores de…"),
          [o("8 ans", "8 років", "8 lat", "8 años"), o("12 ans", "12 років", "12 lat", "12 años", true), o("18 ans", "18 років", "18 lat", "18 años")],
          L("Article 2 : moins de 12 ans.", "Стаття 2: до 12 років.", "Artykuł 2: poniżej 12 lat.", "Artículo 2: menores de 12 años.")),
        Q("ind-recherche", L("CHOISIS : les grèves de 1886 commencent dans quelle ville ?", "ВИБЕРИ: у якому місті почалися страйки 1886 року?", "WYBIERZ: w jakim mieście zaczynają się strajki z 1886 roku?", "ELIGE: ¿en qué ciudad empiezan las huelgas de 1886?"),
          [o("Liège", "Льєж", "Liège", "Lieja", true), o("Bruxelles", "Брюссель", "Bruksela", "Bruselas"), o("Gand", "Гент", "Gandawa", "Gante")],
          L("À Liège, le 18 mars 1886.", "У Льєжі, 18 березня 1886 року.", "W Liège, 18 marca 1886 roku.", "En Lieja, el 18 de marzo de 1886."))
      ] },
    { id: "bilan-hist-industrie", titre: L("Test de fin : l'industrie autour de Liège", "Підсумковий тест: промисловість навколо Льєжа", "Test końcowy: przemysł wokół Liège", "Prueba final: la industria alrededor de Lieja"),
      questions: [
        Q("ind-causes", L("CHOISIS : qu'est-ce qui aide l'industrie à naître près de Liège ?", "ВИБЕРИ: що допомагає промисловості виникнути біля Льєжа?", "WYBIERZ: co pomaga narodzinom przemysłu koło Liège?", "ELIGE: ¿qué ayuda a que nazca la industria cerca de Lieja?"),
          [o("charbon, fer, Meuse et machines à vapeur", "вугілля, залізо, Маас і парові машини", "węgiel, żelazo, Moza i maszyny parowe", "carbón, hierro, el Mosa y máquinas de vapor", true), o("la mer et les plages", "море й пляжі", "morze i plaże", "el mar y las playas"), o("les montagnes enneigées", "засніжені гори", "zaśnieżone góry", "las montañas nevadas")],
          L("Matières premières, énergie, transport et machines.", "Сировина, енергія, транспорт і машини.", "Surowce, energia, transport i maszyny.", "Materias primas, energía, transporte y máquinas.")),
        Q("ind-frise", L("CHOISIS l'ordre juste.", "ВИБЕРИ правильний порядок.", "WYBIERZ dobrą kolejność.", "ELIGE el orden correcto."),
          [o("Cockerill (1817) → grèves (1886) → loi (1889) → fermeture de Blegny (1980)", "Кокерілл (1817) → страйки (1886) → закон (1889) → закриття Бленьї (1980)", "Cockerill (1817) → strajki (1886) → ustawa (1889) → zamknięcie Blegny (1980)", "Cockerill (1817) → huelgas (1886) → ley (1889) → cierre de Blegny (1980)", true),
           o("loi (1889) → Cockerill (1817) → grèves (1886) → fermeture de Blegny (1980)", "закон (1889) → Кокерілл (1817) → страйки (1886) → закриття Бленьї (1980)", "ustawa (1889) → Cockerill (1817) → strajki (1886) → zamknięcie Blegny (1980)", "ley (1889) → Cockerill (1817) → huelgas (1886) → cierre de Blegny (1980)"),
           o("grèves (1886) → fermeture de Blegny (1980) → Cockerill (1817) → loi (1889)", "страйки (1886) → закриття Бленьї (1980) → Кокерілл (1817) → закон (1889)", "strajki (1886) → zamknięcie Blegny (1980) → Cockerill (1817) → ustawa (1889)", "huelgas (1886) → cierre de Blegny (1980) → Cockerill (1817) → ley (1889)")],
          L("De la plus petite date à la plus grande.", "Від найменшої дати до найбільшої.", "Od najmniejszej daty do największej.", "De la fecha más pequeña a la más grande.")),
        Q("ind-situer", L("CHOISIS : Seraing se trouve…", "ВИБЕРИ: Серен знаходиться…", "WYBIERZ: Seraing leży…", "ELIGE: Seraing está…"),
          [o("entre Huy et Liège, sur la Meuse", "між Юї та Льєжем, на Маасі", "między Huy a Liège, nad Mozą", "entre Huy y Lieja, sobre el Mosa", true), o("à la mer du Nord", "біля Північного моря", "nad Morzem Północnym", "en el mar del Norte"), o("à Bruxelles", "у Брюсселі", "w Brukseli", "en Bruselas")],
          L("Sur la Meuse, tout près de Liège.", "На Маасі, зовсім поруч із Льєжем.", "Nad Mozą, tuż obok Liège.", "Sobre el Mosa, muy cerca de Lieja.")),
        Q("ind-observer", L("CHOISIS : qu'est-ce que le grisou ?", "ВИБЕРИ: що таке рудниковий газ?", "WYBIERZ: czym jest metan w kopalni?", "ELIGE: ¿qué es el grisú?"),
          [o("un gaz de la mine qui peut exploser", "шахтний газ, що може вибухнути", "gaz kopalniany, który może wybuchnąć", "un gas de la mina que puede explotar", true), o("un outil de mineur", "інструмент шахтаря", "narzędzie górnika", "una herramienta de minero"), o("une sorte de charbon", "вид вугілля", "rodzaj węgla", "un tipo de carbón")],
          L("Le grisou rend la mine très dangereuse.", "Рудниковий газ робить шахту дуже небезпечною.", "Metan sprawia, że kopalnia jest bardzo niebezpieczna.", "El grisú hace que la mina sea muy peligrosa.")),
        Q("ind-artiste", L("CHOISIS : une hiercheuse, c'est…", "ВИБЕРИ: «єршьоз» — це…", "WYBIERZ: „hiercheuse” to…", "ELIGE: una «hiercheuse» es…"),
          [o("une femme qui pousse les wagonnets de charbon", "жінка, що штовхає вагонетки з вугіллям", "kobieta pchająca wagoniki z węglem", "una mujer que empuja las vagonetas de carbón", true), o("une machine à vapeur", "парова машина", "maszyna parowa", "una máquina de vapor"), o("une patronne d'usine", "власниця заводу", "właścicielka fabryki", "una dueña de fábrica")],
          L("Comme sur la peinture de Meunier.", "Як на картині Меньє.", "Jak na obrazie Meuniera.", "Como en la pintura de Meunier.")),
        Q("ind-loi", L("CHOISIS : après 1889, un jeune de 14 ans peut travailler au maximum…", "ВИБЕРИ: після 1889 року 14-річний може працювати щонайбільше…", "WYBIERZ: po 1889 roku 14-latek może pracować maksymalnie…", "ELIGE: después de 1889, un joven de 14 años puede trabajar como máximo…"),
          [o("12 heures par jour", "12 годин на день", "12 godzin dziennie", "12 horas al día", true), o("4 heures par jour", "4 години на день", "4 godziny dziennie", "4 horas al día"), o("24 heures par jour", "24 години на день", "24 godziny dziennie", "24 horas al día")],
          L("Et pas la nuit.", "І не вночі.", "I nie w nocy.", "Y no de noche.")),
        Q("ind-cause", L("CHOISIS : pourquoi les ouvriers se révoltent-ils en 1886 ?", "ВИБЕРИ: чому робітники повстають у 1886 році?", "WYBIERZ: dlaczego robotnicy buntują się w 1886 roku?", "ELIGE: ¿por qué se rebelan los obreros en 1886?"),
          [o("à cause de la crise, des salaires bas et du chômage", "через кризу, низькі зарплати й безробіття", "z powodu kryzysu, niskich płac i bezrobocia", "por la crisis, los salarios bajos y el paro", true), o("parce qu'ils ont trop de vacances", "бо в них забагато відпусток", "bo mają za dużo urlopu", "porque tienen demasiadas vacaciones"), o("à cause de la loi de 1889", "через закон 1889 року", "z powodu ustawy z 1889 roku", "por la ley de 1889")],
          L("La loi de 1889 vient après : c'est une conséquence.", "Закон 1889 року з'являється пізніше: це наслідок.", "Ustawa z 1889 roku pojawia się później: to skutek.", "La ley de 1889 viene después: es una consecuencia."))
      ] }
  );
})();
