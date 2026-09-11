type Locale = "pl" | "en";

type BlogCopy = {
  locale: Locale;
  metaTitle: string;
  metaDescription: string;
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  searchLabel: string;
  searchPlaceholder: string;
  featuredLabel: string;
  posts: Array<{
    title: string;
    excerpt: string;
    image?: string;
    visualLabel?: string;
    href: string;
    category: string;
    readMore: string;
  }>;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

export const blogCopy: Record<Locale, BlogCopy> = {
  pl: {
    locale: "pl",
    metaTitle: "Blog o zarządzaniu projektami - Inspiracje i porady | Strefa wiedzy",
    metaDescription:
      "Praktyczne materiały, porady i inspiracje na temat zarządzania projektami, pracy zespołów i rozwoju osobistego.",
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en/blog" },
    heroEyebrow: "Strefa wiedzy",
    heroTitle: "Blog internetowy",
    heroText:
      "Zapraszam do odwiedzenia bloga w Strefie wiedzy. Znajdziesz tu wartościowe materiały i inspiracje dotyczące zarządzania projektami, które mam nadzieję pomogą Ci w pracy i nie tylko.",
    searchLabel: "Wyszukiwarka",
    searchPlaceholder: "Szukaj po temacie, metodzie albo pojęciu",
    featuredLabel: "Najnowsze wpisy",
    posts: [
      {
        title: "Earned Value Management (EVM) - czym jest i jak pomaga w zarządzaniu projektami?",
        excerpt:
          "Poznaj wzory i wskaźniki EVM, które pomagają kontrolować koszty, harmonogram i rzeczywistą kondycję projektu.",
        image: "/images/blog/earned-value-management.png",
        href: "/pl/earned-value-management-czym-jest-i-jak-pomaga-w-zarzadzaniu-projektami",
        category: "Earned Value Management",
        readMore: "Czytaj więcej"
      },
      {
        title: "Formuła PERT - jak precyzyjnie szacować czas trwania zadań w projekcie?",
        excerpt:
          "Poznaj technikę PERT, trzy scenariusze czasowe i wzory, które pomagają planować zadania przy niepewności.",
        image: "/images/blog/pert-formula.png",
        href: "/pl/formula-pert-jak-precyzyjnie-szacowac-czas-trwania-zadan-w-projekcie",
        category: "PERT",
        readMore: "Czytaj więcej"
      },
      {
        title: "Work Breakdown Structure (WBS) - jak skutecznie uporządkować projekt?",
        excerpt:
          "Zobacz, jak podzielić projekt na pakiety robocze, uporządkować zakres i wykorzystać numerację WBS do lepszej komunikacji.",
        image: "/images/blog/wbs.png",
        href: "/pl/work-breakdown-structure-wbs-jak-skutecznie-uporzadkowac-projekt",
        category: "Work Breakdown Structure",
        readMore: "Czytaj więcej"
      },
      {
        title: "Fist to Five - metoda pięść do pięciu w zarządzaniu projektami",
        excerpt:
          "Poznaj prostą technikę głosowania zespołowego, która pomaga szybko ocenić poziom zgody i dojść do konsensusu.",
        image: "/images/blog/fist-to-five.png",
        href: "/pl/fist-to-five-metoda-piesc-do-pieciu-w-zarzadzaniu-projektami",
        category: "Decyzje zespołowe",
        readMore: "Czytaj więcej"
      },
      {
        title: "Teorie X, Y i Z - jak różne podejścia do motywacji wpływają na zarządzanie?",
        excerpt:
          "Porównaj trzy style myślenia o motywacji pracowników i zobacz, kiedy sprawdza się kontrola, zaufanie albo stabilność.",
        image: "/images/blog/theories-xyz.png",
        href: "/pl/teorie-x-y-i-z-jak-rozne-podejscia-do-motywacji-wplywaja-na-zarzadzanie",
        category: "Motywacja i zarządzanie",
        readMore: "Czytaj więcej"
      },
      {
        title: "Modele konfliktu w zarządzaniu projektami - 6 strategii wg PMI",
        excerpt:
          "Poznaj sześć sposobów reagowania na konflikt w projekcie i sprawdź, kiedy wybrać konfrontację, kompromis, przymus albo wycofanie.",
        image: "/images/blog/conflict-models.png",
        href: "/pl/modele-konfliktu-w-zarzadzaniu-projektami-6-strategii-wg-pmi",
        category: "Zarządzanie konfliktem",
        readMore: "Czytaj więcej"
      },
      {
        title: "Teoria motywacji Herzberga - jak skutecznie motywować zespół?",
        excerpt:
          "Zobacz, czym różnią się czynniki higieniczne i motywacyjne oraz jak wykorzystać tę teorię w pracy z zespołem.",
        image: "/images/blog/herzberg.png",
        href: "/pl/teoria-motywacji-herzberga-jak-skutecznie-motywowac-zespol",
        category: "Motywacja zespołu",
        readMore: "Czytaj więcej"
      },
      {
        title: "Model ADKAR - 5 kroków skutecznej zmiany w organizacji",
        excerpt:
          "Poznaj pięć etapów ADKAR i zobacz, jak prowadzić zmianę od świadomości potrzeby aż po utrwalenie nowych zachowań.",
        image: "/images/blog/adkar.png",
        href: "/pl/model-adkar-5-krokow-skutecznej-zmiany-w-organizacji",
        category: "Zarządzanie zmianą",
        readMore: "Czytaj więcej"
      },
      {
        title: "Metoda Pareto - zasada 80/20 w zarządzaniu projektami (PMI)",
        excerpt:
          "Zobacz, jak wykres Pareto pomaga wskazać kluczowe przyczyny problemów i skupić działania na największym wpływie.",
        image: "/images/blog/pareto.png",
        href: "/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi",
        category: "Analiza jakości",
        readMore: "Czytaj więcej"
      },
      {
        title: "Rodzaje władzy w zarządzaniu projektami - które z nich działają najlepiej?",
        excerpt:
          "Poznaj pięć typów wpływu lidera i zobacz, kiedy warto korzystać z władzy formalnej, referencyjnej, eksperckiej, nagradzającej lub przymusu.",
        image: "/images/blog/power-types.png",
        href: "/pl/rodzaje-wladzy-w-zarzadzaniu-projektami-ktore-z-nich-dzialaja-najlepiej",
        category: "Przywództwo projektowe",
        readMore: "Czytaj więcej"
      },
      {
        title: "Komunikacja Push i Pull - dwa podejścia do przekazywania informacji w projektach",
        excerpt:
          "Sprawdź, czym różnią się komunikacja push i pull oraz kiedy warto stosować bezpośrednią wysyłkę, a kiedy repozytoria wiedzy.",
        image: "/images/blog/push-pull.png",
        href: "/pl/komunikacja-push-i-pull-dwa-podejscia-do-przekazywania-informacji-w-projektach",
        category: "Komunikacja projektowa",
        readMore: "Czytaj więcej"
      },
      {
        title: "Model OSCAR - praktyczne narzędzie w coachingu i mentoringu",
        excerpt:
          "Poznaj pięć etapów OSCAR i zobacz, jak prowadzić rozmowę rozwojową od celu po przegląd postępów.",
        image: "/images/blog/oscar.png",
        href: "/pl/model-oscar-praktyczne-narzedzie-w-coachingu-i-mentoringu",
        category: "Coaching i mentoring",
        readMore: "Czytaj więcej"
      },
      {
        title: "Model Drexler/Sibbet Team Performance - 7 kroków do wydajnego zespołu",
        excerpt:
          "Poznaj siedem etapów rozwoju zespołu: od orientacji i zaufania po wysoką wydajność, ocenę oraz odnowienie.",
        image: "/images/blog/team-performance.png",
        href: "/pl/model-drexler-sibbet-team-performance-7-krokow-do-wydajnego-zespolu",
        category: "Rozwój zespołu",
        readMore: "Czytaj więcej"
      },
      {
        title: "Project Management Information System (PMIS) - system informacyjny w zarządzaniu projektem",
        excerpt:
          "Dowiedz się, jak PMIS łączy narzędzia, dane i procesy, aby zwiększyć kontrolę, przejrzystość oraz efektywność pracy projektowej.",
        image: "/images/blog/pmis.png",
        href: "/pl/project-management-information-system-pmis-system-informacyjny-w-zarzadzaniu-projektem",
        category: "Systemy projektowe",
        readMore: "Czytaj więcej"
      },
      {
        title: "Model Ishikawy - jak zidentyfikować przyczyny problemów w projekcie?",
        excerpt:
          "Zobacz, jak diagram rybiej ości i klasyfikacja 6M pomagają przejść od objawów problemu do jego rzeczywistych przyczyn.",
        image: "/images/blog/ishikawa-model.png",
        href: "/pl/model-ishikawy-jak-zidentyfikowac-przyczyny-problemow-w-projekcie",
        category: "Analiza przyczyn",
        readMore: "Czytaj więcej"
      },
      {
        title: "Macierz RAM (Resource Assignment Matrix)",
        excerpt:
          "Sprawdź, jak macierz RAM porządkuje przypisanie zasobów, role i odpowiedzialności w projekcie oraz jak łączy się z RACI.",
        image: "/images/blog/ram-matrix.png",
        href: "/pl/macierz-ram-resource-assignment-matrix",
        category: "Role i odpowiedzialności",
        readMore: "Czytaj więcej"
      },
      {
        title: "Metryki finansowe - kluczowe wskaźniki oceny kondycji firmy",
        excerpt:
          "Poznaj najważniejsze wskaźniki finansowe: zysk netto, marże, EBITDA, ROA, ROE, zadłużenie i płynność.",
        image: "/images/blog/financial-metrics.png",
        href: "/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy",
        category: "Finanse i analiza",
        readMore: "Czytaj więcej"
      },
      {
        title: "Prawo Little’a - związek między czasem, WIP i przepustowością",
        excerpt:
          "Zobacz, jak WIP, throughput i cycle time wpływają na siebie oraz jak wykorzystać Prawo Little’a do poprawy przepływu pracy.",
        image: "/images/blog/littles-law.png",
        href: "/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia",
        category: "Przepływ pracy",
        readMore: "Czytaj więcej"
      },
      {
        title: "Lean Management",
        excerpt:
          "Poznaj filozofię eliminacji marnotrawstwa, ciągłego doskonalenia, 7 rodzajów strat i narzędzia Lean.",
        image: "/images/blog/lean-management.png",
        href: "/pl/lean-management",
        category: "Lean management",
        readMore: "Czytaj więcej"
      },
      {
        title: "5S - metoda organizacji miejsca pracy w Lean Management",
        excerpt:
          "Poznaj pięć kroków 5S i zobacz, jak uporządkować środowisko pracy, dokumentację, backlog oraz przepływ informacji.",
        image: "/images/blog/5s.png",
        href: "/pl/5s-metoda-organizacji-miejsca-pracy-w-lean-management",
        category: "Lean management",
        readMore: "Czytaj więcej"
      },
      {
        title: "Kaizen - ciągłe doskonalenie w Lean Management",
        excerpt:
          "Zobacz, jak małe, regularne usprawnienia pomagają zespołom usuwać przeszkody, poprawiać standardy i zwiększać przepływ pracy.",
        image: "/images/blog/kaizen.png",
        href: "/pl/kaizen-ciagle-doskonalenie-w-lean-management",
        category: "Lean management",
        readMore: "Czytaj więcej"
      },
      {
        title: "Ryzyka w projektach - strategie reakcji według PMI",
        excerpt:
          "W metodyce PMI zarządzanie ryzykiem to proces identyfikowania, analizowania oraz reagowania na zdarzenia, które mogą wpłynąć na projekt.",
        image: "/images/blog/risk-management.png",
        href: "/pl/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi",
        category: "Risk management",
        readMore: "Czytaj więcej"
      },
      {
        title: "Mapa Strumienia Wartości (Value Stream Mapping)",
        excerpt:
          "VSM to narzędzie wykorzystywane w lean management i Six Sigma do analizy oraz optymalizacji przepływu pracy.",
        image: "/images/blog/value-stream-mapping.png",
        href: "/pl/mapa-strumienia-wartosci-value-stream-mapping",
        category: "Lean management",
        readMore: "Czytaj więcej"
      },
      {
        title: "Just in Time (JIT) w Lean Management",
        excerpt:
          "Dowiedz się, jak dostarczać dokładnie to, co potrzebne, wtedy, kiedy jest potrzebne, ograniczając zapasy, WIP i oczekiwanie.",
        image: "/images/blog/just-in-time.png",
        href: "/pl/just-in-time-jit-w-lean-management",
        category: "Lean management",
        readMore: "Czytaj więcej"
      },
      {
        title: "Kanban w Lean Management",
        excerpt:
          "Zobacz, jak tablica Kanban, limity WIP i analiza przepływu pomagają zespołom szybciej kończyć pracę.",
        image: "/images/blog/kanban.png",
        href: "/pl/kanban-w-lean-management",
        category: "Lean management",
        readMore: "Czytaj więcej"
      },
      {
        title: "Poka-Yoke w Lean Management",
        excerpt:
          "Sprawdź, jak zabezpieczać procesy przed pomyłkami i zatrzymywać błędy zanim przejdą do kolejnego etapu.",
        image: "/images/blog/poka-yoke.png",
        href: "/pl/poka-yoke-w-lean-management",
        category: "Lean management",
        readMore: "Czytaj więcej"
      },
      {
        title: "Model Kano - analiza cech produktów",
        excerpt:
          "Poznaj sposób klasyfikowania potrzeb klientów i wybierania funkcji, które realnie zwiększają satysfakcję.",
        image: "/images/blog/kano-model.png",
        href: "/pl/model-kano-analiza-cech-produktow-z-perspektywy-klienta",
        category: "Product management",
        readMore: "Czytaj więcej"
      },
      {
        title: "Modele zarządzania konfliktem",
        excerpt:
          "Poznaj sześć strategii rozwiązywania konfliktów według PMI i zobacz, kiedy warto stosować każdą z nich.",
        image: "/images/blog/conflict-management-models.png",
        href: "/pl/modele-zarzadzania-konfliktem",
        category: "Zarządzanie konfliktem",
        readMore: "Czytaj więcej"
      },
      {
        title: "Myers-Briggs Type Indicator (MBTI®)",
        excerpt:
          "Poznaj 16 typów osobowości MBTI® i zobacz, jak wykorzystać tę wiedzę w pracy zespołowej.",
        image: "/images/blog/mbti.png",
        href: "/pl/myers-briggs-type-indicator-mbti-poznaj-swoj-typ-osobowosci",
        category: "Psychologia zespołu",
        readMore: "Czytaj więcej"
      },
      {
        title: "Macierz Staceya",
        excerpt:
          "Sprawdź, jak dobrać styl zarządzania do jasności wymagań, sposobu realizacji i poziomu złożoności projektu.",
        image: "/images/blog/stacey-matrix.png",
        href: "/pl/macierz-staceya-jak-dobrac-styl-zarzadzania-do-poziomu-zlozonosci",
        category: "Złożoność projektu",
        readMore: "Czytaj więcej"
      },
      {
        title: "Model Cynefin - jak podejmować decyzje w złożonym świecie?",
        excerpt:
          "Poznaj pięć domen Cynefin i zobacz, jak dobrać sposób działania do prostych, skomplikowanych, złożonych i chaotycznych sytuacji.",
        image: "/images/blog/cynefin.png",
        href: "/pl/model-cynefin-jak-podejmowac-decyzje-w-zlozonym-swiecie",
        category: "Podejmowanie decyzji",
        readMore: "Czytaj więcej"
      },
      {
        title: "Macierz interesariuszy (Stakeholder Cube)",
        excerpt:
          "Zobacz, jak klasyfikować interesariuszy według władzy, zainteresowania i postawy, aby dobrać skuteczną komunikację.",
        image: "/images/blog/stakeholder-cube.png",
        href: "/pl/macierz-interesariuszy-stakeholder-cube-skuteczne-zarzadzanie-zaangazowaniem",
        category: "Interesariusze",
        readMore: "Czytaj więcej"
      },
      {
        title: "Pairing, Swarming, Mobbing i Refactoring",
        excerpt:
          "Poznaj praktyczne techniki zespołów Agile, które wspierają jakość, współpracę i szybkie rozwiązywanie problemów.",
        image: "/images/blog/agile-techniques.png",
        href: "/pl/pairing-swarming-mobbing-i-refactoring-techniki-zespolow-agile",
        category: "Agile i praca zespołowa",
        readMore: "Czytaj więcej"
      },
      {
        title: "Tailoring - dostosowanie podejścia do projektu",
        excerpt:
          "Sprawdź, jak świadomie dopasować podejście, procesy, dokumentację i narzędzia do konkretnego projektu.",
        image: "/images/blog/tailoring.png",
        href: "/pl/tailoring-dostosowanie-podejscia-do-projektu",
        category: "Podejście projektowe",
        readMore: "Czytaj więcej"
      },
      {
        title: "Model saliencji (istotności)",
        excerpt:
          "Poznaj model klasyfikowania interesariuszy według władzy, pilności i legitymacji oraz priorytety komunikacji.",
        image: "/images/blog/salience-model.png",
        href: "/pl/model-saliencji-istotnosci-zarzadzanie-interesariuszami-wg-wplywu-pilnosci-i-legitymacji",
        category: "Interesariusze",
        readMore: "Czytaj więcej"
      },
      {
        title: "Reakcje na spory w projektach",
        excerpt:
          "Poznaj sześć technik rozwiązywania konfliktów według PMI i sprawdź, kiedy wybrać unikanie, kompromis lub współpracę.",
        image: "/images/blog/dispute-reactions.png",
        href: "/pl/reakcje-na-spory-w-projektach-podejscie-pmi",
        category: "Zarządzanie konfliktem",
        readMore: "Czytaj więcej"
      },
      {
        title: "Rezerwa awaryjna w projekcie",
        excerpt:
          "Dowiedz się, czym jest contingency reserve i jak planować bufor czasu lub budżetu dla znanych ryzyk.",
        image: "/images/blog/contingency-reserve.png",
        href: "/pl/rezerwa-awaryjna-contingency-reserve-w-zarzadzaniu-projektami",
        category: "Zarządzanie ryzykiem",
        readMore: "Czytaj więcej"
      },
      {
        title: "Teoria potrzeb Davida McClellanda",
        excerpt:
          "Poznaj potrzeby osiągnięć, przynależności i władzy oraz sprawdź, jak dopasować role do motywacji zespołu.",
        image: "/images/blog/mcclelland-needs.png",
        href: "/pl/teoria-potrzeb-davida-mcclellanda-w-zarzadzaniu-projektami",
        category: "Motywacja zespołu",
        readMore: "Czytaj więcej"
      },
      {
        title: "Metoda fali toczącej",
        excerpt:
          "Sprawdź, jak planować najbliższą pracę szczegółowo, a przyszłe etapy doprecyzowywać wraz z postępem projektu.",
        image: "/images/blog/rolling-wave.png",
        href: "/pl/metoda-fali-toczacej-rolling-wave-planning-w-zarzadzaniu-projektami",
        category: "Planowanie projektów",
        readMore: "Czytaj więcej"
      },
      {
        title: "Alternatywne rozwiązywanie sporów (ADR)",
        excerpt:
          "Poznaj mediację, arbitraż, negocjacje i koncyliację jako sposoby ograniczania eskalacji sporów projektowych.",
        image: "/images/blog/adr.png",
        href: "/pl/alternatywne-rozwiazywanie-sporow-adr-w-projektach",
        category: "Zarządzanie konfliktem",
        readMore: "Czytaj więcej"
      },
      {
        title: "Wskaźnik BCR - Benefit-Cost Ratio",
        excerpt:
          "Sprawdź, jak obliczyć relację korzyści do kosztów i wykorzystać BCR do oceny opłacalności projektu.",
        image: "/images/blog/bcr.png",
        href: "/pl/wskaznik-bcr-benefit-cost-ratio",
        category: "Finanse i analiza",
        readMore: "Czytaj więcej"
      },
      {
        title: "Motywacja wewnętrzna wg Daniela Pinka",
        excerpt:
          "Poznaj autonomię, mistrzostwo i cel jako trzy filary zaangażowania zespołu projektowego.",
        image: "/images/blog/daniel-pink-motivation.png",
        href: "/pl/motywacja-wewnetrzna-wg-daniela-pinka-w-zarzadzaniu-projektami-pmi",
        category: "Motywacja i przywództwo",
        readMore: "Czytaj więcej"
      },
      {
        title: "Aktywa procesów organizacyjnych (OPA)",
        excerpt:
          "Zobacz, jak standardy, szablony i lekcje wyniesione pomagają prowadzić kolejne projekty sprawniej.",
        image: "/images/blog/opa.png",
        href: "/pl/aktywa-procesow-organizacyjnych-opa-organizational-process-assets",
        category: "PMI i organizacja",
        readMore: "Czytaj więcej"
      },
      {
        title: "Oligopol - rynek pod kontrolą kilku graczy",
        excerpt:
          "Poznaj strukturę rynku, w której kilka dużych firm wpływa na ceny, konkurencję i strategię działania.",
        image: "/images/blog/oligopoly.png",
        href: "/pl/oligopol-rynek-pod-kontrola-kilku-graczy",
        category: "Biznes i strategia",
        readMore: "Czytaj więcej"
      },
      {
        title: "Fast Tracking i Crashing",
        excerpt:
          "Porównaj dwie techniki skracania harmonogramu projektu i sprawdź, kiedy zwiększasz ryzyko, a kiedy koszt.",
        image: "/images/blog/fast-tracking-crashing.png",
        href: "/pl/fast-tracking-i-crashing-techniki-przyspieszania-harmonogramu-projektu",
        category: "Harmonogram projektu",
        readMore: "Czytaj więcej"
      },
      {
        title: "Analiza SWOT - ocena strategiczna projektu i organizacji",
        excerpt:
          "Uporządkuj mocne strony, słabości, szanse i zagrożenia, aby przejść od diagnozy do decyzji.",
        image: "/images/blog/swot.png",
        href: "/pl/analiza-swot-ocena-strategiczna-projektu-i-organizacji",
        category: "Strategia",
        readMore: "Czytaj więcej"
      },
      {
        title: "Modele przywództwa",
        excerpt:
          "Zobacz, jak dopasować styl lidera do sytuacji, dojrzałości zespołu i celu projektu.",
        image: "/images/blog/leadership-models.png",
        href: "/pl/modele-przywodztwa-rozne-style-jeden-cel-skuteczne-kierowanie-zespolem",
        category: "Przywództwo",
        readMore: "Czytaj więcej"
      },
      {
        title: "Assumption Log - dziennik założeń i ograniczeń",
        excerpt:
          "Dowiedz się, jak kontrolować założenia, ograniczenia i niepewności, zanim zmienią się w problemy.",
        image: "/images/blog/assumption-log.png",
        href: "/pl/assumption-log-dziennik-zalozen-i-ograniczen-w-projekcie",
        category: "Dokumentacja projektu",
        readMore: "Czytaj więcej"
      },
      {
        title: "Opuszczona pałeczka (Dropped Baton)",
        excerpt:
          "Poznaj ryzyko słabego przekazania pracy między rolami, etapami i zespołami projektowymi.",
        image: "/images/blog/dropped-baton.png",
        href: "/pl/opuszczona-paleczka-dropped-baton-w-zarzadzaniu-projektami",
        category: "Współpraca zespołu",
        readMore: "Czytaj więcej"
      },
      {
        title: "SMART - formułowanie celów w projektach",
        excerpt:
          "Zamień ogólne intencje w cele, które są konkretne, mierzalne, osiągalne, istotne i określone w czasie.",
        image: "/images/blog/smart-goals.png",
        href: "/pl/smart-formulowanie-celow-w-projektach-zgodnie-z-metodyka-pmi",
        category: "Cele projektowe",
        readMore: "Czytaj więcej"
      },
      {
        title: "Deklaracja Współzależności Agile",
        excerpt:
          "Poznaj zasady zwinnego zarządzania, które podkreślają wartość, współpracę i wspólną odpowiedzialność.",
        image: "/images/blog/agile-interdependence.png",
        href: "/pl/deklaracja-wspolzaleznosci-agile-declaration-of-interdependence",
        category: "Agile",
        readMore: "Czytaj więcej"
      },
      {
        title: "Change Control Board (CCB)",
        excerpt:
          "Sprawdź, jak zarząd kontroli zmian pomaga oceniać wpływ zmian na zakres, czas, koszt i ryzyko.",
        image: "/images/blog/ccb.png",
        href: "/pl/change-control-board-zarzad-kontroli-zmian-ccb",
        category: "Kontrola zmian",
        readMore: "Czytaj więcej"
      },
      {
        title: "Model Tuckmana - etapy rozwoju zespołu",
        excerpt:
          "Model Bruce'a Tuckmana opisuje rozwój zespołu i pomaga zrozumieć, jak zmienia się współpraca od formowania po dojrzałość.",
        image: "/images/blog/tuckman.png",
        href: "/pl/model-tuckmana-etapy-rozwoju-zespolu",
        category: "Team management",
        readMore: "Czytaj więcej"
      }
    ],
    contactTitle: "Kontakt",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  },
  en: {
    locale: "en",
    metaTitle: "Project management blog - Inspiration and advice | Knowledge zone",
    metaDescription:
      "Practical materials, advice, and inspiration about project management, teamwork, and personal development.",
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl/blog" },
    heroEyebrow: "Knowledge zone",
    heroTitle: "Blog",
    heroText:
      "I invite you to visit the blog in the Knowledge zone. You will find valuable materials and inspiration about project management that I hope will help you at work and beyond.",
    searchLabel: "Search",
    searchPlaceholder: "Search by topic, method, or concept",
    featuredLabel: "Latest posts",
    posts: [
      {
        title: "Earned Value Management (EVM) - what it is and how it helps project management",
        excerpt:
          "Learn the EVM formulas and indicators that help control cost, schedule, and the real health of a project.",
        image: "/images/blog/earned-value-management.png",
        href: "/en/earned-value-management-what-it-is-and-how-it-helps-project-management",
        category: "Earned Value Management",
        readMore: "Read more"
      },
      {
        title: "PERT formula - how to estimate task duration in projects",
        excerpt:
          "Learn the PERT technique, three time scenarios, and formulas that help plan tasks under uncertainty.",
        image: "/images/blog/pert-formula.png",
        href: "/en/pert-formula-how-to-estimate-task-duration-in-projects",
        category: "PERT",
        readMore: "Read more"
      },
      {
        title: "Work Breakdown Structure (WBS) - how to organize a project effectively",
        excerpt:
          "See how to break a project into work packages, organize scope, and use WBS numbering for clearer communication.",
        image: "/images/blog/wbs.png",
        href: "/en/work-breakdown-structure-wbs-how-to-organize-a-project-effectively",
        category: "Work Breakdown Structure",
        readMore: "Read more"
      },
      {
        title: "Fist to Five - a project management decision-making method",
        excerpt:
          "Learn a simple team voting technique that helps quickly assess agreement and reach consensus.",
        image: "/images/blog/fist-to-five.png",
        href: "/en/fist-to-five-method-in-project-management",
        category: "Team decisions",
        readMore: "Read more"
      },
      {
        title: "Theories X, Y, and Z - how motivation approaches affect management",
        excerpt:
          "Compare three ways of thinking about employee motivation and see when control, trust, or stability works best.",
        image: "/images/blog/theories-xyz.png",
        href: "/en/theories-x-y-and-z-how-motivation-approaches-affect-management",
        category: "Motivation and management",
        readMore: "Read more"
      },
      {
        title: "Conflict models in project management - 6 strategies according to PMI",
        excerpt:
          "Learn six ways to respond to conflict in a project and when to choose confronting, compromise, forcing, or avoiding.",
        image: "/images/blog/conflict-models.png",
        href: "/en/conflict-models-in-project-management-6-strategies-according-to-pmi",
        category: "Conflict management",
        readMore: "Read more"
      },
      {
        title: "Herzberg's motivation theory - how to motivate a team effectively",
        excerpt:
          "See how hygiene factors differ from motivators and how to use this theory in project team management.",
        image: "/images/blog/herzberg.png",
        href: "/en/herzbergs-motivation-theory-how-to-motivate-a-team-effectively",
        category: "Team motivation",
        readMore: "Read more"
      },
      {
        title: "ADKAR model - 5 steps to effective change in an organization",
        excerpt:
          "Learn the five ADKAR stages and see how to lead change from awareness of the need through sustained new behaviors.",
        image: "/images/blog/adkar.png",
        href: "/en/adkar-model-5-steps-to-effective-change-in-an-organization",
        category: "Change management",
        readMore: "Read more"
      },
      {
        title: "Pareto method - the 80/20 rule in project management (PMI)",
        excerpt:
          "See how a Pareto chart helps identify key causes of problems and focus action where impact is greatest.",
        image: "/images/blog/pareto.png",
        href: "/en/pareto-method-8020-rule-in-project-management-pmi",
        category: "Quality analysis",
        readMore: "Read more"
      },
      {
        title: "Types of power in project management - which work best?",
        excerpt:
          "Learn five types of leader influence and when to use formal, referent, expert, reward, or coercive power.",
        image: "/images/blog/power-types.png",
        href: "/en/types-of-power-in-project-management-which-work-best",
        category: "Project leadership",
        readMore: "Read more"
      },
      {
        title: "Push and Pull communication - two approaches to sharing information in projects",
        excerpt:
          "See how push and pull communication differ and when to use direct delivery versus knowledge repositories.",
        image: "/images/blog/push-pull.png",
        href: "/en/push-and-pull-communication-two-approaches-to-sharing-information-in-projects",
        category: "Project communication",
        readMore: "Read more"
      },
      {
        title: "OSCAR model - a practical tool in coaching and mentoring",
        excerpt:
          "Learn the five OSCAR stages and see how to lead a development conversation from goal to progress review.",
        image: "/images/blog/oscar.png",
        href: "/en/oscar-model-practical-tool-in-coaching-and-mentoring",
        category: "Coaching and mentoring",
        readMore: "Read more"
      },
      {
        title: "Drexler/Sibbet Team Performance Model - 7 steps to a high-performing team",
        excerpt:
          "Learn the seven stages of team development: from orientation and trust to high performance, evaluation, and renewal.",
        image: "/images/blog/team-performance.png",
        href: "/en/drexler-sibbet-team-performance-model-7-steps-to-a-high-performing-team",
        category: "Team development",
        readMore: "Read more"
      },
      {
        title: "Project Management Information System (PMIS) - an information system in project management",
        excerpt:
          "Learn how PMIS connects tools, data, and processes to improve control, transparency, and project team efficiency.",
        image: "/images/blog/pmis.png",
        href: "/en/project-management-information-system-pmis-in-project-management",
        category: "Project systems",
        readMore: "Read more"
      },
      {
        title: "Ishikawa model - how to identify root causes in projects",
        excerpt:
          "See how the fishbone diagram and 6M classification help move from visible symptoms to real root causes.",
        image: "/images/blog/ishikawa-model.png",
        href: "/en/ishikawa-model-how-to-identify-root-causes-in-projects",
        category: "Root cause analysis",
        readMore: "Read more"
      },
      {
        title: "RAM Matrix (Resource Assignment Matrix)",
        excerpt:
          "See how a RAM matrix organizes resource assignment, roles, and responsibilities in a project, and how it connects with RACI.",
        image: "/images/blog/ram-matrix.png",
        href: "/en/ram-matrix-resource-assignment-matrix",
        category: "Roles and responsibilities",
        readMore: "Read more"
      },
      {
        title: "Financial metrics - key indicators of company health",
        excerpt:
          "Learn the key financial indicators: net profit, margins, EBITDA, ROA, ROE, debt, and liquidity.",
        image: "/images/blog/financial-metrics.png",
        href: "/en/financial-metrics-key-indicators-of-company-health",
        category: "Finance and analysis",
        readMore: "Read more"
      },
      {
        title: "Little’s Law - the relationship between time, WIP, and throughput",
        excerpt:
          "See how WIP, throughput, and cycle time affect one another and how Little’s Law can improve workflow.",
        image: "/images/blog/littles-law.png",
        href: "/en/littles-law-relationship-between-time-wip-and-throughput",
        category: "Workflow",
        readMore: "Read more"
      },
      {
        title: "Lean Management",
        excerpt:
          "Learn the philosophy of waste elimination, continuous improvement, 7 types of waste, and Lean tools.",
        image: "/images/blog/lean-management.png",
        href: "/en/lean-management",
        category: "Lean management",
        readMore: "Read more"
      },
      {
        title: "5S - workplace organization method in Lean Management",
        excerpt:
          "Learn the five steps of 5S and organize the work environment, documentation, backlog, and information flow.",
        image: "/images/blog/5s.png",
        href: "/en/5s-workplace-organization-method-in-lean-management",
        category: "Lean management",
        readMore: "Read more"
      },
      {
        title: "Kaizen - continuous improvement in Lean Management",
        excerpt:
          "See how small, regular improvements help teams remove obstacles, improve standards, and increase work flow.",
        image: "/images/blog/kaizen.png",
        href: "/en/kaizen-continuous-improvement-in-lean-management",
        category: "Lean management",
        readMore: "Read more"
      },
      {
        title: "Project risks - response strategies according to PMI",
        excerpt:
          "In the PMI methodology, risk management is the process of identifying, analyzing, and responding to events that may affect a project.",
        image: "/images/blog/risk-management.png",
        href: "/en/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi",
        category: "Risk management",
        readMore: "Read more"
      },
      {
        title: "Value Stream Mapping",
        excerpt:
          "VSM is a tool used in lean management and Six Sigma to analyze and optimize workflow.",
        image: "/images/blog/value-stream-mapping.png",
        href: "/en/mapa-strumienia-wartosci-value-stream-mapping",
        category: "Lean management",
        readMore: "Read more"
      },
      {
        title: "Just in Time (JIT) in Lean Management",
        excerpt:
          "Learn how to deliver exactly what is needed, when it is needed, while reducing inventory, WIP, and waiting.",
        image: "/images/blog/just-in-time.png",
        href: "/en/just-in-time-jit-in-lean-management",
        category: "Lean management",
        readMore: "Read more"
      },
      {
        title: "Kanban in Lean Management",
        excerpt:
          "See how Kanban boards, WIP limits, and flow analysis help teams finish work faster.",
        image: "/images/blog/kanban.png",
        href: "/en/kanban-in-lean-management",
        category: "Lean management",
        readMore: "Read more"
      },
      {
        title: "Poka-Yoke in Lean Management",
        excerpt:
          "Learn how to mistake-proof processes and stop errors before they move to the next stage.",
        image: "/images/blog/poka-yoke.png",
        href: "/en/poka-yoke-in-lean-management",
        category: "Lean management",
        readMore: "Read more"
      },
      {
        title: "Kano Model - product features",
        excerpt:
          "Learn how to classify customer needs and choose features that genuinely increase satisfaction.",
        image: "/images/blog/kano-model.png",
        href: "/en/kano-model-product-features-from-the-customer-perspective",
        category: "Product management",
        readMore: "Read more"
      },
      {
        title: "Conflict Management Models",
        excerpt:
          "Learn six conflict resolution strategies according to PMI and when each one is worth using.",
        image: "/images/blog/conflict-management-models.png",
        href: "/en/conflict-management-models",
        category: "Conflict management",
        readMore: "Read more"
      },
      {
        title: "Myers-Briggs Type Indicator (MBTI®)",
        excerpt:
          "Learn 16 MBTI® personality types and how to use this knowledge in teamwork.",
        image: "/images/blog/mbti.png",
        href: "/en/myers-briggs-type-indicator-mbti-know-your-personality-type",
        category: "Team psychology",
        readMore: "Read more"
      },
      {
        title: "Stacey Matrix",
        excerpt:
          "See how to choose a management style based on requirement clarity, delivery method, and project complexity.",
        image: "/images/blog/stacey-matrix.png",
        href: "/en/stacey-matrix-how-to-choose-management-style-for-complexity",
        category: "Project complexity",
        readMore: "Read more"
      },
      {
        title: "Cynefin model - how to make decisions in a complex world",
        excerpt:
          "Learn the five Cynefin domains and how to match action to clear, complicated, complex, and chaotic situations.",
        image: "/images/blog/cynefin.png",
        href: "/en/cynefin-model-how-to-make-decisions-in-a-complex-world",
        category: "Decision making",
        readMore: "Read more"
      },
      {
        title: "Stakeholder Cube",
        excerpt:
          "See how to classify stakeholders by power, interest, and attitude to choose effective communication.",
        image: "/images/blog/stakeholder-cube.png",
        href: "/en/stakeholder-cube-effective-engagement-management",
        category: "Stakeholders",
        readMore: "Read more"
      },
      {
        title: "Pairing, Swarming, Mobbing, and Refactoring",
        excerpt:
          "Learn practical Agile team techniques that support quality, collaboration, and fast problem solving.",
        image: "/images/blog/agile-techniques.png",
        href: "/en/pairing-swarming-mobbing-and-refactoring-agile-team-techniques",
        category: "Agile and teamwork",
        readMore: "Read more"
      },
      {
        title: "Tailoring - adapting the approach to the project",
        excerpt:
          "See how to adapt the approach, processes, documentation, and tools to a specific project context.",
        image: "/images/blog/tailoring.png",
        href: "/en/tailoring-adapting-the-approach-to-the-project",
        category: "Project approach",
        readMore: "Read more"
      },
      {
        title: "Salience model",
        excerpt:
          "Learn how to classify stakeholders by power, urgency, and legitimacy and prioritize communication.",
        image: "/images/blog/salience-model.png",
        href: "/en/salience-model-stakeholder-management-by-power-urgency-and-legitimacy",
        category: "Stakeholders",
        readMore: "Read more"
      },
      {
        title: "Dispute reactions in projects",
        excerpt:
          "Learn six PMI conflict resolution techniques and when to choose avoiding, compromising, or collaborating.",
        image: "/images/blog/dispute-reactions.png",
        href: "/en/dispute-reactions-in-projects-pmi-approach",
        category: "Conflict management",
        readMore: "Read more"
      },
      {
        title: "Contingency reserve in a project",
        excerpt:
          "Learn how contingency reserve creates a time or budget buffer for known project risks.",
        image: "/images/blog/contingency-reserve.png",
        href: "/en/contingency-reserve-in-project-management",
        category: "Risk management",
        readMore: "Read more"
      },
      {
        title: "David McClelland’s needs theory",
        excerpt:
          "Learn the needs for achievement, affiliation, and power, and match team roles to motivation.",
        image: "/images/blog/mcclelland-needs.png",
        href: "/en/david-mcclelland-needs-theory-in-project-management",
        category: "Team motivation",
        readMore: "Read more"
      },
      {
        title: "Rolling Wave Planning",
        excerpt:
          "See how to plan near-term work in detail while refining future stages as the project progresses.",
        image: "/images/blog/rolling-wave.png",
        href: "/en/rolling-wave-planning-in-project-management",
        category: "Project planning",
        readMore: "Read more"
      },
      {
        title: "Alternative dispute resolution (ADR)",
        excerpt:
          "Learn mediation, arbitration, negotiation, and conciliation as ways to limit escalation in project disputes.",
        image: "/images/blog/adr.png",
        href: "/en/alternative-dispute-resolution-adr-in-projects",
        category: "Conflict management",
        readMore: "Read more"
      },
      {
        title: "BCR - Benefit-Cost Ratio",
        excerpt:
          "See how to calculate the benefit-cost relationship and use BCR to assess project viability.",
        image: "/images/blog/bcr.png",
        href: "/en/bcr-benefit-cost-ratio",
        category: "Finance and analysis",
        readMore: "Read more"
      },
      {
        title: "Daniel Pink's intrinsic motivation",
        excerpt:
          "Explore autonomy, mastery, and purpose as three pillars of project team engagement.",
        image: "/images/blog/daniel-pink-motivation.png",
        href: "/en/daniel-pink-intrinsic-motivation-in-project-management",
        category: "Motivation and leadership",
        readMore: "Read more"
      },
      {
        title: "Organizational Process Assets (OPA)",
        excerpt:
          "See how standards, templates, and lessons learned help teams deliver future projects more efficiently.",
        image: "/images/blog/opa.png",
        href: "/en/organizational-process-assets-opa",
        category: "PMI and organization",
        readMore: "Read more"
      },
      {
        title: "Oligopoly - a market controlled by few players",
        excerpt:
          "Learn how a market dominated by a few large companies shapes prices, competition, and strategy.",
        image: "/images/blog/oligopoly.png",
        href: "/en/oligopoly-market-controlled-by-few-players",
        category: "Business and strategy",
        readMore: "Read more"
      },
      {
        title: "Fast Tracking and Crashing",
        excerpt:
          "Compare two schedule compression techniques and see when you increase risk and when you increase cost.",
        image: "/images/blog/fast-tracking-crashing.png",
        href: "/en/fast-tracking-and-crashing-schedule-compression",
        category: "Project schedule",
        readMore: "Read more"
      },
      {
        title: "SWOT Analysis - strategic assessment",
        excerpt:
          "Structure strengths, weaknesses, opportunities, and threats to move from diagnosis to decisions.",
        image: "/images/blog/swot.png",
        href: "/en/swot-analysis-strategic-assessment",
        category: "Strategy",
        readMore: "Read more"
      },
      {
        title: "Leadership models",
        excerpt:
          "See how to match leadership style to context, team maturity, and the project goal.",
        image: "/images/blog/leadership-models.png",
        href: "/en/leadership-models-different-styles-one-goal",
        category: "Leadership",
        readMore: "Read more"
      },
      {
        title: "Assumption Log",
        excerpt:
          "Learn how to control assumptions, constraints, and uncertainty before they become project issues.",
        image: "/images/blog/assumption-log.png",
        href: "/en/assumption-log-in-project-management",
        category: "Project documentation",
        readMore: "Read more"
      },
      {
        title: "Dropped Baton",
        excerpt:
          "Understand weak handovers between roles, stages, and project teams and how to prevent them.",
        image: "/images/blog/dropped-baton.png",
        href: "/en/dropped-baton-in-project-management",
        category: "Team collaboration",
        readMore: "Read more"
      },
      {
        title: "SMART goals in project management",
        excerpt:
          "Turn broad intentions into goals that are specific, measurable, achievable, relevant, and time-bound.",
        image: "/images/blog/smart-goals.png",
        href: "/en/smart-goals-in-project-management-pmi",
        category: "Project goals",
        readMore: "Read more"
      },
      {
        title: "Agile Declaration of Interdependence",
        excerpt:
          "Explore agile project principles focused on value, collaboration, and shared responsibility.",
        image: "/images/blog/agile-interdependence.png",
        href: "/en/agile-declaration-of-interdependence",
        category: "Agile",
        readMore: "Read more"
      },
      {
        title: "Change Control Board (CCB)",
        excerpt:
          "See how a change board assesses impact on scope, time, cost, and risk.",
        image: "/images/blog/ccb.png",
        href: "/en/change-control-board-ccb",
        category: "Change control",
        readMore: "Read more"
      },
      {
        title: "Tuckman's model - stages of team development",
        excerpt:
          "Bruce Tuckman's model describes team development and helps understand how collaboration changes from forming to maturity.",
        image: "/images/blog/tuckman.png",
        href: "/en/model-tuckmana-etapy-rozwoju-zespolu",
        category: "Team management",
        readMore: "Read more"
      }
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function BlogPage({ locale }: { locale: Locale }) {
  const copy = blogCopy[locale];

  return (
    <main className="site-shell">
      <nav className="nav" aria-label="Primary navigation">
        <div className="nav-inner">
          <a className="brand" href={`/${locale}`}>
            PMbility
            <span>{copy.brandLine}</span>
          </a>
          <div className="nav-links">
            {copy.nav.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="lang-switch" aria-label="Language switcher">
            <span className="active">{locale.toUpperCase()}</span>
            <span>/</span>
            <a href={copy.otherLocale.href}>{copy.otherLocale.label}</a>
          </div>
        </div>
      </nav>

      <section className="blog-hero">
        <div>
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroText}</p>
        </div>
        <div className="blog-search">
          <label htmlFor="blog-search">{copy.searchLabel}</label>
          <input id="blog-search" type="search" placeholder={copy.searchPlaceholder} />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>{copy.featuredLabel}</h2>
        </div>
        <div className="blog-grid">
          {copy.posts.map((post) => (
            <article className="blog-card" key={post.title}>
              {post.image ? <img src={post.image} alt="" /> : <div className="blog-card-visual">{post.visualLabel}</div>}
              <div className="blog-card-body">
                <span>{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href={post.href}>{post.readMore}</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <div className="contact-band compact">
          <h2>{copy.contactTitle}</h2>
          <div className="contact-list">
            {copy.contactDetails.map((item) => (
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
