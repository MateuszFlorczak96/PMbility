import "@/app/globals.css";
import AnalyticsConsent from "./AnalyticsConsent";
import { SiteEvents } from "./SiteEvents";
import { AUTHOR, SITE_URL, jsonLd } from "@/lib/site";
export function SiteDocument({locale,children}:{locale:"pl"|"en";children:React.ReactNode}) {
 const pl=locale==="pl";
 return <html lang={locale}><body>
  <a className="skip-link" href="#page-content">{pl?"Przejdź do treści":"Skip to content"}</a>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@graph":[AUTHOR,{"@type":"WebSite","@id":`${SITE_URL}/#website`,url:SITE_URL,name:"PMbility",inLanguage:["pl","en"],publisher:{"@id":AUTHOR["@id"]}}]})}} />
  {children}
  <footer className="site-footer"><p>PMbility · Mateusz Florczak</p><nav aria-label={pl?"Stopka":"Footer"}>
   <a href={`/${locale}/o-mnie/`}>{pl?"O autorze":"About the author"}</a>
   <a href={`/${locale}/kalkulatory/`}>{pl?"Kalkulatory":"Calculators"}</a>
   <a href={`/${locale}/materialy/`}>{pl?"Szablony do pobrania":"Download templates"}</a>
   <a href={`/${locale}/prywatnosc/`}>{pl?"Prywatność":"Privacy"}</a>
   <a href={`/${locale}/kontakt/`}>{pl?"Kontakt":"Contact"}</a>
  </nav></footer>
  <SiteEvents /><AnalyticsConsent />
 </body></html>;
}
