import { SiteNavigation } from "./SiteNavigation";
import { SiteImage } from "./SiteImage";
import posts from "@/data/blog-posts.json";
type Locale = "pl" | "en";

type HomeCopy = {
  locale: Locale;
  metaTitle: string;
  metaDescription: string;
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  primaryCta: string;
  secondaryCta: string;
  storyTitle: string;
  storyIntro: string;
  cards: Array<{ title: string; body: string; image: string }>;
  contactTitle: string;
  contactText: string;
  contactDetails: Array<{ label: string; href: string }>;
  footer: string;
};

export const homeCopy: Record<Locale, HomeCopy> = {
  pl: {
    locale: "pl",
    metaTitle: "PMbility — kalkulatory i narzędzia zarządzania projektami",
    metaDescription:
      "Bezpłatne kalkulatory EVM, PERT i CPM, macierz RACI oraz szablony zarządzania projektami. Praktyczne poradniki Mateusza Florczaka, PMP.",
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en" },
    heroEyebrow: "PMbility",
    heroTitle: "Praktyczne narzędzia zarządzania projektami",
    heroText:
      "Oblicz koszty i postęp projektu, oszacuj czas zadań i uporządkuj odpowiedzialność w zespole. Skorzystaj z bezpłatnych kalkulatorów, pobierz szablony i poznaj metody na praktycznych przykładach. Jestem Mateusz Florczak, Project Manager z certyfikatem PMP.",
    primaryCta: "Uruchom kalkulator",
    secondaryCta: "Zobacz poradniki",
    storyTitle: "Management w praktyce, nie tylko w slajdach",
    storyIntro:
      "PMbility łączy zawodowe zarządzanie projektami z codziennym życiem, bo planowanie, ryzyko, komunikacja i decyzje pojawiają się dużo częściej niż tylko na statusach projektowych.",
    cards: [
      {
        title: "Życie jako projekt",
        body:
          "Największe doświadczenie zbieram od prawie 30 lat: przyjście na świat, relacje, oświadczyny, ślub, rodzina i codzienne decyzje, które wpływają na teraz oraz na długoterminowe plany.",
        image: "/images/home/private-life.webp"
      },
      {
        title: "Doświadczenie zawodowe",
        body:
          "Jako Project Manager z certyfikatem PMP mam doświadczenie we wdrożeniach ERP i CRM. Łączę planowanie, zarządzanie ryzykiem i komunikację z praktycznymi narzędziami, które udostępniam w PMbility.",
        image: "/images/home/professional-work.webp"
      },
      {
        title: "Rozwój i społeczność",
        body:
          "Regularnie poszerzam wiedzę przez szkolenia z managementu i rozwoju osobistego. Działam też jako wolontariusz w PMI Poland Chapter Łódź Branch, współorganizując konferencje, webinary i warsztaty.",
        image: "/images/home/community.webp"
      }
    ],
    contactTitle: "Pogadajmy",
    contactText:
      "Jeśli mogę pomóc w zarządzaniu albo po prostu w poukładaniu pracy, napisz. Mogę przygotować harmonogram, backlog, tablicę kanban, macierz ryzyka, macierz interesariuszy, audyt procesów albo praktyczny warsztat z narzędzi do zarządzania projektami.",
    contactDetails: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mateusz-florczak/" },
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ],
    footer: "PMbility Mateusz Florczak"
  },
  en: {
    locale: "en",
    metaTitle: "PMbility — project management calculators and templates",
    metaDescription:
      "Free EVM, PERT and CPM calculators, RACI matrices and project templates. Practical guides by Mateusz Florczak, PMP.",
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl" },
    heroEyebrow: "PMbility",
    heroTitle: "Practical project management tools",
    heroText:
      "Track project costs and progress, estimate task durations and clarify team responsibilities. Use free calculators, download templates and learn through practical examples. I am Mateusz Florczak, a PMP-certified Project Manager.",
    primaryCta: "Open a calculator",
    secondaryCta: "Read the guides",
    storyTitle: "Management in practice, not only in slides",
    storyIntro:
      "PMbility connects professional project management with everyday life, because planning, risk, communication, and decisions appear far more often than only during project status meetings.",
    cards: [
      {
        title: "Life as a project",
        body:
          "I have been collecting my biggest experience for almost 30 years: being born, relationships, proposing, getting married, family, and daily decisions that influence both the present and long-term plans.",
        image: "/images/home/private-life.webp"
      },
      {
        title: "Professional experience",
        body:
          "I am a certified Project Management Professional (PMP) with experience in ERP and CRM implementations. On PMbility I share practical tools and explain project management methods through examples.",
        image: "/images/home/professional-work.webp"
      },
      {
        title: "Growth and community",
        body:
          "I regularly expand my knowledge through training in management and personal development. I also volunteer with PMI Poland Chapter Lodz Branch, co-organizing conferences, webinars, and workshops.",
        image: "/images/home/community.webp"
      }
    ],
    contactTitle: "Let's talk",
    contactText:
      "If I can help with management or simply with organizing work, write to me. I can prepare a schedule, backlog, kanban board, risk matrix, stakeholder matrix, process audit, or a practical workshop on project management tools.",
    contactDetails: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mateusz-florczak/" },
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ],
    footer: "PMbility Mateusz Florczak"
  }
};

