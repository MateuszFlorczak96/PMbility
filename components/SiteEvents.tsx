"use client";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
export function SiteEvents(){useEffect(()=>{
 function click(event:MouseEvent){const a=event.target instanceof Element?event.target.closest('a'):null;if(!a)return;const href=a.getAttribute('href')||'';const locale=location.pathname.startsWith('/en')?'en':'pl';
 if(href.startsWith('mailto:'))trackEvent('contact_email_click',{locale});
 else if(href.startsWith('tel:'))trackEvent('contact_phone_click',{locale});
 else if(a.hasAttribute('download'))trackEvent('template_download',{locale,template:a.getAttribute('data-template')||'template'});
 }
 function change(event:Event){if(!(event.target instanceof HTMLInputElement||event.target instanceof HTMLSelectElement||event.target instanceof HTMLTextAreaElement))return;const tool=location.pathname.includes('/macierz-raci')?'raci':location.pathname.includes('/diagram-ishikawy')?'ishikawa':null;if(tool)trackEvent('tool_update',{tool,locale:location.pathname.startsWith('/en')?'en':'pl'});}
 document.addEventListener('click',click);document.addEventListener('change',change);return()=>{document.removeEventListener('click',click);document.removeEventListener('change',change);};
 },[]);return null;}
