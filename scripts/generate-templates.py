"""Regenerate first-party Office templates. Dev only: openpyxl + python-docx.
Examples are fictional; no client or project data is embedded.
"""
from pathlib import Path
from io import BytesIO
from zipfile import ZipFile, ZIP_DEFLATED
from datetime import datetime
import base64, json
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import ColorScaleRule
from openpyxl.workbook.properties import CalcProperties
from docx import Document
from docx.shared import Pt
ROOT=Path(__file__).resolve().parents[1]
files={}
GREEN='123F35'; LIGHT='EAF2ED'
def stable_zip(raw):
    out=BytesIO()
    with ZipFile(raw) as source, ZipFile(out,'w',ZIP_DEFLATED) as target:
        for name in sorted(source.namelist()):
            from zipfile import ZipInfo
            info=ZipInfo(name,(2026,1,1,0,0,0));info.compress_type=ZIP_DEFLATED
            target.writestr(info,source.read(name))
    return out.getvalue()
def save(locale,id,ext,raw):
    name=f'{id}.{ext}';data=stable_zip(raw)
    files[f'{locale}/{name}']={'base64':base64.b64encode(data).decode(),'filename':f'PMbility-{locale}-{name}','mime':'application/vnd.openxmlformats-officedocument.'+('spreadsheetml.sheet' if ext=='xlsx' else 'wordprocessingml.document')}
def sheet(wb,name,headers,rows,example=False):
    ws=wb.create_sheet(name);ws.append(headers)
    for row in rows:ws.append(row)
    ws.freeze_panes='B2';ws.auto_filter.ref=ws.dimensions
    for c in ws[1]:c.fill=PatternFill('solid',fgColor=GREEN);c.font=Font(color='FFFFFF',bold=True)
    for col in ws.columns:
        key=col[0].column_letter;ws.column_dimensions[key].width=16 if key=='A' else 28
        for cell in col[1:]:cell.alignment=Alignment(wrap_text=True,vertical='top');cell.fill=PatternFill('solid',fgColor=LIGHT if cell.row%2==0 else 'FFFFFF')
    ws.sheet_properties.pageSetUpPr.fitToPage=True
    return ws
