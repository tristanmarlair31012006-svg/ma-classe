/* Géographie, module 4 : la forêt recule (3 séquences + test de fin).
   Référentiel FHGES, géographie S1 : lire et annoter ; milieux, ressources, activités humaines.
   Point de départ : la règle européenne contre la déforestation (application le 30 décembre 2026), le chocolat et la pâte à tartiner. rn = null tant que pas relu. */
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

  const MONDE = "img/geo/carte-cacao-palme-monde.svg", EUDR = "img/geo/tableau-eudr.svg", CIG = "img/geo/graphique-foret-cote-ivoire.svg",
    PERTE = "img/geo/graphique-perte-tropicale.svg", WALG = "img/geo/graphique-foret-wallonie.svg";

  /* Vérifié le 7 décembre 2026. Actualité (à revoir après le 30 décembre 2026) : règlement européen (UE) 2023/1115 sur les produits sans déforestation,
     application le 30/12/2026 pour les grandes et moyennes entreprises (Commission européenne, règlement 2025/2650).
     Cacao : Côte d'Ivoire + Ghana ≈ 60 % de la production mondiale (Coface). Huile de palme : Indonésie + Malaisie 82,7 % (CNUCED, 2023).
     Perte de forêts tropicales primaires : Global Forest Watch (2021 : 3,75 ; 2022 : 4,1 ; 2023 : 3,7 ; 2024 : 6,7 ; 2025 : 4,3 millions d'hectares).
     Côte d'Ivoire : 16 millions d'ha en 1960, 2,97 millions en mars 2021 (inventaire forestier national, servicepublic.gouv.ci).
     Wallonie : 300 000 ha (1866) → plus de 550 000 ha (UVCW) ; pessière 200 000 ha (1980) → 140 000 ha (2010) (Silva Belgica 2/2022). rn = null tant que pas relu. */
  const DOC = {
    monde: { n: 1, src: MONDE,
      legende: L("Carte du monde : les pays qui produisent le plus de cacao et d'huile de palme, la forêt amazonienne et la Belgique.", "Карта світу: країни, що виробляють найбільше какао й пальмової олії, амазонський ліс і Бельгія.", "Mapa świata: kraje produkujące najwięcej kakao i oleju palmowego, las amazoński i Belgia.", "Mapa del mundo: los países que más cacao y aceite de palma producen, la selva amazónica y Bélgica."),
      credit: "Réalisé par T.Marlair sur un fond de carte Natural Earth (domaine public). Cacao : Coface. Huile de palme : CNUCED (2023)" },
    eudr: { n: 2, src: EUDR,
      legende: L("Tableau des 7 matières premières visées par la règle européenne contre la déforestation, avec des exemples de produits.", "Таблиця 7 видів сировини, на які поширюється європейське правило проти вирубки лісів, із прикладами товарів.", "Tabela 7 surowców objętych europejską regułą przeciw wylesianiu, z przykładami produktów.", "Tabla de las 7 materias primas a las que se aplica la regla europea contra la deforestación, con ejemplos de productos."),
      credit: "Matières premières : Commission européenne (règlement 2023/1115). Exemples : T.Marlair" },
    ci: { n: 1, src: CIG,
      legende: L("Graphique : la surface de forêt en Côte d'Ivoire en 1960 et en 2021, en millions d'hectares.", "Графік: площа лісу в Кот-д'Івуарі у 1960 і 2021 роках, у мільйонах гектарів.", "Wykres: powierzchnia lasów w Wybrzeżu Kości Słoniowej w 1960 i 2021 roku, w milionach hektarów.", "Gráfico: la superficie de bosque en Costa de Marfil en 1960 y en 2021, en millones de hectáreas."),
      credit: "Réalisé par T.Marlair. Données : gouvernement de Côte d'Ivoire, inventaire forestier national (2021)" },
    perte: { n: 2, src: PERTE,
      legende: L("Graphique : les forêts tropicales anciennes perdues dans le monde chaque année de 2021 à 2025, en millions d'hectares.", "Графік: давні тропічні ліси, втрачені у світі щороку з 2021 до 2025 року, у мільйонах гектарів.", "Wykres: dawne lasy tropikalne utracone na świecie co roku od 2021 do 2025, w milionach hektarów.", "Gráfico: los bosques tropicales antiguos perdidos en el mundo cada año de 2021 a 2025, en millones de hectáreas."),
      credit: "Réalisé par T.Marlair. Données : Global Forest Watch, université du Maryland et WRI (2022 à 2026)" },
    wal: { n: 1, src: WALG,
      legende: L("Deux graphiques : la surface de forêt en Wallonie (1866 et aujourd'hui) et la surface d'épicéas (1980 et 2010), en milliers d'hectares.", "Два графіки: площа лісу у Валлонії (1866 і сьогодні) та площа ялини (1980 і 2010), у тисячах гектарів.", "Dwa wykresy: powierzchnia lasów w Walonii (1866 i dziś) oraz powierzchnia świerków (1980 i 2010), w tysiącach hektarów.", "Dos gráficos: la superficie de bosque en Valonia (1866 y hoy) y la superficie de piceas (1980 y 2010), en miles de hectáreas."),
      credit: "Réalisé par T.Marlair. Données : Union des villes et communes de Wallonie ; Silva Belgica 2/2022 (Gembloux Agro-Bio Tech, ULiège)" }
  };

  /* ---------- Chapitre (après le module 3) ---------- */
  const chapitre = { id: "geo-foret", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("4. La forêt recule", "4. Ліс відступає", "4. Las się cofa", "4. El bosque retrocede"),
    dejaVu: [L("Tu sais lire une carte, un plan et un graphique. Ici, tu cherches d'où viennent le chocolat et la pâte à tartiner, et ce que cela change pour les forêts.", "Ти вмієш читати карту, план і графік. Тут ти дізнаєшся, звідки беруться шоколад і шоколадна паста та як це впливає на ліси.", "Umiesz czytać mapę, plan i wykres. Tutaj sprawdzisz, skąd pochodzą czekolada i krem czekoladowy i co to zmienia dla lasów.", "Sabes leer un mapa, un plano y un gráfico. Aquí buscarás de dónde vienen el chocolate y la crema de cacao, y qué cambia eso para los bosques.")],
    sequences: ["gfo-produits", "gfo-recule", "gfo-wallonie"], bilan: "bilan-geo-foret" };
  P.chapitres.splice(P.chapitres.findIndex(c => c.id === "geo-ville") + 1, 0, chapitre);

  P.sequences.push(
    { id: "gfo-produits",
      titre: L("D'où viennent mon chocolat et ma pâte à tartiner ?", "Звідки беруться мій шоколад і моя шоколадна паста?", "Skąd pochodzą moja czekolada i mój krem czekoladowy?", "¿De dónde vienen mi chocolate y mi crema de cacao?"),
      objectif: L("Je relie un produit que je connais à une matière première et à un pays lointain.", "Я пов'язую знайомий товар із сировиною та далекою країною.", "Łączę znany produkt z surowcem i odległym krajem.", "Relaciono un producto que conozco con una materia prima y un país lejano."),
      criteres: [
        crit("gfo-origine", "Je repère sur une carte d'où vient un produit.", "Я знаходжу на карті, звідки походить товар.", "Wskazuję na mapie, skąd pochodzi produkt.", "Localizo en un mapa de dónde viene un producto."),
        crit("gfo-produit", "Je relie un produit à sa matière première.", "Я пов'язую товар із його сировиною.", "Łączę produkt z jego surowcem.", "Relaciono un producto con su materia prima.")
      ],
      etapes: [
        { type: "ressource", titre: L("Une actualité européenne", "Європейська новина", "Aktualność europejska", "Una noticia europea"),
          contenu: { textes: [
            L("À partir du 30 décembre 2026, une nouvelle règle européenne s'applique aux grandes et moyennes entreprises. Pour vendre certains produits en Europe, elles doivent prouver que la terre n'a pas été déboisée après le 31 décembre 2020. (Source : Commission européenne.)", "З 30 грудня 2026 року нове європейське правило діє для великих і середніх підприємств. Щоб продавати певні товари в Європі, вони мають довести, що землю не очищали від лісу після 31 грудня 2020 року. (Джерело: Європейська комісія.)", "Od 30 grudnia 2026 nowa europejska zasada obowiązuje duże i średnie firmy. Aby sprzedawać niektóre produkty w Europie, muszą udowodnić, że ziemia nie została wylesiona po 31 grudnia 2020. (Źródło: Komisja Europejska.)", "A partir del 30 de diciembre de 2026, una nueva regla europea se aplica a las empresas grandes y medianas. Para vender ciertos productos en Europa, deben probar que la tierra no fue deforestada después del 31 de diciembre de 2020. (Fuente: Comisión Europea.)"),
            L("Cette règle concerne 7 matières premières, dont le cacao et l'huile de palme. Le tableau te montre des exemples dans ta vie de tous les jours.", "Це правило стосується 7 видів сировини, зокрема какао й пальмової олії. Таблиця показує приклади з твого щоденного життя.", "Ta zasada dotyczy 7 surowców, między innymi kakao i oleju palmowego. Tabela pokazuje przykłady z twojego codziennego życia.", "Esta regla afecta a 7 materias primas, entre ellas el cacao y el aceite de palma. La tabla te muestra ejemplos de tu vida diaria."),
            L("Le cacao vient surtout de Côte d'Ivoire et du Ghana. L'huile de palme vient surtout d'Indonésie et de Malaisie. Sur la carte, regarde la distance avec Huy.", "Какао походить переважно з Кот-д'Івуару та Гани. Пальмова олія — переважно з Індонезії та Малайзії. Подивись на карті, яка відстань до Юї.", "Kakao pochodzi głównie z Wybrzeża Kości Słoniowej i Ghany. Olej palmowy pochodzi głównie z Indonezji i Malezji. Spójrz na mapie, jak daleko jest do Huy.", "El cacao viene sobre todo de Costa de Marfil y Ghana. El aceite de palma viene sobre todo de Indonesia y Malasia. En el mapa, mira la distancia hasta Huy.")
          ], docs: [DOC.monde, DOC.eudr] } },
        { type: "activite", activite: "gfo-act-produits" },
        { type: "minitest", test: "test-gfo-produits" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Le chocolat est fait avec du cacao. La pâte à tartiner contient souvent du cacao et de l'huile de palme.", "Шоколад роблять із какао. Шоколадна паста часто містить какао й пальмову олію.", "Czekoladę robi się z kakao. Krem czekoladowy często zawiera kakao i olej palmowy.", "El chocolate se hace con cacao. La crema de cacao suele contener cacao y aceite de palma."),
          L("Ces matières premières viennent de pays tropicaux très loin de Huy.", "Ця сировина походить із тропічних країн, дуже далеких від Юї.", "Te surowce pochodzą z krajów tropikalnych, bardzo odległych od Huy.", "Estas materias primas vienen de países tropicales muy lejos de Huy."),
          L("Pour les produire, on a parfois coupé des forêts. L'Europe veut que les entreprises le vérifient.", "Щоб їх виробляти, іноді вирубували ліси. Європа хоче, щоб підприємства це перевіряли.", "Aby je produkować, czasem wycinano lasy. Europa chce, żeby firmy to sprawdzały.", "Para producirlas, a veces se han talado bosques. Europa quiere que las empresas lo comprueben.")
        ] } }
      ] },

    { id: "gfo-recule",
      titre: L("Où et pourquoi la forêt recule-t-elle ?", "Де й чому ліс відступає?", "Gdzie i dlaczego las się cofa?", "¿Dónde y por qué retrocede el bosque?"),
      objectif: L("Je lis un graphique et je dis pourquoi des forêts disparaissent.", "Я читаю графік і кажу, чому зникають ліси.", "Odczytuję wykres i mówię, dlaczego znikają lasy.", "Leo un gráfico y digo por qué desaparecen los bosques."),
      criteres: [
        crit("gfo-graphique", "Je lis un graphique et je donne une valeur.", "Я читаю графік і називаю значення.", "Odczytuję wykres i podaję wartość.", "Leo un gráfico y doy un valor."),
        crit("gfo-cause", "Je dis pourquoi des forêts disparaissent.", "Я кажу, чому зникають ліси.", "Mówię, dlaczego znikają lasy.", "Digo por qué desaparecen los bosques.")
      ],
      etapes: [
        { type: "ressource", titre: L("Les chiffres", "Цифри", "Liczby", "Las cifras"),
          contenu: { textes: [
            L("En 2025, le monde a perdu 4,3 millions d'hectares de forêts tropicales très anciennes. C'est moins qu'en 2024, une année record, mais c'est encore beaucoup. (Source : Global Forest Watch, avril 2026.)", "У 2025 році світ втратив 4,3 мільйона гектарів дуже давніх тропічних лісів. Це менше, ніж у рекордному 2024 році, але все одно багато. (Джерело: Global Forest Watch, квітень 2026.)", "W 2025 roku świat stracił 4,3 miliona hektarów bardzo dawnych lasów tropikalnych. To mniej niż w rekordowym 2024, ale nadal dużo. (Źródło: Global Forest Watch, kwiecień 2026.)", "En 2025, el mundo perdió 4,3 millones de hectáreas de bosques tropicales muy antiguos. Es menos que en 2024, un año récord, pero sigue siendo mucho. (Fuente: Global Forest Watch, abril de 2026.)"),
            L("En Côte d'Ivoire, premier producteur de cacao, la forêt couvrait environ 16 millions d'hectares en 1960. L'inventaire national de 2021 en comptait environ 3 millions. (Source : gouvernement de Côte d'Ivoire.)", "У Кот-д'Івуарі, найбільшому виробнику какао, ліс займав близько 16 мільйонів гектарів у 1960 році. Національна інвентаризація 2021 року нарахувала приблизно 3 мільйони. (Джерело: уряд Кот-д'Івуару.)", "W Wybrzeżu Kości Słoniowej, największym producencie kakao, las zajmował około 16 milionów hektarów w 1960 roku. Krajowa inwentaryzacja z 2021 roku naliczyła około 3 milionów. (Źródło: rząd Wybrzeża Kości Słoniowej.)", "En Costa de Marfil, primer productor de cacao, el bosque cubría unos 16 millones de hectáreas en 1960. El inventario nacional de 2021 contaba unos 3 millones. (Fuente: gobierno de Costa de Marfil.)"),
            L("Les causes sont nombreuses : les champs et les plantations, l'élevage, les incendies, les mines, le bois de chauffe.", "Причин багато: поля й плантації, тваринництво, пожежі, шахти, дрова для опалення.", "Przyczyn jest wiele: pola i plantacje, hodowla, pożary, kopalnie, drewno opałowe.", "Las causas son muchas: los campos y las plantaciones, la ganadería, los incendios, las minas, la leña.")
          ], docs: [DOC.ci, DOC.perte] } },
        { type: "activite", activite: "gfo-act-recule" },
        { type: "minitest", test: "test-gfo-recule" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Les forêts tropicales reculent surtout à cause de l'agriculture, mais aussi des incendies et des mines.", "Тропічні ліси відступають переважно через сільське господарство, але також через пожежі й шахти.", "Lasy tropikalne cofają się głównie przez rolnictwo, ale także przez pożary i kopalnie.", "Los bosques tropicales retroceden sobre todo por la agricultura, pero también por los incendios y las minas."),
          L("En Côte d'Ivoire, il reste plus de 5 fois moins de forêt qu'en 1960.", "У Кот-д'Івуарі лісу залишилося більш ніж у 5 разів менше, ніж у 1960 році.", "W Wybrzeżu Kości Słoniowej zostało ponad 5 razy mniej lasu niż w 1960 roku.", "En Costa de Marfil queda más de 5 veces menos bosque que en 1960."),
          L("Dans le monde, la perte est plus faible en 2025 qu'en 2024, mais elle reste élevée.", "У світі втрати у 2025 році менші, ніж у 2024, але залишаються високими.", "Na świecie strata w 2025 jest mniejsza niż w 2024, ale nadal wysoka.", "En el mundo, la pérdida es menor en 2025 que en 2024, pero sigue siendo alta.")
        ] } }
      ] },

    { id: "gfo-wallonie",
      titre: L("Et chez nous, la forêt recule-t-elle ?", "А в нас ліс відступає?", "A u nas, czy las się cofa?", "¿Y aquí, retrocede el bosque?"),
      objectif: L("Je compare la forêt de Wallonie avec celle des pays tropicaux.", "Я порівнюю ліс Валлонії з лісами тропічних країн.", "Porównuję las w Walonii z lasami krajów tropikalnych.", "Comparo el bosque de Valonia con el de los países tropicales."),
      criteres: [
        crit("gfo-comparer", "Je compare deux situations.", "Я порівнюю дві ситуації.", "Porównuję dwie sytuacje.", "Comparo dos situaciones."),
        crit("gfo-explique", "J'explique ce qui est différent et pourquoi.", "Я пояснюю, що відрізняється і чому.", "Wyjaśniam, co jest inne i dlaczego.", "Explico qué es distinto y por qué.")
      ],
      etapes: [
        { type: "ressource", titre: L("La forêt wallonne", "Ліс Валлонії", "Las walońki", "El bosque valón"),
          contenu: { textes: [
            L("Surprise : en Wallonie, la forêt n'a pas reculé. Sa surface a presque doublé en 150 ans : environ 300 000 hectares en 1866, plus de 550 000 aujourd'hui. (Source : Union des villes et communes de Wallonie.)", "Несподіванка: у Валлонії ліс не відступив. Його площа майже подвоїлася за 150 років: близько 300 000 гектарів у 1866 році, понад 550 000 сьогодні. (Джерело: Союз міст і громад Валлонії.)", "Niespodzianka: w Walonii las się nie cofnął. Jego powierzchnia prawie się podwoiła w 150 lat: około 300 000 hektarów w 1866 roku, ponad 550 000 dziś. (Źródło: Związek Miast i Gmin Walonii.)", "Sorpresa: en Valonia, el bosque no ha retrocedido. Su superficie casi se ha duplicado en 150 años: unas 300 000 hectáreas en 1866, más de 550 000 hoy. (Fuente: Unión de Ciudades y Municipios de Valonia.)"),
            L("Mais cette forêt est fragile. Les épicéas (des sapins) souffrent des sécheresses et d'un petit insecte, le scolyte. Entre 1980 et 2010, leur surface a diminué de 30 %. (Source : Silva Belgica, 2022.)", "Але цей ліс вразливий. Ялини страждають від посух і від маленької комахи — короїда. Між 1980 і 2010 роками їхня площа зменшилася на 30 %. (Джерело: Silva Belgica, 2022.)", "Ale ten las jest kruchy. Świerki cierpią z powodu susz i małego owada, kornika. Między 1980 a 2010 rokiem ich powierzchnia zmalała o 30 %. (Źródło: Silva Belgica, 2022.)", "Pero este bosque es frágil. Las piceas (un tipo de abeto) sufren por las sequías y por un pequeño insecto, el escolítido. Entre 1980 y 2010, su superficie disminuyó un 30 %. (Fuente: Silva Belgica, 2022.)"),
            L("À la fin de l'été 2026, des gestionnaires de forêts ont signalé de nouvelles attaques de scolytes sur des épicéas encore verts. (Source : Union des villes et communes de Wallonie, 2026.)", "Наприкінці літа 2026 року керівники лісових господарств повідомили про нові напади короїдів на ще зелені ялини. (Джерело: Союз міст і громад Валлонії, 2026.)", "Pod koniec lata 2026 zarządcy lasów zgłosili nowe ataki kornika na jeszcze zielone świerki. (Źródło: Związek Miast i Gmin Walonii, 2026.)", "A finales del verano de 2026, los gestores forestales señalaron nuevos ataques de escolítidos en piceas todavía verdes. (Fuente: Unión de Ciudades y Municipios de Valonia, 2026.)")
          ], docs: [DOC.wal, DOC.ci] } },
        { type: "activite", activite: "gfo-act-wallonie" },
        { type: "minitest", test: "test-gfo-wallonie" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("En Wallonie, il y a plus de forêt qu'en 1866, mais les épicéas souffrent.", "У Валлонії лісу більше, ніж у 1866 році, але ялини страждають.", "W Walonii jest więcej lasu niż w 1866 roku, ale świerki cierpią.", "En Valonia hay más bosque que en 1866, pero las piceas sufren."),
          L("En Côte d'Ivoire, la forêt a fortement reculé.", "У Кот-д'Івуарі ліс сильно відступив.", "W Wybrzeżu Kości Słoniowej las mocno się cofnął.", "En Costa de Marfil, el bosque ha retrocedido mucho."),
          L("La réponse à « la forêt recule-t-elle ? » n'est pas la même partout. Pour comparer, il faut regarder des chiffres.", "Відповідь на запитання «чи ліс відступає?» не однакова скрізь. Щоб порівнювати, треба дивитися на цифри.", "Odpowiedź na pytanie „czy las się cofa?” nie jest wszędzie taka sama. Żeby porównywać, trzeba patrzeć na liczby.", "La respuesta a «¿retrocede el bosque?» no es la misma en todas partes. Para comparar hay que mirar las cifras.")
        ] } }
      ] }
  );

  const MONDE_IMG = IMG(MONDE, "Réalisé par T.Marlair. Fonds de carte : Natural Earth.", "Виконав T.Marlair. Основа карти: Natural Earth.", "Wykonał T.Marlair. Mapa podkładowa: Natural Earth.", "Hecho por T.Marlair. Mapa base: Natural Earth.");
  const PTS_M = () => [pt("be", 51.1, 23.3), pt("ci", 48.5, 49.6), pt("id", 79.5, 54.6), pt("am", 33.4, 57.3)];
  const PTS_P = () => [pt("a21", 16.7, 54.1), pt("a22", 34.4, 51.0), pt("a23", 52.2, 54.5), pt("a24", 70.0, 28.1), pt("a25", 87.8, 49.2)];
  const CI_IMG = IMG(CIG, "Réalisé par T.Marlair. Données : gouvernement de Côte d'Ivoire.", "Виконав T.Marlair. Дані: уряд Кот-д'Івуару.", "Wykonał T.Marlair. Dane: rząd Wybrzeża Kości Słoniowej.", "Hecho por T.Marlair. Datos: gobierno de Costa de Marfil.");
  const WAL_IMG = IMG(WALG, "Réalisé par T.Marlair. Données : UVCW ; Silva Belgica.", "Виконав T.Marlair. Дані: UVCW; Silva Belgica.", "Wykonał T.Marlair. Dane: UVCW; Silva Belgica.", "Hecho por T.Marlair. Datos: UVCW; Silva Belgica.");
  const BRAVO = L("Bravo !", "Молодець!", "Brawo!", "¡Bien!");

  D.activites.push(
    { id: "gfo-act-produits", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je suis le chemin du chocolat", "Я слідкую за шляхом шоколаду", "Śledzę drogę czekolady", "Sigo el camino del chocolate"),
      objectif: L("Je relie un produit à son pays d'origine.", "Я пов'язую товар із країною походження.", "Łączę produkt z krajem pochodzenia.", "Relaciono un producto con su país de origen."),
      etapes: [
        CARTE(L("TOUCHE le repère posé sur les pays d'où vient surtout le CACAO (en orange).", "ТОРКНИСЯ позначки на країнах, звідки походить переважно КАКАО (помаранчевим).", "DOTKNIJ znacznika na krajach, skąd pochodzi głównie KAKAO (na pomarańczowo).", "TOCA la marca puesta en los países de donde viene sobre todo el CACAO (en naranja)."), MONDE, PTS_M(), "ci",
          L("Oui ! La Côte d'Ivoire et le Ghana.", "Так! Кот-д'Івуар і Гана.", "Tak! Wybrzeże Kości Słoniowej i Ghana.", "¡Sí! Costa de Marfil y Ghana."),
          L("Pas encore. Regarde la couleur du cacao dans la légende.", "Ще ні. Подивись у легенді на колір какао.", "Jeszcze nie. Spójrz w legendzie na kolor kakao.", "Todavía no. Mira en la leyenda el color del cacao."),
          [L("La légende est en bas à gauche. Le cacao est orange.", "Легенда внизу ліворуч. Какао — помаранчеве.", "Legenda jest w lewym dolnym rogu. Kakao jest pomarańczowe.", "La leyenda está abajo a la izquierda. El cacao es naranja.")]),
        CARTE(L("TOUCHE le repère posé sur les pays d'où vient surtout l'HUILE DE PALME (en brun).", "ТОРКНИСЯ позначки на країнах, звідки походить переважно ПАЛЬМОВА ОЛІЯ (коричневим).", "DOTKNIJ znacznika na krajach, skąd pochodzi głównie OLEJ PALMOWY (na brązowo).", "TOCA la marca puesta en los países de donde viene sobre todo el ACEITE DE PALMA (en marrón)."), MONDE, PTS_M(), "id",
          L("Oui ! L'Indonésie et la Malaisie.", "Так! Індонезія та Малайзія.", "Tak! Indonezja i Malezja.", "¡Sí! Indonesia y Malasia."),
          L("Pas encore. Cherche la couleur brune.", "Ще ні. Шукай коричневий колір.", "Jeszcze nie. Szukaj koloru brązowego.", "Todavía no. Busca el color marrón."),
          [L("Ces pays sont en Asie, à droite de la carte.", "Ці країни в Азії, праворуч на карті.", "Te kraje są w Azji, po prawej stronie mapy.", "Estos países están en Asia, a la derecha del mapa.")]),
        CARTE(L("TOUCHE le repère posé sur la BELGIQUE, où se trouve Huy.", "ТОРКНИСЯ позначки на БЕЛЬГІЇ, де розташована Юї.", "DOTKNIJ znacznika na BELGII, gdzie leży Huy.", "TOCA la marca puesta en BÉLGICA, donde está Huy."), MONDE, PTS_M(), "be",
          L("Oui ! La Belgique est en Europe, très loin du cacao et de l'huile de palme.", "Так! Бельгія в Європі, дуже далеко від какао й пальмової олії.", "Tak! Belgia jest w Europie, bardzo daleko od kakao i oleju palmowego.", "¡Sí! Bélgica está en Europa, muy lejos del cacao y del aceite de palma."),
          L("Pas encore. Cherche le point violet.", "Ще ні. Шукай фіолетову крапку.", "Jeszcze nie. Szukaj fioletowej kropki.", "Todavía no. Busca el punto morado."),
          [L("La Belgique est en Europe, en haut de la carte.", "Бельгія в Європі, вгорі карти.", "Belgia jest w Europie, na górze mapy.", "Bélgica está en Europa, arriba del mapa.")]),
        CLASSER(L("CLASSE chaque produit selon sa matière première.", "РОЗПОДІЛИ кожен товар за його сировиною.", "PRZYPORZĄDKUJ każdy produkt do jego surowca.", "CLASIFICA cada producto según su materia prima."),
          [bac("c", "Cacao", "Какао", "Kakao", "Cacao"), bac("p", "Huile de palme", "Пальмова олія", "Olej palmowy", "Aceite de palma"), bac("b", "Bois", "Деревина", "Drewno", "Madera")],
          [el("t", "une tablette de chocolat", "плитка шоколаду", "tabliczka czekolady", "una tableta de chocolate", "c"), el("h", "un chocolat chaud", "гарячий шоколад", "gorąca czekolada", "un chocolate caliente", "c"),
           el("m", "de la margarine", "маргарин", "margaryna", "margarina", "p"), el("bi", "des biscuits à l'huile de palme", "печиво з пальмовою олією", "ciastka z olejem palmowym", "galletas con aceite de palma", "p"),
           el("bu", "un bureau en bois", "дерев'яний стіл", "biurko z drewna", "un escritorio de madera", "b"), el("pl", "des planches", "дошки", "deski", "tablones", "b")],
          BRAVO,
          L("Pas encore. Demande-toi : de quoi est-il fait ?", "Ще ні. Запитай себе: з чого він зроблений?", "Jeszcze nie. Zapytaj siebie: z czego to jest zrobione?", "Todavía no. Pregúntate: ¿de qué está hecho?"),
          [L("Le tableau du dossier te donne des exemples.", "Таблиця в матеріалах дає приклади.", "Tabela w materiałach podaje przykłady.", "La tabla del dossier te da ejemplos.")]),
        CHOIX(L("Avec la nouvelle règle européenne, une entreprise doit prouver que…", "За новим європейським правилом підприємство має довести, що…", "Zgodnie z nową europejską zasadą firma musi udowodnić, że…", "Con la nueva regla europea, una empresa debe probar que…"),
          [opt("t", "la terre n'a pas été déboisée après le 31 décembre 2020", "землю не очищали від лісу після 31 грудня 2020 року", "ziemia nie została wylesiona po 31 grudnia 2020", "la tierra no fue deforestada después del 31 de diciembre de 2020", true), opt("p", "le produit est bon marché", "товар дешевий", "produkt jest tani", "el producto es barato"), opt("b", "le produit est fabriqué en Belgique", "товар виготовлено в Бельгії", "produkt jest wyprodukowany w Belgii", "el producto está fabricado en Bélgica")],
          L("Oui : la règle protège les forêts.", "Так: правило захищає ліси.", "Tak: zasada chroni lasy.", "Sí: la regla protege los bosques."),
          L("Pas encore. Relis la première phrase du dossier.", "Ще ні. Перечитай перше речення матеріалів.", "Jeszcze nie. Przeczytaj pierwsze zdanie akt.", "Todavía no. Vuelve a leer la primera frase del dossier."),
          [L("Cherche une date dans le texte.", "Знайди в тексті дату.", "Znajdź w tekście datę.", "Busca una fecha en el texto.")]),
        ECRIRE(L("RECHERCHE : regarde l'étiquette d'un chocolat ou d'une pâte à tartiner (à la maison ou au magasin). ÉCRIS son nom et un ingrédient qui vient d'une forêt tropicale.", "ПОШУК: подивись на етикетку шоколаду чи шоколадної пасти (вдома або в магазині). НАПИШИ її назву та інгредієнт, що походить із тропічного лісу.", "SZUKAJ: spójrz na etykietę czekolady lub kremu czekoladowego (w domu lub w sklepie). NAPISZ jego nazwę i składnik, który pochodzi z lasu tropikalnego.", "BUSCA: mira la etiqueta de un chocolate o de una crema de cacao (en casa o en la tienda). ESCRIBE su nombre y un ingrediente que viene de un bosque tropical."),
          ["Le produit s'appelle", "Il contient"], "Le produit s'appelle…",
          [L("Cherche les mots « cacao » ou « huile de palme » dans la liste des ingrédients.", "Шукай слова «какао» або «пальмова олія» у списку інгредієнтів.", "Szukaj słów „kakao” lub „olej palmowy” na liście składników.", "Busca las palabras «cacao» o «aceite de palma» en la lista de ingredientes.")]),
        AUTO("CHOISIS : est-ce que tu sais relier un produit à sa matière première ?", "ВИБЕРИ: чи вмієш ти пов'язати товар із сировиною?", "WYBIERZ: czy umiesz połączyć produkt z surowcem?", "ELIGE: ¿sabes relacionar un producto con su materia prima?")
      ] },

    { id: "gfo-act-recule", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je lis les graphiques", "Я читаю графіки", "Czytam wykresy", "Leo los gráficos"),
      objectif: L("Je lis des chiffres sur un graphique.", "Я читаю цифри на графіку.", "Odczytuję liczby na wykresie.", "Leo cifras en un gráfico."),
      etapes: [
        CARTE(L("TOUCHE le repère posé sur la barre de l'année où la perte de forêt a été la plus GRANDE.", "ТОРКНИСЯ позначки на стовпчику року, коли втрата лісу була НАЙБІЛЬШОЮ.", "DOTKNIJ znacznika na słupku roku, w którym strata lasu była NAJWIĘKSZA.", "TOCA la marca puesta en la barra del año en que la pérdida de bosque fue la MÁS GRANDE."), PERTE, PTS_P(), "a24",
          L("Oui ! 2024 : 6,7 millions d'hectares.", "Так! 2024: 6,7 мільйона гектарів.", "Tak! 2024: 6,7 miliona hektarów.", "¡Sí! 2024: 6,7 millones de hectáreas."),
          L("Pas encore. Cherche la barre la plus haute.", "Ще ні. Шукай найвищий стовпчик.", "Jeszcze nie. Szukaj najwyższego słupka.", "Todavía no. Busca la barra más alta."),
          [L("Plus la barre est haute, plus la perte est grande.", "Що вищий стовпчик, то більша втрата.", "Im wyższy słupek, tym większa strata.", "Cuanto más alta la barra, mayor la pérdida.")]),
        CARTE(L("TOUCHE le repère posé sur la barre de 2025.", "ТОРКНИСЯ позначки на стовпчику 2025 року.", "DOTKNIJ znacznika na słupku 2025.", "TOCA la marca puesta en la barra de 2025."), PERTE, PTS_P(), "a25",
          L("Oui ! 4,3 millions d'hectares en 2025.", "Так! 4,3 мільйона гектарів у 2025.", "Tak! 4,3 miliona hektarów w 2025.", "¡Sí! 4,3 millones de hectáreas en 2025."),
          L("Pas encore. Les années sont écrites sous les barres.", "Ще ні. Роки написані під стовпчиками.", "Jeszcze nie. Lata są napisane pod słupkami.", "Todavía no. Los años están escritos bajo las barras."),
          [L("2025 est la dernière barre, à droite.", "2025 — останній стовпчик, праворуч.", "2025 to ostatni słupek, po prawej.", "2025 es la última barra, a la derecha.")]),
        CHOIX(L("En Côte d'Ivoire, entre 1960 et 2021, la surface de forêt a…", "У Кот-д'Івуарі між 1960 і 2021 роками площа лісу…", "W Wybrzeżu Kości Słoniowej między 1960 a 2021 rokiem powierzchnia lasu…", "En Costa de Marfil, entre 1960 y 2021, la superficie de bosque…"),
          [opt("d", "beaucoup diminué", "сильно зменшилася", "mocno zmalała", "disminuyó mucho", true), opt("a", "beaucoup augmenté", "сильно збільшилася", "mocno wzrosła", "aumentó mucho"), opt("s", "à peu près gardé la même taille", "майже не змінилася", "prawie się nie zmieniła", "se mantuvo casi igual")],
          L("Oui : de 16 à environ 3 millions d'hectares.", "Так: від 16 до приблизно 3 мільйонів гектарів.", "Tak: z 16 do około 3 milionów hektarów.", "Sí: de 16 a unos 3 millones de hectáreas."),
          L("Pas encore. Compare la hauteur des deux barres.", "Ще ні. Порівняй висоту двох стовпчиків.", "Jeszcze nie. Porównaj wysokość dwóch słupków.", "Todavía no. Compara la altura de las dos barras."),
          [L("Quelle barre est la plus haute : 1960 ou 2021 ?", "Який стовпчик вищий: 1960 чи 2021?", "Który słupek jest wyższy: 1960 czy 2021?", "¿Qué barra es más alta: 1960 o 2021?")], CI_IMG),
        CLASSER(L("CLASSE : est-ce que cela fait reculer la forêt, ou est-ce que cela l'aide ?", "РОЗПОДІЛИ: це змушує ліс відступати чи допомагає йому?", "PRZYPORZĄDKUJ: czy to sprawia, że las się cofa, czy mu pomaga?", "CLASIFICA: ¿hace retroceder al bosque o le ayuda?"),
          [bac("r", "Fait reculer la forêt", "Змушує ліс відступати", "Cofa las", "Hace retroceder el bosque"), bac("a", "Aide la forêt", "Допомагає лісу", "Pomaga lasowi", "Ayuda al bosque")],
          [el("p", "couper la forêt pour planter du cacao", "вирубати ліс, щоб посадити какао", "wyciąć las, żeby posadzić kakao", "talar el bosque para plantar cacao", "r"), el("i", "un grand incendie", "велика пожежа", "wielki pożar", "un gran incendio", "r"), el("m", "ouvrir une mine dans la forêt", "відкрити шахту в лісі", "otworzyć kopalnię w lesie", "abrir una mina en el bosque", "r"),
           el("pl", "planter des arbres", "садити дерева", "sadzić drzewa", "plantar árboles", "a"), el("r", "protéger une réserve naturelle", "охороняти природний заповідник", "chronić rezerwat przyrody", "proteger una reserva natural", "a")],
          BRAVO,
          L("Pas encore. Il y a moins ou plus d'arbres après ?", "Ще ні. Після цього дерев менше чи більше?", "Jeszcze nie. Czy potem jest mniej, czy więcej drzew?", "Todavía no. ¿Después hay menos o más árboles?"),
          [L("Couper, brûler = moins d'arbres.", "Рубати, палити = менше дерев.", "Wycinać, palić = mniej drzew.", "Talar, quemar = menos árboles.")]),
        AUTO("CHOISIS : est-ce que tu sais lire un graphique ?", "ВИБЕРИ: чи вмієш ти читати графік?", "WYBIERZ: czy umiesz czytać wykres?", "ELIGE: ¿sabes leer un gráfico?")
      ] },

    { id: "gfo-act-wallonie", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je compare la Wallonie et les pays tropicaux", "Я порівнюю Валлонію й тропічні країни", "Porównuję Walonię i kraje tropikalne", "Comparo Valonia y los países tropicales"),
      objectif: L("Je compare deux situations.", "Я порівнюю дві ситуації.", "Porównuję dwie sytuacje.", "Comparo dos situaciones."),
      etapes: [
        CHOIX(L("En Wallonie, entre 1866 et aujourd'hui, la surface de forêt a…", "У Валлонії між 1866 роком і сьогодні площа лісу…", "W Walonii od 1866 roku do dziś powierzchnia lasu…", "En Valonia, entre 1866 y hoy, la superficie de bosque…"),
          [opt("a", "augmenté", "збільшилася", "wzrosła", "aumentó", true), opt("d", "diminué", "зменшилася", "zmalała", "disminuyó"), opt("s", "gardé la même taille", "не змінилася", "pozostała taka sama", "se mantuvo igual")],
          L("Oui : de 300 000 à plus de 550 000 hectares.", "Так: від 300 000 до понад 550 000 гектарів.", "Tak: z 300 000 do ponad 550 000 hektarów.", "Sí: de 300 000 a más de 550 000 hectáreas."),
          L("Pas encore. Regarde le premier graphique.", "Ще ні. Подивись на перший графік.", "Jeszcze nie. Spójrz na pierwszy wykres.", "Todavía no. Mira el primer gráfico."),
          [L("Compare la barre de 1866 et la barre d'aujourd'hui.", "Порівняй стовпчик 1866 року і стовпчик сьогодні.", "Porównaj słupek z 1866 i słupek z dziś.", "Compara la barra de 1866 y la de hoy.")], WAL_IMG),
        CHOIX(L("Et la surface d'épicéas wallons entre 1980 et 2010 ?", "А площа валлонських ялин між 1980 і 2010 роками?", "A powierzchnia walońskich świerków między 1980 a 2010 rokiem?", "¿Y la superficie de piceas valones entre 1980 y 2010?"),
          [opt("d", "elle a diminué", "вона зменшилася", "zmalała", "disminuyó", true), opt("a", "elle a augmenté", "вона збільшилася", "wzrosła", "aumentó"), opt("s", "elle est restée la même", "вона не змінилася", "pozostała taka sama", "se mantuvo igual")],
          L("Oui : de 200 000 à 140 000 hectares.", "Так: від 200 000 до 140 000 гектарів.", "Tak: z 200 000 do 140 000 hektarów.", "Sí: de 200 000 a 140 000 hectáreas."),
          L("Pas encore. Regarde le deuxième graphique.", "Ще ні. Подивись на другий графік.", "Jeszcze nie. Spójrz na drugi wykres.", "Todavía no. Mira el segundo gráfico."),
          [L("Le deuxième graphique est à droite.", "Другий графік праворуч.", "Drugi wykres jest po prawej.", "El segundo gráfico está a la derecha.")], WAL_IMG),
        CLASSER(L("CLASSE : est-ce que cela se passe en Côte d'Ivoire ou en Wallonie ?", "РОЗПОДІЛИ: це відбувається в Кот-д'Івуарі чи у Валлонії?", "PRZYPORZĄDKUJ: czy to dzieje się w Wybrzeżu Kości Słoniowej, czy w Walonii?", "CLASIFICA: ¿esto pasa en Costa de Marfil o en Valonia?"),
          [bac("c", "Côte d'Ivoire", "Кот-д'Івуар", "Wybrzeże Kości Słoniowej", "Costa de Marfil"), bac("w", "Wallonie", "Валлонія", "Walonia", "Valonia")],
          [el("a", "la forêt a beaucoup diminué depuis 1960", "ліс сильно зменшився з 1960 року", "las mocno zmalał od 1960 roku", "el bosque ha disminuido mucho desde 1960", "c"), el("b", "la forêt est plus grande qu'en 1866", "ліс більший, ніж у 1866 році", "las jest większy niż w 1866 roku", "el bosque es más grande que en 1866", "w"),
           el("e", "les épicéas souffrent du scolyte", "ялини страждають від короїда", "świerki cierpią z powodu kornika", "las piceas sufren por el escolítido", "w"), el("p", "des champs et des plantations ont pris la place de la forêt", "поля й плантації зайняли місце лісу", "pola i plantacje zajęły miejsce lasu", "campos y plantaciones han ocupado el lugar del bosque", "c")],
          BRAVO,
          L("Pas encore. Relis les chiffres du dossier.", "Ще ні. Перечитай цифри в матеріалах.", "Jeszcze nie. Przeczytaj jeszcze raz liczby w aktach.", "Todavía no. Vuelve a leer las cifras del dossier."),
          [L("Les chiffres de la Côte d'Ivoire sont sur le graphique 2.", "Цифри Кот-д'Івуару — на графіку 2.", "Liczby dla Wybrzeża Kości Słoniowej są na wykresie 2.", "Las cifras de Costa de Marfil están en el gráfico 2.")]),
        ECRIRE(L("Que peut-on faire pour garder des forêts ? ÉCRIS une idée et une raison.", "Що можна зробити, щоб зберегти ліси? НАПИШИ одну ідею й одну причину.", "Co można zrobić, żeby zachować lasy? NAPISZ jeden pomysł i jeden powód.", "¿Qué se puede hacer para conservar los bosques? ESCRIBE una idea y una razón."),
          ["On peut", "parce que"], "On peut…",
          [L("Il n'y a pas une seule bonne réponse. Donne une raison.", "Тут немає єдиної правильної відповіді. Назви причину.", "Nie ma jednej dobrej odpowiedzi. Podaj powód.", "No hay una sola respuesta correcta. Da una razón.")]),
        AUTO("CHOISIS : est-ce que tu sais comparer deux situations ?", "ВИБЕРИ: чи вмієш ти порівняти дві ситуації?", "WYBIERZ: czy umiesz porównać dwie sytuacje?", "ELIGE: ¿sabes comparar dos situaciones?")
      ] }
  );

  P.tests.push(
    { id: "test-gfo-produits", titre: L("Mini-test : les produits", "Міні-тест: товари", "Mini-test: produkty", "Mini-prueba: los productos"),
      questions: [
        Q("gfo-produit", L("CHOISIS : le chocolat est fabriqué avec…", "ВИБЕРИ: шоколад роблять із…", "WYBIERZ: czekoladę robi się z…", "ELIGE: el chocolate se fabrica con…"),
          [o("du cacao", "какао", "kakao", "cacao", true), o("du bois", "деревини", "drewna", "madera"), o("du caoutchouc", "каучуку", "kauczuku", "caucho")],
          L("Le cacao vient du fruit du cacaoyer.", "Какао походить із плодів какао-дерева.", "Kakao pochodzi z owoców kakaowca.", "El cacao viene del fruto del cacaotero.")),
        Q("gfo-origine", L("CHOISIS : sur la carte, les pays en orange sont…", "ВИБЕРИ: на карті країни помаранчевого кольору — це…", "WYBIERZ: na mapie kraje na pomarańczowo to…", "ELIGE: en el mapa, los países en naranja son…"),
          [o("la Côte d'Ivoire et le Ghana", "Кот-д'Івуар і Гана", "Wybrzeże Kości Słoniowej i Ghana", "Costa de Marfil y Ghana", true), o("l'Indonésie et la Malaisie", "Індонезія та Малайзія", "Indonezja i Malezja", "Indonesia y Malasia"), o("la Belgique et la France", "Бельгія та Франція", "Belgia i Francja", "Bélgica y Francia")],
          L("L'orange montre les pays du cacao.", "Помаранчевий показує країни какао.", "Pomarańczowy pokazuje kraje kakao.", "El naranja muestra los países del cacao."), DOC.monde),
        Q("gfo-origine", L("CHOISIS : l'huile de palme vient surtout…", "ВИБЕРИ: пальмова олія походить переважно…", "WYBIERZ: olej palmowy pochodzi głównie…", "ELIGE: el aceite de palma viene sobre todo…"),
          [o("d'Indonésie et de Malaisie", "з Індонезії та Малайзії", "z Indonezji i Malezji", "de Indonesia y Malasia", true), o("de Belgique", "з Бельгії", "z Belgii", "de Bélgica"), o("d'Europe", "з Європи", "z Europy", "de Europa")],
          L("Le brun montre ces deux pays.", "Коричневий колір показує ці дві країни.", "Brązowy pokazuje te dwa kraje.", "El marrón muestra esos dos países."), DOC.monde)
      ] },
    { id: "test-gfo-recule", titre: L("Mini-test : la forêt recule", "Міні-тест: ліс відступає", "Mini-test: las się cofa", "Mini-prueba: el bosque retrocede"),
      questions: [
        Q("gfo-graphique", L("CHOISIS : en quelle année la perte de forêt a-t-elle été la plus grande ?", "ВИБЕРИ: в якому році втрата лісу була найбільшою?", "WYBIERZ: w którym roku strata lasu była największa?", "ELIGE: ¿en qué año fue mayor la pérdida de bosque?"),
          [o("2024", "2024", "2024", "2024", true), o("2022", "2022", "2022", "2022"), o("2025", "2025", "2025", "2025")],
          L("La barre de 2024 est la plus haute.", "Стовпчик 2024 найвищий.", "Słupek 2024 jest najwyższy.", "La barra de 2024 es la más alta."), Object.assign({}, DOC.perte, { n: 1 })),
        Q("gfo-graphique", L("CHOISIS : en 1960, la forêt de Côte d'Ivoire couvrait environ…", "ВИБЕРИ: у 1960 році ліс Кот-д'Івуару займав приблизно…", "WYBIERZ: w 1960 roku las w Wybrzeżu Kości Słoniowej zajmował około…", "ELIGE: en 1960, el bosque de Costa de Marfil cubría unos…"),
          [o("16 millions d'hectares", "16 мільйонів гектарів", "16 milionów hektarów", "16 millones de hectáreas", true), o("3 millions d'hectares", "3 мільйони гектарів", "3 miliony hektarów", "3 millones de hectáreas"), o("160 millions d'hectares", "160 мільйонів гектарів", "160 milionów hektarów", "160 millones de hectáreas")],
          L("La première barre monte jusqu'à 16.", "Перший стовпчик сягає 16.", "Pierwszy słupek sięga 16.", "La primera barra llega a 16."), DOC.ci),
        Q("gfo-cause", L("CHOISIS : quelle est une cause du recul des forêts tropicales ?", "ВИБЕРИ: яка причина відступу тропічних лісів?", "WYBIERZ: co jest przyczyną cofania się lasów tropikalnych?", "ELIGE: ¿cuál es una causa del retroceso de los bosques tropicales?"),
          [o("couper la forêt pour faire des plantations", "вирубка лісу для плантацій", "wycinanie lasu pod plantacje", "talar el bosque para hacer plantaciones", true), o("planter des arbres", "садіння дерев", "sadzenie drzew", "plantar árboles"), o("protéger une réserve naturelle", "охорона природного заповідника", "ochrona rezerwatu przyrody", "proteger una reserva natural")],
          L("Les plantations prennent la place de la forêt.", "Плантації займають місце лісу.", "Plantacje zajmują miejsce lasu.", "Las plantaciones ocupan el lugar del bosque."))
      ] },
    { id: "test-gfo-wallonie", titre: L("Mini-test : chez nous", "Міні-тест: у нас", "Mini-test: u nas", "Mini-prueba: aquí"),
      questions: [
        Q("gfo-comparer", L("CHOISIS : en Wallonie, la surface de forêt est aujourd'hui…", "ВИБЕРИ: у Валлонії площа лісу сьогодні…", "WYBIERZ: w Walonii powierzchnia lasu jest dziś…", "ELIGE: en Valonia, la superficie de bosque es hoy…"),
          [o("plus grande qu'en 1866", "більша, ніж у 1866 році", "większa niż w 1866 roku", "mayor que en 1866", true), o("plus petite qu'en 1866", "менша, ніж у 1866 році", "mniejsza niż w 1866 roku", "menor que en 1866"), o("la même qu'en 1866", "така сама, як у 1866 році", "taka sama jak w 1866 roku", "igual que en 1866")],
          L("300 000 hectares, puis plus de 550 000.", "300 000 гектарів, потім понад 550 000.", "300 000 hektarów, potem ponad 550 000.", "300 000 hectáreas, luego más de 550 000."), DOC.wal),
        Q("gfo-explique", L("CHOISIS : quel petit animal abîme les épicéas wallons ?", "ВИБЕРИ: яка маленька тварина шкодить валлонським ялинам?", "WYBIERZ: jakie małe zwierzę niszczy walońskie świerki?", "ELIGE: ¿qué pequeño animal daña las piceas valonas?"),
          [o("le scolyte, un insecte", "короїд, комаха", "kornik, owad", "el escolítido, un insecto", true), o("le castor", "бобер", "bóbr", "el castor"), o("le loup", "вовк", "wilk", "el lobo")],
          L("Le scolyte attaque surtout les épicéas affaiblis par la sécheresse.", "Короїд нападає переважно на ялини, ослаблені посухою.", "Kornik atakuje głównie świerki osłabione suszą.", "El escolítido ataca sobre todo a las piceas debilitadas por la sequía."))
      ] },
    { id: "bilan-geo-foret", titre: L("Test de fin : la forêt recule", "Підсумковий тест: ліс відступає", "Test końcowy: las się cofa", "Prueba final: el bosque retrocede"),
      questions: [
        Q("gfo-produit", L("CHOISIS : une pâte à tartiner contient souvent…", "ВИБЕРИ: шоколадна паста часто містить…", "WYBIERZ: krem czekoladowy często zawiera…", "ELIGE: una crema de cacao suele contener…"),
          [o("du cacao et de l'huile de palme", "какао й пальмову олію", "kakao i olej palmowy", "cacao y aceite de palma", true), o("du bois et du caoutchouc", "деревину й каучук", "drewno i kauczuk", "madera y caucho"), o("du café et du soja", "каву й сою", "kawę i soję", "café y soja")],
          L("Ces deux matières premières sont dans le tableau.", "Ці дві сировини є в таблиці.", "Te dwa surowce są w tabeli.", "Estas dos materias primas están en la tabla."), Object.assign({}, DOC.eudr, { n: 1 })),
        Q("gfo-origine", L("CHOISIS : d'après la carte, le cacao vient surtout…", "ВИБЕРИ: за картою, какао походить переважно…", "WYBIERZ: według mapy kakao pochodzi głównie…", "ELIGE: según el mapa, el cacao viene sobre todo…"),
          [o("d'Afrique de l'Ouest", "із Західної Африки", "z Afryki Zachodniej", "de África occidental", true), o("d'Europe", "з Європи", "z Europy", "de Europa"), o("d'Amérique du Nord", "з Північної Америки", "z Ameryki Północnej", "de América del Norte")],
          L("La Côte d'Ivoire et le Ghana sont en Afrique de l'Ouest.", "Кот-д'Івуар і Гана — у Західній Африці.", "Wybrzeże Kości Słoniowej i Ghana leżą w Afryce Zachodniej.", "Costa de Marfil y Ghana están en África occidental."), DOC.monde),
        Q("gfo-graphique", L("CHOISIS : de 1960 à 2021, la forêt de Côte d'Ivoire est passée de…", "ВИБЕРИ: з 1960 до 2021 року ліс Кот-д'Івуару змінився з…", "WYBIERZ: od 1960 do 2021 roku las w Wybrzeżu Kości Słoniowej zmienił się z…", "ELIGE: de 1960 a 2021, el bosque de Costa de Marfil pasó de…"),
          [o("16 à environ 3 millions d'hectares", "16 до приблизно 3 мільйонів гектарів", "16 do około 3 milionów hektarów", "16 a unos 3 millones de hectáreas", true), o("3 à 16 millions d'hectares", "3 до 16 мільйонів гектарів", "3 do 16 milionów hektarów", "3 a 16 millones de hectáreas"), o("16 à 13 millions d'hectares", "16 до 13 мільйонів гектарів", "16 do 13 milionów hektarów", "16 a 13 millones de hectáreas")],
          L("Il reste plus de 5 fois moins de forêt.", "Лісу залишилося більш ніж у 5 разів менше.", "Zostało ponad 5 razy mniej lasu.", "Queda más de 5 veces menos bosque."), DOC.ci),
        Q("gfo-graphique", L("CHOISIS : en 2025, par rapport à 2024, la perte de forêts tropicales…", "ВИБЕРИ: у 2025 році порівняно з 2024 втрата тропічних лісів…", "WYBIERZ: w 2025 roku w porównaniu z 2024 strata lasów tropikalnych…", "ELIGE: en 2025, respecto a 2024, la pérdida de bosques tropicales…"),
          [o("a diminué, mais reste élevée", "зменшилася, але залишається високою", "zmalała, ale nadal jest wysoka", "disminuyó, pero sigue siendo alta", true), o("a augmenté", "збільшилася", "wzrosła", "aumentó"), o("est devenue nulle", "стала нульовою", "spadła do zera", "ha sido nula")],
          L("De 6,7 à 4,3 millions d'hectares.", "Від 6,7 до 4,3 мільйона гектарів.", "Z 6,7 do 4,3 miliona hektarów.", "De 6,7 a 4,3 millones de hectáreas."), Object.assign({}, DOC.perte, { n: 2 })),
        Q("gfo-comparer", L("CHOISIS : en Wallonie, depuis 1866, la forêt…", "ВИБЕРИ: у Валлонії з 1866 року ліс…", "WYBIERZ: w Walonii od 1866 roku las…", "ELIGE: en Valonia, desde 1866, el bosque…"),
          [o("a presque doublé", "майже подвоївся", "prawie się podwoił", "casi se ha duplicado", true), o("a disparu à moitié", "зник наполовину", "zniknął w połowie", "ha desaparecido a la mitad"), o("n'a pas changé", "не змінився", "nie zmienił się", "no ha cambiado")],
          L("De 300 000 à plus de 550 000 hectares.", "Від 300 000 до понад 550 000 гектарів.", "Z 300 000 do ponad 550 000 hektarów.", "De 300 000 a más de 550 000 hectáreas."), Object.assign({}, DOC.wal, { n: 3 })),
        Q("gfo-cause", L("CHOISIS : à partir du 30 décembre 2026, l'Europe demande à de nombreuses entreprises de prouver que…", "ВИБЕРИ: з 30 грудня 2026 року Європа вимагає від багатьох підприємств довести, що…", "WYBIERZ: od 30 grudnia 2026 Europa wymaga od wielu firm udowodnienia, że…", "ELIGE: a partir del 30 de diciembre de 2026, Europa pide a muchas empresas que prueben que…"),
          [o("la terre n'a pas été déboisée après 2020", "землю не очищали від лісу після 2020 року", "ziemia nie została wylesiona po 2020", "la tierra no fue deforestada después de 2020", true), o("leurs produits sont belges", "їхні товари бельгійські", "ich produkty są belgijskie", "sus productos son belgas"), o("leurs produits sont tous bio", "всі їхні товари органічні", "wszystkie ich produkty są bio", "todos sus productos son ecológicos")],
          L("C'est la règle contre la déforestation.", "Це правило проти вирубки лісів.", "To zasada przeciw wylesianiu.", "Es la regla contra la deforestación."))
      ] }
  );
})();
