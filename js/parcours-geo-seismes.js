/* Géographie, module 9 : la Terre tremble (3 séquences + test de fin).
   Référentiel FHGES, géographie S3 : risques naturels, expliquer un phénomène, comparer à plusieurs échelles.
   Point de départ : séisme de magnitude 7,4 en Colombie (10 août 2026), puis séismes en Belgique. Ton factuel : pas de témoignages, pas d'images de victimes. rn = null tant que pas relu. */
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

  const COL = "img/geo/carte-seisme-colombie.svg", SCH = "img/geo/schema-subduction-colombie.svg", MAG = "img/geo/graphique-magnitudes.svg";

  /* Vérifié le 7 décembre 2026.
     Séisme : lundi 10 août 2026, 7 h 34 heure locale (12 h 34 UTC), magnitude 7,4, ouest de la Colombie, département du Chocó, profondeur d'environ 100 km (BGS 110 km ; EMSC 103 km ; épicentre EMSC 4,864° N 76,204° O), pas d'alerte tsunami, ressenti jusqu'à Quito et Panama (AFP, Paris Match, RFI, PBS/AP).
     Bilan : 18 morts à Pereira au premier bilan (maire, 10/08) ; 77 (Euronews) ; 111 (RCI) ; 314 morts le 12 août selon le président colombien (Hespress, 15/08).
     Belgique : 2025, 137 séismes naturels localisés par l'Observatoire royal de Belgique entre 1° et 8° E et 49° et 52° N, dont 37 sur le territoire belge, aucun ressenti (ORB, 05/01/2026). Jalhay (province de Liège), 16 mars 2026 vers 2 h 28, magnitude 3,2 (Paris Match, DH). 4e séisme enregistré en 2026 en Belgique, tous en province de Liège : Milmort, Eupen, Francorchamps, Jalhay (Brussels Times). Ruiselede, 7 octobre 2026, 22 h 08, magnitude 1,9, premier séisme en Flandre-Occidentale depuis 2011 (Paris Match, Brussels Times).
     Distances calculées par T.Marlair (sphère) : Pereira 57 km, Cali 161 km, Bogotá 237 km, Panamá 586 km, Quito 615 km de l'épicentre ; Jalhay-Huy environ 50 km (coordonnées approchées de la commune).
     Échelle de magnitude : chaque point de plus multiplie l'amplitude des ondes par 10 (7,4 − 3,2 = 4,2 points). Fonds de carte : Natural Earth (domaine public). rn = null tant que pas relu. */
  const CRED = "Réalisé par T.Marlair sur un fond de carte Natural Earth (domaine public). Épicentre : EMSC";
  const DOC = {
    carte: { n: 1, src: COL,
      legende: L("Carte de l'ouest de la Colombie : l'épicentre du séisme du 10 août 2026 (étoile jaune), des villes et des cercles à 100, 300 et 600 km.", "Карта заходу Колумбії: епіцентр землетрусу 10 серпня 2026 року (жовта зірка), міста й кола 100, 300 та 600 км.", "Mapa zachodniej Kolumbii: epicentrum trzęsienia ziemi z 10 sierpnia 2026 roku (żółta gwiazda), miasta i okręgi 100, 300 i 600 km.", "Mapa del oeste de Colombia: el epicentro del terremoto del 10 de agosto de 2026 (estrella amarilla), ciudades y círculos a 100, 300 y 600 km."),
      credit: CRED },
    schema: { n: 1, src: SCH,
      legende: L("Schéma en coupe : la plaque Nazca plonge sous la plaque Amérique du Sud ; le foyer est sous terre, l'épicentre à la surface.", "Схема в розрізі: плита Наска занурюється під плиту Південної Америки; вогнище — під землею, епіцентр — на поверхні.", "Schemat w przekroju: płyta Nazca zanurza się pod płytę południowoamerykańską; ognisko jest pod ziemią, epicentrum na powierzchni.", "Esquema en corte: la placa de Nazca se hunde bajo la placa de Sudamérica; el foco está bajo tierra, el epicentro en la superficie."),
      credit: "Schéma simplifié, non à l'échelle, réalisé par T.Marlair" },
    mag: { n: 1, src: MAG,
      legende: L("Graphique : la magnitude de trois séismes de 2026 (Colombie, Jalhay, Ruiselede).", "Графік: магнітуда трьох землетрусів 2026 року (Колумбія, Жальє, Рюйселеде).", "Wykres: magnituda trzech trzęsień ziemi z 2026 roku (Kolumbia, Jalhay, Ruiselede).", "Gráfico: la magnitud de tres terremotos de 2026 (Colombia, Jalhay, Ruiselede)."),
      credit: "Réalisé par T.Marlair. Sources : services géologiques ; Observatoire royal de Belgique" }
  };

  /* ---------- Chapitre (après le module 8) ---------- */
  const chapitre = { id: "geo-seismes", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("9. La Terre tremble", "9. Земля тремтить", "9. Ziemia drży", "9. La Tierra tiembla"),
    dejaVu: [L("Tu sais te situer, lire une carte et comparer des chiffres. Ici, tu expliques pourquoi la terre tremble.", "Ти вмієш визначати місце, читати карту й порівнювати цифри. Тут ти пояснюєш, чому тремтить земля.", "Umiesz określać miejsce, czytać mapę i porównywać liczby. Tu wyjaśniasz, dlaczego ziemia drży.", "Sabes situarte, leer un mapa y comparar cifras. Aquí explicas por qué tiembla la tierra.")],
    sequences: ["g9-ou", "g9-pourquoi", "g9-belgique"], bilan: "bilan-geo-seismes" };
  P.chapitres.splice(P.chapitres.findIndex(c => c.id === "geo-ports") + 1, 0, chapitre);

  P.sequences.push(
    { id: "g9-ou",
      titre: L("Où la terre a-t-elle tremblé en août 2026 ?", "Де в серпні 2026 року тремтіла земля?", "Gdzie ziemia zadrżała w sierpniu 2026 roku?", "¿Dónde tembló la tierra en agosto de 2026?"),
      objectif: L("Je situe un épicentre, je lis des distances et je comprends qu'un premier bilan est provisoire.", "Я визначаю епіцентр, читаю відстані й розумію, що перший підсумок попередній.", "Lokalizuję epicentrum, odczytuję odległości i rozumiem, że pierwszy bilans jest wstępny.", "Sitúo un epicentro, leo distancias y entiendo que un primer balance es provisional."),
      criteres: [
        crit("g9o-situer", "Je situe un épicentre et je lis des distances sur une carte.", "Я визначаю епіцентр і читаю відстані на карті.", "Lokalizuję epicentrum i odczytuję odległości na mapie.", "Sitúo un epicentro y leo distancias en un mapa."),
        crit("g9o-bilan", "Je comprends pourquoi un premier bilan change.", "Я розумію, чому перший підсумок змінюється.", "Rozumiem, dlaczego pierwszy bilans się zmienia.", "Entiendo por qué un primer balance cambia.")
      ],
      etapes: [
        { type: "ressource", titre: L("Un séisme de magnitude 7,4", "Землетрус магнітудою 7,4", "Trzęsienie ziemi o magnitudzie 7,4", "Un terremoto de magnitud 7,4"),
          contenu: { textes: [
            L("Lundi 10 août 2026, à 7 h 34 heure locale, un séisme de magnitude 7,4 a frappé l'ouest de la Colombie. Les autorités n'ont pas lancé d'alerte au tsunami. (Sources : AFP, RFI, Paris Match.)", "У понеділок 10 серпня 2026 року о 7:34 за місцевим часом землетрус магнітудою 7,4 вдарив по заходу Колумбії. Влада не оголошувала попередження про цунамі. (Джерела: AFP, RFI, Paris Match.)", "W poniedziałek 10 sierpnia 2026 roku o 7:34 czasu lokalnego trzęsienie ziemi o magnitudzie 7,4 uderzyło w zachodnią Kolumbię. Władze nie ogłosiły alarmu tsunami. (Źródła: AFP, RFI, Paris Match.)", "El lunes 10 de agosto de 2026, a las 7:34 hora local, un terremoto de magnitud 7,4 sacudió el oeste de Colombia. Las autoridades no dieron alerta de tsunami. (Fuentes: AFP, RFI, Paris Match.)"),
            L("L'épicentre est dans le département du Chocó. Le foyer est à environ 100 km sous terre. Le séisme a été ressenti jusqu'à Quito, en Équateur, et à Panama. Sur la carte, des cercles rouges montrent les distances en ligne droite. (Sources : EMSC ; AFP.)", "Епіцентр — у департаменті Чоко. Вогнище — приблизно за 100 км під землею. Землетрус відчули аж у Кіто (Еквадор) і в Панамі. На карті червоні кола показують відстані по прямій. (Джерела: EMSC; AFP.)", "Epicentrum jest w departamencie Chocó. Ognisko jest około 100 km pod ziemią. Trzęsienie odczuto aż w Quito (Ekwador) i w Panamie. Na mapie czerwone okręgi pokazują odległości w linii prostej. (Źródła: EMSC; AFP.)", "El epicentro está en el departamento del Chocó. El foco está a unos 100 km bajo tierra. El terremoto se sintió hasta en Quito (Ecuador) y en Panamá. En el mapa, los círculos rojos muestran las distancias en línea recta. (Fuentes: EMSC; AFP.)"),
            L("Le premier bilan est donné dans les heures qui suivent. Le 10 août, les médias ont annoncé 18 morts à Pereira, puis 77, puis 111 morts. Le 12 août, le président colombien a annoncé 314 morts. Un premier bilan est provisoire : il change tant que les secours continuent à compter. (Sources : Paris Match, Euronews, RCI, Hespress.)", "Перший підсумок оголошують за кілька годин. 10 серпня ЗМІ повідомили про 18 загиблих у Перейрі, потім 77, потім 111. 12 серпня президент Колумбії оголосив про 314 загиблих. Перший підсумок попередній: він змінюється, поки рятувальники продовжують підрахунок. (Джерела: Paris Match, Euronews, RCI, Hespress.)", "Pierwszy bilans podaje się w ciągu kilku godzin. 10 sierpnia media podały 18 zabitych w Pereirze, potem 77, potem 111. 12 sierpnia prezydent Kolumbii ogłosił 314 zabitych. Pierwszy bilans jest wstępny: zmienia się, dopóki ratownicy liczą dalej. (Źródła: Paris Match, Euronews, RCI, Hespress.)", "El primer balance se da en las horas siguientes. El 10 de agosto, los medios anunciaron 18 muertos en Pereira, luego 77, luego 111. El 12 de agosto, el presidente colombiano anunció 314 muertos. Un primer balance es provisional: cambia mientras los equipos de rescate siguen contando. (Fuentes: Paris Match, Euronews, RCI, Hespress.)")
          ], docs: [DOC.carte] } },
        { type: "activite", activite: "g9-act-ou" },
        { type: "minitest", test: "test-g9-ou" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Le 10 août 2026, un séisme de magnitude 7,4 a frappé l'ouest de la Colombie, à environ 100 km de profondeur.", "10 серпня 2026 року землетрус магнітудою 7,4 вдарив по заходу Колумбії, на глибині близько 100 км.", "10 sierpnia 2026 roku trzęsienie ziemi o magnitudzie 7,4 uderzyło w zachodnią Kolumbię, na głębokości około 100 km.", "El 10 de agosto de 2026, un terremoto de magnitud 7,4 sacudió el oeste de Colombia, a unos 100 km de profundidad."),
          L("Les distances se lisent avec les cercles : Cali est à environ 160 km, Quito à environ 600 km.", "Відстані читають за колами: Калі — близько 160 км, Кіто — близько 600 км.", "Odległości odczytuje się z okręgów: Cali jest około 160 km stąd, Quito około 600 km.", "Las distancias se leen con los círculos: Cali está a unos 160 km, Quito a unos 600 km."),
          L("Un premier bilan est provisoire : je regarde la date et la source du chiffre.", "Перший підсумок попередній: я дивлюся на дату й джерело цифри.", "Pierwszy bilans jest wstępny: patrzę na datę i źródło liczby.", "Un primer balance es provisional: miro la fecha y la fuente de la cifra.")
        ] } }
      ] },

    { id: "g9-pourquoi",
      titre: L("Pourquoi la terre tremble-t-elle ?", "Чому тремтить земля?", "Dlaczego ziemia drży?", "¿Por qué tiembla la tierra?"),
      objectif: L("Je lis un schéma et j'explique un séisme avec les bons mots.", "Я читаю схему й пояснюю землетрус правильними словами.", "Czytam schemat i wyjaśniam trzęsienie ziemi właściwymi słowami.", "Leo un esquema y explico un terremoto con las palabras correctas."),
      criteres: [
        crit("g9p-schema", "Je lis un schéma et je nomme ses parties.", "Я читаю схему й називаю її частини.", "Czytam schemat i nazywam jego części.", "Leo un esquema y nombro sus partes."),
        crit("g9p-explique", "J'explique un phénomène avec les bons mots.", "Я пояснюю явище правильними словами.", "Wyjaśniam zjawisko właściwymi słowami.", "Explico un fenómeno con las palabras correctas.")
      ],
      etapes: [
        { type: "ressource", titre: L("Les plaques de la Terre", "Плити Землі", "Płyty Ziemi", "Las placas de la Tierra"),
          contenu: { textes: [
            L("La surface de la Terre est faite de grandes plaques de roche. Elles bougent très lentement, de quelques centimètres par an.", "Поверхня Землі складається з великих плит гірських порід. Вони рухаються дуже повільно, на кілька сантиметрів на рік.", "Powierzchnia Ziemi składa się z wielkich płyt skalnych. Poruszają się bardzo powoli, o kilka centymetrów rocznie.", "La superficie de la Tierra está hecha de grandes placas de roca. Se mueven muy despacio, unos centímetros al año."),
            L("Près de la Colombie, la plaque Nazca plonge sous la plaque Amérique du Sud. Les roches frottent et se bloquent. Quand elles cèdent d'un coup, la terre tremble.", "Біля Колумбії плита Наска занурюється під плиту Південної Америки. Породи труться й заклинюються. Коли вони раптом поступаються, земля тремтить.", "Blisko Kolumbii płyta Nazca zanurza się pod płytę południowoamerykańską. Skały trą się i blokują. Gdy nagle ustępują, ziemia drży.", "Cerca de Colombia, la placa de Nazca se hunde bajo la placa de Sudamérica. Las rocas rozan y se bloquean. Cuando ceden de golpe, la tierra tiembla."),
            L("Le foyer est le point sous terre où les roches cassent. L'épicentre est le point à la surface, juste au-dessus du foyer. En Colombie, le foyer était à environ 100 km de profondeur : 103 km selon l'EMSC, 110 km selon le service britannique BGS. Deux centres donnent deux mesures proches mais pas identiques.", "Вогнище — це точка під землею, де ламаються породи. Епіцентр — точка на поверхні, просто над вогнищем. У Колумбії вогнище було на глибині близько 100 км: 103 км за даними EMSC, 110 км за даними британської служби BGS. Два центри дають два близькі, але не однакові виміри.", "Ognisko to punkt pod ziemią, w którym skały pękają. Epicentrum to punkt na powierzchni, tuż nad ogniskiem. W Kolumbii ognisko było na głębokości około 100 km: 103 km według EMSC, 110 km według brytyjskiej służby BGS. Dwa ośrodki podają dwa zbliżone, ale nie identyczne pomiary.", "El foco es el punto bajo tierra donde se rompen las rocas. El epicentro es el punto de la superficie, justo encima del foco. En Colombia, el foco estaba a unos 100 km de profundidad: 103 km según el EMSC, 110 km según el servicio británico BGS. Dos centros dan dos medidas cercanas pero no idénticas.")
          ], docs: [DOC.schema] } },
        { type: "activite", activite: "g9-act-pourquoi" },
        { type: "minitest", test: "test-g9-pourquoi" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("La Terre est faite de plaques qui bougent lentement. À côté de la Colombie, la plaque Nazca plonge sous l'Amérique du Sud.", "Земля складається з плит, що повільно рухаються. Біля Колумбії плита Наска занурюється під Південну Америку.", "Ziemia składa się z płyt, które poruszają się powoli. Obok Kolumbii płyta Nazca zanurza się pod Amerykę Południową.", "La Tierra está hecha de placas que se mueven despacio. Junto a Colombia, la placa de Nazca se hunde bajo Sudamérica."),
          L("Le foyer est sous terre. L'épicentre est à la surface, au-dessus du foyer.", "Вогнище — під землею. Епіцентр — на поверхні, над вогнищем.", "Ognisko jest pod ziemią. Epicentrum jest na powierzchni, nad ogniskiem.", "El foco está bajo tierra. El epicentro está en la superficie, encima del foco."),
          L("Deux sources peuvent donner des mesures un peu différentes (103 km et 110 km).", "Два джерела можуть давати трохи різні виміри (103 км і 110 км).", "Dwa źródła mogą podawać nieco różne pomiary (103 km i 110 km).", "Dos fuentes pueden dar medidas un poco diferentes (103 km y 110 km).")
        ] } }
      ] },

    { id: "g9-belgique",
      titre: L("Et en Belgique, la terre tremble-t-elle ?", "А в Бельгії земля тремтить?", "A w Belgii, czy ziemia drży?", "¿Y en Bélgica, tiembla la tierra?"),
      objectif: L("Je compare des séismes avec leur magnitude et je les relie à ma région.", "Я порівнюю землетруси за магнітудою й пов'язую їх зі своїм регіоном.", "Porównuję trzęsienia ziemi na podstawie magnitudy i łączę je z moim regionem.", "Comparo terremotos con su magnitud y los relaciono con mi región."),
      criteres: [
        crit("g9b-comparer", "Je compare des séismes avec leur magnitude.", "Я порівнюю землетруси за магнітудою.", "Porównuję trzęsienia ziemi na podstawie magnitudy.", "Comparo terremotos con su magnitud."),
        crit("g9b-proche", "Je relie un phénomène mondial à ma région.", "Я пов'язую світове явище зі своїм регіоном.", "Łączę zjawisko światowe z moim regionem.", "Relaciono un fenómeno mundial con mi región.")
      ],
      etapes: [
        { type: "ressource", titre: L("Des séismes près de chez nous", "Землетруси поруч із нами", "Trzęsienia ziemi blisko nas", "Terremotos cerca de nosotros"),
          contenu: { textes: [
            L("En Belgique aussi, la terre tremble, mais très peu. En 2025, l'Observatoire royal de Belgique a mesuré 137 séismes naturels dans la zone autour de la Belgique. Il y en a eu 37 sur le territoire belge, et aucun n'a été ressenti par la population. (Source : Observatoire royal de Belgique, janvier 2026.)", "У Бельгії земля теж тремтить, але дуже слабо. У 2025 році Королівська обсерваторія Бельгії зафіксувала 137 природних землетрусів у зоні навколо Бельгії. На території Бельгії було 37, і жоден не відчуло населення. (Джерело: Королівська обсерваторія Бельгії, січень 2026.)", "W Belgii też drży ziemia, ale bardzo rzadko. W 2025 roku Królewskie Obserwatorium Belgii zmierzyło 137 naturalnych trzęsień ziemi w strefie wokół Belgii. Na terytorium Belgii było 37 i żadnego nie odczuła ludność. (Źródło: Królewskie Obserwatorium Belgii, styczeń 2026.)", "En Bélgica también tiembla la tierra, pero muy poco. En 2025, el Observatorio Real de Bélgica midió 137 terremotos naturales en la zona alrededor de Bélgica. Hubo 37 en territorio belga, y ninguno fue sentido por la población. (Fuente: Observatorio Real de Bélgica, enero de 2026.)"),
            L("Le lundi 16 mars 2026, vers 2 h 28 du matin, un séisme de magnitude 3,2 a eu lieu à Jalhay, dans la province de Liège. C'était le quatrième séisme enregistré en Belgique en 2026, tous dans la province de Liège : Milmort, Eupen, Francorchamps et Jalhay. Jalhay est à environ 50 km de Huy. (Sources : Paris Match, DH, Brussels Times.)", "У понеділок 16 березня 2026 року близько 2:28 ночі стався землетрус магнітудою 3,2 у Жальє, у провінції Льєж. Це був четвертий землетрус, зафіксований у Бельгії у 2026 році, усі — у провінції Льєж: Мільмор, Еупен, Франкоршам і Жальє. Жальє приблизно за 50 км від Юї. (Джерела: Paris Match, DH, Brussels Times.)", "W poniedziałek 16 marca 2026 roku około 2:28 w nocy doszło do trzęsienia ziemi o magnitudzie 3,2 w Jalhay, w prowincji Liège. To było czwarte trzęsienie ziemi zarejestrowane w Belgii w 2026 roku, wszystkie w prowincji Liège: Milmort, Eupen, Francorchamps i Jalhay. Jalhay jest około 50 km od Huy. (Źródła: Paris Match, DH, Brussels Times.)", "El lunes 16 de marzo de 2026, hacia las 2:28 de la madrugada, hubo un terremoto de magnitud 3,2 en Jalhay, en la provincia de Lieja. Fue el cuarto terremoto registrado en Bélgica en 2026, todos en la provincia de Lieja: Milmort, Eupen, Francorchamps y Jalhay. Jalhay está a unos 50 km de Huy. (Fuentes: Paris Match, DH, Brussels Times.)"),
            L("Le mercredi 7 octobre 2026, à 22 h 08, un séisme de magnitude 1,9 a eu lieu à Ruiselede, en Flandre-Occidentale. C'était le premier enregistré dans cette province depuis 2011. (Sources : Paris Match, Brussels Times.)", "У середу 7 жовтня 2026 року о 22:08 стався землетрус магнітудою 1,9 у Рюйселеде, у Західній Фландрії. Це був перший, зафіксований у цій провінції з 2011 року. (Джерела: Paris Match, Brussels Times.)", "W środę 7 października 2026 roku o 22:08 doszło do trzęsienia ziemi o magnitudzie 1,9 w Ruiselede, we Flandrii Zachodniej. Było to pierwsze zarejestrowane w tej prowincji od 2011 roku. (Źródła: Paris Match, Brussels Times.)", "El miércoles 7 de octubre de 2026, a las 22:08, hubo un terremoto de magnitud 1,9 en Ruiselede, en Flandes Occidental. Fue el primero registrado en esa provincia desde 2011. (Fuentes: Paris Match, Brussels Times.)"),
            L("La magnitude se lit comme une échelle : à chaque point de plus, les ondes sont environ 10 fois plus grandes. Entre 3,2 et 7,4, il y a 4,2 points : les ondes du séisme de Colombie sont plus de 10 000 fois plus grandes que celles de Jalhay.", "Магнітуду читають як шкалу: з кожним пунктом більше хвилі приблизно в 10 разів більші. Між 3,2 і 7,4 є 4,2 пункта: хвилі колумбійського землетрусу більші за хвилі в Жальє більш ніж у 10 000 разів.", "Magnitudę czyta się jak skalę: z każdym punktem więcej fale są około 10 razy większe. Między 3,2 a 7,4 jest 4,2 punktu: fale trzęsienia w Kolumbii są ponad 10 000 razy większe niż w Jalhay.", "La magnitud se lee como una escala: con cada punto más, las ondas son unas 10 veces mayores. Entre 3,2 y 7,4 hay 4,2 puntos: las ondas del terremoto de Colombia son más de 10 000 veces mayores que las de Jalhay.")
          ], docs: [DOC.mag] } },
        { type: "activite", activite: "g9-act-belgique" },
        { type: "minitest", test: "test-g9-belgique" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("En Belgique, la plupart des séismes sont trop petits pour être ressentis. Il y en a eu à Jalhay (3,2) en mars 2026, à 50 km de Huy.", "У Бельгії більшість землетрусів надто слабкі, щоб їх відчути. Був один у Жальє (3,2) у березні 2026 року, за 50 км від Юї.", "W Belgii większość trzęsień ziemi jest za słaba, by je odczuć. Było jedno w Jalhay (3,2) w marcu 2026 roku, 50 km od Huy.", "En Bélgica, la mayoría de los terremotos son demasiado pequeños para sentirse. Hubo uno en Jalhay (3,2) en marzo de 2026, a 50 km de Huy."),
          L("À chaque point de magnitude en plus, les ondes sont environ 10 fois plus grandes.", "З кожним пунктом магнітуди більше хвилі приблизно в 10 разів більші.", "Z każdym punktem magnitudy więcej fale są około 10 razy większe.", "Con cada punto de magnitud más, las ondas son unas 10 veces mayores."),
          L("Pour comparer des séismes, je compare leur magnitude et leur lieu.", "Щоб порівнювати землетруси, я порівнюю їхню магнітуду й місце.", "Żeby porównywać trzęsienia ziemi, porównuję ich magnitudę i miejsce.", "Para comparar terremotos, comparo su magnitud y su lugar.")
        ] } }
      ] }
  );

  const COL_IMG = IMG(COL, "Réalisé par T.Marlair. Fonds : Natural Earth. Épicentre : EMSC.", "Виконав T.Marlair. Основа: Natural Earth. Епіцентр: EMSC.", "Wykonał T.Marlair. Podkład: Natural Earth. Epicentrum: EMSC.", "Hecho por T.Marlair. Base: Natural Earth. Epicentro: EMSC.");
  const SCH_IMG = IMG(SCH, "Schéma simplifié de T.Marlair, non à l'échelle.", "Спрощена схема T.Marlair, не в масштабі.", "Uproszczony schemat T.Marlair, nie w skali.", "Esquema simplificado de T.Marlair, no a escala.");
  const MAG_IMG = IMG(MAG, "Réalisé par T.Marlair. Sources : services géologiques ; Observatoire royal de Belgique.", "Виконав T.Marlair. Джерела: геологічні служби; Королівська обсерваторія Бельгії.", "Wykonał T.Marlair. Źródła: służby geologiczne; Królewskie Obserwatorium Belgii.", "Hecho por T.Marlair. Fuentes: servicios geológicos; Observatorio Real de Bélgica.");
  const PTS_C = () => [pt("epi", 50.0, 53.1), pt("cali", 48.2, 64.2), pt("bog", 61.8, 54.3), pt("quito", 37.4, 92.5), pt("pan", 31.8, 20.9)];
  const PTS_S = () => [pt("epi", 62.2, 21.0), pt("foy", 62.2, 71.9), pt("fos", 30.0, 34.4), pt("naz", 14.4, 40.8), pt("ame", 82.2, 34.4)];
  const BRAVO = L("Bravo !", "Молодець!", "Brawo!", "¡Bien!");
  const MICRO_AIDE = L("Si tu es bloqué, relis le texte du dossier.", "Якщо застряг, перечитай текст у матеріалах.", "Jeśli utkniesz, przeczytaj tekst w aktach.", "Si te atascas, vuelve a leer el texto del dossier.");

  D.activites.push(
    { id: "g9-act-ou", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je situe l'épicentre", "Я визначаю епіцентр", "Lokalizuję epicentrum", "Sitúo el epicentro"),
      objectif: L("Je lis la carte du séisme.", "Я читаю карту землетрусу.", "Czytam mapę trzęsienia ziemi.", "Leo el mapa del terremoto."),
      etapes: [
        CARTE(L("TOUCHE le repère posé sur l'ÉPICENTRE (étoile jaune).", "ТОРКНИСЯ позначки на ЕПІЦЕНТРІ (жовта зірка).", "DOTKNIJ znacznika na EPICENTRUM (żółta gwiazda).", "TOCA la marca puesta en el EPICENTRO (estrella amarilla)."), COL, PTS_C(), "epi",
          L("Oui ! L'épicentre est dans l'ouest de la Colombie.", "Так! Епіцентр — на заході Колумбії.", "Tak! Epicentrum jest w zachodniej Kolumbii.", "¡Sí! El epicentro está en el oeste de Colombia."),
          L("Pas encore. Cherche l'étoile jaune au centre des cercles.", "Ще ні. Шукай жовту зірку в центрі кіл.", "Jeszcze nie. Szukaj żółtej gwiazdy w środku okręgów.", "Todavía no. Busca la estrella amarilla en el centro de los círculos."),
          [MICRO_AIDE]),
        CHOIX(L("Parmi ces villes, laquelle est la plus proche de l'épicentre ?", "Яке з цих міст найближче до епіцентру?", "Które z tych miast jest najbliżej epicentrum?", "De estas ciudades, ¿cuál está más cerca del epicentro?"),
          [opt("c", "Cali (environ 160 km)", "Калі (близько 160 км)", "Cali (około 160 km)", "Cali (unos 160 km)", true), opt("b", "Bogotá (environ 240 km)", "Богота (близько 240 км)", "Bogota (około 240 km)", "Bogotá (unos 240 km)"), opt("q", "Quito (environ 610 km)", "Кіто (близько 610 км)", "Quito (około 610 km)", "Quito (unos 610 km)")],
          L("Oui : Cali est dans le cercle de 300 km, plus proche que Bogotá.", "Так: Калі в колі 300 км, ближче, ніж Богота.", "Tak: Cali jest w okręgu 300 km, bliżej niż Bogota.", "Sí: Cali está en el círculo de 300 km, más cerca que Bogotá."),
          L("Pas encore. Plus la ville est proche, plus petit est le nombre.", "Ще ні. Чим ближче місто, тим менше число.", "Jeszcze nie. Im bliżej miasto, tym mniejsza liczba.", "Todavía no. Cuanto más cerca está la ciudad, más pequeño es el número."),
          [L("Cherche le plus petit nombre de kilomètres.", "Знайди найменшу кількість кілометрів.", "Znajdź najmniejszą liczbę kilometrów.", "Busca el menor número de kilómetros.")], COL_IMG),
        CLASSER(L("CLASSE chaque ville : à moins de 300 km de l'épicentre ou à plus de 300 km ? (Le cercle plein fait 300 km.)", "РОЗПОДІЛИ кожне місто: менш ніж 300 км від епіцентру чи більш ніж 300 км? (Суцільне коло — 300 км.)", "PRZYPORZĄDKUJ każde miasto: mniej niż 300 km od epicentrum czy więcej niż 300 km? (Pełny okrąg to 300 km.)", "CLASIFICA cada ciudad: ¿a menos de 300 km del epicentro o a más de 300 km? (El círculo continuo mide 300 km.)"),
          [bac("m", "Moins de 300 km", "Менш ніж 300 км", "Mniej niż 300 km", "Menos de 300 km"), bac("p", "Plus de 300 km", "Більш ніж 300 км", "Więcej niż 300 km", "Más de 300 km")],
          [el("a", "Pereira", "Перейра", "Pereira", "Pereira", "m"), el("b", "Quito", "Кіто", "Quito", "Quito", "p"), el("c", "Cali", "Калі", "Cali", "Cali", "m"), el("d", "Panamá", "Панама", "Panama", "Panamá", "p"), el("e", "Bogotá", "Богота", "Bogota", "Bogotá", "m")],
          BRAVO,
          L("Pas encore. Une ville dans le cercle plein est à moins de 300 km.", "Ще ні. Місто всередині суцільного кола — менш ніж за 300 км.", "Jeszcze nie. Miasto wewnątrz pełnego okręgu jest mniej niż 300 km stąd.", "Todavía no. Una ciudad dentro del círculo continuo está a menos de 300 km."),
          [L("Quito et Panamá sont entre les cercles de 300 km et de 600 km.", "Кіто й Панама — між колами 300 км і 600 км.", "Quito i Panama są między okręgami 300 km i 600 km.", "Quito y Panamá están entre los círculos de 300 km y de 600 km.")]),
        CHOIX(L("Il est 7 h 34 en Colombie (7 heures de moins qu'en Belgique en été). Quelle heure est-il en Belgique ?", "У Колумбії 7:34 (на 7 годин менше, ніж у Бельгії влітку). Котра година в Бельгії?", "W Kolumbii jest 7:34 (o 7 godzin mniej niż w Belgii latem). Która jest godzina w Belgii?", "En Colombia son las 7:34 (7 horas menos que en Bélgica en verano). ¿Qué hora es en Bélgica?"),
          [opt("a", "14 h 34", "14:34", "14:34", "14 h 34", true), opt("b", "0 h 34", "0:34", "0:34", "0 h 34"), opt("c", "7 h 34", "7:34", "7:34", "7 h 34")],
          L("Oui : l'heure est plus tard à l'est, donc 7 h 34 + 7 h = 14 h 34.", "Так: на сході пізніше, тому 7:34 + 7 год = 14:34.", "Tak: na wschodzie jest później, więc 7:34 + 7 godz. = 14:34.", "Sí: hacia el este es más tarde, así que 7:34 + 7 h = 14:34."),
          L("Pas encore. La Belgique est à l'est de la Colombie : il y est plus tard.", "Ще ні. Бельгія на схід від Колумбії: там пізніше.", "Jeszcze nie. Belgia jest na wschód od Kolumbii: jest tam później.", "Todavía no. Bélgica está al este de Colombia: allí es más tarde."),
          [L("Ajoute 7 heures.", "Додай 7 годин.", "Dodaj 7 godzin.", "Suma 7 horas.")]),
        CHOIX(L("Pourquoi le nombre de morts a-t-il changé entre le 10 et le 12 août ?", "Чому кількість загиблих змінилася між 10 і 12 серпня?", "Dlaczego liczba zabitych zmieniła się między 10 a 12 sierpnia?", "¿Por qué cambió el número de muertos entre el 10 y el 12 de agosto?"),
          [opt("p", "Un premier bilan est provisoire : les secours continuent à compter.", "Перший підсумок попередній: рятувальники продовжують підрахунок.", "Pierwszy bilans jest wstępny: ratownicy liczą dalej.", "Un primer balance es provisional: los equipos de rescate siguen contando.", true), opt("e", "Les journalistes se sont amusés.", "Журналісти розважалися.", "Dziennikarze się bawili.", "Los periodistas se divirtieron."), opt("m", "Le séisme a recommencé.", "Землетрус почався знову.", "Trzęsienie zaczęło się od nowa.", "El terremoto empezó otra vez.")],
          L("Oui : il faut toujours regarder la date d'un chiffre.", "Так: завжди треба дивитися на дату цифри.", "Tak: zawsze trzeba patrzeć na datę liczby.", "Sí: siempre hay que mirar la fecha de una cifra."),
          L("Pas encore. Relis le dernier paragraphe du dossier.", "Ще ні. Перечитай останній абзац матеріалів.", "Jeszcze nie. Przeczytaj ostatni akapit akt.", "Todavía no. Vuelve a leer el último párrafo del dossier."),
          [L("Cherche le mot « provisoire ».", "Знайди слово «попередній».", "Znajdź słowo „wstępny”.", "Busca la palabra «provisional».")]),
        ECRIRE(L("L'épicentre est à environ 4,9° de latitude Nord et 76,2° de longitude Ouest. ÉCRIS dans quel hémisphère nord/sud il se trouve, et s'il est à l'est ou à l'ouest de Greenwich.", "Епіцентр — приблизно на 4,9° північної широти й 76,2° західної довготи. НАПИШИ, у якій півкулі (північній чи південній) він розташований, і чи на схід, чи на захід від Грінвіча.", "Epicentrum jest około 4,9° szerokości północnej i 76,2° długości zachodniej. NAPISZ, na jakiej półkuli (północnej czy południowej) leży i czy na wschód, czy na zachód od Greenwich.", "El epicentro está a unos 4,9° de latitud norte y 76,2° de longitud oeste. ESCRIBE en qué hemisferio (norte o sur) se encuentra y si está al este o al oeste de Greenwich."),
          ["L'épicentre est dans l'hémisphère", "Il est à l'… de Greenwich"], "L'épicentre est dans l'hémisphère…",
          [L("Nord = au nord de l'équateur. Ouest = à gauche de Greenwich sur la carte.", "Північ = на північ від екватора. Захід = ліворуч від Грінвіча на карті.", "Północ = na północ od równika. Zachód = na lewo od Greenwich na mapie.", "Norte = al norte del ecuador. Oeste = a la izquierda de Greenwich en el mapa.")]),
        AUTO("CHOISIS : est-ce que tu sais situer un épicentre et lire des distances ?", "ВИБЕРИ: чи вмієш ти визначати епіцентр і читати відстані?", "WYBIERZ: czy umiesz lokalizować epicentrum i odczytywać odległości?", "ELIGE: ¿sabes situar un epicentro y leer distancias?")
      ] },

    { id: "g9-act-pourquoi", discipline: "geo", picto: null, motsAppris: [],
      titre: L("J'explique un séisme avec un schéma", "Я пояснюю землетрус за схемою", "Wyjaśniam trzęsienie ziemi na schemacie", "Explico un terremoto con un esquema"),
      objectif: L("Je nomme les parties du schéma et j'explique.", "Я називаю частини схеми й пояснюю.", "Nazywam części schematu i wyjaśniam.", "Nombro las partes del esquema y explico."),
      etapes: [
        CARTE(L("TOUCHE le FOYER du séisme (sous terre).", "ТОРКНИСЯ ВОГНИЩА землетрусу (під землею).", "DOTKNIJ OGNISKA trzęsienia ziemi (pod ziemią).", "TOCA el FOCO del terremoto (bajo tierra)."), SCH, PTS_S(), "foy",
          L("Oui ! Le foyer est le point sous terre où les roches cassent.", "Так! Вогнище — це точка під землею, де ламаються породи.", "Tak! Ognisko to punkt pod ziemią, w którym skały pękają.", "¡Sí! El foco es el punto bajo tierra donde se rompen las rocas."),
          L("Pas encore. Cherche l'étoile rouge, sous la surface.", "Ще ні. Шукай червону зірку під поверхнею.", "Jeszcze nie. Szukaj czerwonej gwiazdy pod powierzchnią.", "Todavía no. Busca la estrella roja, bajo la superficie."),
          [MICRO_AIDE]),
        CARTE(L("TOUCHE l'ÉPICENTRE (à la surface).", "ТОРКНИСЯ ЕПІЦЕНТРУ (на поверхні).", "DOTKNIJ EPICENTRUM (na powierzchni).", "TOCA el EPICENTRO (en la superficie)."), SCH, PTS_S(), "epi",
          L("Oui ! L'épicentre est juste au-dessus du foyer.", "Так! Епіцентр — просто над вогнищем.", "Tak! Epicentrum jest tuż nad ogniskiem.", "¡Sí! El epicentro está justo encima del foco."),
          L("Pas encore. Cherche l'étoile jaune, à la surface.", "Ще ні. Шукай жовту зірку на поверхні.", "Jeszcze nie. Szukaj żółtej gwiazdy na powierzchni.", "Todavía no. Busca la estrella amarilla, en la superficie."),
          [MICRO_AIDE]),
        CARTE(L("TOUCHE la PLAQUE NAZCA, qui plonge sous l'Amérique du Sud.", "ТОРКНИСЯ ПЛИТИ НАСКА, що занурюється під Південну Америку.", "DOTKNIJ PŁYTY NAZCA, która zanurza się pod Amerykę Południową.", "TOCA la PLACA DE NAZCA, que se hunde bajo Sudamérica."), SCH, PTS_S(), "naz",
          L("Oui ! La plaque Nazca est la plaque grise qui descend.", "Так! Плита Наска — це сіра плита, що опускається.", "Tak! Płyta Nazca to szara płyta, która opada.", "¡Sí! La placa de Nazca es la placa gris que baja."),
          L("Pas encore. C'est la plaque grise-bleue, à gauche.", "Ще ні. Це сіро-синя плита ліворуч.", "Jeszcze nie. To szaroniebieska płyta po lewej.", "Todavía no. Es la placa gris azulada, a la izquierda."),
          [L("Elle est sous l'océan Pacifique.", "Вона під Тихим океаном.", "Jest pod Oceanem Spokojnym.", "Está bajo el océano Pacífico.")]),
        ORDRE(L("RANGE les étapes d'un séisme dans l'ordre.", "РОЗТАШУЙ етапи землетрусу в порядку.", "UŁÓŻ etapy trzęsienia ziemi w kolejności.", "ORDENA las etapas de un terremoto."),
          [el("a", "La plaque Nazca avance et plonge sous l'Amérique du Sud.", "Плита Наска просувається й занурюється під Південну Америку.", "Płyta Nazca przesuwa się i zanurza pod Amerykę Południową.", "La placa de Nazca avanza y se hunde bajo Sudamérica."),
           el("b", "Les roches frottent et se bloquent.", "Породи труться й заклинюються.", "Skały trą się i blokują.", "Las rocas rozan y se bloquean."),
           el("c", "La tension monte dans les roches.", "Напруга в породах зростає.", "Naprężenie w skałach rośnie.", "La tensión sube en las rocas."),
           el("d", "Les roches cassent d'un coup : c'est le séisme.", "Породи раптом ламаються: це землетрус.", "Skały nagle pękają: to trzęsienie ziemi.", "Las rocas se rompen de golpe: es el terremoto."),
           el("e", "Les ondes arrivent à la surface et font trembler le sol.", "Хвилі доходять до поверхні й змушують ґрунт тремтіти.", "Fale docierają na powierzchnię i wprawiają grunt w drżenie.", "Las ondas llegan a la superficie y hacen temblar el suelo.")],
          L("Bravo ! Tu as expliqué un séisme étape par étape.", "Молодець! Ти пояснив землетрус крок за кроком.", "Brawo! Wyjaśniłeś trzęsienie ziemi krok po kroku.", "¡Bien! Has explicado un terremoto paso a paso."),
          L("Pas encore. Pense à ce qui arrive d'abord : la plaque bouge.", "Ще ні. Подумай, що трапляється першим: плита рухається.", "Jeszcze nie. Pomyśl, co dzieje się najpierw: płyta się porusza.", "Todavía no. Piensa en lo que pasa primero: la placa se mueve."),
          [L("Les ondes sont la toute dernière étape.", "Хвилі — найостанніший етап.", "Fale to ostatni etap.", "Las ondas son la última etapa.")]),
        CHOIX(L("Pour la profondeur du foyer, l'EMSC donne 103 km et le BGS donne 110 km. Que penses-tu ?", "Щодо глибини вогнища EMSC дає 103 км, а BGS — 110 км. Що ти думаєш?", "Co do głębokości ogniska EMSC podaje 103 km, a BGS 110 km. Co o tym sądzisz?", "Sobre la profundidad del foco, el EMSC da 103 km y el BGS da 110 km. ¿Qué piensas?"),
          [opt("p", "Les deux mesures sont proches : le foyer est à environ 100 km.", "Обидва виміри близькі: вогнище — близько 100 км.", "Oba pomiary są zbliżone: ognisko jest około 100 km.", "Las dos medidas son cercanas: el foco está a unos 100 km.", true), opt("f", "Une des deux sources ment forcément.", "Одне з двох джерел неодмінно бреше.", "Jedno z dwóch źródeł na pewno kłamie.", "Una de las dos fuentes miente seguro."), opt("n", "La profondeur n'existe pas.", "Глибини не існує.", "Głębokość nie istnieje.", "La profundidad no existe.")],
          L("Oui : deux centres mesurent avec leurs propres stations, et les résultats ne sont pas identiques.", "Так: два центри вимірюють своїми станціями, і результати не збігаються.", "Tak: dwa ośrodki mierzą własnymi stacjami i wyniki nie są identyczne.", "Sí: dos centros miden con sus propias estaciones y los resultados no son idénticos."),
          L("Pas encore. 103 et 110 sont des nombres proches.", "Ще ні. 103 і 110 — близькі числа.", "Jeszcze nie. 103 i 110 to bliskie liczby.", "Todavía no. 103 y 110 son números cercanos."),
          [MICRO_AIDE]),
        ECRIRE(L("EXPLIQUE à un camarade pourquoi la terre a tremblé en Colombie. Utilise ces mots : plaque, foyer, épicentre.", "ПОЯСНИ однокласнику, чому тремтіла земля в Колумбії. Використай слова: плита, вогнище, епіцентр.", "WYJAŚNIJ koledze, dlaczego ziemia zadrżała w Kolumbii. Użyj słów: płyta, ognisko, epicentrum.", "EXPLICA a un compañero por qué tembló la tierra en Colombia. Usa estas palabras: placa, foco, epicentro."),
          ["La terre a tremblé parce que la plaque", "Le foyer est", "L'épicentre est"], "La terre a tremblé parce que…",
          [L("Pense à l'ordre : la plaque plonge, les roches se bloquent, puis elles cassent.", "Подумай про порядок: плита занурюється, породи заклинюються, потім ламаються.", "Pomyśl o kolejności: płyta zanurza się, skały się blokują, potem pękają.", "Piensa en el orden: la placa se hunde, las rocas se bloquean y luego se rompen.")]),
        AUTO("CHOISIS : est-ce que tu sais expliquer un séisme avec un schéma ?", "ВИБЕРИ: чи вмієш ти пояснити землетрус за схемою?", "WYBIERZ: czy umiesz wyjaśnić trzęsienie ziemi na schemacie?", "ELIGE: ¿sabes explicar un terremoto con un esquema?")
      ] },

    { id: "g9-act-belgique", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je compare des séismes", "Я порівнюю землетруси", "Porównuję trzęsienia ziemi", "Comparo terremotos"),
      objectif: L("Je compare des magnitudes et je les relie à ma région.", "Я порівнюю магнітуди й пов'язую їх зі своїм регіоном.", "Porównuję magnitudy i łączę je z moim regionem.", "Comparo magnitudes y las relaciono con mi región."),
      etapes: [
        CHOIX(L("Quel séisme a la plus grande magnitude sur le graphique ?", "Який землетрус має найбільшу магнітуду на графіку?", "Które trzęsienie ziemi ma największą magnitudę na wykresie?", "¿Qué terremoto tiene la mayor magnitud en el gráfico?"),
          [opt("c", "Colombie (7,4)", "Колумбія (7,4)", "Kolumbia (7,4)", "Colombia (7,4)", true), opt("j", "Jalhay (3,2)", "Жальє (3,2)", "Jalhay (3,2)", "Jalhay (3,2)"), opt("r", "Ruiselede (1,9)", "Рюйселеде (1,9)", "Ruiselede (1,9)", "Ruiselede (1,9)")],
          L("Oui : 7,4 est le plus grand nombre.", "Так: 7,4 — найбільше число.", "Tak: 7,4 to największa liczba.", "Sí: 7,4 es el número más grande."),
          L("Pas encore. Cherche la barre la plus longue.", "Ще ні. Шукай найдовшу смужку.", "Jeszcze nie. Szukaj najdłuższego słupka.", "Todavía no. Busca la barra más larga."),
          [MICRO_AIDE], MAG_IMG),
        ORDRE(L("RANGE ces séismes de la plus petite à la plus grande magnitude.", "РОЗТАШУЙ ці землетруси від найменшої до найбільшої магнітуди.", "UŁÓŻ te trzęsienia ziemi od najmniejszej do największej magnitudy.", "ORDENA estos terremotos de la menor a la mayor magnitud."),
          [el("r", "Ruiselede, 7 octobre : 1,9", "Рюйселеде, 7 жовтня: 1,9", "Ruiselede, 7 października: 1,9", "Ruiselede, 7 de octubre: 1,9"), el("j", "Jalhay, 16 mars : 3,2", "Жальє, 16 березня: 3,2", "Jalhay, 16 marca: 3,2", "Jalhay, 16 de marzo: 3,2"), el("c", "Colombie, 10 août : 7,4", "Колумбія, 10 серпня: 7,4", "Kolumbia, 10 sierpnia: 7,4", "Colombia, 10 de agosto: 7,4")],
          BRAVO,
          L("Pas encore. Compare 1,9 – 3,2 – 7,4, pas les dates.", "Ще ні. Порівнюй 1,9 – 3,2 – 7,4, а не дати.", "Jeszcze nie. Porównuj 1,9 – 3,2 – 7,4, a nie daty.", "Todavía no. Compara 1,9 – 3,2 – 7,4, no las fechas."),
          [L("Le plus petit nombre commence la liste.", "Найменше число починає список.", "Najmniejsza liczba zaczyna listę.", "El número más pequeño empieza la lista.")]),
        CHOIX(L("Le séisme de Colombie (7,4) et celui de Jalhay (3,2) : leurs ondes sont…", "Землетрус у Колумбії (7,4) і в Жальє (3,2): їхні хвилі…", "Trzęsienie w Kolumbii (7,4) i w Jalhay (3,2): ich fale są…", "El terremoto de Colombia (7,4) y el de Jalhay (3,2): sus ondas son…"),
          [opt("g", "plus de 10 000 fois plus grandes en Colombie", "у Колумбії більші більш ніж у 10 000 разів", "w Kolumbii ponad 10 000 razy większe", "más de 10 000 veces mayores en Colombia", true), opt("d", "2 fois plus grandes en Colombie", "у Колумбії більші вдвічі", "w Kolumbii 2 razy większe", "2 veces mayores en Colombia"), opt("m", "les mêmes", "однакові", "takie same", "las mismas")],
          L("Oui : 4,2 points d'écart, donc environ 10 × 10 × 10 × 10 × un peu plus.", "Так: різниця 4,2 пункта, тобто приблизно 10 × 10 × 10 × 10 і трохи більше.", "Tak: różnica 4,2 punktu, czyli około 10 × 10 × 10 × 10 i trochę więcej.", "Sí: 4,2 puntos de diferencia, es decir, unas 10 × 10 × 10 × 10 y un poco más."),
          L("Pas encore. Chaque point de plus multiplie les ondes par 10 environ.", "Ще ні. Кожен пункт більше множить хвилі приблизно на 10.", "Jeszcze nie. Każdy punkt więcej mnoży fale około 10 razy.", "Todavía no. Cada punto más multiplica las ondas por 10, aproximadamente."),
          [L("7,4 − 3,2 = 4,2 points.", "7,4 − 3,2 = 4,2 пункта.", "7,4 − 3,2 = 4,2 punktu.", "7,4 − 3,2 = 4,2 puntos.")]),
        CHOIX(L("En 2025, l'Observatoire royal a mesuré 37 séismes sur le territoire belge. Combien ont été ressentis par la population ?", "У 2025 році Королівська обсерваторія зафіксувала 37 землетрусів на території Бельгії. Скільки з них відчуло населення?", "W 2025 roku Królewskie Obserwatorium zmierzyło 37 trzęsień ziemi na terytorium Belgii. Ile z nich odczuła ludność?", "En 2025, el Observatorio Real midió 37 terremotos en territorio belga. ¿Cuántos fueron sentidos por la población?"),
          [opt("a", "aucun", "жодного", "żadnego", "ninguno", true), opt("b", "les 37", "усі 37", "wszystkie 37", "los 37"), opt("c", "la moitié", "половину", "połowę", "la mitad")],
          L("Oui : ils étaient trop petits ou trop profonds.", "Так: вони були надто слабкі або надто глибокі.", "Tak: były za słabe albo za głębokie.", "Sí: eran demasiado pequeños o demasiado profundos."),
          L("Pas encore. Relis le premier paragraphe du dossier.", "Ще ні. Перечитай перший абзац матеріалів.", "Jeszcze nie. Przeczytaj pierwszy akapit akt.", "Todavía no. Vuelve a leer el primer párrafo del dossier."),
          [MICRO_AIDE]),
        ECRIRE(L("COMPARE le séisme de Colombie et celui de Jalhay. Donne deux informations pour chacun : la magnitude et le lieu (ou la date).", "ПОРІВНЯЙ землетрус у Колумбії та в Жальє. Назви дві інформації про кожен: магнітуду й місце (або дату).", "PORÓWNAJ trzęsienie ziemi w Kolumbii i w Jalhay. Podaj dwie informacje o każdym: magnitudę i miejsce (lub datę).", "COMPARA el terremoto de Colombia y el de Jalhay. Da dos informaciones de cada uno: la magnitud y el lugar (o la fecha)."),
          ["En Colombie : magnitude…, lieu…", "À Jalhay : magnitude…, lieu…", "Le plus fort est"], "En Colombie : magnitude…",
          [L("Colombie : 7,4, ouest du pays. Jalhay : 3,2, province de Liège.", "Колумбія: 7,4, захід країни. Жальє: 3,2, провінція Льєж.", "Kolumbia: 7,4, zachód kraju. Jalhay: 3,2, prowincja Liège.", "Colombia: 7,4, oeste del país. Jalhay: 3,2, provincia de Lieja.")]),
        AUTO("CHOISIS : est-ce que tu sais comparer des séismes avec leur magnitude ?", "ВИБЕРИ: чи вмієш ти порівнювати землетруси за магнітудою?", "WYBIERZ: czy umiesz porównywać trzęsienia ziemi na podstawie magnitudy?", "ELIGE: ¿sabes comparar terremotos con su magnitud?")
      ] }
  );

  P.tests.push(
    { id: "test-g9-ou", titre: L("Mini-test : l'épicentre", "Міні-тест: епіцентр", "Mini-test: epicentrum", "Mini-prueba: el epicentro"),
      questions: [
        Q("g9o-situer", L("CHOISIS : le séisme du 10 août 2026 a eu lieu dans…", "ВИБЕРИ: землетрус 10 серпня 2026 року стався в…", "WYBIERZ: trzęsienie ziemi z 10 sierpnia 2026 roku miało miejsce w…", "ELIGE: el terremoto del 10 de agosto de 2026 ocurrió en…"),
          [o("l'ouest de la Colombie", "заході Колумбії", "zachodniej Kolumbii", "el oeste de Colombia", true), o("le nord de la Belgique", "півночі Бельгії", "północnej Belgii", "el norte de Bélgica"), o("l'est de la Chine", "сході Китаю", "wschodnich Chinach", "el este de China")],
          L("L'étoile jaune est dans l'ouest de la Colombie.", "Жовта зірка — на заході Колумбії.", "Żółta gwiazda jest w zachodniej Kolumbii.", "La estrella amarilla está en el oeste de Colombia."), DOC.carte),
        Q("g9o-situer", L("CHOISIS : quelle ville est à plus de 300 km de l'épicentre ?", "ВИБЕРИ: яке місто знаходиться більш ніж за 300 км від епіцентру?", "WYBIERZ: które miasto jest dalej niż 300 km od epicentrum?", "ELIGE: ¿qué ciudad está a más de 300 km del epicentro?"),
          [o("Quito", "Кіто", "Quito", "Quito", true), o("Cali", "Калі", "Cali", "Cali"), o("Pereira", "Перейра", "Pereira", "Pereira")],
          L("Quito est entre les cercles de 300 km et de 600 km.", "Кіто — між колами 300 км і 600 км.", "Quito jest między okręgami 300 km i 600 km.", "Quito está entre los círculos de 300 km y de 600 km."), DOC.carte),
        Q("g9o-bilan", L("CHOISIS : pourquoi un premier bilan est-il souvent provisoire ?", "ВИБЕРИ: чому перший підсумок часто попередній?", "WYBIERZ: dlaczego pierwszy bilans jest często wstępny?", "ELIGE: ¿por qué un primer balance suele ser provisional?"),
          [o("Les secours continuent à compter.", "Рятувальники продовжують підрахунок.", "Ratownicy liczą dalej.", "Los equipos de rescate siguen contando.", true), o("Les chiffres sont toujours inventés.", "Цифри завжди вигадані.", "Liczby są zawsze zmyślone.", "Las cifras siempre son inventadas."), o("Personne ne compte.", "Ніхто не рахує.", "Nikt nie liczy.", "Nadie cuenta.")],
          L("Les chiffres ont changé entre le 10 et le 12 août.", "Цифри змінилися між 10 і 12 серпня.", "Liczby zmieniły się między 10 a 12 sierpnia.", "Las cifras cambiaron entre el 10 y el 12 de agosto."), DOC.carte)
      ] },

    { id: "test-g9-pourquoi", titre: L("Mini-test : expliquer un séisme", "Міні-тест: пояснити землетрус", "Mini-test: wyjaśnić trzęsienie ziemi", "Mini-prueba: explicar un terremoto"),
      questions: [
        Q("g9p-schema", L("CHOISIS : le point à la surface, juste au-dessus du foyer, s'appelle…", "ВИБЕРИ: точка на поверхні, просто над вогнищем, називається…", "WYBIERZ: punkt na powierzchni, tuż nad ogniskiem, nazywa się…", "ELIGE: el punto de la superficie, justo encima del foco, se llama…"),
          [o("l'épicentre", "епіцентр", "epicentrum", "el epicentro", true), o("la fosse", "жолоб", "rów", "la fosa"), o("le tsunami", "цунамі", "tsunami", "el tsunami")],
          L("L'épicentre est à la surface, le foyer est sous terre.", "Епіцентр — на поверхні, вогнище — під землею.", "Epicentrum jest na powierzchni, ognisko pod ziemią.", "El epicentro está en la superficie, el foco está bajo tierra."), DOC.schema),
        Q("g9p-schema", L("CHOISIS : près de la Colombie, la plaque qui plonge est la plaque…", "ВИБЕРИ: біля Колумбії плита, що занурюється, — це плита…", "WYBIERZ: blisko Kolumbii płyta, która się zanurza, to płyta…", "ELIGE: cerca de Colombia, la placa que se hunde es la placa…"),
          [o("Nazca", "Наска", "Nazca", "de Nazca", true), o("de l'Europe", "Європейська", "europejska", "de Europa"), o("de l'Afrique", "Африканська", "afrykańska", "de África")],
          L("Le schéma écrit : plaque Nazca.", "На схемі написано: плита Наска.", "Na schemacie jest napisane: płyta Nazca.", "El esquema dice: placa de Nazca."), DOC.schema),
        Q("g9p-explique", L("CHOISIS : quelle phrase explique bien un séisme ?", "ВИБЕРИ: яке речення добре пояснює землетрус?", "WYBIERZ: które zdanie dobrze wyjaśnia trzęsienie ziemi?", "ELIGE: ¿qué frase explica bien un terremoto?"),
          [o("Des roches bloquées cassent d'un coup et les ondes font trembler le sol.", "Заблоковані породи раптом ламаються, і хвилі змушують ґрунт тремтіти.", "Zablokowane skały nagle pękają, a fale wprawiają grunt w drżenie.", "Unas rocas bloqueadas se rompen de golpe y las ondas hacen temblar el suelo.", true), o("Le vent pousse la terre.", "Вітер штовхає землю.", "Wiatr popycha ziemię.", "El viento empuja la tierra."), o("La lune tire la terre.", "Місяць тягне землю.", "Księżyc ciągnie ziemię.", "La luna tira de la tierra.")],
          L("C'est la chaîne d'étapes vue dans l'activité.", "Це ланцюжок етапів із завдання.", "To łańcuch etapów z ćwiczenia.", "Es la cadena de etapas vista en la actividad."), DOC.schema)
      ] },

    { id: "test-g9-belgique", titre: L("Mini-test : séismes et magnitude", "Міні-тест: землетруси й магнітуда", "Mini-test: trzęsienia ziemi i magnituda", "Mini-prueba: terremotos y magnitud"),
      questions: [
        Q("g9b-comparer", L("CHOISIS : quel séisme est le plus faible ?", "ВИБЕРИ: який землетрус найслабший?", "WYBIERZ: które trzęsienie ziemi jest najsłabsze?", "ELIGE: ¿qué terremoto es el más débil?"),
          [o("Ruiselede (1,9)", "Рюйселеде (1,9)", "Ruiselede (1,9)", "Ruiselede (1,9)", true), o("Jalhay (3,2)", "Жальє (3,2)", "Jalhay (3,2)", "Jalhay (3,2)"), o("Colombie (7,4)", "Колумбія (7,4)", "Kolumbia (7,4)", "Colombia (7,4)")],
          L("La barre bleue est la plus courte.", "Синя смужка найкоротша.", "Niebieski słupek jest najkrótszy.", "La barra azul es la más corta."), DOC.mag),
        Q("g9b-comparer", L("CHOISIS : à chaque point de magnitude en plus, les ondes sont environ…", "ВИБЕРИ: з кожним пунктом магнітуди більше хвилі приблизно…", "WYBIERZ: z każdym punktem magnitudy więcej fale są około…", "ELIGE: con cada punto de magnitud más, las ondas son aproximadamente…"),
          [o("10 fois plus grandes", "у 10 разів більші", "10 razy większe", "10 veces mayores", true), o("2 fois plus grandes", "у 2 рази більші", "2 razy większe", "2 veces mayores"), o("pareilles", "такі самі", "takie same", "iguales")],
          L("C'est écrit sous le graphique.", "Це написано під графіком.", "Jest to napisane pod wykresem.", "Está escrito debajo del gráfico."), DOC.mag),
        Q("g9b-proche", L("CHOISIS : en mars 2026, un séisme de magnitude 3,2 a eu lieu à Jalhay. Jalhay est dans la province de…", "ВИБЕРИ: у березні 2026 року стався землетрус магнітудою 3,2 у Жальє. Жальє — у провінції…", "WYBIERZ: w marcu 2026 roku w Jalhay doszło do trzęsienia ziemi o magnitudzie 3,2. Jalhay leży w prowincji…", "ELIGE: en marzo de 2026 hubo un terremoto de magnitud 3,2 en Jalhay. Jalhay está en la provincia de…"),
          [o("Liège", "Льєж", "Liège", "Lieja", true), o("Flandre-Occidentale", "Західна Фландрія", "Flandria Zachodnia", "Flandes Occidental"), o("Luxembourg", "Люксембург", "Luksemburg", "Luxemburgo")],
          L("Jalhay est dans la province de Liège, comme Huy.", "Жальє — у провінції Льєж, як і Юї.", "Jalhay leży w prowincji Liège, tak jak Huy.", "Jalhay está en la provincia de Lieja, como Huy."), DOC.mag)
      ] },

    { id: "bilan-geo-seismes", titre: L("Test de fin : la Terre tremble", "Підсумковий тест: Земля тремтить", "Test końcowy: Ziemia drży", "Prueba final: la Tierra tiembla"),
      questions: [
        Q("g9o-situer", L("CHOISIS : sur la carte, les cercles rouges montrent…", "ВИБЕРИ: на карті червоні кола показують…", "WYBIERZ: na mapie czerwone okręgi pokazują…", "ELIGE: en el mapa, los círculos rojos muestran…"),
          [o("la distance en ligne droite depuis l'épicentre", "відстань по прямій від епіцентру", "odległość w linii prostej od epicentrum", "la distancia en línea recta desde el epicentro", true), o("les frontières des pays", "кордони країн", "granice państw", "las fronteras de los países"), o("la hauteur des montagnes", "висоту гір", "wysokość gór", "la altura de las montañas")],
          L("C'est écrit en bas de la carte.", "Це написано внизу карти.", "Jest to napisane na dole mapy.", "Está escrito al pie del mapa."), DOC.carte),
        Q("g9o-bilan", L("CHOISIS : le 10 août, on lit 18 morts, puis 77, puis 111. Ces chiffres sont différents parce que…", "ВИБЕРИ: 10 серпня читаємо 18 загиблих, потім 77, потім 111. Ці цифри різні, бо…", "WYBIERZ: 10 sierpnia czytamy 18 zabitych, potem 77, potem 111. Te liczby są różne, ponieważ…", "ELIGE: el 10 de agosto se lee 18 muertos, luego 77, luego 111. Estas cifras son diferentes porque…"),
          [o("le bilan est provisoire et les secours continuent à compter", "підсумок попередній, а рятувальники продовжують підрахунок", "bilans jest wstępny, a ratownicy liczą dalej", "el balance es provisional y los equipos de rescate siguen contando", true), o("les chiffres sont des jeux", "цифри — це ігри", "liczby to zabawa", "las cifras son juegos"), o("le séisme dure plusieurs jours", "землетрус триває кілька днів", "trzęsienie ziemi trwa kilka dni", "el terremoto dura varios días")],
          L("Un chiffre doit toujours avoir une date.", "Цифра завжди має мати дату.", "Liczba zawsze powinna mieć datę.", "Una cifra siempre debe tener una fecha."), DOC.carte),
        Q("g9p-schema", L("CHOISIS : le foyer d'un séisme se trouve…", "ВИБЕРИ: вогнище землетрусу знаходиться…", "WYBIERZ: ognisko trzęsienia ziemi znajduje się…", "ELIGE: el foco de un terremoto se encuentra…"),
          [o("sous terre", "під землею", "pod ziemią", "bajo tierra", true), o("à la surface", "на поверхні", "na powierzchni", "en la superficie"), o("dans le ciel", "в небі", "na niebie", "en el cielo")],
          L("Le foyer est sous terre : l'étoile rouge du schéma.", "Вогнище — під землею: червона зірка на схемі.", "Ognisko jest pod ziemią: czerwona gwiazda na schemacie.", "El foco está bajo tierra: la estrella roja del esquema."), Object.assign({}, DOC.schema, { n: 2 })),
        Q("g9p-explique", L("CHOISIS : quel mot manque ? « La plaque Nazca … sous la plaque Amérique du Sud. »", "ВИБЕРИ: якого слова бракує? «Плита Наска … під плитою Південної Америки.»", "WYBIERZ: którego słowa brakuje? „Płyta Nazca … pod płytą południowoamerykańską.”", "ELIGE: ¿qué palabra falta? «La placa de Nazca … bajo la placa de Sudamérica.»"),
          [o("plonge", "занурюється", "zanurza się", "se hunde", true), o("vole", "летить", "leci", "vuela"), o("fond", "тане", "topnieje", "se derrite")],
          L("Le schéma l'écrit : la plaque Nazca plonge.", "На схемі написано: плита Наска занурюється.", "Na schemacie jest napisane: płyta Nazca zanurza się.", "El esquema lo dice: la placa de Nazca se hunde."), Object.assign({}, DOC.schema, { n: 2 })),
        Q("g9b-comparer", L("CHOISIS : le séisme de Colombie (7,4) est, par rapport à celui de Jalhay (3,2), …", "ВИБЕРИ: землетрус у Колумбії (7,4) порівняно із землетрусом у Жальє (3,2) —…", "WYBIERZ: trzęsienie ziemi w Kolumbii (7,4) w porównaniu z tym w Jalhay (3,2) jest…", "ELIGE: el terremoto de Colombia (7,4) comparado con el de Jalhay (3,2) es…"),
          [o("beaucoup plus fort", "набагато сильніший", "znacznie silniejsze", "mucho más fuerte", true), o("un peu plus fort", "трохи сильніший", "trochę silniejsze", "un poco más fuerte"), o("moins fort", "слабший", "słabsze", "menos fuerte")],
          L("4,2 points d'écart : ses ondes sont plus de 10 000 fois plus grandes.", "Різниця 4,2 пункта: його хвилі більші більш ніж у 10 000 разів.", "Różnica 4,2 punktu: jego fale są ponad 10 000 razy większe.", "4,2 puntos de diferencia: sus ondas son más de 10 000 veces mayores."), Object.assign({}, DOC.mag, { n: 3 })),
        Q("g9b-proche", L("CHOISIS : en 2026, les quatre premiers séismes enregistrés en Belgique ont eu lieu…", "ВИБЕРИ: у 2026 році чотири перші землетруси, зафіксовані в Бельгії, відбулися…", "WYBIERZ: w 2026 roku pierwsze cztery trzęsienia ziemi zarejestrowane w Belgii miały miejsce…", "ELIGE: en 2026, los cuatro primeros terremotos registrados en Bélgica ocurrieron…"),
          [o("dans la province de Liège", "у провінції Льєж", "w prowincji Liège", "en la provincia de Lieja", true), o("à Bruxelles", "у Брюсселі", "w Brukseli", "en Bruselas"), o("en Flandre-Occidentale", "у Західній Фландрії", "we Flandrii Zachodniej", "en Flandes Occidental")],
          L("Milmort, Eupen, Francorchamps et Jalhay sont en province de Liège.", "Мільмор, Еупен, Франкоршам і Жальє — у провінції Льєж.", "Milmort, Eupen, Francorchamps i Jalhay leżą w prowincji Liège.", "Milmort, Eupen, Francorchamps y Jalhay están en la provincia de Lieja."), Object.assign({}, DOC.mag, { n: 3 }))
      ] }
  );
})();
