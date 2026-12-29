import certificates from "./certificates.json";
import styles from "./CertificateGallery.module.css";

const profileUrl = "https://www.linkedin.com/in/mateusz-florczak/details/certifications/";
const copy = {
  pl: {
    title: "Certyfikaty i szkolenia",
    intro: "Zarządzanie projektami, sztuczna inteligencja i technologie — kompetencje, które łączę w codziennej pracy.",
    groups: { projects: "Zarządzanie projektami", ai: "AI i biznes", technology: "Technologie i rozwiązywanie problemów" },
    issued: "Wydano", expires: "Ważny do", id: "Identyfikator", credential: "Pokaż poświadczenie", profile: "Zobacz na LinkedIn",
    source: "Pełna lista na LinkedIn", artwork: { issuer: "Logo wystawcy", badge: "Odznaka", certificate: "Podgląd certyfikatu" }
  },
  en: {
    title: "Certifications and training",
    intro: "Project management, artificial intelligence and technology — skills I bring together in my daily work.",
    groups: { projects: "Project management", ai: "AI and business", technology: "Technology and problem solving" },
    issued: "Issued", expires: "Valid until", id: "Credential ID", credential: "View credential", profile: "View on LinkedIn",
    source: "Full list on LinkedIn", artwork: { issuer: "Issuer logo", badge: "Badge", certificate: "Certificate preview" }
  }
};

function month(value: string, locale: "pl" | "en") {
  return new Intl.DateTimeFormat(locale === "pl" ? "pl-PL" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}-01T12:00:00Z`));
}

export function CertificateGallery({ locale }: { locale: "pl" | "en" }) {
  const text = copy[locale];
  return (
    <section className={`section ${styles.section}`} id="certificates" aria-labelledby="certificates-title">
      <header className={styles.header}>
        <div>
          <p className="eyebrow">{locale === "pl" ? "Rozwój kompetencji" : "Professional development"}</p>
          <h2 id="certificates-title">{text.title}</h2>
          <p className={styles.intro}>{text.intro}</p>
        </div>
        <a className={styles.source} href={profileUrl} target="_blank" rel="noopener noreferrer">{text.source} ↗</a>
      </header>
      <nav className={styles.nav} aria-label={text.title}>
        {Object.entries(text.groups).map(([id, label]) => <a key={id} href={`#certificates-${id}`}>{label} <span>{certificates.filter(c => c.group === id).length}</span></a>)}
      </nav>
      {Object.entries(text.groups).map(([group, label]) => (
        <div className={styles.group} id={`certificates-${group}`} key={group}>
          <h3>{label}</h3>
          <div className={styles.grid}>
            {certificates.filter(c => c.group === group).map(certificate => {
              const title = locale === "en" && certificate.titleEn ? certificate.titleEn : certificate.title;
              const artLabel = text.artwork[certificate.art as keyof typeof text.artwork];
              return (
                <article className={styles.card} key={certificate.id}>
                  <div className={`${styles.art} ${certificate.art === "issuer" ? styles.logo : ""}`}>
                    <img src={certificate.src} width={certificate.width} height={certificate.height} loading="lazy" decoding="async" style={{ width: "auto", height: "auto", maxWidth: Math.min(256, certificate.width / 2), maxHeight: Math.min(112, certificate.height / 2) }} alt={certificate.art === "issuer" ? `${artLabel}: ${certificate.issuer}` : `${artLabel}: ${title}`} />
                    <span>{artLabel}</span>
                  </div>
                  <div className={styles.body}>
                    <p className={styles.issuer}>{certificate.issuer}</p>
                    <h4>{title}</h4>
                    <dl className={styles.meta}>
                      <div><dt>{text.issued}</dt><dd><time dateTime={certificate.issued}>{month(certificate.issued, locale)}</time></dd></div>
                      {certificate.expires && <div><dt>{text.expires}</dt><dd><time dateTime={certificate.expires}>{month(certificate.expires, locale)}</time></dd></div>}
                      {certificate.credentialId && <div><dt>{text.id}</dt><dd>{certificate.credentialId}</dd></div>}
                    </dl>
                    <a className={styles.link} href={certificate.url || profileUrl} target="_blank" rel="noopener noreferrer" aria-label={`${certificate.url ? text.credential : text.profile}: ${title}`}>{certificate.url ? text.credential : text.profile}<span aria-hidden="true"> ↗</span></a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}

