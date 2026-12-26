"use client";
import { trackEvent } from "@/lib/analytics";
import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";
export function ContactComposer({locale}:{locale:"pl"|"en"}){
 const pl=locale==='pl';const [prepared,setPrepared]=useState(false);
 return <form className="message-form" method="post" action={`mailto:${CONTACT_EMAIL}`} encType="text/plain" onSubmit={event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;const fields=new FormData(form);const subject=String(fields.get('subject')||'PMbility');const body=String(fields.get('message')||'');trackEvent("contact_email_prepare",{locale});location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;setPrepared(true);}}>
 <h2>{pl?'Przygotuj wiadomość e-mail':'Prepare an email'}</h2>
 <p>{pl?'Formularz otworzy Twoją aplikację pocztową. Wiadomość wyślesz samodzielnie z wybranego konta; strona nie wysyła jej w tle.':'This form opens your email app. You send the message yourself from your chosen account; this website does not send it in the background.'}</p>
 <label><span>{pl?'Temat':'Subject'}</span><input name="subject" required maxLength={150} autoComplete="off" /></label>
 <label><span>{pl?'Wiadomość':'Message'}</span><textarea name="message" required minLength={10} maxLength={5000} rows={7}/></label>
 <button type="submit">{pl?'Otwórz aplikację pocztową':'Open email app'}</button>
 <p><a href={`mailto:${CONTACT_EMAIL}`}>{pl?'Napisz bezpośrednio: ':'Email directly: '}{CONTACT_EMAIL}</a></p>
 {prepared&&<p role="status">{pl?'Jeśli aplikacja nie została otwarta, skopiuj adres i wyślij wiadomość ze swojej poczty. Nie wysłano jeszcze wiadomości przez stronę.':'If your email app did not open, copy the address and send from your mail service. The website has not sent a message.'}</p>}
 <small><a href={`/${locale}/prywatnosc/`}>{pl?'Informacja o prywatności':'Privacy information'}</a></small>
 </form>;
}

