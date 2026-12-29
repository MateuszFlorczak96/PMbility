"use client";
import { trackEvent } from "@/lib/analytics";
import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";
export function ContactComposer({locale}:{locale:'pl'|'en'}){
 const pl=locale==='pl';const [prepared,setPrepared]=useState(false);const [copyStatus,setCopyStatus]=useState('');
 async function copyEmail(){try{await navigator.clipboard.writeText(CONTACT_EMAIL);setCopyStatus(pl?'Skopiowano adres e-mail.':'Email address copied.');trackEvent('contact_email_copy',{locale});}catch{setCopyStatus(pl?'Nie udało się skopiować. Zaznacz adres poniżej i skopiuj go ręcznie.':'Could not copy. Select the address below and copy it manually.');}}
 return <form className="message-form" method="post" action={`mailto:${CONTACT_EMAIL}`} encType="text/plain" onSubmit={event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;const fields=new FormData(form);const subject=String(fields.get('subject')||'PMbility');const purpose=String(fields.get('purpose')||'');const body=String(fields.get('message')||'');trackEvent('contact_email_prepare',{locale});location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[${purpose}] ${subject}`)}&body=${encodeURIComponent(body)}`;setPrepared(true);}}>
 <h2>{pl?'Przygotuj wiadomość e-mail':'Prepare an email'}</h2><p>{pl?'Formularz otworzy Twoją aplikację pocztową. Wiadomość wyślesz samodzielnie z wybranego konta; strona nie wysyła jej w tle.':'This form opens your email app. You send the message yourself from your chosen account; this website does not send it in the background.'}</p>
 <label><span>{pl?'W czym mogę pomóc?':'How can I help?'}</span><select name="purpose">{(pl?['Konsultacja projektowa','Współpraca','Pytanie o materiał lub narzędzie']:['Project consultation','Collaboration','Question about a resource or tool']).map(value=><option key={value}>{value}</option>)}</select></label>
 <label><span>{pl?'Temat':'Subject'}</span><input name="subject" required maxLength={150} autoComplete="off" /></label><label><span>{pl?'Wiadomość':'Message'}</span><textarea name="message" required minLength={10} maxLength={5000} rows={7} placeholder={pl?'Opisz cel, obecną sytuację i wsparcie, którego potrzebujesz.':'Describe your goal, current situation and the support you need.'}/></label>
 <button type="submit">{pl?'Otwórz aplikację pocztową':'Open email app'}</button>
 <div className="email-fallback"><p>{pl?'Wolisz własną pocztę?':'Prefer your own email service?'}</p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><button type="button" className="secondary-action" onClick={copyEmail}>{pl?'Kopiuj adres e-mail':'Copy email address'}</button><p role="status">{copyStatus}</p></div>
 {prepared&&<p role="status">{pl?'Nie wysłano jeszcze wiadomości przez stronę. Jeśli aplikacja się nie otworzyła, skopiuj adres i wyślij wiadomość ze swojej poczty.':'The website has not sent a message. If your email app did not open, copy the address and send from your mail service.'}</p>}
 <small><a href={`/${locale}/prywatnosc/`}>{pl?'Informacja o prywatności':'Privacy information'}</a></small></form>;
}