for locale in ['pl','en']:
    pl=locale=='pl'
    def txt(a,b):return a if pl else b
    for id in ['evm','raci','ryzyka','zalozenia','raid','status','zmiany','golive']:
        wb=Workbook();wb.remove(wb.active);wb.properties.creator='PMbility · Mateusz Florczak';wb.properties.created=wb.properties.modified=datetime(2026,1,1)
        wb.calculation=CalcProperties(fullCalcOnLoad=True)
        guide=wb.create_sheet('Instrukcja' if pl else 'Instructions')
        notes=[['PMbility · '+id.upper()], [txt('Szablon do uzupełnienia + fikcyjny przykład.','Blank template + fictional example.')], [txt('Arkusz Szablon jest pusty. Przykład to dane demonstracyjne, nie historia klienta.','Template is blank. Example contains demonstration data, not a client history.')], [txt('Dopasuj role, skale i kryteria do projektu. Zapisz kopię pod własną nazwą.','Adapt roles, scales and criteria. Save a copy under your own filename.')], [txt('W arkuszach EVM i ryzyk formuły przeliczają się po otwarciu w Excelu.','EVM and risk formulas recalculate when opened in Excel.')], [txt('Przykłady nie są zaleceniem biznesowym. Dane projektu pozostają w Twoim pliku.','Examples are not business recommendations. Project data stays in your file.')]]
        if id=='evm':notes += [[txt('PV pochodzi z planu bazowego, nie z procentu upływu czasu.','PV comes from the baseline, not elapsed time.')],[txt('Postęp = suma budżetowanej wartości ukończonych prac / BAC.','Completion = earned budgeted value / BAC.')],[txt('EAC=BAC/CPI zakłada utrzymanie obecnej efektywności. SPI nie mierzy opóźnienia w dniach; sprawdź ścieżkę krytyczną.','EAC=BAC/CPI assumes current efficiency continues. SPI does not measure delay in days; check the critical path.')],[txt('Brak poprawnego mianownika daje pusty wynik, nie zero.','Undefined denominators produce blank results, not zero.')],[txt('Wpisz kolejne daty w arkuszu Pomiary. Nie porównuj różnych planów bazowych bez wyjaśnienia zmiany.','Enter successive dates in Measurements. Explain baseline changes before comparing periods.')]]
        if id in ['ryzyka','raid']:notes += [[txt('Skale P i W: 1 niskie, 3 średnie, 5 wysokie. Uzgodnij kryteria przed oceną.','P and I scales: 1 low, 3 medium, 5 high. Agree criteria before scoring.')],[txt('P×W to porządek priorytetów, nie oczekiwana strata finansowa.','P×I ranks priorities; it is not expected monetary loss.')]]
        if id=='raci':notes += [[txt('W każdym wierszu dokładnie jedno A i co najmniej jedno R. Jedna rola może mieć R/A.','Each row needs exactly one A and at least one R. One role may hold R/A.')],[txt('Dodając role, rozszerz zakresy formuł w kolumnie Kontrola.','When adding roles, extend the ranges in the Check column.')]]
        for row in notes:guide.append(row)
        guide.column_dimensions['A'].width=110
        for row in guide:
            row[0].alignment=Alignment(wrap_text=True,vertical='top');guide.row_dimensions[row[0].row].height=40
        guide['A1'].font=Font(size=18,bold=True,color=GREEN)
        for example in [False,True]:
            name=txt('Przykład','Example') if example else txt('Szablon','Template')
            n=3 if example else 20
            if id=='evm':
                ws=wb.create_sheet(name)
                rows=[['EVM — '+txt('przykład fikcyjny','fictional example') if example else 'EVM'],[txt('Data pomiaru','Measurement date'),'2026-01-15' if example else None],[txt('Dane wejściowe w kolumnie B, wiersze 6–9.','Inputs: column B, rows 6–9.')],[],[txt('Dane wejściowe','Inputs'),txt('Wartość','Value')],['BAC',100000 if example else None],['PV',50000 if example else None],[txt('Ukończono (0–100%)','Completion (0–100%)'),55 if example else None],['AC',45000 if example else None],[],['EV','=IF(COUNT(B6:B9)<4,"",IF(OR(B6<=0,B7<0,B7>B6,B8<0,B8>100,B9<0),"",B6*B8/100))'],['CV','=IF(ISNUMBER(B11),B11-B9,"")'],['CPI','=IF(AND(ISNUMBER(B11),B9>0),B11/B9,"")'],['SV','=IF(ISNUMBER(B11),B11-B7,"")'],['SPI','=IF(AND(ISNUMBER(B11),B7>0),B11/B7,"")'],['EAC','=IF(AND(ISNUMBER(B13),B13>0),B6/B13,"")'],['ETC','=IF(ISNUMBER(B16),B16-B9,"")'],['VAC','=IF(ISNUMBER(B16),B6-B16,"")'],['TCPI','=IF(AND(ISNUMBER(B11),B6>B9),(B6-B11)/(B6-B9),"")']]
                for row in rows:ws.append(row)
                ws.column_dimensions['A'].width=48;ws.column_dimensions['B'].width=24
                for row in ws.iter_rows(min_row=6,max_row=9,min_col=2,max_col=2):row[0].fill=PatternFill('solid',fgColor='FFF3C7')
                dv=DataValidation(type='decimal',operator='between',formula1=0,formula2=100);dv.errorTitle='0–100';dv.error=txt('Wpisz procent 0–100.','Enter a percentage from 0 to 100.');dv.showErrorMessage=True;ws.add_data_validation(dv);dv.add(ws['B8'])
                for r in range(11,20):ws.cell(r,2).number_format='0.00'
                continue
            if id=='raci':
                headers=[txt('Czynność / rezultat','Activity / deliverable'),txt('Sponsor','Sponsor'),'PM',txt('Zespół','Team'),txt('Właściciel biznesowy','Business owner'),txt('Kontrola','Check')]
                rows=[]
                for r in range(2,n+2):rows.append(([txt('Zatwierdzenie zakresu','Approve scope'),'A','R','C','C'] if example else [None]*5)+[f'=IF(A{r}="","",IF(AND(COUNTIF(B{r}:E{r},"*A*")=1,COUNTIF(B{r}:E{r},"*R*")>=1),"OK","{txt("Sprawdź R/A","Check R/A")}"))'])
                ws=sheet(wb,name,headers,rows);dv=DataValidation(type='list',formula1='"R,A,R/A,C,I"',allow_blank=True);dv.showErrorMessage=True;ws.add_data_validation(dv);dv.add(f'B2:E{n+1}')
            elif id=='ryzyka':
                headers=['ID',txt('Przyczyna → zdarzenie → skutek','Cause → event → effect'),'P (1–5)',txt('W (1–5)','I (1–5)'),'P × W',txt('Właściciel','Owner'),txt('Reakcja / działanie','Response / action'),txt('Termin','Due'),txt('Status','Status')]
                rows=[]
                for r in range(2,n+2):
                    row=['R01',txt('Brak próbnej migracji → błędy danych → opóźniony odbiór','No trial migration → data errors → delayed acceptance'),3,4,None,'PM',txt('Wykonaj próbę i uzgodnij kryteria odbioru','Run a trial and agree acceptance criteria'),'2026-02-01',txt('Otwarte','Open')] if example else [None]*9
                    row[4]=f'=IF(COUNT(C{r}:D{r})<2,"",C{r}*D{r})';rows.append(row)
                ws=sheet(wb,name,headers,rows);dv=DataValidation(type='whole',operator='between',formula1=1,formula2=5,allow_blank=True);dv.showErrorMessage=True;ws.add_data_validation(dv);dv.add(f'C2:D{n+1}');ws.conditional_formatting.add(f'E2:E{n+1}',ColorScaleRule(start_type='num',start_value=1,start_color='DDEDE3',end_type='num',end_value=25,end_color='F5B7A8'))
            else:
                definitions={
                 'zalozenia':([txt('Założenie / ograniczenie','Assumption / constraint'),txt('Podstawa','Basis'),txt('Jak zweryfikować','Validation'),txt('Właściciel','Owner'),txt('Termin','Due'),txt('Skutek niespełnienia','Impact if false'),txt('Status','Status')],[txt('Dostępność eksperta 2h tygodniowo','Expert available 2h weekly'),txt('Do uzgodnienia ze sponsorem','To agree with sponsor'),txt('Potwierdź kalendarz i zastępstwo','Confirm calendar and backup'),'PM','2026-02-01',txt('Przesunięcie warsztatów','Delayed workshops'),txt('Do potwierdzenia','Unconfirmed')]),
                 'raid':([txt('Typ: Ryzyko / Założenie / Problem / Zależność','Type: Risk / Assumption / Issue / Dependency'),'ID',txt('Opis i wpływ','Description and impact'),txt('Właściciel','Owner'),txt('Działanie / decyzja','Action / decision'),txt('Termin','Due'),txt('Status','Status')],[txt('Zależność','Dependency'),'D01',txt('Odbiór wymaga gotowych danych testowych','Acceptance requires test data'),'PM',txt('Uzgodnij datę dostawy','Agree delivery date'),'2026-02-01',txt('Otwarte','Open')]),
                 'status':([txt('Data statusu','Status date'),txt('Obszar','Area'),txt('Ocena RAG','RAG rating'),txt('Dowód / odchylenie','Evidence / variance'),txt('Kolejny krok','Next step'),txt('Właściciel','Owner'),txt('Decyzja potrzebna od / do','Decision by / due')],['2026-01-15',txt('Harmonogram','Schedule'),'Amber',txt('Testy wymagają dodatkowych danych','Tests need additional data'),txt('Uzgodnij plan odzyskania terminu','Agree recovery plan'),'PM',txt('Sponsor / 20 stycznia','Sponsor / 20 January')]),
                 'zmiany':(['ID',txt('Opis i uzasadnienie','Description and rationale'),txt('Wpływ na zakres','Scope impact'),txt('Wpływ na czas','Schedule impact'),txt('Wpływ na koszt','Cost impact'),txt('Ryzyko','Risk'),txt('Rekomendacja','Recommendation'),txt('Decydent','Decision owner'),txt('Decyzja / data','Decision / date')],['CR01',txt('Dodatkowy raport operacyjny','Additional operational report'),txt('Nowy raport','New report'),txt('Do oszacowania','To estimate'),txt('Do oszacowania','To estimate'),txt('Zmiana kryteriów odbioru','Acceptance criteria change'),txt('Oceń wpływ przed akceptacją','Assess impact before approval'),'Sponsor',txt('Oczekuje','Pending')]),
                 'golive':([txt('Obszar','Area'),txt('Kryterium gotowości','Readiness criterion'),txt('Dowód','Evidence'),txt('Właściciel','Owner'),txt('Spełnione Tak/Nie','Met Yes/No'),txt('Bloker / działanie','Blocker / action'),txt('Termin','Due'),txt('Decyzja','Decision')],[txt('Migracja','Migration'),txt('Uzgodnione salda i kompletność danych','Reconciled balances and data completeness'),txt('Protokół weryfikacji','Verification record'),txt('Właściciel danych','Data owner'),txt('Nie','No'),txt('Wyjaśnij różnice','Resolve differences'),'2026-02-01',txt('Do oceny','To assess')])}
                headers,row=definitions[id];ws=sheet(wb,name,headers,[row] if example else [[None]*len(headers) for _ in range(n)])
                if id=='golive' and not example:
                    checks=[('Migracja','Dane uzgodnione i kompletne','Migration','Data reconciled and complete'),('Szkolenia','Użytkownicy znają krytyczne scenariusze','Training','Users know critical scenarios'),('Testy','Krytyczne scenariusze odebrane','Testing','Critical scenarios accepted'),('Dostępy','Role i uprawnienia sprawdzone','Access','Roles and permissions checked'),('Integracje','Przepływy i obsługa błędów sprawdzone','Integrations','Flows and error handling checked'),('Wsparcie','Właściciele i ścieżka eskalacji uzgodnione','Support','Owners and escalation agreed'),('Wycofanie','Plan odtworzenia uzgodniony i przetestowany','Rollback','Recovery plan agreed and tested'),('Decyzja','Sponsor potwierdził go/no-go','Decision','Sponsor confirmed go/no-go')]
                    for r,item in enumerate(checks,2):ws.cell(r,1,txt(item[0],item[2]));ws.cell(r,2,txt(item[1],item[3]))
        if id=='evm':
            ws=sheet(wb,txt('Pomiary','Measurements'),[txt('Data','Date'),'BAC','PV',txt('Ukończono %','Completed %'),'AC','EV','CPI','SPI','EAC'],[[None]*9 for _ in range(24)])
            for r in range(2,26):
                ws.cell(r,6,f'=IF(COUNT(B{r}:E{r})<4,"",IF(OR(B{r}<=0,C{r}<0,C{r}>B{r},D{r}<0,D{r}>100,E{r}<0),"",B{r}*D{r}/100))')
                ws.cell(r,7,f'=IF(AND(ISNUMBER(F{r}),E{r}>0),F{r}/E{r},"")');ws.cell(r,8,f'=IF(AND(ISNUMBER(F{r}),C{r}>0),F{r}/C{r},"")');ws.cell(r,9,f'=IF(AND(ISNUMBER(G{r}),G{r}>0),B{r}/G{r},"")')
        raw=BytesIO();wb.save(raw);raw.seek(0);save(locale,id,'xlsx',raw)
    doc=Document();doc.core_properties.author='PMbility · Mateusz Florczak';doc.core_properties.created=doc.core_properties.modified=datetime(2026,1,1)
    doc.add_heading(txt('Karta rozpoczęcia projektu','Project charter'),0)
    doc.add_paragraph(txt('Szablon do uzupełnienia. Przykład na końcu jest fikcyjny.','Blank template. The example at the end is fictional.'))
    fields=[('Nazwa projektu','Project name'),('Problem i cel biznesowy','Problem and business goal'),('Miernik sukcesu i wartość docelowa','Success metric and target'),('Sponsor i właściciel biznesowy','Sponsor and business owner'),('Zakres i wyłączenia','Scope and exclusions'),('Rezultaty i kryteria odbioru','Deliverables and acceptance criteria'),('Kamienie milowe i zależności','Milestones and dependencies'),('Budżet bazowy i założenia','Baseline budget and assumptions'),('Role i odpowiedzialność RACI','RACI roles and accountability'),('Najważniejsze ryzyka i reakcje','Main risks and responses'),('Zasady statusów, decyzji i zmian','Status, decision and change rules'),('Akceptacja sponsora / data','Sponsor approval / date')]
    table=doc.add_table(rows=0,cols=2);table.style='Light Shading Accent 1'
    for a,b in fields:
        row=table.add_row().cells;row[0].text=txt(a,b);row[1].text=txt('Do uzupełnienia','To complete')
    doc.add_heading(txt('Checklista przed startem','Before-start checklist'),1)
    for line in ['Cel i kryteria odbioru uzgodnione.|Goal and acceptance criteria agreed.','Właściciele, zakres i plan bazowy zatwierdzone.|Owners, scope and baseline approved.','Ryzyka, zależności i zasady zmian zapisane.|Risks, dependencies and change rules recorded.','Pierwszy przegląd postępu zaplanowany.|First progress review scheduled.']:
        a,b=line.split('|');doc.add_paragraph('☐ '+txt(a,b))
    doc.add_page_break();doc.add_heading(txt('Przykład fikcyjny — uporządkowanie raportowania statusu','Fictional example — standardize status reporting'),1)
    doc.add_paragraph(txt('Problem: zespoły raportują różne informacje. Cel: jeden uzgodniony format statusu. Rezultat: szablon i instrukcja, zaakceptowane przez sponsora. Zakres: jeden zespół pilotażowy. Wyłączenie: zakup systemu PMIS. Miernik: kompletność wymaganych pól w czterech kolejnych raportach. Ryzyko: brak właściciela danych. Reakcja: uzgodnić zastępstwo przed pilotażem. Daty, budżet i próg akceptacji należy uzgodnić przed zatwierdzeniem projektu.','Problem: teams report different information. Goal: one agreed status format. Deliverable: a sponsor-approved template and instructions. Scope: one pilot team. Exclusion: purchasing a PMIS. Metric: completeness of required fields in four successive reports. Risk: no data owner. Response: agree a backup before the pilot. Dates, budget and acceptance threshold must be agreed before project approval.'))
    doc.add_paragraph('PMbility · https://pmbility.com/'+locale+'/materialy/')
    raw=BytesIO();doc.save(raw);raw.seek(0);save(locale,'start','docx',raw)
(ROOT/'data/template-files.json').write_text(json.dumps(files,separators=(',',':'))+'\n')
print(f'Generated {len(files)} Office templates with blank sheets and fictional examples.')
