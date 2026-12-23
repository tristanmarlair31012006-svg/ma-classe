/* Bonus : la carte de Huy. S'ouvre quand tous les modules de la carte d'histoire OU de géographie sont réussis.
   Sept lieux réels sur le plan de la ville : un document, un fait, une question, puis une phrase à raconter à un visiteur.
   À la fin, l'élève a écrit son propre guide de Huy. Tout reste sur l'iPad (S.huy).
   Positions : celles de img/geo/carte-huy-plan.svg (OpenStreetMap), en pixels du plan (761 × 918). 1 pixel = 2 m.
   Sources : guide touristique de la Ville de Huy (2023) et modules d'histoire ; pont : Structurae (première pierre le 30 juin 1294, pont actuel de 1956). */
(function () {
  "use strict";
  const A = window.APP;
  const { ic, esc, fr, ligneTrad, texte, cadre, boutonsSon } = A;
  const L = (f, uk, pl, es) => ({ fr: f, uk, pl, es, rn: null });
  const W = 761, H = 918;

  const T = {
    titre: L("Ma visite de Huy", "Моя екскурсія містом Юї", "Moje zwiedzanie Huy", "Mi visita de Huy"),
    consigne: L("TOUCHE un lieu. RÉPONDS à la question, puis ÉCRIS ce que tu raconterais à un visiteur.", "ТОРКНИСЬ місця. ВІДПОВІДАЙ на запитання, а потім НАПИШИ, що ти розповіси гостю.", "DOTKNIJ miejsca. ODPOWIEDZ na pytanie, a potem NAPISZ, co opowiesz gościowi.", "TOCA un lugar. RESPONDE a la pregunta y luego ESCRIBE lo que contarías a un visitante."),
    ferme: L("Ce bonus s'ouvre quand tu as réussi tous les modules d'histoire ou tous les modules de géographie.", "Цей бонус відкриється, коли ти складеш усі модулі з історії або всі модулі з географії.", "Ten bonus otworzy się, gdy zaliczysz wszystkie moduły z historii lub wszystkie z geografii.", "Este extra se abre cuando apruebas todos los módulos de historia o todos los de geografía."),
    question: L("Question", "Запитання", "Pytanie", "Pregunta"),
    raconter: L("ÉCRIS : que racontes-tu à un visiteur ici ?", "НАПИШИ: що ти розповіси тут гостю?", "NAPISZ: co opowiesz tu gościowi?", "ESCRIBE: ¿qué le cuentas aquí a un visitante?"),
    a1: L("Ici, on peut voir", "Тут можна побачити", "Tutaj można zobaczyć", "Aquí se puede ver"),
    a2: L("Autrefois,", "Колись", "Dawniej", "Antiguamente,"),
    a3: L("Ce lieu est important parce que", "Це місце важливе, тому що", "To miejsce jest ważne, ponieważ", "Este lugar es importante porque"),
    enregistrer: L("Enregistrer", "Зберегти", "Zapisz", "Guardar"),
    enregistre: L("C'est enregistré.", "Збережено.", "Zapisano.", "Guardado."),
    guide: L("Mon guide de Huy", "Мій путівник Юї", "Mój przewodnik po Huy", "Mi guía de Huy"),
    guideVide: L("Écris au moins une phrase sur un lieu pour commencer ton guide.", "Напиши хоча б одне речення про місце, щоб почати свій путівник.", "Napisz choć jedno zdanie o jakimś miejscu, żeby zacząć przewodnik.", "Escribe al menos una frase sobre un lugar para empezar tu guía."),
    bravo: L("Tu connais sept lieux de Huy. LIS ton guide à voix haute à quelqu'un.", "Ти знаєш сім місць у Юї. ПРОЧИТАЙ комусь свій путівник уголос.", "Znasz siedem miejsc w Huy. PRZECZYTAJ komuś swój przewodnik na głos.", "Conoces siete lugares de Huy. LEE tu guía en voz alta a alguien."),
    retour: L("Retour à la carte", "Назад до карти", "Wróć do mapy", "Volver al mapa"),
    bonne: L("Bonne réponse.", "Правильно.", "Dobra odpowiedź.", "Respuesta correcta."),
    encore: L("Pas encore. Essaie une autre réponse.", "Ще ні. Спробуй іншу відповідь.", "Jeszcze nie. Spróbuj innej odpowiedzi.", "Todavía no. Prueba otra respuesta.")
  };

  /* q.o : la bonne réponse est la première (l'ordre est mélangé à l'écran). */
  const LIEUX = [
    { id: "gare", x: 144.5, y: 266.3, cote: "b", t: L("La gare", "Вокзал", "Dworzec", "La estación"),
      txt: [L("Beaucoup de visiteurs arrivent ici en train. Pour aller à l'école ou à la Grand-Place, il faut traverser la Meuse : elles sont sur l'autre rive.", "Багато гостей приїжджають сюди потягом. Щоб дістатися до школи чи Гран-Плас, треба перейти Маас: вони на іншому березі.", "Wielu gości przyjeżdża tu pociągiem. Żeby dojść do szkoły albo na Grand-Place, trzeba przejść przez Mozę: są na drugim brzegu.", "Muchos visitantes llegan aquí en tren. Para ir a la escuela o a la Grand-Place hay que cruzar el Mosa: están en la otra orilla.")],
      q: { t: L("UTILISE l'échelle de la carte. Quelle est la distance entre la gare et l'école, en ligne droite ?", "ВИКОРИСТАЙ масштаб карти. Яка відстань між вокзалом і школою по прямій?", "UŻYJ skali mapy. Jaka jest odległość między dworcem a szkołą w linii prostej?", "USA la escala del mapa. ¿Qué distancia hay entre la estación y la escuela, en línea recta?"),
        o: [L("Environ 900 m", "Близько 900 м", "Około 900 m", "Unos 900 m"), L("Environ 300 m", "Близько 300 м", "Około 300 m", "Unos 300 m"), L("Environ 3 km", "Близько 3 км", "Około 3 km", "Unos 3 km")],
        e: L("La distance est un peu plus petite que deux fois l'échelle de 500 m : environ 900 m. À pied, c'est plus long, car il faut passer par un pont.", "Відстань трохи менша за дві шкали по 500 м: близько 900 м. Пішки довше, бо треба йти через міст.", "Odległość jest trochę mniejsza niż dwa razy skala 500 m: około 900 m. Pieszo jest dalej, bo trzeba przejść przez most.", "La distancia es un poco menor que dos veces la escala de 500 m: unos 900 m. A pie es más, porque hay que pasar por un puente.") } },
    { id: "meuse", x: 398, y: 255, cote: "d", t: L("La Meuse", "Маас", "Moza", "El Mosa"),
      txt: [L("La Meuse traverse la ville. Elle coule de Huy vers Liège. Elle a aidé les marchands à voyager, mais elle peut aussi déborder : en juillet 2021, l'eau est entrée dans plusieurs rues.", "Маас протікає через місто. Він тече від Юї до Льєжа. Він допомагав купцям подорожувати, але може й виходити з берегів: у липні 2021 року вода залила кілька вулиць.", "Moza płynie przez miasto, z Huy w stronę Liège. Pomagała kupcom podróżować, ale może też wylać: w lipcu 2021 roku woda weszła na kilka ulic.", "El Mosa atraviesa la ciudad. Va de Huy hacia Lieja. Ayudó a los mercaderes a viajar, pero también puede desbordarse: en julio de 2021 el agua entró en varias calles.")],
      q: { t: L("Le nord est en haut. Liège est en aval, au nord-est. Vers quel côté de la carte coule la Meuse ?", "Північ угорі. Льєж — нижче за течією, на північному сході. У який бік карти тече Маас?", "Północ jest na górze. Liège leży w dole rzeki, na północnym wschodzie. W którą stronę mapy płynie Moza?", "El norte está arriba. Lieja está río abajo, al noreste. ¿Hacia qué lado del mapa va el Mosa?"),
        o: [L("Vers le haut, à droite", "Угору праворуч", "Do góry, w prawo", "Hacia arriba, a la derecha"), L("Vers le bas, à gauche", "Униз ліворуч", "W dół, w lewo", "Hacia abajo, a la izquierda"), L("Vers le bas, à droite", "Униз праворуч", "W dół, w prawo", "Hacia abajo, a la derecha")],
        e: L("Le nord est en haut et l'est est à droite : le nord-est est donc en haut à droite.", "Північ угорі, схід праворуч: отже, північний схід — угорі праворуч.", "Północ jest na górze, wschód po prawej: północny wschód jest więc w prawym górnym rogu.", "El norte está arriba y el este a la derecha: el noreste está, pues, arriba a la derecha.") } },
    { id: "pont", x: 303, y: 639, cote: "g", t: L("Le pont, li Pontia", "Міст, лі Понтія", "Most, li Pontia", "El puente, li Pontia"), src: "img/histoire/ma-huy-1595.jpg",
      txt: [L("En wallon, « li Pontia », c'est le pont. La première pierre du pont médiéval est posée le 30 juin 1294. Pendant les guerres, il est détruit puis reconstruit plusieurs fois. Le pont d'aujourd'hui date de 1956.", "Валлонською «лі Понтія» — це міст. Перший камінь середньовічного мосту заклали 30 червня 1294 року. Під час воєн його кілька разів руйнували й відбудовували. Сьогоднішній міст — 1956 року.", "Po walońsku „li Pontia” to most. Pierwszy kamień średniowiecznego mostu położono 30 czerwca 1294 roku. Podczas wojen kilka razy go niszczono i odbudowywano. Dzisiejszy most jest z 1956 roku.", "En valón, «li Pontia» es el puente. La primera piedra del puente medieval se pone el 30 de junio de 1294. En las guerras se destruye y se reconstruye varias veces. El puente de hoy es de 1956.")],
      q: { t: L("OBSERVE la gravure de la prise de Huy en 1595. Est-ce qu'on y voit le pont d'aujourd'hui ?", "ПОДИВИСЬ на гравюру про захоплення Юї 1595 року. Чи видно на ній сьогоднішній міст?", "PRZYJRZYJ SIĘ rycinie o zdobyciu Huy w 1595 roku. Czy widać na niej dzisiejszy most?", "OBSERVA el grabado de la toma de Huy en 1595. ¿Se ve el puente de hoy?"),
        o: [L("Non : le pont d'aujourd'hui est de 1956.", "Ні: сьогоднішній міст — 1956 року.", "Nie: dzisiejszy most jest z 1956 roku.", "No: el puente de hoy es de 1956."), L("Oui : c'est le même depuis 1294.", "Так: він той самий від 1294 року.", "Tak: jest ten sam od 1294 roku.", "Sí: es el mismo desde 1294."), L("On ne voit pas de pont sur la gravure.", "На гравюрі немає мосту.", "Na rycinie nie ma mostu.", "En el grabado no hay puente.")],
        e: L("La gravure montre un pont plus ancien. Le nom et le lieu sont restés, le bâtiment a changé.", "Гравюра показує давніший міст. Назва й місце залишилися, а споруда змінилася.", "Rycina pokazuje starszy most. Nazwa i miejsce zostały, budowla się zmieniła.", "El grabado muestra un puente más antiguo. El nombre y el lugar siguen, la construcción ha cambiado.") } },
    { id: "collegiale", x: 322, y: 706.9, cote: "d", t: L("La collégiale et li Rondia", "Колегіальна церква і лі Рондія", "Kolegiata i li Rondia", "La colegiata y li Rondia"), src: "img/histoire/ma-collegiale.jpg",
      txt: [L("En 1066, les habitants donnent la moitié de leurs biens pour reconstruire l'église. En échange, ils reçoivent une charte de libertés. L'église gothique d'aujourd'hui est commencée en 1311. Sa grande rosace s'appelle « li Rondia ».", "1066 року мешканці віддають половину свого майна на відбудову церкви. За це вони отримують хартію вольностей. Сьогоднішню готичну церкву почали 1311 року. Її велика троянда-вікно зветься «лі Рондія».", "W 1066 roku mieszkańcy oddają połowę majątku na odbudowę kościoła. W zamian dostają kartę wolności. Dzisiejszy gotycki kościół zaczęto budować w 1311 roku. Jego wielka rozeta nazywa się „li Rondia”.", "En 1066 los habitantes dan la mitad de sus bienes para reconstruir la iglesia. A cambio reciben una carta de libertades. La iglesia gótica de hoy se empieza en 1311. Su gran rosetón se llama «li Rondia».")],
      q: { t: L("CALCULE : quand la ville est prise en 1595, il y a combien d'années qu'on a commencé l'église gothique ?", "ПОРАХУЙ: коли місто захопили 1595 року, скільки років минуло від початку будівництва готичної церкви?", "OBLICZ: gdy miasto zdobyto w 1595 roku, ile lat minęło od rozpoczęcia gotyckiego kościoła?", "CALCULA: cuando la ciudad es tomada en 1595, ¿cuántos años hace que se empezó la iglesia gótica?"),
        o: [L("284 ans", "284 роки", "284 lata", "284 años"), L("529 ans", "529 років", "529 lat", "529 años"), L("245 ans", "245 років", "245 lat", "245 años")],
        e: L("1595 − 1311 = 284. Si tu as trouvé 529, tu es parti de la charte de 1066.|1595 − 1311 = 284. Si tu as trouvé 529, tu es partie de la charte de 1066.", "1595 − 1311 = 284. Якщо вийшло 529, ти рахував від хартії 1066 року.|1595 − 1311 = 284. Якщо вийшло 529, ти рахувала від хартії 1066 року.", "1595 − 1311 = 284. Jeśli wyszło 529, liczyłeś od karty z 1066 roku.|1595 − 1311 = 284. Jeśli wyszło 529, liczyłaś od karty z 1066 roku.", "1595 − 1311 = 284. Si te sale 529, has partido de la carta de 1066.") } },
    { id: "fort", x: 300.8, y: 779.2, cote: "g", t: L("Le fort et li Tchestia", "Форт і лі Честія", "Fort i li Tchestia", "El fuerte y li Tchestia"), src: "img/histoire/ma-fort-huy.jpg",
      txt: [L("Sur cette colline, il y a d'abord un château, « li Tchestia », cité en 890. Les Hutois le démontent en 1717. Les Hollandais construisent le fort entre 1818 et 1823. De 1940 à 1944, les Allemands y enferment environ 7 000 personnes.", "На цьому пагорбі спочатку був замок «лі Честія», згаданий 890 року. Мешканці Юї розібрали його 1717 року. Голландці збудували форт у 1818–1823 роках. З 1940 до 1944 року німці тримали тут близько 7 000 людей.", "Na tym wzgórzu najpierw stał zamek „li Tchestia”, wspomniany w 890 roku. Mieszkańcy Huy rozebrali go w 1717 roku. Holendrzy zbudowali fort w latach 1818–1823. Od 1940 do 1944 roku Niemcy więzili tu około 7 000 osób.", "En esta colina hay primero un castillo, «li Tchestia», citado en 890. Los habitantes lo desmontan en 1717. Los holandeses construyen el fuerte entre 1818 y 1823. De 1940 a 1944 los alemanes encierran aquí a unas 7 000 personas.")],
      q: { t: L("CALCULE : combien d'années passent entre la fin du château et le début du fort ?", "ПОРАХУЙ: скільки років минуло між кінцем замку й початком форту?", "OBLICZ: ile lat minęło między końcem zamku a początkiem fortu?", "CALCULA: ¿cuántos años pasan entre el fin del castillo y el principio del fuerte?"),
        o: [L("101 ans", "101 рік", "101 lat", "101 años"), L("827 ans", "827 років", "827 lat", "827 años"), L("106 ans", "106 років", "106 lat", "106 años")],
        e: L("1818 − 1717 = 101. 106, c'est jusqu'à la fin des travaux en 1823.", "1818 − 1717 = 101. 106 — це до кінця робіт 1823 року.", "1818 − 1717 = 101. 106 to czas do końca budowy w 1823 roku.", "1818 − 1717 = 101. 106 es hasta el final de las obras, en 1823.") } },
    { id: "place", x: 421.2, y: 750.1, cote: "d", t: L("La Grand-Place et li Bassinia", "Гран-Плас і лі Бассінья", "Grand-Place i li Bassinia", "La Grand-Place y li Bassinia"), src: "img/histoire/mh-bassinia-2005.jpg",
      txt: [L("C'est l'ancienne place du marché. Au milieu, la fontaine « li Bassinia » est construite en 1406. Derrière elle, l'hôtel de ville date de 1766.", "Це колишня ринкова площа. Посередині — фонтан «лі Бассінья», збудований 1406 року. За ним ратуша 1766 року.", "To dawny rynek. Pośrodku stoi fontanna „li Bassinia” z 1406 roku. Za nią ratusz z 1766 roku.", "Es la antigua plaza del mercado. En el centro, la fuente «li Bassinia» se construye en 1406. Detrás, el ayuntamiento es de 1766.")],
      q: { t: L("Le Moyen Âge se termine en 1492. Lequel de ces deux monuments est une trace du Moyen Âge ?", "Середньовіччя закінчується 1492 року. Яка з цих двох споруд — слід Середньовіччя?", "Średniowiecze kończy się w 1492 roku. Który z tych dwóch zabytków jest śladem średniowiecza?", "La Edad Media termina en 1492. ¿Cuál de estos dos monumentos es una huella de la Edad Media?"),
        o: [L("La fontaine", "Фонтан", "Fontanna", "La fuente"), L("L'hôtel de ville", "Ратуша", "Ratusz", "El ayuntamiento"), L("Les deux", "Обидві", "Oba", "Los dos")],
        e: L("1406 est avant 1492 : la fontaine est médiévale. 1766 est après 1492 et avant 1789 : l'hôtel de ville est des Temps modernes.", "1406 — до 1492: фонтан середньовічний. 1766 — після 1492 і до 1789: ратуша з Нового часу.", "1406 jest przed 1492: fontanna jest średniowieczna. 1766 jest po 1492 i przed 1789: ratusz pochodzi z czasów nowożytnych.", "1406 es antes de 1492: la fuente es medieval. 1766 es después de 1492 y antes de 1789: el ayuntamiento es de la Edad Moderna.") } },
    { id: "ecole", x: 563.2, y: 132.5, cote: "d", t: L("Ton école", "Твоя школа", "Twoja szkoła", "Tu escuela"),
      txt: [L("Tu es ici toute la semaine. Un jour, ton école sera aussi une trace du passé : ce que tu écris, tes photos et tes souvenirs aideront à raconter notre époque.", "Ти тут увесь тиждень. Колись і твоя школа стане слідом минулого: твої записи, фото й спогади допоможуть розповісти про нашу епоху.", "Jesteś tu cały tydzień. Kiedyś twoja szkoła też będzie śladem przeszłości: to, co piszesz, twoje zdjęcia i wspomnienia pomogą opowiedzieć o naszej epoce.", "Estás aquí toda la semana. Un día tu escuela también será una huella del pasado: lo que escribes, tus fotos y tus recuerdos ayudarán a contar nuestra época.")],
      q: { t: L("Un visiteur est à l'école et cherche la Grand-Place. Dans quelle direction va-t-il ?", "Гість стоїть біля школи й шукає Гран-Плас. У якому напрямку йому йти?", "Gość jest przy szkole i szuka Grand-Place. W którą stronę idzie?", "Un visitante está en la escuela y busca la Grand-Place. ¿En qué dirección va?"),
        o: [L("Vers le sud", "На південь", "Na południe", "Hacia el sur"), L("Vers le nord", "На північ", "Na północ", "Hacia el norte"), L("Vers l'est", "На схід", "Na wschód", "Hacia el este")],
        e: L("Sur la carte, la Grand-Place est en dessous de l'école. Le nord est en haut, donc le visiteur va vers le sud.", "На карті Гран-Плас нижче від школи. Північ угорі, отже, гість іде на південь.", "Na mapie Grand-Place jest poniżej szkoły. Północ jest na górze, więc gość idzie na południe.", "En el mapa, la Grand-Place está debajo de la escuela. El norte está arriba, así que el visitante va hacia el sur.") } }
  ];

  const S = () => (A.S.huy = A.S.huy || {});
  const de = id => (S()[id] = S()[id] || {});
  const ouvert = () => !!(A.S.profil && A.S.profil.demo) || window.LECONS.ouvertProf("huy") || ["histoire", "geo"].some(d => { const a = window.LECONS.avCarte(d); return a.f >= a.n; });
  const tete = (titre, retour, extra) => `<div class="bandeau" style="--espace:var(--histoire)"><a class="rond retour" href="#${retour}" aria-label="Retour">${ic("gauche")}</a><div><h1>${esc(fr(titre))}</h1>${ligneTrad(titre)}</div>${extra || ""}</div>`;
  const pc = (v, t) => (v / t * 100).toFixed(2) + "%";

  const plan = (ici, ferme) => `<div class="plan-huy ${ferme ? "plan-ferme" : ""}"><img src="img/carte/huy.webp" alt="" width="${W}" height="${H}">
      ${ferme ? "" : LIEUX.map((l, i) => { const f = de(l.id); return `<a class="epingle ${f.ok ? "fait" : ""} ${ici === l.id ? "ici" : ""} cote-${l.cote}" style="left:${pc(l.x, W)};top:${pc(l.y, H)}" href="#huy-${l.id}" aria-label="${esc(fr(l.t))}"><b>${f.ok ? ic("ok") : i + 1}</b><span>${esc(fr(l.t).split(/ et |, /)[0])}</span></a>`; }).join("")}
    </div>
    <p class="doc-credit">Dessin sur base des données © les contributeurs d'OpenStreetMap (ODbL), 2026. Routes, rivière, voies ferrées et bois réels ; petites maisons décoratives. Réalisé par T.Marlair.</p>`;

  function ecranCarte() {
    if (!ouvert()) {
      const l = ["histoire", "geo"].map(d => { const a = window.LECONS.avCarte(d); const x = A.D.disciplines.find(y => y.id === d); return `<li data-espace="${d}"><b>${esc(fr(x.t))}</b><span class="barre"><i style="width:${a.f / a.n * 100}%"></i></span><span>${a.f} / ${a.n}</span></li>`; }).join("");
      return cadre(tete(T.titre, "lecons") + `<div class="huy bloc"><div class="huy-carte">${plan("", true)}</div>
        <div class="huy-cote carte-plate"><p class="consigne-texte">${texte(T.ferme)}</p><ul class="huy-verrou">${l}</ul></div></div>`, "histoire", "lecons");
    }
    const nb = LIEUX.filter(l => de(l.id).ok).length;
    cadre(tete(T.titre, "lecons", `<span class="musee-total">${nb} / ${LIEUX.length}</span>`) + `<div class="huy bloc"><div class="huy-carte">${plan("")}</div>
      <div class="huy-cote"><p class="consigne-texte">${texte(T.consigne, { gras: true })}</p>
        <ol class="huy-liste">${LIEUX.map((l, i) => `<li><a href="#huy-${l.id}"><b class="${de(l.id).ok ? "fait" : ""}">${de(l.id).ok ? ic("ok") : i + 1}</b><span>${esc(fr(l.t))}${ligneTrad(l.t)}</span></a></li>`).join("")}</ol>
        <a class="btn btn-principal" style="--espace:var(--histoire)" href="#huy-guide">${ic("book")} ${esc(fr(T.guide))}</a></div></div>`, "histoire", "lecons");
  }

  const ordre = {}, choix = {};
  const melange = n => { const t = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
  function ecranLieu(id) {
    const l = LIEUX.find(x => x.id === id);
    if (!l) return A.aller("huy");
    const f = de(id), o = ordre[id] = ordre[id] || melange(3), c = f.ok ? 0 : choix[id];
    const doc = l.src && window.MUSEE ? window.MUSEE.docDe(l.src) : null;
    cadre(tete(l.t, "huy", `<span class="musee-total">${LIEUX.indexOf(l) + 1} / ${LIEUX.length}</span>`) + `<div class="piece bloc">
      <div>${doc ? `<figure class="piece-image"><div class="tableau-cadre"><img src="${l.src}" alt="${esc(fr(l.t))}"></div><figcaption><p>${texte(doc.legende)}</p><p class="doc-credit">${esc(doc.credit || "")}</p></figcaption></figure>` : plan(id)}</div>
      <div class="piece-droite">
        ${l.txt.map(x => `<div class="paragraphe"><p class="consigne-texte">${texte(x)}</p><div class="sons">${boutonsSon(x)}</div></div>`).join("")}
        <div class="huy-question"><p class="consigne-texte">${texte(l.q.t, { gras: true })}</p>
          <div class="choix-cartel">${o.map(i => `<button data-huy-choix="${id}:${i}" aria-pressed="${c === i}" class="${c === i ? (i === 0 ? "juste" : "faux") : ""}" ${f.ok ? "disabled" : ""}>${esc(fr(l.q.o[i]))}${ligneTrad(l.q.o[i])}</button>`).join("")}</div>
          ${c == null ? "" : c === 0 ? `<div class="retour-msg ok" role="status">${ic("ok")}<p><span class="etat">${esc(fr(T.bonne))}</span> ${texte(l.q.e)}</p></div>` : `<p class="relis" role="status">${ic("x")} <span>${texte(T.encore)}</span></p>`}</div>
        ${f.ok ? `<div class="piece-ecrire"><p class="consigne-texte">${texte(T.raconter, { gras: true })}</p>
          <div class="amorces">${[T.a1, T.a2, T.a3].map(a => `<button class="amorce" data-huy-amorce="${esc(fr(a))}">${esc(fr(a))}…</button>`).join("")}</div>
          <textarea class="ecrit" id="huy-phrase" maxlength="400">${esc(f.phrase || "")}</textarea>
          <button class="btn btn-principal" data-huy-ecrire="${id}">${ic("ok")} ${esc(fr(T.enregistrer))}</button> <a class="btn btn-secondaire" href="#huy">${esc(fr(T.retour))}</a> <span class="petit" id="huy-dit" role="status"></span></div>` : ""}
      </div></div>`, "histoire", "lecons");
  }

  function ecranGuide() {
    const l = LIEUX.filter(x => de(x.id).phrase), tout = LIEUX.every(x => de(x.id).ok);
    const nom = A.S.profil ? A.S.profil.prenom : "";
    cadre(tete(T.guide, "huy", `<span class="musee-total">${esc(nom)}</span>`) + (l.length ? `${tout ? `<p class="consigne-texte bloc">${texte(T.bravo, { gras: true })}</p>` : ""}
      <ol class="guide-huy bloc">${l.map(x => `<li><h2>${esc(fr(x.t))}</h2><div class="paragraphe"><p class="consigne-texte">${esc(de(x.id).phrase)}</p><button class="rond mini" data-dire="${esc(de(x.id).phrase)}" data-lg="fr" aria-label="Écouter">${ic("son")}</button></div></li>`).join("")}</ol>` : `<p class="carte-plate bloc consigne-texte">${texte(T.guideVide)}</p>`), "histoire", "lecons");
  }

  const gere = r => r === "huy" || r.startsWith("huy-");
  function ecran(r) {
    if (r === "huy" || !ouvert()) return ecranCarte();
    return r === "huy-guide" ? ecranGuide() : ecranLieu(r.slice(4));
  }
  document.addEventListener("click", ev => {
    const b = ev.target.closest("button"); if (!b) return;
    const d = b.dataset;
    if (d.huyChoix) { const [id, i] = d.huyChoix.split(":"); choix[id] = +i; if (+i === 0) { de(id).ok = true; A.sauver(); } const y = window.scrollY; A.rendre(); return window.scrollTo(0, y); }
    if (d.huyAmorce) { const z = document.getElementById("huy-phrase"); if (z) { z.value = (z.value ? z.value.replace(/\s*$/, " ") : "") + d.huyAmorce + " "; z.focus(); } return; }
    if (d.huyEcrire) { de(d.huyEcrire).phrase = document.getElementById("huy-phrase").value.trim(); A.sauver(); document.getElementById("huy-dit").textContent = fr(T.enregistre); }
  });

  window.HUY = { gere, ecran, ouvert, titre: T.titre };
})();
