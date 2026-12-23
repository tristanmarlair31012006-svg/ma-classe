/* Économie, module 1 : je consomme (3 séquences + test de fin).
   Référentiel FHGES, formation économique et sociale S1 : consommation (commerce traditionnel, e-commerce, consommation collaborative).
   Point de départ : les achats du quotidien. Prix, ticket et comparaison : exemples INVENTÉS. rn = null tant que pas relu.
   Vérifié le 8 décembre 2026, SPF Économie : rétractation de 14 jours (achat à distance) ; garantie légale (guide du 28/09/2026) ;
   achats en ligne en 2025 : 78,53 % (news.economie.fgov.be). Chiffre à actualiser chaque année. */
(function () {
  "use strict";
  const P = window.PARCOURS, D = window.DATA;
  const L = (fr, uk, pl, es) => ({ fr, uk, pl, es, rn: null });
  const crit = (id, fr, uk, pl, es) => ({ id, t: L(fr, uk, pl, es) });
  const Q = (critere, consigne, options, explication, doc) => Object.assign({ critere, consigne, options, explication }, doc ? { doc } : {});
  const o = (fr, uk, pl, es, ok) => Object.assign({ label: L(fr, uk, pl, es) }, ok ? { correct: true } : {});
  const n = (label, ok) => Object.assign({ label }, ok ? { correct: true } : {});
  const opt = (id, fr, uk, pl, es, ok) => Object.assign({ id, label: L(fr, uk, pl, es) }, ok ? { correct: true } : {});
  const el = (id, fr, uk, pl, es, bac) => Object.assign({ id, label: L(fr, uk, pl, es) }, bac ? { bac } : {});
  const bac = (id, fr, uk, pl, es) => ({ id, label: L(fr, uk, pl, es) });
  const RETIENS = L("Ce que je retiens", "Що я запам'ятовую", "Co zapamiętuję", "Lo que recuerdo");
  const BRAVO = L("Bravo !", "Молодець!", "Brawo!", "¡Bien!");
  const AUTO = (fr, uk, pl, es) => ({ type: "auto", picto: 3245, verbe: "CHOISIS", consigne: L(fr, uk, pl, es) });
  const CHOIX = (consigne, options, bravo, erreur, aides, plus) => Object.assign({ type: "choix", picto: null, verbe: "CHOISIS", consigne, options, bravo, erreur, aides }, plus || {});
  const CLASSER = (consigne, bacs, elements, bravo, erreur, aides) => ({ type: "classer", picto: null, verbe: "CLASSE", consigne, bacs, elements, bravo, erreur, aides });
  const ASTUCE_MICRO = L("Tu peux aussi toucher le micro du clavier et parler.", "Можеш також натиснути мікрофон на клавіатурі й говорити.", "Możesz też dotknąć mikrofonu na klawiaturze i mówić.", "También puedes tocar el micrófono del teclado y hablar.");
  const ECRIRE = (consigne, amorces, placeholder, aides) => ({ type: "ecrire", picto: null, verbe: "ÉCRIS", consigne, amorces, placeholder, astuce: ASTUCE_MICRO, aides });

  const CREDIT = "Réalisé par T.Marlair. Exemple inventé pour la classe.";
  const DOC = {
    riz: { n: 1, src: "img/eco/etiquettes-riz.svg", credit: CREDIT,
      legende: L("Étiquettes de deux paquets de riz.", "Цінники двох пачок рису.", "Etykiety dwóch paczek ryżu.", "Etiquetas de dos paquetes de arroz.") },
    ticket: { n: 2, src: "img/eco/ticket.svg", credit: CREDIT,
      legende: L("Ticket de caisse.", "Касовий чек.", "Paragon.", "Tique de caja.") },
    pull: { n: 1, src: "img/eco/tableau-pull.svg", credit: CREDIT,
      legende: L("Tableau de comparaison de trois achats.", "Таблиця порівняння трьох покупок.", "Tabela porównująca trzy zakupy.", "Tabla que compara tres compras.") }
  };
  const IMG = d => ({ image: d.src, legendeImage: d.legende });

  const chapitre = { id: "eco-consommer", discipline: "eco",
    verrou: { min: 0.5 }, // aucune condition de départ : l'éco ne dépend d'aucune autre matière
    titre: L("1. Je consomme", "1. Я споживаю", "1. Kupuję i używam", "1. Yo consumo"),
    dejaVu: [L("En Belgique, on paie en euros (€).", "У Бельгії платять у євро (€).", "W Belgii płaci się w euro (€).", "En Bélgica se paga en euros (€).")],
    sequences: ["e1-besoin", "e1-lire", "e1-ou"], bilan: "bilan-eco-consommer" };
  const i = P.chapitres.findIndex(c => c.id === "eco-1");
  P.chapitres.splice(i < 0 ? P.chapitres.length : i, 0, chapitre);

  P.sequences.push(
    { id: "e1-besoin",
      titre: L("Besoin ou envie ?", "Потреба чи бажання?", "Potrzeba czy zachcianka?", "¿Necesidad o deseo?"),
      objectif: L("Je distingue un besoin d'une envie et je fais des choix avec un budget.", "Я відрізняю потребу від бажання і роблю вибір у межах бюджету.", "Odróżniam potrzebę od zachcianki i wybieram w ramach budżetu.", "Distingo una necesidad de un deseo y elijo con un presupuesto."),
      criteres: [
        crit("e1-besoin-envie", "Je distingue un besoin d'une envie.", "Я відрізняю потребу від бажання.", "Odróżniam potrzebę od zachcianki.", "Distingo una necesidad de un deseo."),
        crit("e1-budget", "Je vérifie si mes achats entrent dans mon budget.", "Я перевіряю, чи мої покупки вкладаються в бюджет.", "Sprawdzam, czy zakupy mieszczą się w budżecie.", "Compruebo si mis compras caben en mi presupuesto.")
      ],
      etapes: [
        { type: "ressource", titre: L("Mes achats de la semaine", "Мої покупки за тиждень", "Moje zakupy w tygodniu", "Mis compras de la semana"),
          contenu: { textes: [
            L("Consommer, c'est acheter ou utiliser un bien ou un service.", "Споживати — це купувати або використовувати товар чи послугу.", "Konsumować to kupować towary i usługi oraz z nich korzystać.", "Consumir es comprar o usar un bien o un servicio."),
            L("Un bien est un objet : du pain, des baskets. Un service est un travail fait pour toi : un trajet en bus, une coupe de cheveux.", "Товар — це річ: хліб, кросівки. Послуга — це робота, яку виконують для тебе: поїздка автобусом, стрижка.", "Towar to rzecz: chleb, buty. Usługa to praca wykonana dla ciebie: przejazd autobusem, strzyżenie.", "Un bien es un objeto: pan, zapatillas. Un servicio es un trabajo que hacen para ti: un viaje en autobús, un corte de pelo."),
            L("Un besoin est nécessaire pour vivre : manger, boire, se loger, se soigner, s'habiller. Une envie fait plaisir, mais on peut vivre sans.", "Потреба — це те, що необхідно для життя: їжа, вода, житло, лікування, одяг. Бажання — це те, що приносить радість, але без чого можна жити.", "Potrzeba to coś koniecznego do życia: jedzenie, picie, mieszkanie, leczenie, ubranie. Zachcianka sprawia radość, ale można bez niej żyć.", "Una necesidad es imprescindible para vivir: comer, beber, tener casa, cuidarse, vestirse. Un deseo da placer, pero se puede vivir sin él."),
            L("Un budget, c'est l'argent disponible pour une période. On ne peut pas tout acheter : il faut choisir.", "Бюджет — це гроші, які ти маєш на певний час. Усе купити не можна: треба вибирати.", "Budżet to pieniądze dostępne na pewien czas. Nie można kupić wszystkiego: trzeba wybierać.", "Un presupuesto es el dinero disponible para un periodo. No se puede comprar todo: hay que elegir.")
          ] } },
        { type: "activite", activite: "e1-act-besoin" },
        { type: "minitest", test: "test-e1-besoin" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Bien = un objet. Service = un travail fait pour toi.", "Товар = річ. Послуга = робота для тебе.", "Towar = rzecz. Usługa = praca dla ciebie.", "Bien = un objeto. Servicio = un trabajo para ti."),
          L("D'abord les besoins, ensuite les envies, sans dépasser le budget.", "Спершу потреби, потім бажання, не перевищуючи бюджет.", "Najpierw potrzeby, potem zachcianki, bez przekraczania budżetu.", "Primero las necesidades, luego los deseos, sin pasarse del presupuesto.")
        ] } }
      ] },

    { id: "e1-lire",
      titre: L("Que disent l'étiquette et le ticket ?", "Що кажуть цінник і чек?", "Co mówią etykieta i paragon?", "¿Qué dicen la etiqueta y el tique?"),
      objectif: L("Je compare des prix au kilo et je vérifie un ticket de caisse.", "Я порівнюю ціни за кілограм і перевіряю чек.", "Porównuję ceny za kilogram i sprawdzam paragon.", "Comparo precios por kilo y compruebo un tique."),
      criteres: [
        crit("e1-prixkilo", "Je compare deux produits grâce au prix au kilo.", "Я порівнюю два товари за ціною одного кілограма.", "Porównuję dwa produkty dzięki cenie za kilogram.", "Comparo dos productos con el precio por kilo."),
        crit("e1-ticket", "Je lis et je vérifie un ticket de caisse.", "Я читаю й перевіряю касовий чек.", "Czytam i sprawdzam paragon.", "Leo y compruebo un tique de caja.")
      ],
      etapes: [
        { type: "ressource", titre: L("Deux documents à lire", "Два документи для читання", "Dwa dokumenty do przeczytania", "Dos documentos para leer"),
          contenu: { textes: [
            L("Sur une étiquette, il y a souvent deux prix : le prix à payer et le prix au kilo (ou au litre).", "На ціннику часто дві ціни: ціна до сплати й ціна за кілограм (або літр).", "Na etykiecie często są dwie ceny: cena do zapłaty i cena za kilogram (lub litr).", "En una etiqueta suele haber dos precios: el precio a pagar y el precio por kilo (o litro)."),
            L("Le prix au kilo permet de comparer des paquets de tailles différentes.", "Ціна за кілограм дає змогу порівняти пачки різного розміру.", "Cena za kilogram pozwala porównać paczki różnej wielkości.", "El precio por kilo permite comparar paquetes de distinto tamaño."),
            L("Le ticket de caisse est la preuve de l'achat. Garde-le : il peut servir si le produit a un problème.", "Касовий чек — доказ покупки. Збережи його: він знадобиться, якщо з товаром щось не так.", "Paragon to dowód zakupu. Zachowaj go: przyda się, gdy produkt ma wadę.", "El tique es la prueba de la compra. Guárdalo: sirve si el producto tiene un problema.")
          ], docs: [DOC.riz, DOC.ticket] } },
        { type: "activite", activite: "e1-act-lire" },
        { type: "minitest", test: "test-e1-lire" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Le paquet le moins cher à la caisse n'est pas toujours le moins cher au kilo.", "Найдешевша на касі пачка не завжди найдешевша за кілограм.", "Najtańsza przy kasie paczka nie zawsze jest najtańsza za kilogram.", "El paquete más barato en caja no siempre es el más barato por kilo."),
          L("Je vérifie les lignes, le total et la monnaie rendue.", "Я перевіряю рядки, суму й решту.", "Sprawdzam pozycje, sumę i resztę.", "Compruebo las líneas, el total y el cambio.")
        ] } }
      ] },

    { id: "e1-ou",
      titre: L("Magasin, site ou seconde main ?", "Магазин, сайт чи вживані речі?", "Sklep, internet czy z drugiej ręki?", "¿Tienda, web o segunda mano?"),
      objectif: L("Je compare des façons d'acheter et je connais deux droits.", "Я порівнюю способи купівлі й знаю два права.", "Porównuję sposoby kupowania i znam dwa prawa.", "Comparo formas de comprar y conozco dos derechos."),
      criteres: [
        crit("e1-formes", "Je reconnais le commerce en magasin, en ligne et la consommation collaborative.", "Я розрізняю торгівлю в магазині, онлайн і спільне споживання.", "Rozpoznaję handel w sklepie, w internecie i konsumpcję współdzieloną.", "Reconozco el comercio en tienda, en línea y el consumo colaborativo."),
        crit("e1-comparer", "Je compare des offres avec plusieurs critères.", "Я порівнюю пропозиції за кількома критеріями.", "Porównuję oferty według kilku kryteriów.", "Comparo ofertas con varios criterios."),
        crit("e1-droits", "Je sais quand je peux changer d'avis et quand il y a une garantie.", "Я знаю, коли можу передумати і коли є гарантія.", "Wiem, kiedy mogę się rozmyślić i kiedy jest gwarancja.", "Sé cuándo puedo cambiar de opinión y cuándo hay garantía.")
      ],
      etapes: [
        { type: "ressource", titre: L("Trois façons d'acheter", "Три способи купувати", "Trzy sposoby kupowania", "Tres formas de comprar"),
          contenu: { textes: [
            L("Le commerce traditionnel : j'achète dans un magasin. L'e-commerce : j'achète sur internet.", "Традиційна торгівля: я купую в магазині. Інтернет-торгівля: купую в інтернеті.", "Handel tradycyjny: kupuję w sklepie. E-commerce: kupuję w internecie.", "Comercio tradicional: compro en una tienda. Comercio electrónico: compro por internet."),
            L("La consommation collaborative : des personnes partagent, prêtent, échangent ou revendent des objets entre elles.", "Спільне споживання: люди діляться речами, позичають, обмінюють або перепродають їх одне одному.", "Konsumpcja współdzielona: ludzie dzielą się rzeczami, pożyczają, wymieniają lub odsprzedają je sobie.", "Consumo colaborativo: las personas comparten, prestan, intercambian o revenden objetos entre sí."),
            L("Acheter de seconde main (un objet déjà utilisé) à une autre personne, c'est aussi de la consommation collaborative.", "Купити вживану річ (нею вже користувалися) в іншої людини — це теж спільне споживання.", "Kupienie rzeczy używanej od innej osoby to też konsumpcja współdzielona.", "Comprar de segunda mano (un objeto ya usado) a otra persona también es consumo colaborativo."),
            L("En Belgique, en 2025, presque 8 personnes sur 10 ont acheté en ligne. (Source : SPF Économie.)", "У Бельгії 2025 року майже 8 людей з 10 купували онлайн. (Джерело: SPF Économie, міністерство економіки.)", "W Belgii w 2025 roku prawie 8 na 10 osób kupowało w internecie. (Źródło: SPF Économie, ministerstwo gospodarki.)", "En Bélgica, en 2025, casi 8 de cada 10 personas compraron en línea. (Fuente: SPF Économie, ministerio de Economía.)")
          ], docs: [DOC.pull] } },
        { type: "ressource", titre: L("Mes droits quand j'achète", "Мої права під час покупки", "Moje prawa przy zakupach", "Mis derechos al comprar"),
          contenu: { textes: [
            L("Un vendeur professionnel fait du commerce : un magasin, une entreprise. Un particulier est une personne qui vend ses propres affaires.", "Професійний продавець займається торгівлею: магазин, фірма. Приватна особа — це людина, яка продає власні речі.", "Sprzedawca zawodowy zajmuje się handlem: sklep, firma. Osoba prywatna sprzedaje własne rzeczy.", "Un vendedor profesional se dedica al comercio: una tienda, una empresa. Un particular es una persona que vende sus propias cosas."),
            L("Achat en ligne à un vendeur professionnel de l'Union européenne : en général, tu as 14 jours pour changer d'avis, à partir du jour où tu reçois l'objet.", "Купівля онлайн у професійного продавця з Євросоюзу: зазвичай ти маєш 14 днів, щоб передумати, від дня отримання речі.", "Zakup w internecie od firmy z Unii Europejskiej: zwykle masz 14 dni na zmianę zdania, od dnia otrzymania rzeczy.", "Compra en línea a un vendedor profesional de la Unión Europea: en general tienes 14 días para cambiar de opinión, desde el día en que recibes el objeto."),
            L("Attention : renvoyer le colis peut être payant, et il y a des exceptions (par exemple un billet de concert).", "Увага: повернення посилки може бути платним, і є винятки (наприклад, квиток на концерт).", "Uwaga: odesłanie paczki może być płatne i są wyjątki (np. bilet na koncert).", "Atención: devolver el paquete puede costar dinero y hay excepciones (por ejemplo, una entrada de concierto)."),
            L("La garantie légale protège si un objet acheté à un vendeur professionnel a un défaut. Elle dure 2 ans.", "Гарантія за законом захищає, якщо річ, куплена в професійного продавця, має дефект. Вона діє 2 роки.", "Gwarancja ustawowa chroni, gdy rzecz kupiona od firmy ma wadę. Trwa 2 lata.", "La garantía legal protege si un objeto comprado a un vendedor profesional tiene un defecto. Dura 2 años."),
            L("Pour un objet d'occasion, le vendeur professionnel peut la réduire à 1 an, s'il le dit avant l'achat. Entre particuliers, cette garantie n'existe en principe pas.", "Для вживаної речі професійний продавець може скоротити її до 1 року, якщо скаже про це до покупки. Між приватними особами такої гарантії зазвичай немає.", "Dla rzeczy używanej firma może ją skrócić do 1 roku, jeśli powie o tym przed zakupem. Między osobami prywatnymi zasadniczo jej nie ma.", "En un objeto usado, el vendedor profesional puede reducirla a 1 año si lo dice antes de la compra. Entre particulares, en principio no existe.")
          ] } },
        { type: "activite", activite: "e1-act-ou" },
        { type: "minitest", test: "test-e1-ou" },
        { type: "synthese", titre: RETIENS, contenu: { liste: [
          L("Je compare le prix total (avec la livraison), l'état et mes droits.", "Я порівнюю загальну вартість (з доставкою), стан і свої права.", "Porównuję cenę całkowitą (z dostawą), stan i swoje prawa.", "Comparo el precio total (con envío), el estado y mis derechos."),
          L("En magasin, l'échange n'est en général pas obligatoire si l'objet n'a pas de défaut : je demande avant d'acheter.", "У магазині обмін зазвичай не обов'язковий, якщо річ без дефекту: питаю перед покупкою.", "W sklepie wymiana zwykle nie jest obowiązkowa, gdy rzecz nie ma wady: pytam przed zakupem.", "En una tienda, el cambio no suele ser obligatorio si no hay defecto: pregunto antes de comprar.")
        ] } }
      ] }
  );

  D.activites.push(
    { id: "e1-act-besoin", discipline: "eco", picto: null, motsAppris: [],
      titre: L("Je trie mon panier", "Я сортую свій кошик", "Porządkuję swój koszyk", "Ordeno mi cesta"),
      objectif: L("Je choisis avec un budget.", "Я вибираю в межах бюджету.", "Wybieram w ramach budżetu.", "Elijo con un presupuesto."),
      etapes: [
        CLASSER(L("CLASSE : un bien ou un service ?", "РОЗПОДІЛИ: товар чи послуга?", "PRZYPORZĄDKUJ: towar czy usługa?", "CLASIFICA: ¿bien o servicio?"),
          [bac("b", "Bien", "Товар", "Towar", "Bien"), bac("s", "Service", "Послуга", "Usługa", "Servicio")],
          [el("p", "du pain", "хліб", "chleb", "un pan", "b"), el("bus", "un trajet en bus", "поїздка автобусом", "przejazd autobusem", "un viaje en autobús", "s"), el("t", "un téléphone", "телефон", "telefon", "un teléfono", "b"), el("c", "une coupe chez le coiffeur", "стрижка в перукаря", "strzyżenie u fryzjera", "un corte de pelo", "s"), el("a", "un abonnement à des séries", "підписка на серіали", "abonament na seriale", "una suscripción a series", "s")],
          BRAVO, L("Pas encore. Peux-tu le toucher et le garder ?", "Ще ні. Чи можна це взяти в руки й залишити собі?", "Jeszcze nie. Czy można tego dotknąć i to zatrzymać?", "Todavía no. ¿Puedes tocarlo y quedártelo?"),
          [L("Un bien est un objet.", "Товар — це річ.", "Towar to rzecz.", "Un bien es un objeto.")]),
        CLASSER(L("L'hiver commence et Tom n'a pas de manteau. Il a faim. Il a déjà un téléphone qui marche. CLASSE : besoin ou envie ?", "Починається зима, а в Тома немає пальта. Він голодний. У нього вже є телефон, який працює. РОЗПОДІЛИ: потреба чи бажання?", "Zaczyna się zima, a Tom nie ma kurtki. Jest głodny. Ma już telefon, który działa. PRZYPORZĄDKUJ: potrzeba czy zachcianka?", "Empieza el invierno y Tom no tiene abrigo. Tiene hambre. Ya tiene un teléfono que funciona. CLASIFICA: ¿necesidad o deseo?"),
          [bac("b", "Besoin", "Потреба", "Potrzeba", "Necesidad"), bac("e", "Envie", "Бажання", "Zachcianka", "Deseo")],
          [el("r", "un repas", "їжа", "posiłek", "una comida", "b"), el("m", "un manteau", "пальто", "kurtka", "un abrigo", "b"), el("t", "un nouveau téléphone", "новий телефон", "nowy telefon", "un teléfono nuevo", "e"), el("j", "un jeu vidéo", "відеогра", "gra wideo", "un videojuego", "e")],
          BRAVO, L("Pas encore. Tom peut-il vivre sans ?", "Ще ні. Чи може Том жити без цього?", "Jeszcze nie. Czy Tom może bez tego żyć?", "Todavía no. ¿Puede Tom vivir sin ello?"),
          [L("Relis la situation de Tom.", "Ще раз прочитай про Тома.", "Przeczytaj jeszcze raz o Tomie.", "Vuelve a leer la situación de Tom.")]),
        { type: "nombre", picto: null, verbe: "CALCULE",
          consigne: L("Tom a 50 €. Il achète un repas (8 €) et un manteau (35 €). Combien lui reste-t-il ?", "У Тома 50 €. Він купує їжу (8 €) і пальто (35 €). Скільки в нього залишиться?", "Tom ma 50 €. Kupuje posiłek (8 €) i kurtkę (35 €). Ile mu zostanie?", "Tom tiene 50 €. Compra una comida (8 €) y un abrigo (35 €). ¿Cuánto le queda?"),
          reponse: 7, unite: "€",
          bravo: L("Oui : 50 − 8 − 35 = 7 €.", "Так: 50 − 8 − 35 = 7 €.", "Tak: 50 − 8 − 35 = 7 €.", "Sí: 50 − 8 − 35 = 7 €."),
          erreur: L("Pas encore. Additionne les achats, puis retire-les de 50 €.", "Ще ні. Спочатку додай ціни, потім відніми суму від 50 €.", "Jeszcze nie. Dodaj zakupy i odejmij od 50 €.", "Todavía no. Suma las compras y réstalas de 50 €."),
          aides: [L("8 + 35 = ?", "8 + 35 = ?", "8 + 35 = ?", "8 + 35 = ?")] },
        AUTO("CHOISIS : est-ce que tu sais choisir avec un budget ?", "ВИБЕРИ: чи вмієш ти вибирати в межах бюджету?", "WYBIERZ: czy umiesz wybierać w ramach budżetu?", "ELIGE: ¿sabes elegir con un presupuesto?")
      ] },

    { id: "e1-act-lire", discipline: "eco", picto: null, motsAppris: [],
      titre: L("Je mène l'enquête en caisse", "Я проводжу розслідування на касі", "Prowadzę śledztwo przy kasie", "Investigo en la caja"),
      objectif: L("Je lis une étiquette et un ticket.", "Я читаю цінник і чек.", "Czytam etykietę i paragon.", "Leo una etiqueta y un tique."),
      etapes: [
        CHOIX(L("Quel paquet est le moins cher AU KILO ?", "Яка пачка дешевша ЗА КІЛОГРАМ?", "Która paczka jest tańsza ZA KILOGRAM?", "¿Qué paquete es más barato POR KILO?"),
          [opt("b", "le paquet B", "пачка B", "paczka B", "el paquete B", true), opt("a", "le paquet A", "пачка A", "paczka A", "el paquete A"), opt("i", "les deux coûtent pareil", "обидві коштують однаково", "obie kosztują tyle samo", "los dos cuestan igual")],
          L("Oui : 2,40 € au kilo contre 3,00 €.", "Так: 2,40 € за кілограм проти 3,00 €.", "Tak: 2,40 € za kilogram wobec 3,00 €.", "Sí: 2,40 € el kilo frente a 3,00 €."),
          L("Pas encore. Regarde la petite ligne « / kg ».", "Ще ні. Подивись на рядок «/ kg».", "Jeszcze nie. Spójrz na linijkę „/ kg”.", "Todavía no. Mira la línea «/ kg»."),
          [L("Ne regarde pas seulement le grand prix.", "Дивись не лише на велику ціну.", "Nie patrz tylko na dużą cenę.", "No mires solo el precio grande.")], IMG(DOC.riz)),
        CHOIX(L("Sur le ticket, combien coûte UNE tablette de chocolat ?", "Скільки за чеком коштує ОДНА шоколадка?", "Ile według paragonu kosztuje JEDNA tabliczka czekolady?", "Según el tique, ¿cuánto cuesta UNA tableta de chocolate?"),
          [opt("2", "2 €", "2 €", "2 €", "2 €", true), opt("4", "4 €", "4 €", "4 €", "4 €"), opt("1", "1 €", "1 €", "1 €", "1 €")],
          L("Oui : 2 × 2 € = 4 €.", "Так: 2 × 2 € = 4 €.", "Tak: 2 × 2 € = 4 €.", "Sí: 2 × 2 € = 4 €."),
          L("Pas encore. 4 € est le prix des deux.", "Ще ні. 4 € — це ціна двох.", "Jeszcze nie. 4 € to cena dwóch.", "Todavía no. 4 € es el precio de las dos."),
          [L("Cherche « 2 x ».", "Знайди «2 x».", "Znajdź „2 x”.", "Busca «2 x».")], IMG(DOC.ticket)),
        { type: "nombre", picto: null, verbe: "CALCULE",
          consigne: L("Dans le même magasin, tu achètes 2 pains et 2 cahiers. Combien paies-tu ? (Ticket : pain 2,50 €, cahier 1,50 €.)", "У тому самому магазині ти купуєш 2 хлібини й 2 зошити. Скільки платиш? (Чек: хліб 2,50 €, зошит 1,50 €.)", "W tym sklepie kupujesz 2 chleby i 2 zeszyty. Ile płacisz? (Paragon: chleb 2,50 €, zeszyt 1,50 €.)", "En esa tienda compras 2 panes y 2 cuadernos. ¿Cuánto pagas? (Tique: pan 2,50 €, cuaderno 1,50 €.)"),
          reponse: 8, unite: "€",
          bravo: L("Oui : 5 € de pain + 3 € de cahiers = 8 €.", "Так: 5 € за хліб + 3 € за зошити = 8 €.", "Tak: 5 € za chleb + 3 € za zeszyty = 8 €.", "Sí: 5 € de pan + 3 € de cuadernos = 8 €."),
          erreur: L("Pas encore. Compte les deux pains et les deux cahiers.", "Ще ні. Порахуй дві хлібини й два зошити.", "Jeszcze nie. Policz dwa chleby i dwa zeszyty.", "Todavía no. Cuenta los dos panes y los dos cuadernos."),
          aides: [L("D'abord 2 × 2,50.", "Спершу 2 × 2,50.", "Najpierw 2 × 2,50.", "Primero 2 × 2,50.")] },
        CHOIX(L("VÉRIFIE : tu achètes un pain (2,50 €) et du lait (1,20 €). Le ticket dit : TOTAL 4,70 €. Que vois-tu ?", "ПЕРЕВІР: ти купуєш хліб (2,50 €) і молоко (1,20 €). У чеку: TOTAL 4,70 €. Що ти бачиш?", "SPRAWDŹ: kupujesz chleb (2,50 €) i mleko (1,20 €). Na paragonie: TOTAL 4,70 €. Co widzisz?", "COMPRUEBA: compras pan (2,50 €) y leche (1,20 €). El tique dice: TOTAL 4,70 €. ¿Qué ves?"),
          [opt("t", "on me demande 1 € de trop", "з мене беруть на 1 € більше", "liczą mi o 1 € za dużo", "me cobran 1 € de más", true), opt("j", "le total est juste", "сума правильна", "suma się zgadza", "el total es correcto"), opt("m", "il manque 1 € au magasin", "магазину бракує 1 €", "sklepowi brakuje 1 €", "a la tienda le falta 1 €")],
          L("Oui : 2,50 + 1,20 = 3,70 €. Je le signale à la caisse.", "Так: 2,50 + 1,20 = 3,70 €. Я кажу про це на касі.", "Tak: 2,50 + 1,20 = 3,70 €. Zgłaszam to przy kasie.", "Sí: 2,50 + 1,20 = 3,70 €. Lo digo en la caja."),
          L("Pas encore. Additionne toi-même les deux prix.", "Ще ні. Сам додай дві ціни.|Ще ні. Сама додай дві ціни.", "Jeszcze nie. Samodzielnie dodaj obie ceny.", "Todavía no. Suma tú los dos precios."),
          [L("2,50 + 1,20 = ?", "2,50 + 1,20 = ?", "2,50 + 1,20 = ?", "2,50 + 1,20 = ?")]),
        AUTO("CHOISIS : est-ce que tu sais lire une étiquette et un ticket ?", "ВИБЕРИ: чи вмієш ти читати цінник і чек?", "WYBIERZ: czy umiesz czytać etykietę i paragon?", "ELIGE: ¿sabes leer una etiqueta y un tique?")
      ] },

    { id: "e1-act-ou", discipline: "eco", picto: null, motsAppris: [],
      titre: L("Où acheter mon pull ?", "Де купити светр?", "Gdzie kupić sweter?", "¿Dónde compro mi jersey?"),
      objectif: L("Je compare trois offres.", "Я порівнюю три пропозиції.", "Porównuję trzy oferty.", "Comparo tres ofertas."),
      etapes: [
        CLASSER(L("CLASSE chaque situation.", "РОЗПОДІЛИ ситуації.", "PRZYPORZĄDKUJ sytuacje.", "CLASIFICA cada situación."),
          [bac("m", "Magasin", "Магазин", "Sklep", "Tienda"), bac("l", "En ligne", "Онлайн", "W internecie", "En línea"), bac("c", "Collaboratif", "Спільне споживання", "Współdzielenie", "Colaborativo")],
          [el("v", "j'essaie des baskets et je paie à la caisse", "я міряю кросівки й розраховуюся на касі", "przymierzam buty i płacę przy kasie", "me pruebo zapatillas y pago en caja", "m"), el("s", "je commande sur un site et un colis arrive", "я замовляю на сайті, приходить посилка", "zamawiam na stronie i przychodzi paczka", "pido en una web y llega un paquete", "l"), el("p", "une voisine me prête sa perceuse", "сусідка позичає мені дриль", "sąsiadka pożycza mi wiertarkę", "una vecina me presta su taladro", "c"), el("e", "j'échange des livres avec un ami", "ми з другом обмінюємося книжками", "wymieniam książki z przyjacielem", "intercambio libros con un amigo", "c")],
          BRAVO, L("Pas encore. Qui vend ou prête ? Où ?", "Ще ні. Хто продає чи позичає? Де?", "Jeszcze nie. Kto sprzedaje lub pożycza? Gdzie?", "Todavía no. ¿Quién vende o presta? ¿Dónde?"),
          [L("Collaboratif = entre personnes.", "Спільне споживання = між людьми.", "Współdzielenie = między ludźmi.", "Colaborativo = entre personas.")]),
        { type: "nombre", picto: null, verbe: "CALCULE",
          consigne: L("Regarde le tableau. Quel est le prix TOTAL du pull sur le site internet ?", "Подивись на таблицю. Яка ЗАГАЛЬНА вартість светра на сайті?", "Spójrz na tabelę. Ile wynosi CAŁKOWITA cena swetra w internecie?", "Mira la tabla. ¿Cuál es el precio TOTAL del jersey en la web?"),
          reponse: 29, unite: "€", image: DOC.pull.src, legendeImage: DOC.pull.legende,
          bravo: L("Oui : 24 + 5 = 29 €.", "Так: 24 + 5 = 29 €.", "Tak: 24 + 5 = 29 €.", "Sí: 24 + 5 = 29 €."),
          erreur: L("Pas encore. N'oublie pas la livraison.", "Ще ні. Не забудь про доставку.", "Jeszcze nie. Pamiętaj o dostawie.", "Todavía no. No olvides el envío."),
          aides: [L("Prix du pull + frais de livraison.", "Ціна светра + доставка.", "Cena swetra + dostawa.", "Precio del jersey + envío.")] },
        ECRIRE(L("Quelle offre choisis-tu pour le pull ? ÉCRIS ton choix et une raison.", "Яку пропозицію ти вибираєш? НАПИШИ свій вибір і одну причину.", "Którą ofertę wybierasz? NAPISZ wybór i jeden powód.", "¿Qué oferta eliges? ESCRIBE tu elección y una razón."),
          ["Je choisis", "parce que"], "Je choisis…",
          [L("Il n'y a pas une seule bonne réponse. Pense au prix, à l'état, à l'essayage et aux droits.", "Немає єдиної правильної відповіді. Подумай про ціну, стан, примірку та права.", "Nie ma jednej dobrej odpowiedzi. Pomyśl o cenie, stanie, przymiarce i prawach.", "No hay una sola respuesta correcta. Piensa en el precio, el estado, la prueba y los derechos.")]),
        AUTO("CHOISIS : est-ce que tu sais comparer des offres ?", "ВИБЕРИ: чи вмієш ти порівнювати пропозиції?", "WYBIERZ: czy umiesz porównywać oferty?", "ELIGE: ¿sabes comparar ofertas?")
      ] }
  );

  const T2 = Object.assign({}, DOC.ticket, { n: 1 });
  P.tests.push(
    { id: "test-e1-besoin", titre: L("Mini-test : besoin ou envie", "Міні-тест: потреба чи бажання", "Mini-test: potrzeba czy zachcianka", "Mini-prueba: necesidad o deseo"),
      questions: [
        Q("e1-besoin-envie", L("CHOISIS : quel achat est un SERVICE ?", "ВИБЕРИ: яка покупка є ПОСЛУГОЮ?", "WYBIERZ: który zakup to USŁUGA?", "ELIGE: ¿qué compra es un SERVICIO?"),
          [o("la réparation d'un écran", "ремонт екрана", "naprawa ekranu", "la reparación de una pantalla", true), o("un écran de remplacement", "новий екран на заміну", "nowy ekran na wymianę", "una pantalla de repuesto"), o("un téléphone reconditionné", "відновлений телефон", "odnowiony telefon", "un teléfono reacondicionado")],
          L("La réparation est un travail. L'écran et le téléphone sont des objets.", "Ремонт — це робота. Екран і телефон — це речі.", "Naprawa to praca. Ekran i telefon to rzeczy.", "La reparación es un trabajo. La pantalla y el teléfono son objetos.")),
        Q("e1-besoin-envie", L("CHOISIS : dans quel cas des baskets neuves sont-elles surtout une ENVIE ?", "ВИБЕРИ: коли нові кросівки — це передусім БАЖАННЯ?", "WYBIERZ: kiedy nowe buty to przede wszystkim ZACHCIANKA?", "ELIGE: ¿en qué caso unas zapatillas nuevas son sobre todo un DESEO?"),
          [o("ma paire actuelle est en bon état", "моя теперішня пара в доброму стані", "moja obecna para jest w dobrym stanie", "mi par actual está en buen estado", true), o("ma seule paire est trouée", "моя єдина пара дірява", "moja jedyna para jest dziurawa", "mi único par está roto"), o("plus rien n'est à ma taille", "жодне взуття мені не за розміром", "nic nie pasuje na mój rozmiar", "ya nada es de mi talla")],
          L("Le même objet peut être un besoin ou une envie : cela dépend de la situation.", "Та сама річ може бути потребою або бажанням: це залежить від ситуації.", "Ta sama rzecz może być potrzebą albo zachcianką: to zależy od sytuacji.", "El mismo objeto puede ser necesidad o deseo: depende de la situación.")),
        Q("e1-budget", L("CALCULE : j'ai 20 €. Je paie un sandwich (4 €) et un cahier (2 €). Combien me MANQUE-t-il pour un jeu à 18 € ?", "ПОРАХУЙ: у мене 20 €. Я плачу за бутерброд (4 €) і зошит (2 €). Скільки мені БРАКУЄ на гру за 18 €?", "POLICZ: mam 20 €. Płacę za kanapkę (4 €) i zeszyt (2 €). Ile mi BRAKUJE na grę za 18 €?", "CALCULA: tengo 20 €. Pago un bocadillo (4 €) y un cuaderno (2 €). ¿Cuánto me FALTA para un juego de 18 €?"),
          [n("4 €", true), n("2 €"), n("6 €")],
          L("Il reste 20 − 6 = 14 €. Il manque 18 − 14 = 4 €.", "Залишається 20 − 6 = 14 €. Бракує 18 − 14 = 4 €.", "Zostaje 20 − 6 = 14 €. Brakuje 18 − 14 = 4 €.", "Quedan 20 − 6 = 14 €. Faltan 18 − 14 = 4 €."))
      ] },
    { id: "test-e1-lire", titre: L("Mini-test : étiquette et ticket", "Міні-тест: цінник і чек", "Mini-test: etykieta i paragon", "Mini-prueba: etiqueta y tique"),
      questions: [
        Q("e1-prixkilo", L("CALCULE : fromage A, 250 g à 3 €. Fromage B, 500 g à 5 €. Quel est le prix AU KILO du moins cher ?", "ПОРАХУЙ: сир A — 250 г за 3 €. Сир B — 500 г за 5 €. Яка ціна ЗА КІЛОГРАМ дешевшого?", "POLICZ: ser A — 250 g za 3 €. Ser B — 500 g za 5 €. Jaka jest cena ZA KILOGRAM tańszego?", "CALCULA: queso A, 250 g por 3 €. Queso B, 500 g por 5 €. ¿Cuál es el precio POR KILO del más barato?"),
          [n("10 €", true), n("12 €"), n("5 €")],
          L("A : 4 × 3 = 12 € le kilo. B : 2 × 5 = 10 € le kilo.", "A: 4 × 3 = 12 € за кілограм. B: 2 × 5 = 10 € за кілограм.", "A: 4 × 3 = 12 € za kilogram. B: 2 × 5 = 10 € za kilogram.", "A: 4 × 3 = 12 € el kilo. B: 2 × 5 = 10 € el kilo.")),
        Q("e1-ticket", L("CALCULE : si le client n'achète pas de chocolat, quel est le total ?", "ПОРАХУЙ: якщо клієнт не купує шоколад, яка буде сума?", "POLICZ: jeśli klient nie kupuje czekolady, ile wynosi suma?", "CALCULA: si el cliente no compra chocolate, ¿cuál es el total?"),
          [n("8 €", true), n("10 €"), n("6 €")],
          L("Il y a 2 tablettes : 4 € en tout. 12 − 4 = 8 €.", "Там 2 плитки: разом 4 €. 12 − 4 = 8 €.", "Są 2 tabliczki: razem 4 €. 12 − 4 = 8 €.", "Hay 2 tabletas: 4 € en total. 12 − 4 = 8 €."), T2)
      ] },
    { id: "test-e1-ou", titre: L("Mini-test : acheter et ses droits", "Міні-тест: покупки й права", "Mini-test: zakupy i prawa", "Mini-prueba: comprar y derechos"),
      questions: [
        Q("e1-formes", L("CHOISIS : quel achat est de la consommation collaborative ?", "ВИБЕРИ: яка покупка є спільним споживанням?", "WYBIERZ: który zakup to konsumpcja współdzielona?", "ELIGE: ¿qué compra es consumo colaborativo?"),
          [o("le vieux vélo d'une voisine", "старий велосипед сусідки", "stary rower sąsiadki", "la bici vieja de una vecina", true), o("un vélo d'exposition en magasin", "виставковий велосипед у магазині", "rower z wystawy w sklepie", "una bici de exposición en una tienda"), o("un vélo neuf sur un site", "новий велосипед на сайті", "nowy rower w sklepie internetowym", "una bici nueva en una web")],
          L("La voisine est un particulier : l'objet passe d'une personne à une autre.", "Сусідка — приватна особа: річ переходить від людини до людини.", "Sąsiadka to osoba prywatna: rzecz przechodzi od człowieka do człowieka.", "La vecina es un particular: el objeto pasa de una persona a otra.")),
        Q("e1-droits", L("CALCULE : tu commandes un pull le 1er mars sur le site d'un magasin belge. Tu le reçois le 5 mars. En général, jusqu'à quand peux-tu changer d'avis ?", "ПОРАХУЙ: 1 березня ти замовляєш светр на сайті бельгійського магазину. Отримуєш його 5 березня. До якого дня зазвичай можна передумати?", "POLICZ: 1 marca zamawiasz sweter na stronie belgijskiego sklepu. Dostajesz go 5 marca. Do kiedy zwykle możesz zmienić zdanie?", "CALCULA: el 1 de marzo pides un jersey en la web de una tienda belga. Lo recibes el 5 de marzo. En general, ¿hasta cuándo puedes cambiar de opinión?"),
          [o("le 19 mars", "до 19 березня", "do 19 marca", "el 19 de marzo", true), o("le 15 mars", "до 15 березня", "do 15 marca", "el 15 de marzo"), o("le 31 mars", "до 31 березня", "do 31 marca", "el 31 de marzo")],
          L("On compte 14 jours à partir de la réception : 5 + 14 = 19.", "14 днів рахують від отримання: 5 + 14 = 19.", "14 dni liczy się od otrzymania: 5 + 14 = 19.", "Los 14 días se cuentan desde la recepción: 5 + 14 = 19.")),
        Q("e1-comparer", L("CALCULE : livraison comprise, combien économises-tu sur le site par rapport au magasin ?", "ПОРАХУЙ: з доставкою — скільки ти заощаджуєш на сайті порівняно з магазином?", "POLICZ: razem z dostawą — ile oszczędzasz w internecie w porównaniu ze sklepem?", "CALCULA: con el envío incluido, ¿cuánto ahorras en la web respecto a la tienda?"),
          [n("1 €", true), n("6 €"), n("5 €")],
          L("Site : 24 + 5 = 29 €. Magasin : 30 €. La différence est 1 €.", "Сайт: 24 + 5 = 29 €. Магазин: 30 €. Різниця — 1 €.", "Internet: 24 + 5 = 29 €. Sklep: 30 €. Różnica to 1 €.", "Web: 24 + 5 = 29 €. Tienda: 30 €. La diferencia es 1 €."), DOC.pull)
      ] },
    { id: "bilan-eco-consommer", titre: L("Test de fin : je consomme", "Підсумковий тест: я споживаю", "Test końcowy: kupuję i używam", "Prueba final: yo consumo"),
      questions: [
        Q("e1-comparer", L("CHOISIS : tu veux un pull neuf, payer moins de 30 € en tout et pouvoir changer d'avis. Quelle offre ?", "ВИБЕРИ: ти хочеш новий светр, заплатити разом менше 30 € і мати змогу передумати. Яка пропозиція?", "WYBIERZ: chcesz nowy sweter, zapłacić razem mniej niż 30 € i móc zmienić zdanie. Która oferta?", "ELIGE: quieres un jersey nuevo, pagar menos de 30 € en total y poder cambiar de opinión. ¿Qué oferta?"),
          [o("le site internet", "сайт", "strona internetowa", "la web", true), o("le magasin", "магазин", "sklep", "la tienda"), o("le particulier", "приватна особа", "osoba prywatna", "el particular")],
          L("Site : neuf, 29 € avec la livraison, 14 jours pour changer d'avis.", "Сайт: новий, 29 € з доставкою, 14 днів, щоб передумати.", "Internet: nowy, 29 € z dostawą, 14 dni na zmianę zdania.", "Web: nuevo, 29 € con el envío, 14 días para cambiar de opinión."), DOC.pull),
        Q("e1-comparer", L("CHOISIS : un ami dit : « Le particulier est toujours le meilleur choix. » Quel fait du tableau montre un risque ?", "ВИБЕРИ: друг каже: «Приватна особа — завжди найкращий вибір». Який факт із таблиці показує ризик?", "WYBIERZ: kolega mówi: „Osoba prywatna to zawsze najlepszy wybór”. Który fakt z tabeli pokazuje ryzyko?", "ELIGE: un amigo dice: «El particular es siempre la mejor opción». ¿Qué dato de la tabla muestra un riesgo?"),
          [o("il n'y a pas de garantie légale", "немає гарантії за законом", "nie ma gwarancji ustawowej", "no hay garantía legal", true), o("il n'y a pas de frais de livraison", "немає плати за доставку", "nie ma kosztów dostawy", "no hay gastos de envío"), o("on peut essayer avant de payer", "можна приміряти до оплати", "można przymierzyć przed zapłatą", "se puede probar antes de pagar")],
          L("Sans garantie légale, un défaut peut rester à ta charge.", "Без гарантії за законом за дефект, можливо, платитимеш ти.", "Bez gwarancji ustawowej za wadę możesz płacić z własnej kieszeni.", "Sin garantía legal, un defecto puede quedar a tu cargo."), DOC.pull),
        Q("e1-comparer", L("CHOISIS la phrase qui est une OPINION.", "ВИБЕРИ речення, яке є ДУМКОЮ.", "WYBIERZ zdanie, które jest OPINIĄ.", "ELIGE la frase que es una OPINIÓN."),
          [o("Le particulier est le meilleur choix.", "Приватна особа — найкращий вибір.", "Osoba prywatna to najlepszy wybór.", "El particular es la mejor opción.", true), o("Le particulier est le moins cher.", "У приватної особи найдешевше.", "U osoby prywatnej jest najtaniej.", "El particular es el más barato."), o("Le particulier vend un pull déjà porté.", "Приватна особа продає вживаний светр.", "Osoba prywatna sprzedaje używany sweter.", "El particular vende un jersey usado.")],
          L("« Meilleur » dépend de ce qui compte pour toi. Le prix se vérifie.", "«Найкращий» залежить від того, що для тебе важливо. Ціну можна перевірити.", "„Najlepszy” zależy od tego, co jest dla ciebie ważne. Cenę można sprawdzić.", "«Mejor» depende de lo que te importa. El precio se puede comprobar."), DOC.pull),
        Q("e1-prixkilo", L("CALCULE : pour 2 kg de riz, tu prends 2 paquets B au lieu de 4 paquets A. Combien économises-tu ?", "ПОРАХУЙ: щоб мати 2 кг рису, ти береш 2 пачки B замість 4 пачок A. Скільки ти заощаджуєш?", "POLICZ: chcesz mieć 2 kg ryżu i bierzesz 2 paczki B zamiast 4 paczek A. Ile oszczędzasz?", "CALCULA: para tener 2 kg de arroz, coges 2 paquetes B en vez de 4 paquetes A. ¿Cuánto ahorras?"),
          [n("1,20 €", true), n("0,90 €"), n("3,60 €")],
          L("4 × 1,50 € = 6,00 € ; 2 × 2,40 € = 4,80 € ; la différence est 1,20 €.", "4 × 1,50 € = 6,00 €; 2 × 2,40 € = 4,80 €; різниця — 1,20 €.", "4 × 1,50 € = 6,00 €; 2 × 2,40 € = 4,80 €; różnica to 1,20 €.", "4 × 1,50 € = 6,00 €; 2 × 2,40 € = 4,80 €; la diferencia es 1,20 €."), DOC.riz),
        Q("e1-ticket", L("CALCULE : le pain et le cahier ensemble, c'est quelle part du total ?", "ПОРАХУЙ: хліб і зошит разом — це яка частина всієї суми?", "POLICZ: chleb i zeszyt razem to jaka część całej sumy?", "CALCULA: el pan y el cuaderno juntos, ¿qué parte del total son?"),
          [o("un tiers", "третина", "jedna trzecia", "un tercio", true), o("la moitié", "половина", "połowa", "la mitad"), o("un quart", "чверть", "jedna czwarta", "un cuarto")],
          L("2,50 € + 1,50 € = 4 €. Et 4 €, c'est un tiers de 12 €.", "2,50 € + 1,50 € = 4 €. А 4 € — це третина від 12 €.", "2,50 € + 1,50 € = 4 €. A 4 € to jedna trzecia z 12 €.", "2,50 € + 1,50 € = 4 €. Y 4 € es un tercio de 12 €."), T2),
        Q("e1-droits", L("CHOISIS : 5 mois après l'achat en magasin, une couture mal faite de ton pull neuf lâche. Qu'est-ce qui est juste ?", "ВИБЕРИ: через 5 місяців після покупки в магазині на новому светрі розходиться погано зроблений шов. Що правильно?", "WYBIERZ: 5 miesięcy po zakupie w sklepie w nowym swetrze puszcza źle zrobiony szew. Co jest prawdą?", "ELIGE: 5 meses después de la compra en la tienda, una costura mal hecha de tu jersey nuevo se abre. ¿Qué es correcto?"),
          [o("la garantie légale peut encore jouer", "гарантія за законом ще може діяти", "gwarancja ustawowa może jeszcze działać", "la garantía legal todavía puede aplicarse", true), o("c'est trop tard : on avait 14 jours", "уже пізно: було лише 14 днів", "za późno: było tylko 14 dni", "es tarde: solo había 14 días"), o("la garantie vaut seulement en ligne", "гарантія діє лише для покупок онлайн", "gwarancja działa tylko w internecie", "la garantía solo vale en línea")],
          L("Les 14 jours servent à changer d'avis. Pour un défaut, la garantie dure 2 ans.", "14 днів — щоб передумати. Для дефекту гарантія діє 2 роки.", "14 dni służy do zmiany zdania. Na wadę gwarancja trwa 2 lata.", "Los 14 días son para cambiar de opinión. Para un defecto, la garantía dura 2 años.")),
        Q("e1-besoin-envie", L("CHOISIS : Lina n'a plus de chaussures à sa taille. Elle veut la marque la plus chère. Qu'est-ce qui est juste ?", "ВИБЕРИ: у Ліни немає взуття її розміру. Вона хоче найдорожчу марку. Що правильно?", "WYBIERZ: Lina nie ma butów w swoim rozmiarze. Chce najdroższej marki. Co jest prawdą?", "ELIGE: Lina no tiene zapatos de su talla. Quiere la marca más cara. ¿Qué es correcto?"),
          [o("chaussures : besoin ; marque : envie", "взуття — потреба; марка — бажання", "buty: potrzeba; marka: zachcianka", "zapatos: necesidad; marca: deseo", true), o("chaussures : envie ; marque : besoin", "взуття — бажання; марка — потреба", "buty: zachcianka; marka: potrzeba", "zapatos: deseo; marca: necesidad"), o("chaussures et marque : deux besoins", "і взуття, і марка — потреби", "buty i marka: dwie potrzeby", "zapatos y marca: dos necesidades")],
          L("Se chausser est nécessaire ; choisir une marque fait plaisir.", "Взуття необхідне; марка — для задоволення.", "Buty są konieczne; marka to przyjemność.", "Calzarse es necesario; la marca es un gusto.")),
        Q("e1-budget", L("CALCULE : Lina a 60 €. Elle doit garder 10 € pour le bus et veut un jeu à 8 €. Quel est le prix maximum pour ses chaussures ?", "ПОРАХУЙ: у Ліни 60 €. Їй треба залишити 10 € на автобус, і вона хоче гру за 8 €. Скільки щонайбільше можна витратити на взуття?", "POLICZ: Lina ma 60 €. Musi zostawić 10 € na autobus i chce grę za 8 €. Ile najwięcej może wydać na buty?", "CALCULA: Lina tiene 60 €. Debe guardar 10 € para el autobús y quiere un juego de 8 €. ¿Cuál es el precio máximo para sus zapatos?"),
          [n("42 €", true), n("50 €"), n("52 €")],
          L("60 − 10 − 8 = 42 €.", "60 − 10 − 8 = 42 €.", "60 − 10 − 8 = 42 €.", "60 − 10 − 8 = 42 €.")),
        Q("e1-formes", L("CHOISIS : quel exemple est de l'e-commerce ?", "ВИБЕРИ: що є інтернет-торгівлею?", "WYBIERZ: który przykład to e-commerce?", "ELIGE: ¿qué ejemplo es comercio electrónico?"),
          [o("je paie sur un site, puis je retire le colis au magasin", "я плачу на сайті, а потім забираю посилку в магазині", "płacę na stronie, a potem odbieram paczkę w sklepie", "pago en una web y luego recojo el paquete en la tienda", true), o("je regarde le prix sur un site, puis j'achète à la caisse", "я дивлюся ціну на сайті, а потім купую на касі", "sprawdzam cenę w internecie, a potem kupuję przy kasie", "miro el precio en una web y luego compro en caja"), o("je photographie un article, puis je le paie au vendeur", "я фотографую товар, а потім плачу продавцю", "fotografuję towar, a potem płacę sprzedawcy", "fotografío un artículo y luego se lo pago al vendedor")],
          L("Ce qui compte : l'achat se fait sur internet, même si je vais chercher le colis.", "Головне: покупку роблять в інтернеті, навіть якщо за посилкою йдеш сам.|Головне: покупку роблять в інтернеті, навіть якщо за посилкою йдеш сама.", "Liczy się to, że kupujesz przez internet, nawet jeśli sam odbierasz paczkę.|Liczy się to, że kupujesz przez internet, nawet jeśli sama odbierasz paczkę.", "Lo importante: la compra se hace por internet, aunque vayas a recoger el paquete."))
      ] }
  );
})();
