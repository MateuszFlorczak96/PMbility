type Locale = "pl" | "en";

type ContactCopy = {
  locale: Locale;
  metaTitle: string;
  metaDescription: string;
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  formTitle: string;
  fields: {
    name: string;
    email: string;
    message: string;
    submit: string;
  };
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

export const contactCopy: Record<Locale, ContactCopy> = {
  pl: {
    locale: "pl",
    metaTitle: "PMbility - Kontakt",
    metaDescription: "Skontaktuj się z Mateuszem Florczakiem w sprawie projektów, zarządzania lub współpracy.",
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en/kontakt" },
    heroEyebrow: "Kontakt",
    heroTitle: "Opisz swój case",
    heroText:
      "Jeśli chcesz się skontaktować, zapraszam na LinkedIn. Jeśli masz konkretny case, czy to projektowy, czy życiowy, i chcesz mieć go w jednym wątku mailowym, opisz go poniżej.",
    formTitle: "Napisz wiadomość",
    fields: {
      name: "Imię",
      email: "Email",
      message: "Wiadomość",
      submit: "Wyślij"
    },
    contactTitle: "Dane kontaktowe",
    contactDetails: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mateusz-florczak/" },
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  },
  en: {
    locale: "en",
    metaTitle: "PMbility - Contact",
    metaDescription: "Contact Mateusz Florczak about projects, management, or cooperation.",
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl/kontakt" },
    heroEyebrow: "Contact",
    heroTitle: "Describe your case",
    heroText:
      "If you want to get in touch, I invite you to connect on LinkedIn. If you have a specific case, whether project-related or life-related, and want to keep it in one email thread, describe it below.",
    formTitle: "Write a message",
    fields: {
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send"
    },
    contactTitle: "Contact details",
    contactDetails: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mateusz-florczak/" },
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function ContactPage({ locale }: { locale: Locale }) {
  const copy = contactCopy[locale];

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

      <section className="contact-hero">
        <div>
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroText}</p>
        </div>
        <div className="contact-portrait">
          <img src="/images/contact/contact-portrait.jpg" alt="Mateusz Florczak" />
        </div>
      </section>

      <section className="section contact-layout">
        <form className="message-form">
          <h2>{copy.formTitle}</h2>
          <label>
            <span>{copy.fields.name}</span>
            <input type="text" name="name" />
          </label>
          <label>
            <span>{copy.fields.email}</span>
            <input type="email" name="email" />
          </label>
          <label>
            <span>{copy.fields.message}</span>
            <textarea name="message" rows={7} />
          </label>
          <button type="submit">{copy.fields.submit}</button>
        </form>

        <aside className="contact-aside">
          <h2>{copy.contactTitle}</h2>
          <div className="contact-list">
            {copy.contactDetails.map((item) => (
              <a className="contact-item" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
