import type { calculateEvm } from './evm';
export type EvmResult = ReturnType<typeof calculateEvm>;
export type Measurement = {date:string;result:EvmResult};
export function evmCsv(measurements:Measurement[]){
 const keys=['BAC','PV','EV','AC','CV','CPI','SV','SPI','EAC','ETC','VAC','TCPI'] as const;
 return '\uFEFF'+[['date',...keys].join(';'),...measurements.map(({date,result})=>[/^\d{4}-\d{2}-\d{2}$/.test(date)?date:'',...keys.map(key=>Number.isFinite(result[key])?String(result[key]):'')].join(';'))].join('\r\n');
}
export function evmReading(result:EvmResult,locale:'pl'|'en'){
 const pl=locale==='pl';const money=(n:number)=>new Intl.NumberFormat(pl?'pl-PL':'en-GB',{style:'currency',currency:'PLN',maximumFractionDigits:0}).format(n);
 const cost=!Number.isFinite(result.CPI)?(pl?'CPI jest nieokreślone: sprawdź koszt AC i sposób pomiaru postępu.':'CPI is undefined: check AC and how completion was measured.'):result.CPI<1?(pl?'Koszt wytworzenia wartości przekracza plan. Sprawdź odchylenia pakietów prac i ich przyczyny.':'Earning value costs more than planned. Check work-package variances and their causes.'):result.CPI===1?(pl?'Efektywność kosztowa odpowiada planowi. Sprawdź, czy ujęto wszystkie koszty.':'Cost efficiency matches the plan. Check that all costs are included.'):(pl?'Wartość wypracowana przewyższa poniesiony koszt. Potwierdź kompletność kosztów i odbiór prac.':'Earned value exceeds actual cost. Verify cost completeness and accepted work.');
 const schedule=!Number.isFinite(result.SPI)?(pl?'SPI jest nieokreślone: wartość planowana PV wynosi zero.':'SPI is undefined: planned value PV is zero.'):result.SPI<1?(pl?'Wypracowano mniej wartości niż planowano na dzień pomiaru. Sprawdź ścieżkę krytyczną i zależności.':'Less value was earned than planned by this date. Check the critical path and dependencies.'):result.SPI===1?(pl?'Wartość wypracowana odpowiada planowanej. Zweryfikuj terminy krytycznych zadań.':'Earned and planned value match. Verify critical task dates.'):(pl?'Wypracowano więcej wartości niż planowano. Nie przesądza to o wcześniejszym terminie końcowym.':'More value was earned than planned. This does not establish an earlier completion date.');
 const forecast=Number.isFinite(result.EAC)?(pl?`Prognoza kosztu końcowego: ${money(result.EAC)}. Zakłada utrzymanie obecnej efektywności CPI.`:`Forecast final cost: ${money(result.EAC)}. This assumes current CPI efficiency continues.`):(pl?'Brak podstaw do prognozy EAC. Uzupełnij dane i rozważ estymację pozostałych prac od dołu.':'EAC cannot be estimated. Complete the inputs and consider a bottom-up estimate of remaining work.');
 return {cost,schedule,forecast};
}