export function HomePage({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const pl = locale === "pl";
  const tools = [
    {code:"EVM",path:"evm",title:pl?"Sprawdź kondycję projektu":"Check your project health",text:pl?"Połącz koszty, harmonogram i postęp w jednym obrazie.":"Bring cost, schedule and progress into one picture.",label:pl?"Koszty i postęp":"Cost & progress",icon:"↗"},
    {code:"PERT",path:"pert",title:pl?"Zaplanuj z większą pewnością":"Plan with more confidence",text:pl?"Oszacuj czas zadania na podstawie trzech scenariuszy.":"Estimate task duration using three scenarios.",label:pl?"Czas i planowanie":"Time & planning",icon:"◷"},
    {code:"RACI",path:"macierz-raci",title:pl?"Uporządkuj odpowiedzialność":"Make responsibilities clear",text:pl?"Ustal, kto wykonuje, decyduje, konsultuje i otrzymuje informacje.":"Clarify who acts, approves, contributes and stays informed.",label:pl?"Zespół i współpraca":"Team & collaboration",icon:"◎"}
  ];
  return (
    <main className="site-shell home-refresh">
      <SiteNavigation locale={locale} brandLine={copy.brandLine} links={copy.nav} otherLocale={copy.otherLocale} />
      <section className="hero home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow"><span className="status-dot" aria-hidden="true" />{pl?"Od wiedzy do działania":"From knowledge to action"}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{pl?"Mniej domysłów. Więcej świadomych decyzji. Oblicz, zaplanuj i uporządkuj pracę z bezpłatnymi narzędziami oraz poradnikami PMbility.":"Less guesswork. More informed decisions. Calculate, plan and organise your work with free PMbility tools and practical guides."}</p>
          <div className="hero-actions">
            <a className="button" href={`/${locale}/kalkulatory/`}>{copy.primaryCta}<span aria-hidden="true">↗</span></a>
            <a className="button secondary" href={`/${locale}/blog/`}>{copy.secondaryCta}<span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-proof"><span>{pl?"Bezpłatnie":"Free to use"}</span><span>{pl?"Bez zakładania konta":"No account needed"}</span><span>PL / EN</span></div>
        </div>
        <div className="home-portrait-area">
          <div className="portrait-wrap"><SiteImage className="portrait" src="/images/home/hero-mobile.webp" alt="Mateusz Florczak" /></div>
          <div className="author-caption"><span className="author-monogram" aria-hidden="true">MF</span><div><strong>Mateusz Florczak</strong><span>Project Manager · PMP</span></div><a href={`/${locale}/o-mnie/`} aria-label={pl?"Poznaj autora":"Meet the author"}>↗</a></div>
          <span className="portrait-label" aria-hidden="true">PROJECTS. PEOPLE. PROGRESS.</span>
        </div>
      </section>
      <div className="home-topic-strip"><span>{pl?"Twój warsztat project managera":"Your project management toolkit"}</span><div><a href={`/${locale}/evm/`}>EVM</a><a href={`/${locale}/pert/`}>PERT</a><a href={`/${locale}/cpm/`}>CPM</a><a href={`/${locale}/macierz-raci/`}>RACI</a><a href={`/${locale}/materialy/`}>{pl?"Szablony":"Templates"} ↗</a></div></div>
      <section className="section home-tools" aria-labelledby="home-tools-title">
        <div className="home-section-heading"><div><p className="eyebrow">01 / {pl?"Narzędzia":"Tools"}</p><h2 id="home-tools-title">{pl?"Z czym dziś pracujesz?":"What are you working on?"}</h2><p>{pl?"Wybierz cel. Przejdź do narzędzia. Zrób kolejny krok.":"Pick a goal. Open a tool. Take the next step."}</p></div><a className="text-link" href={`/${locale}/kalkulatory/`}>{pl?"Wszystkie kalkulatory":"All calculators"} <span aria-hidden="true">↗</span></a></div>
        <div className="home-tool-grid">{tools.map(tool=><a className="home-tool-card" href={`/${locale}/${tool.path}/`} key={tool.code}><div className="home-tool-top"><span className="tool-symbol" aria-hidden="true">{tool.icon}</span><span>{tool.code}</span></div><p className="card-kicker">{tool.label}</p><h3>{tool.title}</h3><p>{tool.text}</p><span className="card-action">{pl?"Otwórz narzędzie":"Open tool"}<span aria-hidden="true">→</span></span></a>)}</div>
        <a className="template-banner" href={`/${locale}/materialy/`}><span className="template-icon" aria-hidden="true">↓</span><div><strong>{pl?"Nie zaczynaj od pustej kartki.":"Start with more than a blank page."}</strong><span>{pl?"Pobierz kartę projektu, RACI i rejestr RAID w gotowych arkuszach Excel.":"Download ready-to-use Excel templates for your project."}</span></div><span className="template-cta">{pl?"Zobacz materiały":"Explore templates"} <span aria-hidden="true">↗</span></span></a>
      </section>
      <section className="home-reading-wrap"><div className="section home-reading" aria-labelledby="home-reading-title"><div className="home-section-heading"><div><p className="eyebrow">02 / {pl?"Strefa wiedzy":"Knowledge hub"}</p><h2 id="home-reading-title">{pl?"Zrozum. Wypróbuj. Zastosuj.":"Understand. Try. Apply."}</h2><p>{pl?"Metody zarządzania wyjaśnione na praktycznych przykładach.":"Project management methods explained through practical examples."}</p></div><a className="text-link" href={`/${locale}/blog/`}>{pl?"Przeglądaj poradniki":"Explore the guides"} <span aria-hidden="true">↗</span></a></div><div className="home-guide-grid">{posts[locale].slice(0,3).map(post=><article className="home-guide-card" key={post.href}><a href={post.href} className="home-guide-image" tabIndex={-1} aria-hidden="true"><SiteImage src={post.image} alt=""/></a><div className="home-guide-body"><p className="card-kicker">{post.category}</p><h3><a href={post.href}>{post.title}</a></h3><p>{post.excerpt}</p><a className="text-link" href={post.href}>{pl?"Czytaj poradnik":"Read the guide"} <span aria-hidden="true">↗</span></a></div></article>)}</div></div></section>
      <section className="section home-about" aria-labelledby="home-about-title"><div><p className="eyebrow">03 / {pl?"O PMbility":"About PMbility"}</p><h2 id="home-about-title">{pl?"Za narzędziami stoi praktyka.":"Built on real project experience."}</h2></div><div><p className="home-about-lead">{pl?"Cześć, jestem Mateusz. Łączę zarządzanie projektami z praktycznymi narzędziami, które ułatwiają codzienną pracę.":"Hi, I’m Mateusz. I connect project management with practical tools that make everyday work easier."}</p><p>{copy.cards[1].body}</p><div className="about-tags"><span>PMP</span><span>ERP / CRM</span><span>PMI Poland Chapter</span></div><a className="text-link" href={`/${locale}/o-mnie/`}>{pl?"Poznaj moją historię":"Get to know me"} <span aria-hidden="true">↗</span></a></div></section>
      <section className="section home-contact" id="contact"><div><p className="eyebrow">{pl?"Porozmawiajmy o Twoim projekcie":"Let’s talk about your project"}</p><h2>{pl?"Dobry projekt zaczyna się od rozmowy.":"A good project starts with a conversation."}</h2><p>{pl?"Masz pytanie, pomysł lub wyzwanie? Napisz, nad czym pracujesz.":"Have a question, an idea or a challenge? Tell me what you are working on."}</p><a className="button" href={`/${locale}/kontakt/`}>{pl?"Przejdź do kontaktu":"Get in touch"} <span aria-hidden="true">↗</span></a></div><span className="contact-orbit" aria-hidden="true">↗</span></section>
    </main>
  );
}

