import posts from "@/data/blog-posts.json";
import { SiteNavigation } from "./SiteNavigation";
import { BlogBrowser } from "./BlogBrowser";

type Locale = "pl" | "en";

export type BlogPost = {
  title: string;
  excerpt: string;
  image?: string;
  visualLabel?: string;
  href: string;
  category: string;
  readMore: string;
};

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
  posts: BlogPost[];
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
    heroTitle: "Poradniki zarządzania projektami",
    heroText:
      "Zapraszam do odwiedzenia bloga w Strefie wiedzy. Znajdziesz tu wartościowe materiały i inspiracje dotyczące zarządzania projektami, które mam nadzieję pomogą Ci w pracy i nie tylko.",
    searchLabel: "Wyszukiwarka",
    searchPlaceholder: "Szukaj po temacie, metodzie albo pojęciu",
    featuredLabel: "Poradniki do odkrycia",
    posts: posts.pl,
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
    heroTitle: "Project management guides",
    heroText:
      "I invite you to visit the blog in the Knowledge zone. You will find valuable materials and inspiration about project management that I hope will help you at work and beyond.",
    searchLabel: "Search",
    searchPlaceholder: "Search by topic, method, or concept",
    featuredLabel: "Explore the guides",
    posts: posts.en,
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function BlogPage({ locale, page = 1 }: { locale: Locale; page?: number }) {
  const copy = blogCopy[locale];

  return (
    <main className="site-shell">
      <SiteNavigation locale={locale} brandLine={copy.brandLine} links={copy.nav} otherLocale={copy.otherLocale} />

      <BlogBrowser
        posts={posts[locale]}
        initialPage={page}
        heroEyebrow={copy.heroEyebrow}
        heroTitle={copy.heroTitle}
        heroText={copy.heroText}
        searchLabel={copy.searchLabel}
        searchPlaceholder={copy.searchPlaceholder}
        featuredLabel={copy.featuredLabel}
        locale={locale}
      />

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

