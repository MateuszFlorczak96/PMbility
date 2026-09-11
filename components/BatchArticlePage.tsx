type Locale = "pl" | "en";

type ArticleBlock = {
  title: string;
  text: string;
  items?: string[];
};

type ArticleRow = {
  first: string;
  second: string;
  third?: string;
};

type ArticleCopy = {
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  backToBlog: string;
  category: string;
  title: string;
  date: string;
  lead: string;
  image: string;
  imageAlt: string;
  introTitle: string;
  introText: string;
  blocksTitle: string;
  blocksLead: string;
  blocks: ArticleBlock[];
  tableTitle: string;
  tableHeaders: string[];
  tableRows: ArticleRow[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

type ArticleId =
  | "opa"
  | "oligopoly"
  | "fastTrackingCrashing"
  | "swot"
  | "leadershipModels"
  | "assumptionLog"
  | "droppedBaton"
  | "smart"
  | "agileInterdependence"
  | "ccb"
  | "riskResponse"
  | "tuckman";

const nav = {
  pl: [
    { label: "Strona główna", href: "/pl" },
    { label: "O mnie", href: "/pl/o-mnie" },
    { label: "Portfolio", href: "/pl/portfolio" },
    { label: "Blog", href: "/pl/blog" },
    { label: "Kontakt", href: "/pl/kontakt" },
    { label: "Kalkulatory", href: "/pl/kalkulatory" }
  ],
  en: [
    { label: "Home", href: "/en" },
    { label: "About me", href: "/en/o-mnie" },
    { label: "Portfolio", href: "/en/portfolio" },
    { label: "Blog", href: "/en/blog" },
    { label: "Contact", href: "/en/kontakt" },
    { label: "Calculators", href: "/en/kalkulatory" }
  ]
};

const contact = {
  pl: [
    { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
    { label: "+48 664-490-214", href: "tel:+48664490214" }
  ],
  en: [
    { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
    { label: "+48 664-490-214", href: "tel:+48664490214" }
  ]
};

const articles: Record<ArticleId, Record<Locale, ArticleCopy>> = {
  opa: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/organizational-process-assets-opa" },
      backToBlog: "Wróć do bloga",
      category: "PMI i organizacja",
      title: "Aktywa procesów organizacyjnych (OPA)",
      date: "03 października 2025",
      lead: "OPA to firmowa pamięć projektu: procedury, szablony, lekcje wyniesione i wiedza, która pomaga prowadzić kolejne inicjatywy sprawniej.",
      image: "/images/blog/opa.png",
      imageAlt: "Grafika o aktywach procesów organizacyjnych",
      introTitle: "Czym są OPA?",
      introText:
        "Aktywa procesów organizacyjnych, czyli Organizational Process Assets, to zasoby wiedzy, standardów i doświadczeń, które organizacja wykorzystuje podczas planowania oraz realizacji projektów. OPA pomagają zespołowi nie zaczynać od zera i korzystać z tego, co już zostało sprawdzone.",
      blocksTitle: "Co może wchodzić w skład OPA?",
      blocksLead: "W praktyce OPA obejmują zarówno formalne procedury, jak i mniej formalną wiedzę zebraną po wcześniejszych projektach.",
      blocks: [
        { title: "Standardy i procedury", text: "Opisują sposób prowadzenia projektów, raportowania, kontroli zmian, zarządzania ryzykiem i zatwierdzania rezultatów.", items: ["polityki projektowe", "instrukcje jakości", "procesy akceptacji"] },
        { title: "Szablony i narzędzia", text: "Ułatwiają szybkie przygotowanie dokumentacji i zachowanie spójności pracy między projektami.", items: ["karta projektu", "rejestr ryzyk", "plan komunikacji"] },
        { title: "Lekcje wyniesione", text: "Pokazują, co zadziałało, co nie zadziałało i jakie decyzje warto powtórzyć lub zmienić w kolejnych projektach.", items: ["retrospektywy", "raporty końcowe", "baza wiedzy"] }
      ],
      tableTitle: "OPA w praktyce",
      tableHeaders: ["Obszar", "Przykład", "Wartość dla projektu"],
      tableRows: [
        { first: "Planowanie", second: "Szablon harmonogramu", third: "Szybszy start i mniej pominiętych elementów" },
        { first: "Ryzyko", second: "Historyczne rejestry ryzyk", third: "Lepsza identyfikacja zagrożeń" },
        { first: "Jakość", second: "Checklisty odbioru", third: "Spójne kryteria akceptacji" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "Dobrze utrzymywane OPA zwiększają dojrzałość projektową organizacji. Pozwalają korzystać z doświadczeń, ograniczać chaos i szybciej podejmować decyzje oparte na praktyce.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/aktywa-procesow-organizacyjnych-opa-organizational-process-assets" },
      backToBlog: "Back to blog",
      category: "PMI and organization",
      title: "Organizational Process Assets (OPA)",
      date: "October 3, 2025",
      lead: "OPA are the organization's project memory: procedures, templates, lessons learned, and knowledge that help future initiatives run better.",
      image: "/images/blog/opa.png",
      imageAlt: "Graphic about organizational process assets",
      introTitle: "What are OPA?",
      introText:
        "Organizational Process Assets are knowledge resources, standards, and experiences used when planning and delivering projects. They help the team avoid starting from scratch and reuse what has already been proven.",
      blocksTitle: "What can OPA include?",
      blocksLead: "In practice, OPA include both formal procedures and less formal knowledge gathered from previous projects.",
      blocks: [
        { title: "Standards and procedures", text: "They describe how projects are run, reported, changed, risk-managed, and accepted.", items: ["project policies", "quality instructions", "approval processes"] },
        { title: "Templates and tools", text: "They speed up documentation and keep project work consistent across teams.", items: ["project charter", "risk register", "communication plan"] },
        { title: "Lessons learned", text: "They show what worked, what did not, and which decisions should be repeated or changed.", items: ["retrospectives", "closing reports", "knowledge base"] }
      ],
      tableTitle: "OPA in practice",
      tableHeaders: ["Area", "Example", "Value for the project"],
      tableRows: [
        { first: "Planning", second: "Schedule template", third: "Faster start and fewer missed elements" },
        { first: "Risk", second: "Historical risk registers", third: "Better threat identification" },
        { first: "Quality", second: "Acceptance checklists", third: "Consistent acceptance criteria" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "Well-maintained OPA increase project maturity. They help teams reuse experience, reduce chaos, and make decisions based on practical evidence.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  oligopoly: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/oligopoly-market-controlled-by-few-players" },
      backToBlog: "Wróć do bloga",
      category: "Biznes i strategia",
      title: "Oligopol - rynek pod kontrolą kilku graczy",
      date: "03 października 2025",
      lead: "Oligopol opisuje rynek, na którym kilka silnych firm ma znaczący wpływ na ceny, warunki konkurencji i zachowania klientów.",
      image: "/images/blog/oligopoly.png",
      imageAlt: "Grafika o oligopolu",
      introTitle: "Czym jest oligopol?",
      introText:
        "Oligopol to struktura rynku, w której działa niewielka liczba dużych podmiotów. Każdy z nich obserwuje działania konkurentów, bo decyzje jednej firmy mogą szybko zmienić sytuację pozostałych.",
      blocksTitle: "Cechy rynku oligopolistycznego",
      blocksLead: "W oligopolu konkurencja istnieje, ale jest mocno zależna od strategicznych decyzji kilku największych graczy.",
      blocks: [
        { title: "Niewielu dostawców", text: "Rynek jest zdominowany przez kilka firm, które mają wysokie udziały i rozpoznawalne marki." },
        { title: "Bariery wejścia", text: "Nowym firmom trudno wejść na rynek przez koszty, technologię, regulacje lub przewagę skali." },
        { title: "Wzajemna zależność", text: "Zmiana ceny, kampania lub innowacja jednego gracza wpływa na reakcje pozostałych." }
      ],
      tableTitle: "Jak oligopol wpływa na rynek?",
      tableHeaders: ["Obszar", "Skutek", "Znaczenie"],
      tableRows: [
        { first: "Ceny", second: "Mogą być stabilne lub kontrolowane przez liderów", third: "Klient ma mniej gwałtownych zmian, ale też mniej presji cenowej" },
        { first: "Innowacje", second: "Firmy inwestują, aby utrzymać pozycję", third: "Konkurencja często przenosi się na jakość i technologię" },
        { first: "Wejście na rynek", second: "Jest trudne i kosztowne", third: "Nowi gracze potrzebują silnej przewagi" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "Oligopol wymaga myślenia strategicznego, bo firmy nie działają w próżni. Każda decyzja cenowa, produktowa lub komunikacyjna może wywołać odpowiedź konkurencji.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/oligopol-rynek-pod-kontrola-kilku-graczy" },
      backToBlog: "Back to blog",
      category: "Business and strategy",
      title: "Oligopoly - a market controlled by a few players",
      date: "October 3, 2025",
      lead: "Oligopoly describes a market where a few strong companies significantly influence prices, competition, and customer behavior.",
      image: "/images/blog/oligopoly.png",
      imageAlt: "Graphic about oligopoly",
      introTitle: "What is an oligopoly?",
      introText:
        "An oligopoly is a market structure with a small number of large players. Each company watches its competitors because one firm's decision can quickly change the position of the others.",
      blocksTitle: "Features of an oligopolistic market",
      blocksLead: "Competition exists, but it is strongly shaped by the strategic decisions of the largest players.",
      blocks: [
        { title: "Few suppliers", text: "The market is dominated by several companies with strong shares and recognizable brands." },
        { title: "Entry barriers", text: "New firms struggle to enter because of cost, technology, regulations, or scale advantages." },
        { title: "Mutual dependency", text: "A price change, campaign, or innovation by one player affects the responses of others." }
      ],
      tableTitle: "How oligopoly affects the market",
      tableHeaders: ["Area", "Effect", "Meaning"],
      tableRows: [
        { first: "Prices", second: "May be stable or shaped by leaders", third: "Customers see fewer sharp changes, but also less price pressure" },
        { first: "Innovation", second: "Firms invest to keep their position", third: "Competition often moves to quality and technology" },
        { first: "Market entry", second: "Difficult and expensive", third: "New entrants need a strong advantage" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "Oligopoly requires strategic thinking because firms do not act in isolation. Every pricing, product, or communication decision can trigger a competitive response.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  fastTrackingCrashing: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/fast-tracking-and-crashing-schedule-compression" },
      backToBlog: "Wróć do bloga",
      category: "Harmonogram projektu",
      title: "Fast Tracking i Crashing - techniki przyspieszania harmonogramu projektu",
      date: "03 października 2025",
      lead: "Fast tracking i crashing pomagają skrócić czas projektu, ale każda z tych technik ma inny koszt i inne ryzyko.",
      image: "/images/blog/fast-tracking-crashing.png",
      imageAlt: "Grafika o fast trackingu i crashingu",
      introTitle: "Po co kompresować harmonogram?",
      introText:
        "Kompresja harmonogramu jest potrzebna, gdy projekt musi zakończyć się szybciej, ale zakres pozostaje bez zmian. Dwie klasyczne techniki PMI to fast tracking oraz crashing.",
      blocksTitle: "Dwie techniki skracania projektu",
      blocksLead: "Wybór techniki zależy od zależności między zadaniami, dostępności zasobów i akceptowalnego poziomu ryzyka.",
      blocks: [
        { title: "Fast Tracking", text: "Polega na wykonywaniu części prac równolegle, choć pierwotnie były zaplanowane sekwencyjnie.", items: ["skraca czas", "zwiększa ryzyko poprawek", "wymaga mocnej koordynacji"] },
        { title: "Crashing", text: "Polega na dodaniu zasobów lub kosztów, aby skrócić czas trwania zadań na ścieżce krytycznej.", items: ["zwiększa koszt", "działa tylko dla wybranych aktywności", "wymaga analizy opłacalności"] },
        { title: "Ścieżka krytyczna", text: "Obie techniki mają sens głównie tam, gdzie skracane zadania realnie wpływają na datę końcową projektu." }
      ],
      tableTitle: "Fast tracking vs crashing",
      tableHeaders: ["Technika", "Największy koszt", "Największe ryzyko"],
      tableRows: [
        { first: "Fast Tracking", second: "Koordynacja i potencjalne poprawki", third: "Prace równoległe mogą ujawnić zależności zbyt późno" },
        { first: "Crashing", second: "Dodatkowe zasoby, nadgodziny lub dostawcy", third: "Wzrost kosztów bez proporcjonalnego skrócenia czasu" },
        { first: "Obie techniki", second: "Wymagają kontroli ścieżki krytycznej", third: "Mogą pogorszyć jakość, jeśli są użyte mechanicznie" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "Fast tracking zwykle zwiększa ryzyko, a crashing zwiększa koszt. Najpierw warto sprawdzić ścieżkę krytyczną i dopiero potem decydować, które działania naprawdę skrócą projekt.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/fast-tracking-i-crashing-techniki-przyspieszania-harmonogramu-projektu" },
      backToBlog: "Back to blog",
      category: "Project schedule",
      title: "Fast Tracking and Crashing - schedule compression techniques",
      date: "October 3, 2025",
      lead: "Fast tracking and crashing help shorten a project, but each technique has a different cost and risk profile.",
      image: "/images/blog/fast-tracking-crashing.png",
      imageAlt: "Graphic about fast tracking and crashing",
      introTitle: "Why compress the schedule?",
      introText:
        "Schedule compression is needed when a project must finish sooner while scope remains unchanged. Two classic PMI techniques are fast tracking and crashing.",
      blocksTitle: "Two ways to shorten a project",
      blocksLead: "The right technique depends on task dependencies, resource availability, and acceptable risk.",
      blocks: [
        { title: "Fast Tracking", text: "Running some activities in parallel even though they were originally planned sequentially.", items: ["shortens time", "increases rework risk", "requires strong coordination"] },
        { title: "Crashing", text: "Adding resources or cost to shorten activities on the critical path.", items: ["increases cost", "works only for selected activities", "requires cost-benefit analysis"] },
        { title: "Critical path", text: "Both techniques matter mainly where shortened activities truly affect the project finish date." }
      ],
      tableTitle: "Fast tracking vs crashing",
      tableHeaders: ["Technique", "Main cost", "Main risk"],
      tableRows: [
        { first: "Fast Tracking", second: "Coordination and potential rework", third: "Parallel work may reveal dependencies too late" },
        { first: "Crashing", second: "Additional resources, overtime, or vendors", third: "Higher cost without proportional time reduction" },
        { first: "Both", second: "Require critical path control", third: "Can reduce quality when used mechanically" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "Fast tracking usually increases risk, while crashing increases cost. Check the critical path first, then decide which actions will actually shorten the project.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  swot: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/swot-analysis-strategic-assessment" },
      backToBlog: "Wróć do bloga",
      category: "Strategia",
      title: "Analiza SWOT - ocena strategiczna projektu i organizacji",
      date: "03 października 2025",
      lead: "SWOT pomaga uporządkować mocne strony, słabości, szanse i zagrożenia przed podjęciem decyzji strategicznych.",
      image: "/images/blog/swot.png",
      imageAlt: "Grafika o analizie SWOT",
      introTitle: "Czym jest analiza SWOT?",
      introText:
        "Analiza SWOT to prosta metoda oceny sytuacji projektu, produktu lub organizacji. Łączy spojrzenie wewnętrzne, czyli mocne i słabe strony, ze spojrzeniem zewnętrznym, czyli szansami i zagrożeniami.",
      blocksTitle: "Cztery pola SWOT",
      blocksLead: "Siła SWOT polega na tym, że wymusza spojrzenie na decyzję z kilku perspektyw naraz.",
      blocks: [
        { title: "Strengths - mocne strony", text: "To przewagi, zasoby i kompetencje, które wspierają projekt." },
        { title: "Weaknesses - słabe strony", text: "To ograniczenia, luki kompetencyjne, zależności lub problemy wewnętrzne." },
        { title: "Opportunities - szanse", text: "To korzystne trendy, potrzeby rynku, technologie lub okazje biznesowe." },
        { title: "Threats - zagrożenia", text: "To czynniki zewnętrzne, które mogą utrudnić osiągnięcie celu." }
      ],
      tableTitle: "Jak wykorzystać SWOT?",
      tableHeaders: ["Pytanie", "Przykład", "Działanie"],
      tableRows: [
        { first: "Jak użyć mocnych stron?", second: "Doświadczenie zespołu", third: "Przypisać ekspertów do krytycznych prac" },
        { first: "Jak ograniczyć słabości?", second: "Brak kompetencji", third: "Zaplanować szkolenie lub wsparcie zewnętrzne" },
        { first: "Jak wykorzystać szanse?", second: "Nowy trend rynkowy", third: "Przyspieszyć walidację rozwiązania" },
        { first: "Jak zabezpieczyć zagrożenia?", second: "Nowa regulacja", third: "Dodać ryzyko do rejestru i plan reakcji" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "SWOT jest wartościowy wtedy, gdy kończy się decyzjami, a nie samą tabelą. Najlepiej łączyć go z planem działań, właścicielami tematów i konkretnymi terminami.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/analiza-swot-ocena-strategiczna-projektu-i-organizacji" },
      backToBlog: "Back to blog",
      category: "Strategy",
      title: "SWOT Analysis - strategic assessment of a project and organization",
      date: "October 3, 2025",
      lead: "SWOT helps structure strengths, weaknesses, opportunities, and threats before strategic decisions.",
      image: "/images/blog/swot.png",
      imageAlt: "Graphic about SWOT analysis",
      introTitle: "What is SWOT analysis?",
      introText:
        "SWOT is a simple method for assessing a project, product, or organization. It combines an internal view, strengths and weaknesses, with an external view, opportunities and threats.",
      blocksTitle: "Four SWOT fields",
      blocksLead: "SWOT is useful because it forces several decision perspectives at once.",
      blocks: [
        { title: "Strengths", text: "Advantages, resources, and competencies that support the project." },
        { title: "Weaknesses", text: "Limitations, skill gaps, dependencies, or internal problems." },
        { title: "Opportunities", text: "Favorable trends, market needs, technologies, or business openings." },
        { title: "Threats", text: "External factors that may make the goal harder to achieve." }
      ],
      tableTitle: "How to use SWOT",
      tableHeaders: ["Question", "Example", "Action"],
      tableRows: [
        { first: "How to use strengths?", second: "Team experience", third: "Assign experts to critical work" },
        { first: "How to reduce weaknesses?", second: "Skill gap", third: "Plan training or external support" },
        { first: "How to use opportunities?", second: "New market trend", third: "Accelerate solution validation" },
        { first: "How to address threats?", second: "New regulation", third: "Add risk and response plan" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "SWOT is valuable when it leads to decisions, not just a table. It works best with actions, owners, and deadlines.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  leadershipModels: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/leadership-models-different-styles-one-goal" },
      backToBlog: "Wróć do bloga",
      category: "Przywództwo",
      title: "Modele przywództwa - różne style, jeden cel: skuteczne kierowanie zespołem",
      date: "03 października 2025",
      lead: "Skuteczne przywództwo polega na dobraniu stylu do ludzi, sytuacji, dojrzałości zespołu i celu projektu.",
      image: "/images/blog/leadership-models.png",
      imageAlt: "Grafika o modelach przywództwa",
      introTitle: "Dlaczego styl przywództwa ma znaczenie?",
      introText:
        "W projektach lider nie działa zawsze tak samo. Inaczej prowadzi zespół kryzysowy, inaczej zespół ekspercki, a jeszcze inaczej grupę, która dopiero buduje zaufanie. Modele przywództwa pomagają świadomie dobrać sposób działania.",
      blocksTitle: "Wybrane modele przywództwa",
      blocksLead: "Każdy model wzmacnia inny aspekt pracy lidera: wizję, służenie zespołowi, decyzje albo dopasowanie do sytuacji.",
      blocks: [
        { title: "Przywództwo transformacyjne", text: "Koncentruje się na wizji, inspiracji i zmianie. Dobrze działa, gdy zespół potrzebuje kierunku oraz sensu." },
        { title: "Przywództwo służebne", text: "Lider usuwa przeszkody i wspiera rozwój ludzi. Szczególnie pasuje do zespołów zwinnych." },
        { title: "Przywództwo sytuacyjne", text: "Styl zarządzania zależy od kompetencji i samodzielności zespołu w danym zadaniu." },
        { title: "Przywództwo transakcyjne", text: "Opiera się na jasnych oczekiwaniach, nagrodach i kontroli wykonania." }
      ],
      tableTitle: "Dobór stylu do sytuacji",
      tableHeaders: ["Sytuacja", "Pasujący styl", "Dlaczego"],
      tableRows: [
        { first: "Zmiana organizacyjna", second: "Transformacyjny", third: "Potrzebna jest wizja i energia do działania" },
        { first: "Zespół doświadczony", second: "Służebny", third: "Lider wspiera, a nie blokuje samodzielności" },
        { first: "Nowy członek zespołu", second: "Sytuacyjny", third: "Zakres wsparcia zależy od poziomu kompetencji" },
        { first: "Praca regulowana", second: "Transakcyjny", third: "Liczy się przewidywalność i zgodność z procesem" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "Najlepsi liderzy nie trzymają się jednego stylu za wszelką cenę. Obserwują kontekst i dobierają sposób prowadzenia ludzi do tego, czego projekt oraz zespół naprawdę potrzebują.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/modele-przywodztwa-rozne-style-jeden-cel-skuteczne-kierowanie-zespolem" },
      backToBlog: "Back to blog",
      category: "Leadership",
      title: "Leadership models - different styles, one goal",
      date: "October 3, 2025",
      lead: "Effective leadership means matching the style to people, context, team maturity, and project goals.",
      image: "/images/blog/leadership-models.png",
      imageAlt: "Graphic about leadership models",
      introTitle: "Why does leadership style matter?",
      introText:
        "A project leader does not work the same way in every situation. A crisis team, an expert team, and a newly formed team all need different leadership behaviors.",
      blocksTitle: "Selected leadership models",
      blocksLead: "Each model strengthens a different leadership aspect: vision, service, decisions, or situational fit.",
      blocks: [
        { title: "Transformational leadership", text: "Focuses on vision, inspiration, and change. Useful when the team needs direction and meaning." },
        { title: "Servant leadership", text: "The leader removes obstacles and supports people's growth. It fits agile teams especially well." },
        { title: "Situational leadership", text: "Management style depends on the team's competence and independence in a given task." },
        { title: "Transactional leadership", text: "Based on clear expectations, rewards, and execution control." }
      ],
      tableTitle: "Matching style to context",
      tableHeaders: ["Situation", "Useful style", "Why"],
      tableRows: [
        { first: "Organizational change", second: "Transformational", third: "Vision and energy are needed" },
        { first: "Experienced team", second: "Servant", third: "The leader supports independence" },
        { first: "New team member", second: "Situational", third: "Support depends on competence level" },
        { first: "Regulated work", second: "Transactional", third: "Predictability and process compliance matter" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "The best leaders do not force one style everywhere. They observe the context and choose the approach that the project and team really need.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  assumptionLog: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/assumption-log-in-project-management" },
      backToBlog: "Wróć do bloga",
      category: "Dokumentacja projektu",
      title: "Assumption Log - dziennik założeń i ograniczeń w projekcie",
      date: "03 października 2025",
      lead: "Assumption Log porządkuje założenia, ograniczenia i niepewności, zanim zmienią się w problemy projektowe.",
      image: "/images/blog/assumption-log.png",
      imageAlt: "Grafika o Assumption Log",
      introTitle: "Czym jest Assumption Log?",
      introText:
        "Assumption Log to dokument lub rejestr, w którym zespół zapisuje założenia i ograniczenia wpływające na projekt. Pomaga śledzić, co przyjęto jako prawdziwe, co wymaga potwierdzenia i jakie ryzyko wynika z niepewności.",
      blocksTitle: "Co warto zapisywać?",
      blocksLead: "Dobry rejestr założeń jest krótki, aktualny i używany podczas przeglądów ryzyka oraz planowania.",
      blocks: [
        { title: "Założenia", text: "Przyjęte warunki, które uznajemy za prawdziwe do czasu potwierdzenia.", items: ["dostępność dostawcy", "termin decyzji klienta", "stabilność wymagań"] },
        { title: "Ograniczenia", text: "Granice, których projekt musi przestrzegać.", items: ["budżet", "termin", "regulacje", "dostępność zasobów"] },
        { title: "Właściciele i status", text: "Każdy wpis powinien mieć osobę odpowiedzialną, termin weryfikacji i aktualny status." }
      ],
      tableTitle: "Przykładowe pola rejestru",
      tableHeaders: ["Pole", "Cel", "Przykład"],
      tableRows: [
        { first: "Założenie", second: "Opis tego, co przyjmujemy", third: "API partnera będzie dostępne w maju" },
        { first: "Wpływ", second: "Konsekwencja dla projektu", third: "Opóźnienie integracji przy braku API" },
        { first: "Weryfikacja", second: "Jak potwierdzimy założenie", third: "Spotkanie z partnerem do końca sprintu" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "Assumption Log pomaga zamienić niepewność w kontrolowany temat. Dzięki temu założenia nie znikają w notatkach, lecz są regularnie sprawdzane i powiązane z ryzykiem.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/assumption-log-dziennik-zalozen-i-ograniczen-w-projekcie" },
      backToBlog: "Back to blog",
      category: "Project documentation",
      title: "Assumption Log in project management",
      date: "October 3, 2025",
      lead: "An Assumption Log organizes assumptions, constraints, and uncertainty before they turn into project issues.",
      image: "/images/blog/assumption-log.png",
      imageAlt: "Graphic about Assumption Log",
      introTitle: "What is an Assumption Log?",
      introText:
        "An Assumption Log is a document or register where the team records assumptions and constraints that affect the project. It helps track what is considered true, what needs confirmation, and what risk comes from uncertainty.",
      blocksTitle: "What should be recorded?",
      blocksLead: "A good assumption log is short, current, and used during risk reviews and planning.",
      blocks: [
        { title: "Assumptions", text: "Accepted conditions considered true until confirmed.", items: ["vendor availability", "client decision date", "requirements stability"] },
        { title: "Constraints", text: "Boundaries that the project must respect.", items: ["budget", "deadline", "regulations", "resource availability"] },
        { title: "Owners and status", text: "Each entry should have an owner, verification date, and current status." }
      ],
      tableTitle: "Example fields",
      tableHeaders: ["Field", "Purpose", "Example"],
      tableRows: [
        { first: "Assumption", second: "What we assume", third: "Partner API will be available in May" },
        { first: "Impact", second: "Project consequence", third: "Integration delay if API is not ready" },
        { first: "Verification", second: "How it will be confirmed", third: "Partner meeting by sprint end" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "An Assumption Log turns uncertainty into a managed topic. Assumptions do not disappear into notes; they are reviewed and connected to risk.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  droppedBaton: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/dropped-baton-in-project-management" },
      backToBlog: "Wróć do bloga",
      category: "Współpraca zespołu",
      title: "Opuszczona pałeczka (Dropped Baton) w zarządzaniu projektami",
      date: "03 października 2025",
      lead: "Dropped Baton opisuje sytuację, w której odpowiedzialność nie zostaje skutecznie przekazana między osobami lub etapami projektu.",
      image: "/images/blog/dropped-baton.png",
      imageAlt: "Grafika o dropped baton w projektach",
      introTitle: "Co oznacza opuszczona pałeczka?",
      introText:
        "Metafora dropped baton pochodzi ze sztafety. W projektach oznacza moment, w którym zadanie, decyzja lub informacja nie przechodzi płynnie do kolejnej osoby. Efektem są opóźnienia, powtórki pracy i niejasna odpowiedzialność.",
      blocksTitle: "Gdzie najczęściej powstaje problem?",
      blocksLead: "Opuszczona pałeczka zwykle pojawia się na styku ról, procesów i zespołów.",
      blocks: [
        { title: "Przekazanie zadań", text: "Nowa osoba nie otrzymuje kontekstu, decyzji i oczekiwanego rezultatu." },
        { title: "Zmiana etapu", text: "Praca przechodzi z analizy do wdrożenia albo z developmentu do testów bez jasnych kryteriów gotowości." },
        { title: "Komunikacja", text: "Informacja trafia do części osób, ale nie do tych, które mają podjąć działanie." }
      ],
      tableTitle: "Jak temu zapobiegać?",
      tableHeaders: ["Ryzyko", "Objaw", "Dobre działanie"],
      tableRows: [
        { first: "Niejasny właściciel", second: "Nikt nie czuje odpowiedzialności", third: "Ustalić ownera i termin" },
        { first: "Brak kryteriów", second: "Praca wraca z poprawkami", third: "Zdefiniować Definition of Done" },
        { first: "Słabe przekazanie", second: "Nowa osoba pyta o podstawy", third: "Użyć krótkiego handover checklist" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "Dropped Baton nie jest tylko błędem komunikacyjnym. To sygnał, że w projekcie trzeba poprawić przejścia między rolami, odpowiedzialność i rytm przekazywania pracy.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/opuszczona-paleczka-dropped-baton-w-zarzadzaniu-projektami" },
      backToBlog: "Back to blog",
      category: "Team collaboration",
      title: "Dropped Baton in project management",
      date: "October 3, 2025",
      lead: "Dropped Baton describes a situation where responsibility is not effectively transferred between people or project stages.",
      image: "/images/blog/dropped-baton.png",
      imageAlt: "Graphic about dropped baton in projects",
      introTitle: "What does dropped baton mean?",
      introText:
        "The metaphor comes from relay racing. In projects, it means that a task, decision, or information does not move smoothly to the next person, causing delays, rework, and unclear ownership.",
      blocksTitle: "Where does it happen most often?",
      blocksLead: "Dropped baton issues usually appear between roles, processes, and teams.",
      blocks: [
        { title: "Task handover", text: "The next person does not receive context, decisions, or expected outcomes." },
        { title: "Stage transition", text: "Work moves from analysis to implementation or from development to testing without readiness criteria." },
        { title: "Communication", text: "Information reaches some people, but not those who need to act." }
      ],
      tableTitle: "How to prevent it",
      tableHeaders: ["Risk", "Symptom", "Good action"],
      tableRows: [
        { first: "Unclear owner", second: "No one feels responsible", third: "Set owner and deadline" },
        { first: "Missing criteria", second: "Work returns with rework", third: "Define Definition of Done" },
        { first: "Weak handover", second: "The next person asks basics", third: "Use a short handover checklist" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "Dropped Baton is more than a communication mistake. It signals that project handovers, ownership, and work transitions need improvement.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  smart: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/smart-goals-in-project-management-pmi" },
      backToBlog: "Wróć do bloga",
      category: "Cele projektowe",
      title: "SMART - formułowanie celów w projektach zgodnie z metodyką PMI",
      date: "03 października 2025",
      lead: "SMART pomaga zamienić ogólną intencję w cel, który można zrozumieć, zmierzyć i rozliczyć.",
      image: "/images/blog/smart-goals.png",
      imageAlt: "Grafika o celach SMART",
      introTitle: "Czym jest SMART?",
      introText:
        "SMART to popularna metoda definiowania celów. W projektach pomaga uniknąć niejasnych deklaracji i ustalić, co dokładnie ma zostać osiągnięte, w jakim czasie oraz po czym poznamy sukces.",
      blocksTitle: "Elementy SMART",
      blocksLead: "Każda litera przypomina o jednym kryterium dobrze sformułowanego celu.",
      blocks: [
        { title: "Specific - konkretny", text: "Cel powinien jasno mówić, co ma zostać osiągnięte." },
        { title: "Measurable - mierzalny", text: "Musi istnieć sposób sprawdzenia postępu i wyniku." },
        { title: "Achievable - osiągalny", text: "Cel powinien być ambitny, ale realny przy dostępnych zasobach." },
        { title: "Relevant - istotny", text: "Cel musi wspierać potrzeby biznesowe lub projektowe." },
        { title: "Time-bound - określony w czasie", text: "Cel wymaga konkretnego terminu lub horyzontu czasowego." }
      ],
      tableTitle: "Przykład doprecyzowania celu",
      tableHeaders: ["Wersja", "Opis", "Ocena"],
      tableRows: [
        { first: "Niejasna", second: "Poprawić komunikację w zespole", third: "Brakuje miary i terminu" },
        { first: "SMART", second: "Do końca kwartału skrócić średni czas odpowiedzi na pytania zespołu do 24 godzin", third: "Cel jest konkretny i mierzalny" },
        { first: "Kontrola", second: "Pomiar co tydzień w tablicy projektowej", third: "Postęp jest widoczny" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "SMART nie gwarantuje sukcesu, ale daje zespołowi wspólną definicję celu. Dzięki temu łatwiej planować działania, mierzyć postęp i rozmawiać o priorytetach.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/smart-formulowanie-celow-w-projektach-zgodnie-z-metodyka-pmi" },
      backToBlog: "Back to blog",
      category: "Project goals",
      title: "SMART goals in project management",
      date: "October 3, 2025",
      lead: "SMART turns a broad intention into a goal that can be understood, measured, and reviewed.",
      image: "/images/blog/smart-goals.png",
      imageAlt: "Graphic about SMART goals",
      introTitle: "What is SMART?",
      introText:
        "SMART is a popular method for defining goals. In projects, it helps avoid vague declarations and clarify what should be achieved, by when, and how success will be recognized.",
      blocksTitle: "SMART elements",
      blocksLead: "Each letter represents one criterion of a well-defined goal.",
      blocks: [
        { title: "Specific", text: "The goal clearly states what should be achieved." },
        { title: "Measurable", text: "There is a way to check progress and results." },
        { title: "Achievable", text: "The goal is ambitious but realistic with available resources." },
        { title: "Relevant", text: "The goal supports business or project needs." },
        { title: "Time-bound", text: "The goal has a clear deadline or time horizon." }
      ],
      tableTitle: "Example goal refinement",
      tableHeaders: ["Version", "Description", "Assessment"],
      tableRows: [
        { first: "Vague", second: "Improve team communication", third: "No measure or deadline" },
        { first: "SMART", second: "By quarter end, reduce average response time to team questions to 24 hours", third: "Specific and measurable" },
        { first: "Control", second: "Weekly measurement on the project board", third: "Progress is visible" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "SMART does not guarantee success, but it gives the team a shared definition of the goal. This makes planning, measuring progress, and prioritization easier.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  agileInterdependence: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/agile-declaration-of-interdependence" },
      backToBlog: "Wróć do bloga",
      category: "Agile",
      title: "Deklaracja Współzależności Agile (Declaration of Interdependence)",
      date: "03 października 2025",
      lead: "Deklaracja Współzależności Agile podkreśla, że wartość powstaje przez współpracę ludzi, klientów i zespołów.",
      image: "/images/blog/agile-interdependence.png",
      imageAlt: "Grafika o Deklaracji Współzależności Agile",
      introTitle: "O co chodzi w deklaracji?",
      introText:
        "Declaration of Interdependence uzupełnia zwinne myślenie o zarządzaniu projektami. Pokazuje, że sukces nie wynika z pracy pojedynczych osób w izolacji, lecz ze świadomej współzależności, przepływu wartości i wspólnej odpowiedzialności.",
      blocksTitle: "Najważniejsze zasady",
      blocksLead: "Deklaracja koncentruje się na wartości, niepewności, współpracy i adaptacji.",
      blocks: [
        { title: "Wartość dla klienta", text: "Decyzje projektowe powinny stale odnosić się do realnej wartości dostarczanej odbiorcy." },
        { title: "Wspólna odpowiedzialność", text: "Zespół, interesariusze i klient współtworzą wynik, zamiast przerzucać odpowiedzialność między sobą." },
        { title: "Adaptacja do zmiany", text: "Plany są ważne, ale muszą reagować na wiedzę pojawiającą się w trakcie projektu." }
      ],
      tableTitle: "Co to oznacza w projekcie?",
      tableHeaders: ["Zasada", "Praktyka", "Efekt"],
      tableRows: [
        { first: "Współpraca", second: "Częsty kontakt z interesariuszami", third: "Mniej zaskoczeń i szybsza informacja zwrotna" },
        { first: "Wartość", second: "Priorytetyzacja backlogu", third: "Najważniejsze elementy powstają wcześniej" },
        { first: "Adaptacja", second: "Regularne przeglądy i retrospektywy", third: "Zespół koryguje sposób pracy" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "Deklaracja Współzależności przypomina, że projekt jest systemem naczyń połączonych. Dobre rezultaty wymagają współpracy, zaufania i gotowości do uczenia się.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/deklaracja-wspolzaleznosci-agile-declaration-of-interdependence" },
      backToBlog: "Back to blog",
      category: "Agile",
      title: "Agile Declaration of Interdependence",
      date: "October 3, 2025",
      lead: "The Agile Declaration of Interdependence emphasizes that value is created through collaboration between people, clients, and teams.",
      image: "/images/blog/agile-interdependence.png",
      imageAlt: "Graphic about the Agile Declaration of Interdependence",
      introTitle: "What is the declaration about?",
      introText:
        "The Declaration of Interdependence complements agile project management thinking. It shows that success does not come from isolated individual work, but from conscious interdependence, value flow, and shared responsibility.",
      blocksTitle: "Key principles",
      blocksLead: "The declaration focuses on value, uncertainty, collaboration, and adaptation.",
      blocks: [
        { title: "Customer value", text: "Project decisions should constantly refer to real value delivered to the recipient." },
        { title: "Shared responsibility", text: "The team, stakeholders, and customer co-create the outcome instead of shifting responsibility." },
        { title: "Adaptation to change", text: "Plans matter, but they must respond to knowledge discovered during the project." }
      ],
      tableTitle: "What it means in a project",
      tableHeaders: ["Principle", "Practice", "Effect"],
      tableRows: [
        { first: "Collaboration", second: "Frequent stakeholder contact", third: "Fewer surprises and faster feedback" },
        { first: "Value", second: "Backlog prioritization", third: "The most important elements are delivered earlier" },
        { first: "Adaptation", second: "Regular reviews and retrospectives", third: "The team improves the way it works" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "The Declaration of Interdependence reminds us that a project is a connected system. Good outcomes require collaboration, trust, and willingness to learn.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  ccb: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/change-control-board-ccb" },
      backToBlog: "Wróć do bloga",
      category: "Kontrola zmian",
      title: "Change Control Board (zarząd kontroli zmian - CCB)",
      date: "03 października 2025",
      lead: "CCB pomaga oceniać, zatwierdzać lub odrzucać zmiany w projekcie tak, aby zakres, czas i budżet pozostawały pod kontrolą.",
      image: "/images/blog/ccb.png",
      imageAlt: "Grafika o Change Control Board",
      introTitle: "Czym jest CCB?",
      introText:
        "Change Control Board to grupa osób odpowiedzialnych za formalną ocenę wniosków o zmianę. CCB analizuje wpływ zmiany na zakres, harmonogram, koszty, jakość, ryzyko i interesariuszy.",
      blocksTitle: "Jak działa kontrola zmian?",
      blocksLead: "CCB daje projektowi jasny rytm decyzyjny i chroni zespół przed chaotycznym dopisywaniem zakresu.",
      blocks: [
        { title: "Zgłoszenie zmiany", text: "Wniosek opisuje potrzebę, uzasadnienie, wpływ i oczekiwany rezultat." },
        { title: "Analiza wpływu", text: "Zespół ocenia konsekwencje dla harmonogramu, budżetu, jakości i ryzyka." },
        { title: "Decyzja CCB", text: "Zmiana może zostać zatwierdzona, odrzucona, odłożona albo skierowana do doprecyzowania." }
      ],
      tableTitle: "Typowe role w CCB",
      tableHeaders: ["Rola", "Perspektywa", "Wkład"],
      tableRows: [
        { first: "Sponsor", second: "Biznes", third: "Ocena wartości i priorytetu" },
        { first: "Kierownik projektu", second: "Plan projektu", third: "Wpływ na czas, koszt i zakres" },
        { first: "Eksperci", second: "Technologia lub proces", third: "Realność wykonania i ryzyka" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "CCB nie ma blokować zmian, lecz pomagać podejmować je świadomie. Dzięki temu projekt może reagować na potrzeby biznesu bez utraty kontroli nad zakresem.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/change-control-board-zarzad-kontroli-zmian-ccb" },
      backToBlog: "Back to blog",
      category: "Change control",
      title: "Change Control Board (CCB)",
      date: "October 3, 2025",
      lead: "A CCB helps assess, approve, or reject project changes so scope, time, and budget remain under control.",
      image: "/images/blog/ccb.png",
      imageAlt: "Graphic about Change Control Board",
      introTitle: "What is a CCB?",
      introText:
        "A Change Control Board is a group responsible for formal review of change requests. It analyzes the effect of a change on scope, schedule, cost, quality, risk, and stakeholders.",
      blocksTitle: "How change control works",
      blocksLead: "A CCB gives the project a clear decision rhythm and protects the team from chaotic scope additions.",
      blocks: [
        { title: "Change request", text: "The request describes the need, justification, impact, and expected result." },
        { title: "Impact analysis", text: "The team evaluates schedule, budget, quality, and risk consequences." },
        { title: "CCB decision", text: "The change may be approved, rejected, deferred, or sent back for clarification." }
      ],
      tableTitle: "Typical CCB roles",
      tableHeaders: ["Role", "Perspective", "Contribution"],
      tableRows: [
        { first: "Sponsor", second: "Business", third: "Value and priority assessment" },
        { first: "Project manager", second: "Project plan", third: "Impact on time, cost, and scope" },
        { first: "Experts", second: "Technology or process", third: "Feasibility and risk assessment" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "A CCB is not meant to block change. It helps teams make changes consciously so the project can respond to business needs without losing scope control.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  riskResponse: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi" },
      backToBlog: "Wróć do bloga",
      category: "Risk management",
      title: "Ryzyka w projektach - strategie reakcji według PMI",
      date: "03 października 2025",
      lead: "PMI opisuje różne reakcje na ryzyka negatywne i pozytywne, żeby projekt świadomie ograniczał zagrożenia oraz wykorzystywał szanse.",
      image: "/images/blog/risk-management.png",
      imageAlt: "Grafika o strategiach reakcji na ryzyko",
      introTitle: "Dlaczego reakcja na ryzyko jest ważna?",
      introText:
        "Samo wpisanie ryzyka do rejestru nie wystarcza. Każde istotne ryzyko wymaga strategii reakcji, właściciela i działań, które zmniejszą zagrożenie albo zwiększą prawdopodobieństwo wykorzystania szansy.",
      blocksTitle: "Strategie dla zagrożeń",
      blocksLead: "Dla ryzyk negatywnych zespół wybiera sposób ograniczenia wpływu na projekt.",
      blocks: [
        { title: "Unikanie", text: "Zmiana planu, aby wyeliminować zagrożenie lub jego przyczynę." },
        { title: "Łagodzenie", text: "Zmniejszenie prawdopodobieństwa lub wpływu ryzyka." },
        { title: "Transfer", text: "Przeniesienie części odpowiedzialności na inny podmiot, np. ubezpieczyciela lub dostawcę." },
        { title: "Akceptacja", text: "Świadome przyjęcie ryzyka, często z rezerwą lub planem awaryjnym." }
      ],
      tableTitle: "Strategie dla szans",
      tableHeaders: ["Strategia", "Cel", "Przykład"],
      tableRows: [
        { first: "Eksploatacja", second: "Zapewnić wystąpienie szansy", third: "Przydzielić najlepszy zespół do krytycznej okazji" },
        { first: "Wzmocnienie", second: "Zwiększyć prawdopodobieństwo lub wpływ", third: "Dodać zasoby do obiecującego rozwiązania" },
        { first: "Udostępnienie", second: "Wykorzystać partnerstwo", third: "Podzielić szansę z organizacją, która ma kompetencje" },
        { first: "Akceptacja", second: "Skorzystać, jeśli szansa się pojawi", third: "Nie inwestować dodatkowo, ale monitorować sytuację" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "Dobra reakcja na ryzyko jest konkretna, przypisana do właściciela i regularnie przeglądana. Dzięki temu zarządzanie ryzykiem staje się działaniem, a nie tylko dokumentem.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi" },
      backToBlog: "Back to blog",
      category: "Risk management",
      title: "Project risks - response strategies according to PMI",
      date: "October 3, 2025",
      lead: "PMI describes different responses to negative and positive risks so a project can reduce threats and use opportunities consciously.",
      image: "/images/blog/risk-management.png",
      imageAlt: "Graphic about risk response strategies",
      introTitle: "Why does risk response matter?",
      introText:
        "Entering a risk in a register is not enough. Every significant risk needs a response strategy, an owner, and actions that reduce the threat or increase the chance of using an opportunity.",
      blocksTitle: "Strategies for threats",
      blocksLead: "For negative risks, the team chooses how to reduce impact on the project.",
      blocks: [
        { title: "Avoid", text: "Change the plan to eliminate the threat or its cause." },
        { title: "Mitigate", text: "Reduce the probability or impact of the risk." },
        { title: "Transfer", text: "Move part of responsibility to another party, such as an insurer or vendor." },
        { title: "Accept", text: "Consciously accept the risk, often with a reserve or contingency plan." }
      ],
      tableTitle: "Strategies for opportunities",
      tableHeaders: ["Strategy", "Goal", "Example"],
      tableRows: [
        { first: "Exploit", second: "Ensure the opportunity happens", third: "Assign the best team to a critical opportunity" },
        { first: "Enhance", second: "Increase probability or impact", third: "Add resources to a promising solution" },
        { first: "Share", second: "Use partnership", third: "Share the opportunity with an organization that has the competence" },
        { first: "Accept", second: "Use it if it appears", third: "Do not invest extra, but monitor the situation" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "A good risk response is concrete, assigned to an owner, and reviewed regularly. This turns risk management into action, not just documentation.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  },
  tuckman: {
    pl: {
      brandLine: "Projekty, pasja, życie",
      nav: nav.pl,
      otherLocale: { label: "EN", href: "/en/model-tuckmana-etapy-rozwoju-zespolu" },
      backToBlog: "Wróć do bloga",
      category: "Rozwój zespołu",
      title: "Model Tuckmana - etapy rozwoju zespołu",
      date: "03 października 2025",
      lead: "Model Tuckmana pokazuje, jak zespół przechodzi od formowania do dojrzałej współpracy i zakończenia pracy.",
      image: "/images/blog/tuckman.png",
      imageAlt: "Grafika o modelu Tuckmana",
      introTitle: "Czym jest model Tuckmana?",
      introText:
        "Model Bruce'a Tuckmana opisuje rozwój zespołu w kolejnych fazach. Pomaga liderowi zrozumieć, dlaczego konflikt, niepewność lub spadek tempa mogą być naturalną częścią dojrzewania zespołu.",
      blocksTitle: "Etapy rozwoju zespołu",
      blocksLead: "Każdy etap wymaga od lidera innego poziomu wsparcia, jasności i moderowania współpracy.",
      blocks: [
        { title: "Forming", text: "Zespół poznaje cel, role i sposób pracy. Potrzebuje jasnych zasad i kierunku." },
        { title: "Storming", text: "Pojawiają się konflikty, różnice zdań i testowanie granic. Lider pomaga rozmawiać o napięciach." },
        { title: "Norming", text: "Zespół ustala normy współpracy, buduje zaufanie i zaczyna pracować sprawniej." },
        { title: "Performing", text: "Zespół działa samodzielnie, bierze odpowiedzialność i dostarcza wysoką wartość." },
        { title: "Adjourning", text: "Zespół kończy pracę, domyka zadania i zbiera lekcje na przyszłość." }
      ],
      tableTitle: "Rola lidera",
      tableHeaders: ["Etap", "Potrzeba zespołu", "Działanie lidera"],
      tableRows: [
        { first: "Forming", second: "Kierunek", third: "Wyjaśnić cel, role i zasady" },
        { first: "Storming", second: "Bezpieczny konflikt", third: "Moderować rozmowy i doprecyzować oczekiwania" },
        { first: "Norming", second: "Stabilizacja", third: "Wzmacniać dobre praktyki" },
        { first: "Performing", second: "Autonomia", third: "Usuwać przeszkody i nie mikrozarządzać" },
        { first: "Adjourning", second: "Domknięcie", third: "Podsumować efekty i lekcje" }
      ],
      summaryTitle: "Podsumowanie",
      summaryText:
        "Model Tuckmana pomaga liderowi nie panikować, gdy zespół przechodzi przez napięcia. Ważne jest dopasowanie stylu prowadzenia do fazy, w której aktualnie znajduje się grupa.",
      contactTitle: "Kontakt",
      contactDetails: contact.pl
    },
    en: {
      brandLine: "Projects, passion, life",
      nav: nav.en,
      otherLocale: { label: "PL", href: "/pl/model-tuckmana-etapy-rozwoju-zespolu" },
      backToBlog: "Back to blog",
      category: "Team development",
      title: "Tuckman's model - stages of team development",
      date: "October 3, 2025",
      lead: "Tuckman's model shows how a team moves from formation to mature collaboration and closure.",
      image: "/images/blog/tuckman.png",
      imageAlt: "Graphic about Tuckman's model",
      introTitle: "What is Tuckman's model?",
      introText:
        "Bruce Tuckman's model describes team development through consecutive stages. It helps leaders understand why conflict, uncertainty, or slower progress may be a natural part of team maturity.",
      blocksTitle: "Team development stages",
      blocksLead: "Each stage requires a different level of leadership support, clarity, and collaboration facilitation.",
      blocks: [
        { title: "Forming", text: "The team learns the goal, roles, and way of working. It needs clear rules and direction." },
        { title: "Storming", text: "Conflicts, different opinions, and boundary testing appear. The leader helps discuss tensions." },
        { title: "Norming", text: "The team sets collaboration norms, builds trust, and works more smoothly." },
        { title: "Performing", text: "The team works independently, takes ownership, and delivers high value." },
        { title: "Adjourning", text: "The team closes work, finishes tasks, and captures lessons learned." }
      ],
      tableTitle: "Leader's role",
      tableHeaders: ["Stage", "Team need", "Leader action"],
      tableRows: [
        { first: "Forming", second: "Direction", third: "Clarify goal, roles, and rules" },
        { first: "Storming", second: "Safe conflict", third: "Facilitate discussion and refine expectations" },
        { first: "Norming", second: "Stabilization", third: "Strengthen good practices" },
        { first: "Performing", second: "Autonomy", third: "Remove obstacles and avoid micromanagement" },
        { first: "Adjourning", second: "Closure", third: "Summarize outcomes and lessons" }
      ],
      summaryTitle: "Summary",
      summaryText:
        "Tuckman's model helps leaders avoid panic when a team goes through tension. The key is matching leadership style to the stage the group is currently in.",
      contactTitle: "Contact",
      contactDetails: contact.en
    }
  }
};

export function BatchArticlePage({ articleId, locale }: { articleId: ArticleId; locale: Locale }) {
  const t = articles[articleId][locale];

  return (
    <main className="site-shell">
      <nav className="nav" aria-label="Primary navigation">
        <div className="nav-inner">
          <a className="brand" href={`/${locale}`}>
            PMbility
            <span>{t.brandLine}</span>
          </a>
          <div className="nav-links">
            {t.nav.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="lang-switch" aria-label="Language switcher">
            <span className="active">{locale.toUpperCase()}</span>
            <span>/</span>
            <a href={t.otherLocale.href}>{t.otherLocale.label}</a>
          </div>
        </div>
      </nav>

      <article className="article-shell">
        <header className="article-hero">
          <a className="article-back" href={`/${locale}/blog`}>
            {t.backToBlog}
          </a>
          <div className="article-hero-grid">
            <div>
              <p className="eyebrow">{t.category}</p>
              <h1>{t.title}</h1>
              <p className="article-date">{t.date}</p>
              <p className="lead">{t.lead}</p>
            </div>
            <img className="article-hero-image" src={t.image} alt={t.imageAlt} />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.blocksTitle}</h2>
            <p>{t.blocksLead}</p>
          </div>
          <div className="formula-grid">
            {t.blocks.map((block, index) => (
              <section className="formula-card" key={block.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
                {block.items ? (
                  <ul className="article-compact-list">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.tableTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  {t.tableHeaders.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.tableRows.map((row) => (
                  <tr key={`${row.first}-${row.second}`}>
                    <td>{row.first}</td>
                    <td>{row.second}</td>
                    {row.third ? <td>{row.third}</td> : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </article>

      <section className="section" id="contact">
        <div className="contact-band compact">
          <h2>{t.contactTitle}</h2>
          <div className="contact-list">
            {t.contactDetails.map((item) => (
              <a className="contact-item" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
