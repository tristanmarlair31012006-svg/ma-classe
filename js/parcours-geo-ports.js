/* Géographie, module 8 : ports, fleuves et mer (3 séquences + test de fin).
   Référentiel FHGES, géographie S2 : espaces de production et d'échanges, lire une carte, comparer, justifier avec des chiffres.
   Point de départ : le port d'Anvers-Bruges au 1er semestre 2026 (−2,4 %, grève de mars). rn = null tant que pas relu. */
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

  const POR = "img/geo/carte-ports-belgique.svg", EUR = "img/geo/graphique-ports-europe.svg", COM = "img/geo/graphique-ports-composition.svg";

  /* Vérifié le 7 décembre 2026.
     Anvers-Bruges : 133,9 Mt au 1er semestre 2026, −2,4 % ; grève de quatre jours dans la filière maritime en mars (fiche chiffres Port of Antwerp-Bruges, 16/07/2026). Composition : conteneurs 74,2 Mt, vrac liquide 37,5, rouliers 11, vrac sec 6,9, marchandises diverses 4,2 (infographie du port).
     Rotterdam 212 Mt (+0,4 %), Hambourg 56,1 Mt (−3,1 %) : trans.info, 2026.
     Port autonome de Liège : 16 461 015 t en 2025 contre 16 472 816 en 2024 ; voie d'eau 12,5 Mt (76 %) ; l'ensemble « stable, contrairement à Anvers (−4 %) ou Rotterdam (−2 %) » : propos du port, DH 09/04/2026. 33 zones portuaires, 382 ha, 27 km de quais (RTBF, 17/04/2025 ; portdeliege.be).
     Réseau wallon : près de 31 Mt en 2025 sur 450 km navigables ; environ 750 000 t non comptées après la cyberattaque d'avril 2025 (SPW Mobilité et Infrastructures, wallonie.be).
     Carte : fonds Natural Earth (domaine public) ; cours d'eau OpenStreetMap (ODbL). rn = null tant que pas relu. */
  const DOC = {
    ports: { n: 1, src: POR,
      legende: L("Carte de la Belgique : les ports maritimes (carrés bleus), le port de Liège (rond orange), Huy (rond violet), la Meuse, l'Escaut et le canal Albert.", "Карта Бельгії: морські порти (сині квадрати), порт Льєжа (помаранчеве коло), Юї (фіолетове коло), Маас, Шельда й канал Альберта.", "Mapa Belgii: porty morskie (niebieskie kwadraty), port w Liège (pomarańczowe kółko), Huy (fioletowe kółko), Moza, Skalda i kanał Alberta.", "Mapa de Bélgica: los puertos marítimos (cuadrados azules), el puerto de Lieja (círculo naranja), Huy (círculo morado), el Mosa, el Escalda y el canal Alberto."),
      credit: "Réalisé par T.Marlair. Fonds : Natural Earth (domaine public). Cours d'eau : © contributeurs OpenStreetMap, licence ODbL" },
    europe: { n: 1, src: EUR,
      legende: L("Graphique : marchandises traitées par Rotterdam, Anvers-Bruges et Hambourg au 1er semestre 2026, avec l'évolution sur un an.", "Графік: вантажі, оброблені Роттердамом, Антверпеном-Брюгге та Гамбургом у 1-му півріччі 2026 року, зі змінами за рік.", "Wykres: towary przeładowane w Rotterdamie, Antwerpii-Brugii i Hamburgu w I półroczu 2026 roku, ze zmianą w skali roku.", "Gráfico: mercancías manejadas por Róterdam, Amberes-Brujas y Hamburgo en el primer semestre de 2026, con la evolución en un año."),
      credit: "Réalisé par T.Marlair. Sources : Port of Antwerp-Bruges (16 juillet 2026) ; trans.info" },
    compo: { n: 1, src: COM,
      legende: L("Graphique : ce que transportent le port d'Anvers-Bruges (6 mois de 2026) et le Port autonome de Liège (année 2025).", "Графік: що перевозять порт Антверпен-Брюгге (6 місяців 2026) і Port autonome de Liège (2025 рік).", "Wykres: co przewożą port Antwerpia-Brugia (6 miesięcy 2026) i Port autonome de Liège (rok 2025).", "Gráfico: qué transportan el puerto de Amberes-Brujas (6 meses de 2026) y el Port autonome de Liège (año 2025)."),
      credit: "Réalisé par T.Marlair. Sources : Port of Antwerp-Bruges ; Port autonome de Liège (DH, 9 avril 2026)" }
  };

  /* ---------- Chapitre (après le module 7) ---------- */
  const chapitre = { id: "geo-ports", discipline: "geo", verrou: { test: "bilan-pr-geo", min: 0.5 },
    titre: L("8. Ports, fleuves et mer", "8. Порти, річки й море", "8. Porty, rzeki i morze", "8. Puertos, ríos y mar"),
    dejaVu: [L("Tu as suivi un colis par avion. Ici, tu suis les grosses marchandises, qui arrivent surtout par bateau.", "Ти стежив за посилкою, що летить літаком. Тут ти стежиш за великими вантажами, які надходять переважно кораблями.", "Śledziłeś paczkę w samolocie. Tu śledzisz duże towary, które przypływają głównie statkami.", "Has seguido un paquete en avión. Aquí sigues las mercancías grandes, que llegan sobre todo en barco.")],
    sequences: ["g8-carte", "g8-chiffres", "g8-liege"], bilan: "bilan-geo-ports" };
  P.chapitres.splice(P.chapitres.findIndex(c => c.id === "geo-colis") + 1, 0, chapitre);

  P.sequences.push(
    { id: "g8-carte",
      titre: L("Où sont les ports de Belgique ?", "Де розташовані порти Бельгії?", "Gdzie są porty Belgii?", "¿Dónde están los puertos de Bélgica?"),
      objectif: L("Je situe les ports et les cours d'eau sur une carte.", "Я визначаю на карті порти й водні шляхи.", "Lokalizuję na mapie porty i cieki wodne.", "Sitúo en el mapa los puertos y los cursos de agua."),
      criteres: [
        crit("g8a-situer", "Je situe un port et un cours d'eau sur une carte.", "Я визначаю на карті порт і водний шлях.", "Lokalizuję na mapie port i ciek wodny.", "Sitúo en el mapa un puerto y un curso de agua."),
        crit("g8a-decrire", "Je décris un trajet avec des repères.", "Я описую маршрут за орієнтирами.", "Opisuję trasę za pomocą punktów orientacyjnych.", "Describo un recorrido con puntos de referencia.")
      ],
      etapes: [
        { type: "ressource", titre: L("Des ports au bord de la mer et des fleuves", "Порти біля моря й на річках", "Porty nad morzem i nad rzekami", "Puertos junto al mar y a los ríos"),
          contenu: { textes: [
            L("Au premier semestre 2026, le port d'Anvers-Bruges a traité moins de marchandises qu'un an avant : 133,9 millions de tonnes, soit 2,4 % de moins. Une grève de quatre jours dans le secteur maritime, en mars, a joué. (Source : Port of Antwerp-Bruges, 16 juillet 2026.)", "У першому півріччі 2026 року порт Антверпен-Брюгге оброблив менше вантажів, ніж роком раніше: 133,9 мільйона тонн, на 2,4 % менше. Свою роль відіграв чотириденний страйк у морському секторі в березні. (Джерело: Port of Antwerp-Bruges, 16 липня 2026.)", "W pierwszym półroczu 2026 roku port Antwerpia-Brugia przeładował mniej towarów niż rok wcześniej: 133,9 miliona ton, czyli o 2,4 % mniej. Swoje zrobił czterodniowy strajk w sektorze morskim w marcu. (Źródło: Port of Antwerp-Bruges, 16 lipca 2026.)", "En el primer semestre de 2026, el puerto de Amberes-Brujas manejó menos mercancías que un año antes: 133,9 millones de toneladas, un 2,4 % menos. Influyó una huelga de cuatro días en el sector marítimo, en marzo. (Fuente: Port of Antwerp-Bruges, 16 de julio de 2026.)"),
            L("Sur la carte, les carrés bleus sont des ports maritimes : Zeebrugge, Anvers et Gand. Les bateaux de mer y arrivent depuis la mer du Nord.", "На карті сині квадрати — морські порти: Зебрюгге, Антверпен і Гент. Морські кораблі приходять туди з Північного моря.", "Na mapie niebieskie kwadraty to porty morskie: Zeebrugge, Antwerpia i Gandawa. Statki morskie przypływają tam z Morza Północnego.", "En el mapa, los cuadrados azules son puertos marítimos: Zeebrugge, Amberes y Gante. Los barcos de mar llegan allí desde el mar del Norte."),
            L("Liège est un port sur un fleuve, la Meuse, et près du canal Albert. Le Port autonome de Liège compte 33 zones portuaires, 382 hectares et 27 km de quais. (Source : RTBF, 17 avril 2025.)", "Льєж — порт на річці Маас (Meuse) біля каналу Альберта. Port autonome de Liège має 33 портові зони, 382 гектари й 27 км причалів. (Джерело: RTBF, 17 квітня 2025.)", "Liège to port na rzece Moza (Meuse), blisko kanału Alberta. Port autonome de Liège ma 33 strefy portowe, 382 hektary i 27 km nabrzeży. (Źródło: RTBF, 17 kwietnia 2025.)", "Lieja es un puerto en un río, el Mosa (Meuse), cerca del canal Alberto. El Port autonome de Liège tiene 33 zonas portuarias, 382 hectáreas y 27 km de muelles. (Fuente: RTBF, 17 de abril de 2025.)"),
            L("Huy est aussi sur la Meuse, à une trentaine de kilomètres en amont de Liège. Un bateau d'Anvers vers Liège suit le canal Albert.", "Юї теж стоїть на Маасі, приблизно за тридцять кілометрів вище за течією від Льєжа. Корабель з Антверпена до Льєжа йде каналом Альберта.", "Huy też leży nad Mozą, około trzydziestu kilometrów w górę rzeki od Liège. Statek z Antwerpii do Liège płynie kanałem Alberta.", "Huy también está en el Mosa, a unos treinta kilómetros río arriba de Lieja. Un barco de Amberes a Lieja sigue el canal Alberto.")
          ], docs: [DOC.ports] } },
        { type: "activite", activite: "g8-act-carte" },
        { type: "minitest", test: "test-g8-carte" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Les ports maritimes de Belgique sont au nord-ouest : Zeebrugge, Anvers, Gand.", "Морські порти Бельгії — на північному заході: Зебрюгге, Антверпен, Гент.", "Porty morskie Belgii są na północnym zachodzie: Zeebrugge, Antwerpia, Gandawa.", "Los puertos marítimos de Bélgica están en el noroeste: Zeebrugge, Amberes, Gante."),
          L("Liège et Huy sont sur la Meuse. Le port de Liège est un port fluvial.", "Льєж і Юї стоять на Маасі. Порт Льєжа — річковий порт.", "Liège i Huy leżą nad Mozą. Port w Liège to port rzeczny.", "Lieja y Huy están en el Mosa. El puerto de Lieja es un puerto fluvial."),
          L("Pour décrire un trajet, je donne des repères : villes, fleuves, canaux.", "Щоб описати маршрут, я називаю орієнтири: міста, річки, канали.", "Żeby opisać trasę, podaję punkty orientacyjne: miasta, rzeki, kanały.", "Para describir un recorrido, doy puntos de referencia: ciudades, ríos, canales.")
        ] } }
      ] },

    { id: "g8-chiffres",
      titre: L("Quel port traite le plus de marchandises ?", "Який порт обробляє найбільше вантажів?", "Który port przeładowuje najwięcej towarów?", "¿Qué puerto maneja más mercancías?"),
      objectif: L("Je lis un graphique, je compare des ports et j'explique une baisse.", "Я читаю графік, порівнюю порти й пояснюю зменшення.", "Czytam wykres, porównuję porty i wyjaśniam spadek.", "Leo un gráfico, comparo puertos y explico una bajada."),
      criteres: [
        crit("g8c-lire", "Je lis un graphique et je compare des ports.", "Я читаю графік і порівнюю порти.", "Czytam wykres i porównuję porty.", "Leo un gráfico y comparo puertos."),
        crit("g8c-expliquer", "J'explique une évolution avec un fait.", "Я пояснюю зміну за допомогою факту.", "Wyjaśniam zmianę za pomocą faktu.", "Explico una evolución con un hecho.")
      ],
      etapes: [
        { type: "ressource", titre: L("Trois grands ports du nord de l'Europe", "Три великі порти півночі Європи", "Trzy duże porty północnej Europy", "Tres grandes puertos del norte de Europa"),
          contenu: { textes: [
            L("« Mt » veut dire « millions de tonnes ». Au premier semestre 2026, Rotterdam (Pays-Bas) a traité 212 Mt, Anvers-Bruges 133,9 Mt et Hambourg (Allemagne) 56,1 Mt. (Sources : Port of Antwerp-Bruges ; trans.info.)", "«Мт» означає «мільйони тонн». У першому півріччі 2026 року Роттердам (Нідерланди) оброблив 212 Мт, Антверпен-Брюгге 133,9 Мт, а Гамбург (Німеччина) 56,1 Мт. (Джерела: Port of Antwerp-Bruges; trans.info.)", "„Mt” znaczy „miliony ton”. W pierwszym półroczu 2026 roku Rotterdam (Holandia) przeładował 212 Mt, Antwerpia-Brugia 133,9 Mt, a Hamburg (Niemcy) 56,1 Mt. (Źródła: Port of Antwerp-Bruges; trans.info.)", "«Mt» quiere decir «millones de toneladas». En el primer semestre de 2026, Róterdam (Países Bajos) manejó 212 Mt, Amberes-Brujas 133,9 Mt y Hamburgo (Alemania) 56,1 Mt. (Fuentes: Port of Antwerp-Bruges; trans.info.)"),
            L("Sur un an, Rotterdam a un peu augmenté (+0,4 %). Anvers-Bruges (−2,4 %) et Hambourg (−3,1 %) ont baissé.", "За рік Роттердам трохи зріс (+0,4 %). Антверпен-Брюгге (−2,4 %) і Гамбург (−3,1 %) зменшили обсяги.", "W skali roku Rotterdam trochę wzrósł (+0,4 %). Antwerpia-Brugia (−2,4 %) i Hamburg (−3,1 %) spadły.", "En un año, Róterdam subió un poco (+0,4 %). Amberes-Brujas (−2,4 %) y Hamburgo (−3,1 %) bajaron."),
            L("Pour Anvers-Bruges, le port parle d'une grève de quatre jours en mars dans la filière maritime. Il dit aussi que sa part du marché des conteneurs est restée stable, à 29,2 % entre Hambourg et Le Havre au premier trimestre. C'est le port qui s'explique lui-même. (Source : Port of Antwerp-Bruges.)", "Щодо Антверпена-Брюгге, порт говорить про чотириденний страйк у березні в морській галузі. Він також каже, що його частка ринку контейнерів лишилася стабільною — 29,2 % між Гамбургом і Гавром у першому кварталі. Це порт пояснює сам себе. (Джерело: Port of Antwerp-Bruges.)", "W sprawie Antwerpii-Brugii port mówi o czterodniowym strajku w marcu w branży morskiej. Mówi też, że jego udział w rynku kontenerów pozostał stabilny, 29,2 % między Hamburgiem a Hawrem w pierwszym kwartale. To port tłumaczy się sam. (Źródło: Port of Antwerp-Bruges.)", "Sobre Amberes-Brujas, el puerto habla de una huelga de cuatro días en marzo en el sector marítimo. También dice que su cuota del mercado de contenedores se mantuvo estable, en el 29,2 % entre Hamburgo y Le Havre en el primer trimestre. Es el puerto quien se explica a sí mismo. (Fuente: Port of Antwerp-Bruges.)")
          ], docs: [DOC.europe] } },
        { type: "activite", activite: "g8-act-chiffres" },
        { type: "minitest", test: "test-g8-chiffres" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Rotterdam est le plus grand des trois ports : 212 Mt en 6 mois.", "Роттердам — найбільший із трьох портів: 212 Мт за 6 місяців.", "Rotterdam jest największy z trzech portów: 212 Mt w 6 miesięcy.", "Róterdam es el mayor de los tres puertos: 212 Mt en 6 meses."),
          L("Anvers-Bruges a baissé de 2,4 % : une grève de quatre jours en mars est une des causes données par le port.", "Антверпен-Брюгге зменшив обсяги на 2,4 %: чотириденний страйк у березні — одна з причин, названих портом.", "Antwerpia-Brugia spadła o 2,4 %: czterodniowy strajk w marcu to jedna z przyczyn podanych przez port.", "Amberes-Brujas bajó un 2,4 %: una huelga de cuatro días en marzo es una de las causas que da el puerto."),
          L("Pour expliquer un chiffre, je donne un fait et je dis qui l'affirme.", "Щоб пояснити цифру, я називаю факт і кажу, хто це стверджує.", "Żeby wyjaśnić liczbę, podaję fakt i mówię, kto to twierdzi.", "Para explicar una cifra, doy un hecho y digo quién lo afirma.")
        ] } }
      ] },

    { id: "g8-liege",
      titre: L("Et le port de Liège, que transporte-t-il ?", "А що перевозить порт Льєжа?", "A co przewozi port w Liège?", "¿Y el puerto de Lieja, qué transporta?"),
      objectif: L("Je calcule une part, je repère qui parle et je relie les ports à ma vie.", "Я обчислюю частку, визначаю, хто говорить, і пов'язую порти зі своїм життям.", "Obliczam udział, rozpoznaję, kto mówi, i łączę porty z moim życiem.", "Calculo una parte, identifico quién habla y relaciono los puertos con mi vida."),
      criteres: [
        crit("g8l-part", "Je lis une part dans un total.", "Я читаю частку від загальної кількості.", "Odczytuję udział w całości.", "Leo una parte dentro de un total."),
        crit("g8l-source", "Je repère qui parle et pour qui.", "Я визначаю, хто говорить і для кого.", "Rozpoznaję, kto mówi i dla kogo.", "Identifico quién habla y para quién.")
      ],
      etapes: [
        { type: "ressource", titre: L("Ce que transportent les ports", "Що перевозять порти", "Co przewożą porty", "Lo que transportan los puertos"),
          contenu: { textes: [
            L("À Anvers-Bruges, sur 133,9 Mt traitées en 6 mois, 74,2 Mt étaient des conteneurs, ces grandes boîtes en métal. Le reste : liquides, voitures, autres marchandises. (Source : Port of Antwerp-Bruges, 2026.)", "В Антверпені-Брюгге зі 133,9 Мт, оброблених за 6 місяців, 74,2 Мт були контейнерами — великими металевими коробками. Решта: рідини, автомобілі, інші вантажі. (Джерело: Port of Antwerp-Bruges, 2026.)", "W Antwerpii-Brugii ze 133,9 Mt przeładowanych w 6 miesięcy 74,2 Mt to kontenery, czyli wielkie metalowe pudła. Reszta: płyny, samochody, inne towary. (Źródło: Port of Antwerp-Bruges, 2026.)", "En Amberes-Brujas, de las 133,9 Mt manejadas en 6 meses, 74,2 Mt eran contenedores, esas grandes cajas de metal. El resto: líquidos, coches, otras mercancías. (Fuente: Port of Antwerp-Bruges, 2026.)"),
            L("Le Port autonome de Liège a traité 16,5 Mt en 2025, presque autant qu'en 2024. La voie d'eau en représente 12,5 Mt, soit 76 %. (Source : DH, 9 avril 2026.)", "Port autonome de Liège оброблив 16,5 Мт у 2025 році, майже стільки ж, як у 2024-му. На водний транспорт припадає 12,5 Мт, тобто 76 %. (Джерело: DH, 9 квітня 2026.)", "Port autonome de Liège przeładował 16,5 Mt w 2025 roku, prawie tyle samo co w 2024. Na transport wodny przypada 12,5 Mt, czyli 76 %. (Źródło: DH, 9 kwietnia 2026.)", "El Port autonome de Liège manejó 16,5 Mt en 2025, casi lo mismo que en 2024. La vía fluvial representa 12,5 Mt, es decir, el 76 %. (Fuente: DH, 9 de abril de 2026.)"),
            L("Le directeur du port dit que Liège a eu un trafic stable, « contrairement à Anvers (−4 %) ou Rotterdam (−2 %) ». C'est le port de Liège qui se compare aux autres : il parle de lui-même. (Source : DH, 9 avril 2026.)", "Директор порту каже, що в Льєжі вантажопотік був стабільним, «на відміну від Антверпена (−4 %) чи Роттердама (−2 %)». Це порт Льєжа порівнює себе з іншими: він говорить про себе. (Джерело: DH, 9 квітня 2026.)", "Dyrektor portu mówi, że w Liège ruch był stabilny, „w przeciwieństwie do Antwerpii (−4 %) czy Rotterdamu (−2 %)”. To port w Liège porównuje się z innymi: mówi o sobie samym. (Źródło: DH, 9 kwietnia 2026.)", "El director del puerto dice que Lieja tuvo un tráfico estable, «a diferencia de Amberes (−4 %) o Róterdam (−2 %)». Es el puerto de Lieja quien se compara con los demás: habla de sí mismo. (Fuente: DH, 9 de abril de 2026.)"),
            L("En Wallonie, près de 31 millions de tonnes ont été transportées sur les 450 km de voies d'eau pour grands bateaux en 2025. Ce chiffre est un peu trop bas : environ 750 000 tonnes n'ont pas été comptées après une cyberattaque en avril 2025. (Source : SPW Mobilité et Infrastructures.)", "У Валлонії майже 31 мільйон тонн перевезли у 2025 році по 450 км водних шляхів для великих суден. Ця цифра трохи занижена: близько 750 000 тонн не було пораховано після кібератаки в квітні 2025. (Джерело: SPW Mobilité et Infrastructures.)", "W Walonii prawie 31 milionów ton przewieziono w 2025 roku po 450 km dróg wodnych dla dużych statków. Ta liczba jest trochę za niska: około 750 000 ton nie zostało policzonych po cyberataku w kwietniu 2025. (Źródło: SPW Mobilité et Infrastructures.)", "En Valonia, casi 31 millones de toneladas se transportaron en 2025 por los 450 km de vías navegables para barcos grandes. Esta cifra es un poco baja: unas 750 000 toneladas no se contaron tras un ciberataque en abril de 2025. (Fuente: SPW Mobilité et Infrastructures.)")
          ], docs: [DOC.compo] } },
        { type: "activite", activite: "g8-act-liege" },
        { type: "minitest", test: "test-g8-liege" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("À Anvers-Bruges, plus de la moitié des marchandises sont des conteneurs.", "В Антверпені-Брюгге понад половина вантажів — контейнери.", "W Antwerpii-Brugii ponad połowa towarów to kontenery.", "En Amberes-Brujas, más de la mitad de las mercancías son contenedores."),
          L("À Liège, 76 % des marchandises du port passent par la voie d'eau.", "У Льєжі 76 % вантажів порту проходить водним шляхом.", "W Liège 76 % towarów portu idzie drogą wodną.", "En Lieja, el 76 % de las mercancías del puerto pasa por la vía fluvial."),
          L("Un port qui se compare aux autres parle de lui-même : je cherche une autre source.", "Порт, який порівнює себе з іншими, говорить про себе: я шукаю інше джерело.", "Port, który porównuje się z innymi, mówi o sobie: szukam innego źródła.", "Un puerto que se compara con los demás habla de sí mismo: busco otra fuente.")
        ] } }
      ] }
  );

  const POR_IMG = IMG(POR, "Réalisé par T.Marlair. Fonds : Natural Earth. Cours d'eau : OpenStreetMap.", "Виконав T.Marlair. Основа: Natural Earth. Водні шляхи: OpenStreetMap.", "Wykonał T.Marlair. Podkład: Natural Earth. Cieki wodne: OpenStreetMap.", "Hecho por T.Marlair. Base: Natural Earth. Cursos de agua: OpenStreetMap.");
  const EUR_IMG = IMG(EUR, "Réalisé par T.Marlair. Sources : Port of Antwerp-Bruges ; trans.info.", "Виконав T.Marlair. Джерела: Port of Antwerp-Bruges; trans.info.", "Wykonał T.Marlair. Źródła: Port of Antwerp-Bruges; trans.info.", "Hecho por T.Marlair. Fuentes: Port of Antwerp-Bruges; trans.info.");
  const COM_IMG = IMG(COM, "Réalisé par T.Marlair. Sources : Port of Antwerp-Bruges ; Port autonome de Liège.", "Виконав T.Marlair. Джерела: Port of Antwerp-Bruges; Port autonome de Liège.", "Wykonał T.Marlair. Źródła: Port of Antwerp-Bruges; Port autonome de Liège.", "Hecho por T.Marlair. Fuentes: Port of Antwerp-Bruges; Port autonome de Liège.");
  const PTS_A = () => [pt("zee", 29.0, 24.7), pt("anv", 49.2, 28.9), pt("gnd", 37.7, 35.3), pt("bxl", 48.3, 42.8), pt("lg", 68.8, 51.0)];
  const PTS_H = () => [pt("zee", 29.0, 24.7), pt("anv", 49.2, 28.9), pt("gnd", 37.7, 35.3), pt("bxl", 48.3, 42.8), pt("huy", 63.3, 55.1)];
  const BRAVO = L("Bravo !", "Молодець!", "Brawo!", "¡Bien!");
  const MICRO_AIDE = L("Si tu es bloqué, relis le texte du dossier.", "Якщо застряг, перечитай текст у матеріалах.", "Jeśli utkniesz, przeczytaj tekst w aktach.", "Si te atascas, vuelve a leer el texto del dossier.");

  D.activites.push(
    { id: "g8-act-carte", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je situe les ports et les cours d'eau", "Я визначаю порти й водні шляхи", "Lokalizuję porty i cieki wodne", "Sitúo los puertos y los cursos de agua"),
      objectif: L("Je lis la carte des ports de Belgique.", "Я читаю карту портів Бельгії.", "Czytam mapę portów Belgii.", "Leo el mapa de los puertos de Bélgica."),
      etapes: [
        CARTE(L("TOUCHE le repère posé sur ANVERS.", "ТОРКНИСЯ позначки на АНТВЕРПЕНІ.", "DOTKNIJ znacznika na ANTWERPII.", "TOCA la marca puesta en AMBERES."), POR, PTS_A(), "anv",
          L("Oui ! Anvers est au nord de la Belgique.", "Так! Антверпен на півночі Бельгії.", "Tak! Antwerpia leży na północy Belgii.", "¡Sí! Amberes está en el norte de Bélgica."),
          L("Pas encore. Cherche le nom Anvers.", "Ще ні. Шукай назву Anvers.", "Jeszcze nie. Szukaj nazwy Anvers.", "Todavía no. Busca el nombre Anvers."),
          [L("Anvers est un carré bleu, au nord de la carte.", "Anvers — синій квадрат на півночі карти.", "Anvers to niebieski kwadrat na północy mapy.", "Anvers es un cuadrado azul, al norte del mapa.")]),
        CARTE(L("TOUCHE le repère posé sur LIÈGE, port sur la Meuse (rond orange).", "ТОРКНИСЯ позначки на ЛЬЄЖІ, порт на Маасі (помаранчеве коло).", "DOTKNIJ znacznika na LIÈGE, port nad Mozą (pomarańczowe kółko).", "TOCA la marca puesta en LIEJA, puerto en el Mosa (círculo naranja)."), POR, PTS_A(), "lg",
          L("Oui ! Liège est à l'est de la Belgique, sur la Meuse.", "Так! Льєж на сході Бельгії, на Маасі.", "Tak! Liège leży na wschodzie Belgii, nad Mozą.", "¡Sí! Lieja está en el este de Bélgica, en el Mosa."),
          L("Pas encore. Cherche le rond orange.", "Ще ні. Шукай помаранчеве коло.", "Jeszcze nie. Szukaj pomarańczowego kółka.", "Todavía no. Busca el círculo naranja."),
          [MICRO_AIDE]),
        CARTE(L("TOUCHE le repère posé sur HUY (rond violet).", "ТОРКНИСЯ позначки на ЮЇ (фіолетове коло).", "DOTKNIJ znacznika na HUY (fioletowe kółko).", "TOCA la marca puesta en HUY (círculo morado)."), POR, PTS_H(), "huy",
          L("Oui ! Huy est sur la Meuse, au sud-ouest de Liège.", "Так! Юї на Маасі, на південний захід від Льєжа.", "Tak! Huy leży nad Mozą, na południowy zachód od Liège.", "¡Sí! Huy está en el Mosa, al suroeste de Lieja."),
          L("Pas encore. Huy est le rond violet, sur la ligne bleue.", "Ще ні. Юї — фіолетове коло на синій лінії.", "Jeszcze nie. Huy to fioletowe kółko na niebieskiej linii.", "Todavía no. Huy es el círculo morado, sobre la línea azul."),
          [L("Huy est entre Namur et Liège sur la Meuse.", "Юї на Маасі між Намюром і Льєжем.", "Huy leży nad Mozą między Namur a Liège.", "Huy está en el Mosa entre Namur y Lieja.")]),
        CHOIX(L("Quel fleuve passe par Huy et par Liège ?", "Яка річка протікає через Юї та Льєж?", "Jaka rzeka przepływa przez Huy i Liège?", "¿Qué río pasa por Huy y por Lieja?"),
          [opt("m", "la Meuse", "Маас (Meuse)", "Moza (Meuse)", "el Mosa (Meuse)", true), opt("e", "l'Escaut", "Шельда (Escaut)", "Skalda (Escaut)", "el Escalda (Escaut)"), opt("r", "le Rhône", "Рона", "Rodan", "el Ródano")],
          L("Oui : la Meuse traverse Huy puis Liège.", "Так: Маас тече через Юї, а потім через Льєж.", "Tak: Moza płynie przez Huy, a potem przez Liège.", "Sí: el Mosa pasa por Huy y luego por Lieja."),
          L("Pas encore. Regarde la ligne bleue qui passe par le rond violet.", "Ще ні. Подивись на синю лінію, що проходить через фіолетове коло.", "Jeszcze nie. Spójrz na niebieską linię przechodzącą przez fioletowe kółko.", "Todavía no. Mira la línea azul que pasa por el círculo morado."),
          [L("Le nom est écrit en bleu sur la carte.", "Назву написано синім на карті.", "Nazwa jest napisana na niebiesko na mapie.", "El nombre está escrito en azul en el mapa.")], POR_IMG),
        CHOIX(L("Un bateau veut aller d'Anvers à Liège. Il suit…", "Корабель хоче дістатися з Антверпена до Льєжа. Він іде…", "Statek chce płynąć z Antwerpii do Liège. Płynie…", "Un barco quiere ir de Amberes a Lieja. Sigue…"),
          [opt("c", "le canal Albert", "каналом Альберта", "kanałem Alberta", "el canal Alberto", true), opt("n", "la mer du Nord", "Північним морем", "Morzem Północnym", "el mar del Norte"), opt("l", "la Loire", "Луарою", "Loarą", "el Loira")],
          L("Oui : le canal Albert relie Anvers à Liège.", "Так: канал Альберта з'єднує Антверпен із Льєжем.", "Tak: kanał Alberta łączy Antwerpię z Liège.", "Sí: el canal Alberto une Amberes con Lieja."),
          L("Pas encore. Cherche le canal qui part d'Anvers vers l'est.", "Ще ні. Шукай канал, що йде від Антверпена на схід.", "Jeszcze nie. Szukaj kanału, który biegnie z Antwerpii na wschód.", "Todavía no. Busca el canal que sale de Amberes hacia el este."),
          [L("Son nom est écrit sur la carte, au nord-est.", "Його назву написано на карті, на північному сході.", "Jego nazwa jest napisana na mapie, na północnym wschodzie.", "Su nombre está escrito en el mapa, al noreste.")]),
        ECRIRE(L("DÉCRIS le trajet d'un bateau qui part de la mer du Nord et arrive à Liège. Donne au moins deux repères de la carte.", "ОПИШИ маршрут корабля, який вирушає з Північного моря й прибуває до Льєжа. Назви щонайменше два орієнтири з карти.", "OPISZ trasę statku, który wypływa z Morza Północnego i dociera do Liège. Podaj co najmniej dwa punkty orientacyjne z mapy.", "DESCRIBE el recorrido de un barco que sale del mar del Norte y llega a Lieja. Da al menos dos puntos de referencia del mapa."),
          ["Le bateau part de", "Il passe par", "Il arrive à"], "Le bateau part de…",
          [L("Repères possibles : Zeebrugge, Anvers, canal Albert, Meuse, Liège.", "Можливі орієнтири: Зебрюгге, Антверпен, канал Альберта, Маас, Льєж.", "Możliwe punkty: Zeebrugge, Antwerpia, kanał Alberta, Moza, Liège.", "Puntos posibles: Zeebrugge, Amberes, canal Alberto, Mosa, Lieja.")]),
        AUTO("CHOISIS : est-ce que tu sais lire la carte des ports ?", "ВИБЕРИ: чи вмієш ти читати карту портів?", "WYBIERZ: czy umiesz czytać mapę portów?", "ELIGE: ¿sabes leer el mapa de los puertos?")
      ] },

    { id: "g8-act-chiffres", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je compare les ports", "Я порівнюю порти", "Porównuję porty", "Comparo los puertos"),
      objectif: L("Je lis un graphique et je calcule une différence.", "Я читаю графік і обчислюю різницю.", "Czytam wykres i obliczam różnicę.", "Leo un gráfico y calculo una diferencia."),
      etapes: [
        CHOIX(L("Quel port a traité le plus de marchandises au premier semestre 2026 ?", "Який порт оброблив найбільше вантажів у першому півріччі 2026 року?", "Który port przeładował najwięcej towarów w pierwszym półroczu 2026 roku?", "¿Qué puerto manejó más mercancías en el primer semestre de 2026?"),
          [opt("r", "Rotterdam", "Роттердам", "Rotterdam", "Róterdam", true), opt("a", "Anvers-Bruges", "Антверпен-Брюгге", "Antwerpia-Brugia", "Amberes-Brujas"), opt("h", "Hambourg", "Гамбург", "Hamburg", "Hamburgo")],
          L("Oui : 212 Mt, la barre la plus longue.", "Так: 212 Мт, найдовша смужка.", "Tak: 212 Mt, najdłuższy słupek.", "Sí: 212 Mt, la barra más larga."),
          L("Pas encore. Cherche la barre la plus longue.", "Ще ні. Шукай найдовшу смужку.", "Jeszcze nie. Szukaj najdłuższego słupka.", "Todavía no. Busca la barra más larga."),
          [MICRO_AIDE], EUR_IMG),
        CHOIX(L("Rotterdam a traité 212 Mt et Anvers-Bruges 133,9 Mt. Rotterdam a traité environ… de plus.", "Роттердам оброблив 212 Мт, а Антверпен-Брюгге 133,9 Мт. Роттердам оброблив приблизно на… більше.", "Rotterdam przeładował 212 Mt, a Antwerpia-Brugia 133,9 Mt. Rotterdam przeładował o około… więcej.", "Róterdam manejó 212 Mt y Amberes-Brujas 133,9 Mt. Róterdam manejó unas… más."),
          [opt("a", "78 Mt", "78 Мт", "78 Mt", "78 Mt", true), opt("b", "346 Mt", "346 Мт", "346 Mt", "346 Mt"), opt("c", "18 Mt", "18 Мт", "18 Mt", "18 Mt")],
          L("Oui : 212 − 133,9 = 78,1.", "Так: 212 − 133,9 = 78,1.", "Tak: 212 − 133,9 = 78,1.", "Sí: 212 − 133,9 = 78,1."),
          L("Pas encore. Pour une différence, on fait une soustraction.", "Ще ні. Щоб знайти різницю, віднімають.", "Jeszcze nie. Żeby obliczyć różnicę, odejmujemy.", "Todavía no. Para una diferencia, se resta."),
          [L("212 − 134, c'est presque 212 − 130.", "212 − 134 — це майже 212 − 130.", "212 − 134 to prawie 212 − 130.", "212 − 134 es casi 212 − 130.")]),
        ORDRE(L("RANGE ces ports du plus petit au plus grand (marchandises traitées en 6 mois).", "РОЗТАШУЙ ці порти від найменшого до найбільшого (вантажі за 6 місяців).", "UŁÓŻ te porty od najmniejszego do największego (towary przeładowane w 6 miesięcy).", "ORDENA estos puertos del más pequeño al más grande (mercancías manejadas en 6 meses)."),
          [el("h", "Hambourg : 56,1 Mt", "Гамбург: 56,1 Мт", "Hamburg: 56,1 Mt", "Hamburgo: 56,1 Mt"), el("a", "Anvers-Bruges : 133,9 Mt", "Антверпен-Брюгге: 133,9 Мт", "Antwerpia-Brugia: 133,9 Mt", "Amberes-Brujas: 133,9 Mt"), el("r", "Rotterdam : 212 Mt", "Роттердам: 212 Мт", "Rotterdam: 212 Mt", "Róterdam: 212 Mt")],
          BRAVO,
          L("Pas encore. Le plus petit nombre commence la liste.", "Ще ні. Найменше число починає список.", "Jeszcze nie. Najmniejsza liczba zaczyna listę.", "Todavía no. El número más pequeño empieza la lista."),
          [L("Compare 56, 134 et 212.", "Порівняй 56, 134 і 212.", "Porównaj 56, 134 i 212.", "Compara 56, 134 y 212.")]),
        CLASSER(L("CLASSE chaque port : en hausse ou en baisse sur un an ?", "РОЗПОДІЛИ кожен порт: зростання чи зменшення за рік?", "PRZYPORZĄDKUJ każdy port: wzrost czy spadek w skali roku?", "CLASIFICA cada puerto: ¿subida o bajada en un año?"),
          [bac("h", "En hausse", "Зростання", "Wzrost", "Subida"), bac("b", "En baisse", "Зменшення", "Spadek", "Bajada")],
          [el("r", "Rotterdam (+0,4 %)", "Роттердам (+0,4 %)", "Rotterdam (+0,4 %)", "Róterdam (+0,4 %)", "h"), el("a", "Anvers-Bruges (−2,4 %)", "Антверпен-Брюгге (−2,4 %)", "Antwerpia-Brugia (−2,4 %)", "Amberes-Brujas (−2,4 %)", "b"), el("h2", "Hambourg (−3,1 %)", "Гамбург (−3,1 %)", "Hamburg (−3,1 %)", "Hamburgo (−3,1 %)", "b")],
          BRAVO,
          L("Pas encore. Un signe « − » veut dire une baisse.", "Ще ні. Знак «−» означає зменшення.", "Jeszcze nie. Znak „−” oznacza spadek.", "Todavía no. Un signo «−» quiere decir una bajada."),
          [L("Le graphique écrit les baisses en rouge.", "На графіку зменшення позначено червоним.", "Na wykresie spadki są na czerwono.", "El gráfico escribe las bajadas en rojo.")]),
        ECRIRE(L("EXPLIQUE pourquoi Anvers-Bruges a baissé de 2,4 %. Donne un fait du dossier et dis qui l'affirme.", "ПОЯСНИ, чому Антверпен-Брюгге зменшив обсяги на 2,4 %. Назви факт із матеріалів і скажи, хто це стверджує.", "WYJAŚNIJ, dlaczego Antwerpia-Brugia spadła o 2,4 %. Podaj fakt z akt i powiedz, kto to twierdzi.", "EXPLICA por qué Amberes-Brujas bajó un 2,4 %. Da un hecho del dossier y di quién lo afirma."),
          ["Une cause est", "C'est le port lui-même qui le dit : oui / non"], "Une cause est…",
          [L("Cherche le mot « grève » dans le dossier.", "Знайди слово «страйк» у матеріалах.", "Znajdź słowo „strajk” w aktach.", "Busca la palabra «huelga» en el dossier.")]),
        AUTO("CHOISIS : est-ce que tu sais comparer des ports avec un graphique ?", "ВИБЕРИ: чи вмієш ти порівнювати порти за графіком?", "WYBIERZ: czy umiesz porównywać porty na wykresie?", "ELIGE: ¿sabes comparar puertos con un gráfico?")
      ] },

    { id: "g8-act-liege", discipline: "geo", picto: null, motsAppris: [],
      titre: L("Je lis ce que transportent les ports", "Я читаю, що перевозять порти", "Czytam, co przewożą porty", "Leo lo que transportan los puertos"),
      objectif: L("Je lis une part et je repère qui parle.", "Я читаю частку й визначаю, хто говорить.", "Odczytuję udział i rozpoznaję, kto mówi.", "Leo una parte e identifico quién habla."),
      etapes: [
        CHOIX(L("À Anvers-Bruges, les conteneurs représentent 74,2 Mt sur 133,9 Mt. C'est…", "В Антверпені-Брюгге контейнери становлять 74,2 Мт зі 133,9 Мт. Це…", "W Antwerpii-Brugii kontenery to 74,2 Mt ze 133,9 Mt. To…", "En Amberes-Brujas, los contenedores representan 74,2 Mt de 133,9 Mt. Es…"),
          [opt("p", "plus de la moitié", "більше половини", "ponad połowa", "más de la mitad", true), opt("m", "moins de la moitié", "менше половини", "mniej niż połowa", "menos de la mitad"), opt("t", "la totalité", "усе", "całość", "la totalidad")],
          L("Oui : la moitié de 133,9, c'est environ 67. Et 74,2 est plus grand.", "Так: половина від 133,9 — приблизно 67. А 74,2 більше.", "Tak: połowa ze 133,9 to około 67. A 74,2 jest więcej.", "Sí: la mitad de 133,9 es unos 67. Y 74,2 es más."),
          L("Pas encore. Calcule la moitié de 133,9, puis compare avec 74,2.", "Ще ні. Знайди половину від 133,9, потім порівняй із 74,2.", "Jeszcze nie. Policz połowę ze 133,9, potem porównaj z 74,2.", "Todavía no. Calcula la mitad de 133,9 y compara con 74,2."),
          [L("La barre bleue foncée est très longue sur le graphique.", "Темно-синя смужка на графіку дуже довга.", "Ciemnoniebieski słupek na wykresie jest bardzo długi.", "La barra azul oscuro es muy larga en el gráfico.")], COM_IMG),
        CHOIX(L("Au Port autonome de Liège, quelle part des marchandises passe par la voie d'eau ?", "Яка частка вантажів Port autonome de Liège проходить водним шляхом?", "Jaka część towarów Port autonome de Liège idzie drogą wodną?", "En el Port autonome de Liège, ¿qué parte de las mercancías pasa por la vía fluvial?"),
          [opt("a", "76 %", "76 %", "76 %", "76 %", true), opt("b", "12,5 %", "12,5 %", "12,5 %", "12,5 %"), opt("c", "16 %", "16 %", "16 %", "16 %")],
          L("Oui : 12,5 Mt sur 16,5 Mt, soit 76 %.", "Так: 12,5 Мт із 16,5 Мт, тобто 76 %.", "Tak: 12,5 Mt z 16,5 Mt, czyli 76 %.", "Sí: 12,5 Mt de 16,5 Mt, es decir, el 76 %."),
          L("Pas encore. Le pourcentage est écrit sur la barre bleue.", "Ще ні. Відсоток написано на синій смужці.", "Jeszcze nie. Procent jest napisany na niebieskim słupku.", "Todavía no. El porcentaje está escrito en la barra azul."),
          [MICRO_AIDE]),
        CHOIX(L("Le directeur du port de Liège dit que Liège a mieux résisté qu'Anvers et Rotterdam. Cette phrase vient…", "Директор порту Льєжа каже, що Льєж витримав краще, ніж Антверпен і Роттердам. Це речення походить від…", "Dyrektor portu w Liège mówi, że Liège poradziło sobie lepiej niż Antwerpia i Rotterdam. To zdanie pochodzi od…", "El director del puerto de Lieja dice que Lieja resistió mejor que Amberes y Róterdam. Esta frase viene de…"),
          [opt("p", "du port de Liège lui-même", "самого порту Льєжа", "samego portu w Liège", "del propio puerto de Lieja", true), opt("a", "du port d'Anvers", "порту Антверпена", "portu w Antwerpii", "del puerto de Amberes"), opt("j", "d'un juge neutre", "нейтрального судді", "neutralnego sędziego", "de un juez neutral")],
          L("Oui : le port parle de lui-même, donc je cherche une autre source.", "Так: порт говорить про себе, тому я шукаю інше джерело.", "Tak: port mówi o sobie, więc szukam innego źródła.", "Sí: el puerto habla de sí mismo, así que busco otra fuente."),
          L("Pas encore. Qui est le directeur ? Pour quel port travaille-t-il ?", "Ще ні. Хто директор? Для якого порту він працює?", "Jeszcze nie. Kim jest dyrektor? Dla którego portu pracuje?", "Todavía no. ¿Quién es el director? ¿Para qué puerto trabaja?"),
          [L("Relis le troisième paragraphe du dossier.", "Перечитай третій абзац матеріалів.", "Przeczytaj trzeci akapit akt.", "Vuelve a leer el tercer párrafo del dossier.")]),
        CHOIX(L("Le chiffre de 31 millions de tonnes sur les voies d'eau wallonnes est un peu trop bas. Pourquoi ?", "Цифра 31 мільйон тонн на водних шляхах Валлонії трохи занижена. Чому?", "Liczba 31 milionów ton na walońskich drogach wodnych jest trochę za niska. Dlaczego?", "La cifra de 31 millones de toneladas en las vías navegables valonas es un poco baja. ¿Por qué?"),
          [opt("c", "Environ 750 000 tonnes n'ont pas été comptées après une cyberattaque.", "Близько 750 000 тонн не було пораховано після кібератаки.", "Około 750 000 ton nie zostało policzonych po cyberataku.", "Unas 750 000 toneladas no se contaron tras un ciberataque.", true), opt("p", "Les bateaux étaient vides.", "Кораблі були порожні.", "Statki były puste.", "Los barcos iban vacíos."), opt("m", "Les mathématiques sont fausses.", "Математика хибна.", "Matematyka jest błędna.", "Las matemáticas son falsas.")],
          L("Oui : un chiffre peut être incomplet à cause d'un problème de comptage.", "Так: цифра може бути неповною через проблему з підрахунком.", "Tak: liczba może być niepełna z powodu problemu z liczeniem.", "Sí: una cifra puede ser incompleta por un problema de recuento."),
          L("Pas encore. Relis le dernier paragraphe du dossier.", "Ще ні. Перечитай останній абзац матеріалів.", "Jeszcze nie. Przeczytaj ostatni akapit akt.", "Todavía no. Vuelve a leer el último párrafo del dossier."),
          [L("Cherche le mot « cyberattaque ».", "Знайди слово «кібератака».", "Znajdź słowo „cyberatak”.", "Busca la palabra «ciberataque».")]),
        ECRIRE(L("CHOISIS un objet de ton sac (téléphone, bouteille, cahier…). ÉCRIS comment il a pu arriver jusqu'à Huy : par quel moyen de transport, et par quel type de port ou de lieu.", "ВИБЕРИ річ зі свого рюкзака (телефон, пляшка, зошит…). НАПИШИ, як вона могла дістатися до Юї: яким транспортом і через який тип порту чи місця.", "WYBIERZ przedmiot z plecaka (telefon, butelka, zeszyt…). NAPISZ, jak mógł dotrzeć do Huy: jakim środkiem transportu i przez jaki typ portu lub miejsca.", "ELIGE un objeto de tu mochila (teléfono, botella, cuaderno…). ESCRIBE cómo pudo llegar hasta Huy: con qué medio de transporte y por qué tipo de puerto o lugar."),
          ["Mon objet :", "Il a pu voyager par", "Puis il est arrivé à Huy par"], "Mon objet :",
          [L("Moyens possibles : bateau de mer, conteneur, camion, train, avion, péniche sur la Meuse.", "Можливі засоби: морський корабель, контейнер, вантажівка, потяг, літак, баржа на Маасі.", "Możliwe środki: statek morski, kontener, ciężarówka, pociąg, samolot, barka na Mozie.", "Medios posibles: barco de mar, contenedor, camión, tren, avión, barcaza en el Mosa.")]),
        AUTO("CHOISIS : est-ce que tu sais lire une part et repérer qui parle ?", "ВИБЕРИ: чи вмієш ти читати частку й визначати, хто говорить?", "WYBIERZ: czy umiesz odczytać udział i rozpoznać, kto mówi?", "ELIGE: ¿sabes leer una parte e identificar quién habla?")
      ] }
  );

  P.tests.push(
    { id: "test-g8-carte", titre: L("Mini-test : les ports de Belgique", "Міні-тест: порти Бельгії", "Mini-test: porty Belgii", "Mini-prueba: los puertos de Bélgica"),
      questions: [
        Q("g8a-situer", L("CHOISIS : Huy se trouve sur le fleuve…", "ВИБЕРИ: Юї розташована на річці…", "WYBIERZ: Huy leży nad rzeką…", "ELIGE: Huy está en el río…"),
          [o("la Meuse", "Маас (Meuse)", "Moza (Meuse)", "el Mosa (Meuse)", true), o("l'Escaut", "Шельда (Escaut)", "Skalda (Escaut)", "el Escalda (Escaut)"), o("la Seine", "Сена", "Sekwana", "el Sena")],
          L("Le rond violet est sur la ligne bleue de la Meuse.", "Фіолетове коло — на синій лінії Мааса.", "Fioletowe kółko jest na niebieskiej linii Mozy.", "El círculo morado está sobre la línea azul del Mosa."), DOC.ports),
        Q("g8a-situer", L("CHOISIS : Zeebrugge est un port…", "ВИБЕРИ: Зебрюгге — це порт…", "WYBIERZ: Zeebrugge to port…", "ELIGE: Zeebrugge es un puerto…"),
          [o("maritime", "морський", "morski", "marítimo", true), o("fluvial seulement", "лише річковий", "tylko rzeczny", "solo fluvial"), o("de montagne", "гірський", "górski", "de montaña")],
          L("Il est au bord de la mer du Nord : c'est un carré bleu.", "Він на березі Північного моря: це синій квадрат.", "Leży nad Morzem Północnym: to niebieski kwadrat.", "Está junto al mar del Norte: es un cuadrado azul."), DOC.ports),
        Q("g8a-decrire", L("CHOISIS : un bateau d'Anvers vers Liège suit…", "ВИБЕРИ: корабель з Антверпена до Льєжа йде…", "WYBIERZ: statek z Antwerpii do Liège płynie…", "ELIGE: un barco de Amberes a Lieja sigue…"),
          [o("le canal Albert", "каналом Альберта", "kanałem Alberta", "el canal Alberto", true), o("la mer du Nord", "Північним морем", "Morzem Północnym", "el mar del Norte"), o("la Meuse en amont de Huy", "Маасом вище Юї", "Mozą w górę od Huy", "el Mosa río arriba de Huy")],
          L("Le canal Albert relie Anvers à Liège.", "Канал Альберта з'єднує Антверпен із Льєжем.", "Kanał Alberta łączy Antwerpię z Liège.", "El canal Alberto une Amberes con Lieja."), DOC.ports)
      ] },

    { id: "test-g8-chiffres", titre: L("Mini-test : comparer les ports", "Міні-тест: порівняння портів", "Mini-test: porównywanie portów", "Mini-prueba: comparar los puertos"),
      questions: [
        Q("g8c-lire", L("CHOISIS : quel port est le plus grand sur le graphique ?", "ВИБЕРИ: який порт найбільший на графіку?", "WYBIERZ: który port jest największy na wykresie?", "ELIGE: ¿qué puerto es el mayor en el gráfico?"),
          [o("Rotterdam", "Роттердам", "Rotterdam", "Róterdam", true), o("Hambourg", "Гамбург", "Hamburg", "Hamburgo"), o("Anvers-Bruges", "Антверпен-Брюгге", "Antwerpia-Brugia", "Amberes-Brujas")],
          L("212 Mt, la barre la plus longue.", "212 Мт, найдовша смужка.", "212 Mt, najdłuższy słupek.", "212 Mt, la barra más larga."), DOC.europe),
        Q("g8c-lire", L("CHOISIS : quel port a augmenté sur un an ?", "ВИБЕРИ: який порт зріс за рік?", "WYBIERZ: który port wzrósł w skali roku?", "ELIGE: ¿qué puerto subió en un año?"),
          [o("Rotterdam (+0,4 %)", "Роттердам (+0,4 %)", "Rotterdam (+0,4 %)", "Róterdam (+0,4 %)", true), o("Anvers-Bruges (−2,4 %)", "Антверпен-Брюгге (−2,4 %)", "Antwerpia-Brugia (−2,4 %)", "Amberes-Brujas (−2,4 %)"), o("Hambourg (−3,1 %)", "Гамбург (−3,1 %)", "Hamburg (−3,1 %)", "Hamburgo (−3,1 %)")],
          L("Seul Rotterdam a un signe « + ».", "Лише Роттердам має знак «+».", "Tylko Rotterdam ma znak „+”.", "Solo Róterdam tiene un signo «+»."), DOC.europe),
        Q("g8c-expliquer", L("CHOISIS : quel fait le port d'Anvers-Bruges donne-t-il pour sa baisse ?", "ВИБЕРИ: який факт називає порт Антверпен-Брюгге для пояснення зменшення?", "WYBIERZ: jaki fakt podaje port Antwerpia-Brugia dla wyjaśnienia spadku?", "ELIGE: ¿qué hecho da el puerto de Amberes-Brujas para su bajada?"),
          [o("une grève de quatre jours en mars", "чотириденний страйк у березні", "czterodniowy strajk w marcu", "una huelga de cuatro días en marzo", true), o("une tempête de neige", "снігова буря", "burza śnieżna", "una tormenta de nieve"), o("la fermeture de la mer", "закриття моря", "zamknięcie morza", "el cierre del mar")],
          L("C'est écrit dans le dossier : grève de quatre jours en mars.", "Це написано в матеріалах: чотириденний страйк у березні.", "Jest to napisane w aktach: czterodniowy strajk w marcu.", "Está escrito en el dossier: huelga de cuatro días en marzo."), DOC.europe)
      ] },

    { id: "test-g8-liege", titre: L("Mini-test : que transportent les ports ?", "Міні-тест: що перевозять порти?", "Mini-test: co przewożą porty?", "Mini-prueba: ¿qué transportan los puertos?"),
      questions: [
        Q("g8l-part", L("CHOISIS : au Port autonome de Liège, la voie d'eau représente…", "ВИБЕРИ: у Port autonome de Liège водний шлях становить…", "WYBIERZ: w Port autonome de Liège transport wodny to…", "ELIGE: en el Port autonome de Liège, la vía fluvial representa…"),
          [o("76 % du trafic", "76 % вантажопотоку", "76 % ruchu", "el 76 % del tráfico", true), o("7,6 % du trafic", "7,6 % вантажопотоку", "7,6 % ruchu", "el 7,6 % del tráfico"), o("100 % du trafic", "100 % вантажопотоку", "100 % ruchu", "el 100 % del tráfico")],
          L("Le graphique écrit : voie d'eau 12,5 Mt (76 %).", "На графіку написано: водний шлях 12,5 Мт (76 %).", "Wykres podaje: transport wodny 12,5 Mt (76 %).", "El gráfico dice: vía fluvial 12,5 Mt (76 %)."), DOC.compo),
        Q("g8l-part", L("CHOISIS : à Anvers-Bruges, la plus grande part des marchandises est faite de…", "ВИБЕРИ: в Антверпені-Брюгге найбільшу частку вантажів становлять…", "WYBIERZ: w Antwerpii-Brugii największą część towarów stanowią…", "ELIGE: en Amberes-Brujas, la mayor parte de las mercancías son…"),
          [o("conteneurs", "контейнери", "kontenery", "contenedores", true), o("voitures", "автомобілі", "samochody", "coches"), o("vrac sec", "сухі насипні вантажі", "ładunki sypkie suche", "granel seco")],
          L("Les conteneurs : 74,2 Mt, la plus longue part du graphique.", "Контейнери: 74,2 Мт, найбільша частка на графіку.", "Kontenery: 74,2 Mt, największa część na wykresie.", "Los contenedores: 74,2 Mt, la parte más larga del gráfico."), DOC.compo),
        Q("g8l-source", L("CHOISIS : « Liège a mieux résisté qu'Anvers », dit le directeur du port de Liège. Pour vérifier, je…", "ВИБЕРИ: «Льєж витримав краще, ніж Антверпен», — каже директор порту Льєжа. Щоб перевірити, я…", "WYBIERZ: „Liège poradziło sobie lepiej niż Antwerpia” — mówi dyrektor portu w Liège. Żeby sprawdzić, ja…", "ELIGE: «Lieja resistió mejor que Amberes», dice el director del puerto de Lieja. Para comprobarlo, yo…"),
          [o("cherche une autre source", "шукаю інше джерело", "szukam innego źródła", "busco otra fuente", true), o("le crois sans vérifier", "вірю без перевірки", "wierzę bez sprawdzania", "lo creo sin comprobar"), o("n'y pense pas", "не думаю про це", "nie myślę o tym", "no pienso en eso")],
          L("Il parle de son propre port : je vérifie avec un autre document.", "Він говорить про свій порт: я перевіряю за іншим документом.", "Mówi o własnym porcie: sprawdzam w innym dokumencie.", "Habla de su propio puerto: lo compruebo con otro documento."), DOC.compo)
      ] },

    { id: "bilan-geo-ports", titre: L("Test de fin : ports, fleuves et mer", "Підсумковий тест: порти, річки й море", "Test końcowy: porty, rzeki i morze", "Prueba final: puertos, ríos y mar"),
      questions: [
        Q("g8a-situer", L("CHOISIS : Liège est un port…", "ВИБЕРИ: Льєж — це порт…", "WYBIERZ: Liège to port…", "ELIGE: Lieja es un puerto…"),
          [o("fluvial, sur la Meuse", "річковий, на Маасі", "rzeczny, nad Mozą", "fluvial, en el Mosa", true), o("maritime, sur la mer du Nord", "морський, на Північному морі", "morski, nad Morzem Północnym", "marítimo, en el mar del Norte"), o("de montagne", "гірський", "górski", "de montaña")],
          L("Le rond orange est sur la Meuse, loin de la mer.", "Помаранчеве коло — на Маасі, далеко від моря.", "Pomarańczowe kółko jest nad Mozą, daleko od morza.", "El círculo naranja está en el Mosa, lejos del mar."), Object.assign({}, DOC.ports, { n: 1 })),
        Q("g8a-decrire", L("CHOISIS : pour décrire un trajet de bateau d'Anvers à Liège, un bon repère est…", "ВИБЕРИ: щоб описати маршрут корабля з Антверпена до Льєжа, добрий орієнтир —…", "WYBIERZ: żeby opisać trasę statku z Antwerpii do Liège, dobry punkt orientacyjny to…", "ELIGE: para describir el recorrido de un barco de Amberes a Lieja, un buen punto de referencia es…"),
          [o("le canal Albert", "канал Альберта", "kanał Alberta", "el canal Alberto", true), o("la couleur du bateau", "колір корабля", "kolor statku", "el color del barco"), o("le prix du billet", "ціна квитка", "cena biletu", "el precio del billete")],
          L("Un canal est un repère de la carte.", "Канал — це орієнтир карти.", "Kanał to punkt orientacyjny mapy.", "Un canal es un punto de referencia del mapa."), Object.assign({}, DOC.ports, { n: 1 })),
        Q("g8c-lire", L("CHOISIS : Rotterdam a traité environ… de plus qu'Anvers-Bruges (212 Mt contre 133,9 Mt).", "ВИБЕРИ: Роттердам оброблив приблизно на… більше, ніж Антверпен-Брюгге (212 Мт проти 133,9 Мт).", "WYBIERZ: Rotterdam przeładował o około… więcej niż Antwerpia-Brugia (212 Mt wobec 133,9 Mt).", "ELIGE: Róterdam manejó unas… más que Amberes-Brujas (212 Mt frente a 133,9 Mt)."),
          [o("78 Mt", "78 Мт", "78 Mt", "78 Mt", true), o("346 Mt", "346 Мт", "346 Mt", "346 Mt"), o("8 Mt", "8 Мт", "8 Mt", "8 Mt")],
          L("212 − 133,9 = 78,1.", "212 − 133,9 = 78,1.", "212 − 133,9 = 78,1.", "212 − 133,9 = 78,1."), Object.assign({}, DOC.europe, { n: 2 })),
        Q("g8c-expliquer", L("CHOISIS : quelle réponse explique une baisse avec un fait ET dit qui l'affirme ?", "ВИБЕРИ: яка відповідь пояснює зменшення фактом І каже, хто це стверджує?", "WYBIERZ: która odpowiedź wyjaśnia spadek faktem I mówi, kto to twierdzi?", "ELIGE: ¿qué respuesta explica una bajada con un hecho Y dice quién lo afirma?"),
          [o("« Le port dit qu'une grève de quatre jours en mars a joué. »", "«Порт каже, що свою роль відіграв чотириденний страйк у березні.»", "„Port mówi, że swoje zrobił czterodniowy strajk w marcu.”", "«El puerto dice que influyó una huelga de cuatro días en marzo.»", true), o("« C'est comme ça. »", "«Так воно є.»", "„Tak już jest.”", "«Es así.»"), o("« Tout le monde sait pourquoi. »", "«Усі знають чому.»", "„Wszyscy wiedzą dlaczego.”", "«Todo el mundo sabe por qué.»")],
          L("Elle donne un fait (la grève) et la source (le port).", "Вона називає факт (страйк) і джерело (порт).", "Podaje fakt (strajk) i źródło (port).", "Da un hecho (la huelga) y la fuente (el puerto)."), Object.assign({}, DOC.europe, { n: 2 })),
        Q("g8l-part", L("CHOISIS : à Anvers-Bruges, les conteneurs (74,2 Mt) représentent, sur 133,9 Mt…", "ВИБЕРИ: в Антверпені-Брюгге контейнери (74,2 Мт) становлять зі 133,9 Мт…", "WYBIERZ: w Antwerpii-Brugii kontenery (74,2 Mt) stanowią ze 133,9 Mt…", "ELIGE: en Amberes-Brujas, los contenedores (74,2 Mt) representan, de 133,9 Mt…"),
          [o("plus de la moitié", "більше половини", "ponad połowę", "más de la mitad", true), o("environ un dixième", "приблизно одну десяту", "około jedną dziesiątą", "una décima parte"), o("un quart", "чверть", "ćwierć", "un cuarto")],
          L("Plus de la moitié, c'est plus de 67 Mt : ici 74,2.", "Більше половини — це понад 67 Мт: тут 74,2.", "Ponad połowa to ponad 67 Mt: tu 74,2.", "Más de la mitad es más de 67 Mt: aquí 74,2."), Object.assign({}, DOC.compo, { n: 3 })),
        Q("g8l-source", L("CHOISIS : quand un port compare son résultat à celui des autres ports, je me demande…", "ВИБЕРИ: коли порт порівнює свій результат із результатами інших портів, я питаю себе…", "WYBIERZ: gdy port porównuje swój wynik z wynikami innych portów, pytam siebie…", "ELIGE: cuando un puerto compara su resultado con el de otros puertos, me pregunto…"),
          [o("qui parle et pour quel port il travaille", "хто говорить і для якого порту він працює", "kto mówi i dla którego portu pracuje", "quién habla y para qué puerto trabaja", true), o("de quelle couleur est le port", "якого кольору порт", "jakiego koloru jest port", "de qué color es el puerto"), o("rien", "нічого", "nic", "nada")],
          L("Celui qui parle de son propre port a un intérêt.", "Той, хто говорить про свій порт, має інтерес.", "Kto mówi o swoim porcie, ma w tym interes.", "Quien habla de su propio puerto tiene un interés."), Object.assign({}, DOC.compo, { n: 3 }))
      ] }
  );
})();
