import guides from '@/data/tool-guides.json';
export type ToolId=keyof typeof guides;
export function CalculatorGuideLink({tool,locale}:{tool:ToolId;locale:'pl'|'en'}){
 const guide=guides[tool][locale];
 return <a className="button secondary tool-guide-link" data-tool-guide={tool} href={guide.href+'/'}>{locale==='pl'?'Czytaj poradnik':'Read the guide'} →<span className="sr-only">: {guide.title}</span></a>;
}
