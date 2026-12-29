import { SiteNavigation } from "./SiteNavigation";
import { SiteImage } from "./SiteImage";
import { ContactComposer } from "./ContactComposer";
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
    heroTitle: "Porozmawiajmy o Twoim projekcie",
    heroText:
      "Potrzebujesz uporządkować zakres, harmonogram, ryzyka albo odpowiedzialność w zespole? Opisz sytuację i oczekiwany efekt. Możesz też zapytać o narzędzia PMbility lub współpracę.",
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
    heroTitle: "Let’s talk about your project",
    heroText:
      "Need to clarify scope, schedule, risks or team accountability? Describe your situation and the outcome you need. You can also ask about PMbility tools or collaboration.",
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
      <SiteNavigation locale={locale} brandLine={copy.brandLine} links={copy.nav} otherLocale={copy.otherLocale} />

      <section className="contact-hero">
        <div>
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroText}</p>
        </div>
        <div className="contact-portrait">
          <SiteImage src="/images/contact/contact-portrait.webp" alt="Mateusz Florczak" />
        </div>
      </section>

      <section className="section contact-layout">
        <ContactComposer locale={locale} />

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

