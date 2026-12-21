const $=s=>document.querySelector(s),icon=(k,w=22)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[k]}</svg>`,symbols='Smartphone Wifi Car CarFront TrainFront Map Landmark Sparkles LifeBuoy ListChecks Link'.split(' '), main=$('main'),modal=$('dialog'),inside=$('#inside'),coords=chapters.map(c=>parseInt(c[1])),group=n=>[38,39,40,41,42,43].includes(Number(n))?6:coords.findLastIndex(i=>n>=i)
let state={saved:[],done:[],big:false}
try{Object.assign(state,JSON.parse(localStorage.kairo2027||'{}'))}catch{}
function save(){try{localStorage.kairo2027=JSON.stringify(state)}catch{$('#status')?.replaceChildren('Speichern nur für diese Sitzung möglich')}}
function zoom(){document.documentElement.style.fontSize=state.big?'119%':'100%';$('#size').setAttribute('aria-pressed',state.big)}
zoom();$('#size').onclick=()=>{state.big=!state.big;save();zoom()}
$('.close').innerHTML=icon('X')
const card=(i,n=coords[i],title=chapters[i][0],desc=chapters[i][2])=>`<a class="chapter" data-topic="${i}" href="#${n}"><span class="badge">${icon(symbols[i],26)}</span><span class="summary"><strong>${title}</strong><small>${desc}</small></span><i>${String(i+1).padStart(2,"0")}</i></a>`
const result=n=>card(group(n),n,Number(n)===3?"Vorbereitung und App-Downloads":Number(n)===15?"ÖPNV · Metro, Busse und Fernverkehr":Number(n)===10?"Uber · Alle Schritte":Number(n)===18?"Google Maps":Number(n)===21?"Google Übersetzer":pages[n][0],(group(n)===5?'Vorbereitung und App-Downloads':[3,8,10,15,34,35].includes(Number(n))?chapters[group(n)][2]:chapters[group(n)][0]))
const pdf='<a href="Digitaler_Reisebegleiter_Kairo.pdf" target="_blank" rel="noopener">'+icon('Download',18)+' Reiseführer als PDF</a>'
function enlarge(b){
 inside.innerHTML='<h2>Abbildung</h2><div class="zoomPicture" tabindex="0">'+b.querySelector('img').outerHTML+'</div>'
 modal.showModal();modal.scrollTop=0
}
function toggle(key,n){state[key]=state[key].includes(n)?state[key].filter(x=>x!==n):[...state[key],n];save()}
function mark(n){toggle('saved',n);bookmark(n)}
function bookmark(n){let el=$('#mark'),on=state.saved.includes(n);el.innerHTML=icon('Bookmark')+(on?' Gemerkt':' Merken');el.className=on?'saved':'';el.setAttribute('aria-pressed',on)}
const appCategories=[
 ['Wifi','Internet und Kontakt',[[4,1,'Eine Reise-eSIM für Ägypten kaufen und verwalten.'],[4,2,'Nachrichten und Fotos an Familie und Freunde schicken.']]],
 ['Map','Orientierung und Sprache',[[4,3,'Orte speichern und den Weg zum Hotel finden.'],[4,4,'Gespräche und Speisekarten ins Deutsche übersetzen.'],[28,2,'Fotos erklären lassen und Fragen zu Sehenswürdigkeiten stellen.']]],
 ['Car','Fahrdienste',[[3,1,'Ein Auto bestellen und den Preis vor der Fahrt sehen.'],[3,2,'Eine Fahrt in Kairo buchen, wenn ihr eine Alternative zu Uber sucht.'],[3,3,'Einen Fahrpreis vorschlagen und Angebote vergleichen.'],[3,4,'Fahrten in der Nähe finden und Preise prüfen.']]],
 ['TrainFront','Metro, Bus und Bahn',[[6,1,'Eine Metrofahrt in Kairo direkt in Safari planen.'],[6,2,'Buslinien und Fahrpläne in Kairo nachsehen.'],[6,3,'Einen Platz im Kleinbus buchen.'],[7,1,'Fernbusse für Ausflüge nach Alexandria und in andere Städte finden.'],[7,2,'Zugverbindungen und Abfahrtszeiten nachschlagen.']]],
 ['Landmark','Ausflüge und Essen',[[5,1,'Bewertungen von Restaurants und Sehenswürdigkeiten vergleichen.'],[5,2,'Führungen, Ausflüge und Eintrittskarten buchen.'],[5,3,'Essen und Lebensmittel liefern lassen.']]]
]
function downloadsPage(){
 const groups=appCategories.map(([key,title,apps])=>`<section><h2>${icon(key,23)}${title}</h2>${apps.map(([n,i,description])=>{
 const [,name,,id,url]=pages[n][1][i]
 const web=id==='metro',egypt=url.includes('apple.com/eg/')
 return `<div class="downloadItem" id="app-${n}-${i}"><img width="48" height="48" alt="" src="icons/${id}.png"><div><h3>${name}</h3><p>${description}</p>${egypt?'<small>Im ägyptischen App Store. Mit deutschem Konto eventuell nicht verfügbar.</small>':''}</div>
 <a href="${url}" target="_top" rel="noopener noreferrer" aria-label="${name} ${web?'in Safari':'im App Store'} öffnen">${web?'In Safari öffnen':'App Store'} ${icon('ExternalLink',17)}</a></div>`
 }).join('')}</section>`).join('')
 return `<div class="wrap reading internet">${returnBar('start').replace(/<a [^>]+>.*?<\/a>/,'')}<div class="content downloads">
 <div class="context"><h1>Vorbereitung und App-Downloads</h1><button id="mark" onclick="mark(3)"></button></div>
 <p>Installiert die Apps, die ihr nutzen möchtet, am besten zu Hause im WLAN. Tippt auf „App Store“, um die jeweilige App auf dem iPhone zu öffnen.</p>
 <article>${groups}<aside class="tip">Den QR-Code für die Holafly-eSIM erhaltet ihr nach dem Kauf separat.</aside></article>
 <div class="actions route"><a href="#start">Zur Startseite</a><a href="#8" class="active">Weiter · Mobiles Internet →</a></div>
 <footer>${pdf}<p id="status"></p></footer></div></div>`
}
function departurePage(){
 const groups=[['Smartphone','Apps und Mobilfunk',[0,1,4]],['Map','Karten und Sprache',[2,3]],['BookOpen','Tickets und Sicherheit',[5,7,8]],['Check','Handgepäck',[6]]]
 const items=pages[35][1]
 return `<div class="wrap reading internet">${returnBar('start').replace(/<a [^>]+>.*?<\/a>/,'')}<div class="content departure">
 <div class="context"><h1>Abreise-Checkliste</h1><button id="mark" onclick="mark(35)"></button></div>
 <p>Tippt auf eine Zeile, um sie abzuhaken. Eure Häkchen bleiben auf diesem Gerät gespeichert.</p>
 <div id="progress" role="status"></div>
 <article>${groups.map(([key,title,ids])=>`<section><h2>${icon(key,23)}${title}</h2>${ids.map(i=>block(items[i],i)).join('')}</section>`).join('')}${block(items[9],9)}</article>
 <div class="actions route"><a href="#start">Zur Startseite</a></div><footer><p id="status"></p></footer></div></div>`
}
function progress(){let k=state.done.length;$('#progress').innerHTML=k+' von 9 erledigt<progress value="'+k+'" max="9"></progress>'}
async function copyText(b){let t=b.previousElementSibling;try{await navigator.clipboard.writeText(t.innerText);b.textContent='Kopiert'}catch{let r=document.createRange();r.selectNodeContents(t);let s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Markiert – bitte kopieren'}setTimeout(()=>b.innerHTML=icon('Copy',18)+' Kopieren',2600)}
const ext=(u,t)=>`<a href="${u}" rel="noopener noreferrer" target="_top">${t} ${icon('ExternalLink',16)}</a>`
// Keep the native link action. Offer a copyable address if the guide stays on screen.
main.addEventListener('click',event=>{
 const a=event.target.closest('a[href^="https://"]')
 if(!a)return
 const group=a.closest('.actions,.external,.downloadItem')||a
 const panel=document.createElement('div')
 panel.className='linkHelp'
 panel.innerHTML='<p>Falls sich die Seite nicht öffnet, kopiert den Link und fügt ihn in Safari oder Chrome ein.</p><input readonly aria-label="Internetadresse"><button type="button" class="copy">Link kopieren</button>'
 const field=panel.querySelector('input'),btn=panel.querySelector('button')
 field.value=a.href
 field.onclick=()=>field.select()
 btn.onclick=async()=>{
 try{await navigator.clipboard.writeText(field.value);btn.textContent='Link kopiert'}
 catch{field.focus();field.select();btn.textContent='Markiert – bitte kopieren'}
 }
 const route=location.hash
 setTimeout(()=>{
 if(document.hidden||location.hash!==route||!group.isConnected)return
 main.querySelector('.linkHelp')?.remove()
 group.after(panel)
 panel.scrollIntoView({block:'nearest'})
 },1100)
})
function block([kind,t,a,k,u,v],i){
switch(kind){
case 'h':return '<h3 id="part'+i+'">'+t+'</h3>'
case 'step':return '<div class="step"><b>'+a+'</b><span>'+t+'</span></div>'
case 'tip':return '<aside class="tip">'+t+'</aside>'
case 'img':return `<button class="pic" aria-label="Abbildung vergrößern" onclick="enlarge(this)"><img src="${t}" alt="${a.replaceAll('"','&quot;')}"><span>${icon('ZoomIn')}</span></button>`
case 'quote':return '<blockquote><div>'+t.replace(/^„|“$/g,'')+'</div><button class="copy" onclick="copyText(this)">'+icon('Copy',18)+' Kopieren</button></blockquote>'
case 'app':return `<div class="store"><img alt="" src="icons/${k}.png"><div><b>${t}</b><br>${a}</div><div class="actions">${ext(u,k==='metro'?'Metro Misr öffnen':'Im App Store öffnen')}</div></div>`
case 'link':return '<div class="external">'+ext(a,t)+(t.startsWith('Pyramiden von Gizeh')?rideBox('Giza Pyramids Visitor Center, Cairo-Fayoum Road, Giza, Egypt'):t.startsWith('Grand Egyptian Museum')?rideBox(gemRide):'')+'</div>'
case 'help':return '<h3 id="part'+i+'">Hilfe im Notfall</h3><div class="numbers">'+t.split(' · ').map(x=>{
 const num=x.slice(-3),name=x.slice(0,-4)
 return `<div class="numberRow"><div><strong>${name}</strong><b>${num}</b></div><a href="tel:${num}" target="_top" aria-label="${name} unter ${num} anrufen">${icon('Phone',19)} Anrufen</a></div>`
 }).join('')+'</div>'
case 'check':return `<label class="row"><input type="checkbox" ${state.done.includes(i)?'checked':''} onchange="toggle('done',${i});progress()">${t}</label>`
default:return '<p>'+t+'</p>'}}
const titles={
3:'Uber, Careem, inDrive und DiDi',4:'Holafly, WhatsApp und Google',5:'Tripadvisor, GetYourGuide und Talabat',6:'Metro und Stadtbusse',7:'Fernbus und Bahn',8:'SIM oder eSIM? So geht ihr online',9:'Holafly einrichten und nutzen',12:'Preis prüfen und Fahrt bestellen',17:'Stadtbus, Fernbus und Bahn',18:'Google Maps · Orte speichern',19:'Google Maps · Route planen',20:'Offlinekarte herunterladen',21:'Fragen übersetzen',22:'Speisekarte per Kamera übersetzen',23:'Sprachen offline speichern',25:'Tripadvisor · Bewertungen lesen',26:'GetYourGuide · Touren buchen',27:'Experience Egypt · Reiseideen',28:'ChatGPT kennenlernen',29:'Fotos erklären lassen',30:'KI als Audioguide nutzen',31:'Fragen zu Museumsstücken stellen',32:'Sechs Tipps für den Reisealltag',33:'Einen eigenen Reisechat starten',35:'Alle neun Punkte abhaken',36:'Reisehinweise, Tickets und App-Hilfe',37:'Fahrdienste, Nahverkehr und Touren'}
const label=j=>titles[j]||pages[j][0]
const sections=g=>Object.keys(pages).filter(j=>group(j)==g)
const goals={
3:'Fahrdienste für Kairo herunterladen.',4:'Internet, Nachrichten, Karten und Übersetzung einrichten.',5:'Apps für Ausflüge, Tickets und Essenslieferungen finden.',6:'Die passende App für Fahrten durch Kairo wählen.',7:'GoBus und die ägyptische Bahn für Ausflüge finden.',
8:'Eine lokale SIM mit der Reise-eSIM vergleichen.',9:'Den Tarif auswählen und das Datenroaming richtig einstellen.',
10:'Konto anlegen und Zahlungsart auswählen.',11:'Unter „Wohin soll’s gehen?“ das Museum eingeben und den Abholort prüfen.',12:'Fahrzeug wählen, Fahrt anfragen und auf die Zusage des Fahrers warten.',13:'Kennzeichen vergleichen und die Zahlung kontrollieren.',
'14-1':'Den Fahrpreis vor der Buchung sehen.','14-3':'Einen eigenen Fahrpreis vorschlagen.','14-5':'Weitere Fahrtangebote finden.',
15:'Start, Ziel und die passende Linie finden.',17:'Verbindungen in Kairo und für Ausflüge finden.',
18:'Hotel und Museum als Favoriten sichern.',19:'Zu Fuß, mit dem Auto oder dem Nahverkehr ans Ziel kommen.',20:'Den Stadtplan von Kairo ohne Internet öffnen.',21:'Eine deutsche Frage auf Arabisch zeigen.',22:'Die Kamera auf den arabischen Text richten und die Übersetzung lesen.',23:'Deutsch und Arabisch ohne mobile Daten nutzen.',
43:'Abendprogramm vom 25. bis 31. Januar 2027.',42:'Drei Museen in Kairo und Gizeh mit Tickets und Anfahrt.',41:'Vier koptische Kirchen und sechs Moscheen mit Karte.',40:'Die Narmer-Palette und das Museum am Tahrir-Platz.',39:'Tutanchamun, die Boote des Cheops und Tickets für Gizeh.',38:'Königliche Mumien, Eintrittskarten und Anfahrt nach Fustat.',25:'Restaurants und Ausflüge anhand von Bewertungen vergleichen.',26:'Sprache, Abholung und Treffpunkt vor der Buchung prüfen.',27:'Museen und historische Orte im offiziellen Tourismusportal entdecken.',
28:'Fragen per Foto, Stimme oder Text stellen.',29:'Die KI nach sichtbaren Zeichen und ihrer Bedeutung fragen.',30:'Euch vor Ort eine Geschichte erzählen lassen.',31:'Mit Beispielfragen Details entdecken und Funde zeitlich einordnen.',32:'Gespräche führen, den Tag planen und Erinnerungen festhalten.',33:'Der KI einmal eure Interessen nennen und unterwegs weiterfragen.',
'34-0':'Beträge in Euro umrechnen und Trinkgeld einschätzen.','34-2':'Einen Richtwert für kurze Fahrten finden.','34-4':'Vor der Fahrt oder dem Kauf einen Preis absprechen.','34-6':'Rettungsdienst, Polizei oder Touristenpolizei anrufen.',
35:'Apps, Tickets, Gepäck und Notfallkontakte vor der Abreise prüfen.',36:'Offizielle Seiten zu Ägypten, Museen und Apps aufrufen.',37:'Direkt zu den Anbietern für Fahrten, Ausflüge und Essen gelangen.'}
function menuRows(g){
 const n=coords[g]
 if(n===25)return [42,41,43,27].map(j=>[j,pages[j][0]])
 if(n===18)return [[18,"Google Maps"],[21,"Google Übersetzer"]]
 return [14,34].includes(n)?pages[n][1].flatMap(([k,t],i)=>['h','help'].includes(k)?[[n+'-'+i,k==='help'?'Notrufnummern':t]]:[]):sections(g).map(j=>[j,label(j)])
}
function directory(c,g){
 if([3,8,10,15,18,28,34,35].includes(coords[g]))return `<section class="topic"><h3><a href="#${[5,7].includes(g)?'kapitel-'+g:coords[g]}" class="chapter direct" data-topic="${g}"><span class="badge">${icon(symbols[g],23)}</span><strong>${c[0]}</strong></a></h3></section>`
 const rows=menuRows(g)
 return `<section class="topic" id="topic${g}"><h3><button type="button" class="chapter" data-topic="${g}" aria-controls="rows${g}" aria-expanded="false" onclick="expandTopic(this)"><span class="badge">${icon(symbols[g],23)}</span><strong>${c[0]}</strong></button></h3><div class="rows" id="rows${g}" hidden>${[14,34].includes(coords[g])?contents(coords[g],undefined,'home'+g):rows.map(([j,t])=>`<a href="#${j}"><span><strong>${t}</strong></span></a>`).join('')}</div></section>`
}
function expandTopic(button){
 location.hash=button.getAttribute('aria-expanded')==='true'?(button.dataset.topic==='3'?'mobil':'start'):'kapitel-'+button.dataset.topic
}
function parts(n){
 const named={35:{0:'Apps und Karten prüfen',4:'Internet und Tickets vorbereiten',6:'Gepäck und Notfallkontakte prüfen'},36:{1:'Uber und Google',5:'Mobilfunk',7:'Eintrittskarten und Reiseinfos',10:'Deutsche Behörden',12:'KI und Gepäck'},37:{0:'Fahrdienste',4:'Metro und Bus',9:'Fernbus und Bahn',11:'Essen und Ausflüge'},33:{1:'Text für den ersten Chat'}}
 return pages[n][1].flatMap(([kind,t],i)=>{
 let name=named[n]?.[i]||(['h','app'].includes(kind)?t:kind==='help'?'Notrufnummern':null)
 return name?[[i,name]]:[]
 })
}
function returnBar(back){
 return `<div class="returnBar"><a href="#${back}"><span aria-hidden="true">←</span> Zurück zum Menü</a><a href="#start"><svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10 12 3 21 10V21H15V14H9V21H3Z"/></svg>Zur Startseite</a></div>`
}
function contents(n,jump,groupName='reader'){
 const blocks=pages[n][1]
 if(n===28)return blocks.map(block).join('')
 if(n===31)return '<div class="museum">'+blocks.map((b,i)=>b[0]==='h'?`<h2 id="part${i}">${b[1]}</h2>`:block(b,i)).join('')+'</div>'
 // On a dedicated tutorial page, the chapter selection already opens the entire guide.
 // Mixed-topic pages keep one disclosure per topic, with all its steps together.
 if(blocks.some(([kind])=>kind==='step')&&![8,24,27,30].includes(n)){
   return '<div class="tutorial">'+blocks.map((b,i)=>{
     const html=block(b,i)
     return ['step','img'].includes(b[0])?html.replace(' class=', ' id="part'+i+'" class='):html
   }).join('')+'</div>'
 }
 const items=parts(n).filter(([i])=>!(n===30&&i===5))

 if(n===30)items.find(a=>a[0]===6)[1]='Beispiel an der Cheops-Pyramide'
 const rows=items.map(([i,title],k)=>{
 const end=items[k+1]?.[0]??blocks.length
 const start=k===0?0:i
 const body=blocks.slice(start,end).map((b,offset)=>{
 const index=start+offset
 if(b[0]==='h')return ''
 if(b[0]==='app'&&n===14)return '<p>'+b[2]+'</p><div class="actions"><a href="#3-'+(index+1)+'">'+b[1]+' herunterladen</a></div>'
 if(b[0]==='app')return block(b,index).replace(/<img[^>]+>/,'').replace(/<b>.*?<\/b><br>/,'')
 if(b[0]==='help')return block(b,index).replace(/<h3.*?<\/h3>/,'')
 return block(b,index)
 }).join('')
 const badge=blocks[i][0]==='app'?`<img src="icons/${blocks[i][3]}.png" alt="">`:''
 return `<details class="fold" id="${groupName==='reader'?'':groupName}part${i}" name="${groupName}" ${String(i)===jump?'open':''}><summary>${badge}<span>${title}</span></summary><div class="explanation">${body}</div></details>`
 })
 return '<div class="folds">'+rows.join('')+'</div>'
}
main.addEventListener('toggle',event=>{
 const d=event.target
 if(!d.matches('details.fold')||!d.open||!d.isConnected)return
 for(const other of main.querySelectorAll('details.fold[open]'))if(other!==d)other.open=false
 const box=d.querySelector('summary').getBoundingClientRect()
 if(box.top<145||box.bottom>innerHeight-200)d.scrollIntoView({block:'start'})
},true)
let offlineText='Offline-Speicher wird geprüft …'
function internetPage(n){
 const body=(blocks,prefix)=>blocks.map((b,i)=>block(b,i).replace('id="part','id="'+prefix)).join('')
 const [intro,sim,simText,esim,esimText,arrival,...settings]=pages[8][1]
 const content=body([intro,sim,simText,esim,esimText],'part')+
 '<h2 id="holafly">Meine Empfehlung für euch · Holafly</h2>'+body(pages[9][1],'holaflyPart')+
 '<h2 id="part5">'+arrival[1]+'</h2>'+body(settings,'arrival')
 return `<div class="wrap reading internet">${returnBar('start').replace(/<a [^>]+>.*?<\/a>/,'')}<div class="content">
 <div class="context"><h1>Mobiles Internet</h1><button id="mark" onclick="mark(8)"></button></div>
 <article class="tutorial">${content}</article>
 <div class="actions route"><a class="active" href="#10">Nächstes Kapitel · Uber →</a></div>
 <footer><a href="#4-1">Holafly herunterladen</a>${pdf}<p id="status"></p></footer></div></div>`
}
function uberPage(){
 const content=[10,11,12,13].map(n=>{
 const [title,blocks]=pages[n]
 return `<h2 id="uber${n}">${title}</h2>`+blocks.map((b,i)=>n===10&&i===0?'':block(b,i).replace(' class=', ' id="uber'+n+'-'+i+'" class=')).join('')
 }).join('')
 return `<div class="wrap reading internet">${returnBar('mobil').replace('Zurück zum Menü','Mobil in Kairo')}<div class="content">
 <div class="context"><h1><img src="icons/uber.png" alt="" width="38" height="38" style="border-radius:9px;vertical-align:middle;margin-right:10px">Uber</h1><button id="mark" onclick="mark(10)"></button></div>
 <article class="tutorial">${block(pages[10][1][0],0)}${content}</article>
 <div class="actions route"><a class="active" href="#14">Nächstes Kapitel · Alternative Fahrdienste →</a></div>
 <footer><a href="#3-1">Uber herunterladen</a>${pdf}<p id="status"></p></footer></div></div>`
}
paths.Bus='<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 12h16M4 7h16M7 16h1m8 0h1M7 19v2m10-2v2"/>'
const aiGroups=[
 ['Erste Schritte',[[28,'Smartphone','Fotos, Sprache und Text in ChatGPT nutzen'],[33,'Keyboard','Eure Interessen einmal hinterlegen und später weiterfragen']]],
 ['Unterwegs in Kairo',[[29,'Camera','Am Beispiel von Hieroglyphen erfahren, was die Zeichen bedeuten können'],[30,'Mic','Geschichten zu den Pyramiden hören und nachfragen'],[31,'Landmark','Mit Beispielfragen mehr über Statuen und Grabbeigaben erfahren'],[32,'Sparkles','Gespräche übersetzen, Ausflüge planen und Erinnerungen festhalten']]]
]
const aiOrder=aiGroups.flatMap(([,items])=>items.map(([id])=>id))
paths.Wallet='<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M3 9V6a3 3 0 0 1 3-3h12v3m3 5h-5a2.5 2.5 0 0 0 0 5h5"/>'
paths.Tag='<path d="M3 4v8l9 9 9-9-9-9H4a1 1 0 0 0-1 1Z"/><circle cx="8" cy="8" r="1.5"/>'
const everyday=[
 [6,'Phone','Hilfe im Notfall','Wichtige Telefonnummern und medizinische Versorgung'],
 [0,'Wallet','Bezahlen und Trinkgeld','Preise in Euro umrechnen und Trinkgeld einschätzen'],
 [2,'CarFront','Tuk-Tuk und Taxi','Kosten einer kurzen Fahrt einschätzen und mit Uber vergleichen'],
 [4,'Tag','Preise vereinbaren','Vor der Fahrt oder dem Kauf klären, was im Preis enthalten ist']
]
const medicalList=`<section class="medicalList"><h2>Medizinische Versorgung</h2><p>Die Liste der Deutschen Botschaft enthält auch deutschsprachige Ärzte und ihre Telefonnummern.</p><div class="actions"><a id="medicalPDF" href="./Aerzteliste-Kairo.pdf" target="_blank" rel="noopener">Ärzteliste öffnen (PDF) ${icon('ExternalLink',16)}</a></div><small>Stand 17. Februar 2026 · <span role="status" id="medicalStatus">Offline-Speicher wird geprüft …</span></small></section>`
var medicalURL
async function checkMedical(){
 const link=$('#medicalPDF'),status=$('#medicalStatus')
 if(!link)return
 try{
 const url=new URL('./Aerzteliste-Kairo.pdf',location.href).href
 const file=await caches.match(url)
 if(!file?.ok)throw Error()
 const blob=await file.blob()
 if(blob.size!==154337||await blob.slice(0,5).text()!=='%PDF-')throw Error()
 if(!medicalURL)medicalURL=URL.createObjectURL(blob.slice(0,blob.size,'application/pdf'))
 link.href=medicalURL
 status.textContent='Offline verfügbar'
 }catch{status.textContent='Offline-Speicherung noch nicht bestätigt. Bitte im WLAN öffnen.'}
}
function everydayPage(item){
 const rows=pages[34][1]
 if(item){
 const [id,key,name]=item
 const body=id===6?'<details class="fold"><summary><span>Wichtige Telefonnummern</span></summary>'+block(rows[6],6).replace(/<h3.*?<\/h3>/,'')+'</details>'+medicalList+block(rows[7],7)+block(rows[8],8):block(rows[id+1],id+1)
 return `<div class="wrap reading internet">${returnBar('34')}<div class="content"><h1>${name}</h1><article class="everyText">${body}</article><div class="actions route"><a href="#34">← Alltag und Sicherheit</a></div></div></div>`
 }
 const cards=items=>`<div class="googleChoices">${items.map(([id,key,title,desc])=>`<a href="#34-${id}"><span class="aiIcon">${icon(key,24)}</span><span><strong>${title}</strong><small>${desc}</small></span></a>`).join('')}</div>`
 return `<div class="wrap reading internet">${returnBar('start').replace(/<a [^>]+>.*?<\/a>/,'')}<div class="content aiOverview everyday">
 <div class="context"><h1>Alltag und Sicherheit</h1><button id="mark" onclick="mark(34)"></button></div>
 <p>Hier findet ihr die Notrufnummern für Ägypten und könnt direkt anrufen. Für den Alltag in Kairo gibt es Tipps zu Bargeld, Trinkgeld und fairen Preisen.</p>
 <section>${cards(everyday.slice(0,1))}</section>
 <section><h2>Geld und Preise</h2>${cards(everyday.slice(1))}</section>
 <div class="actions route"><a href="#35">Weiter zur Abreise-Checkliste →</a></div></div></div>`
}
function aiOverview(){
 return `<div class="wrap reading internet">${returnBar('start').replace(/<a [^>]+>.*?<\/a>/,'')}<div class="content aiOverview">
 <h1>Mit KI auf Reisen</h1>
 <p>Mit ChatGPT könnt ihr euch in Kairo Sehenswürdigkeiten erklären lassen und euren Tag planen. Hier findet ihr Anleitungen und Beispielfragen, die ihr einsprechen oder eintippen könnt.</p>
 ${aiGroups.map(([title,items])=>`<section><h2>${title}</h2><div class="googleChoices">${items.map(([id,key,desc])=>`<a href="#${id}"><span class="aiIcon">${icon(key,24)}</span><span><strong>${pages[id][0]}</strong><small>${desc}</small></span></a>`).join('')}</div></section>`).join('')}
 </div></div>`
}
function transitPage(){
 const transit=pages[17][1]
 const section=(start,end)=>transit.slice(start,end).map((b,i)=>block(b,start+i)).join('')
 const [intro,info,...planning]=pages[15][1]
 const steps=(blocks,n)=>blocks.map((b,i)=>block(b,i).replace(' class=', ' id="metro'+n+'-'+i+'" class=')).join('')
 return `<div class="wrap reading internet">${returnBar('mobil').replace('Zurück zum Menü','Mobil in Kairo')}<div class="content">
 <div class="context"><h1>ÖPNV</h1><button id="mark" onclick="mark(15)"></button></div>
 <article class="tutorial transit">
 <p>Hier könnt ihr eine Fahrt mit der Metro oder dem Bus in Kairo planen. Für Ausflüge in andere Städte findet ihr weiter unten Fernbusse und Züge.</p>
 <div class="actions"><a href="#15-metro">Metro</a><a href="#15-bus">Busse</a><a href="#15-fern">Fernverkehr</a></div>
 <h2 id="metro">${icon('TrainFront',24)} Metro</h2>${block(intro)}
 <h3>${pages[15][0]}</h3>${block(info)}<div class="actions">${ext(pages[6][1][1][4],'iPhone · Metro Misr')}</div>

 ${steps(planning.filter(b=>b[0]!=='link'),15)}

 ${block(planning.find(b=>b[0]==='link'))}
 <h2 id="bus">${icon('Bus',24)} Busse in Kairo</h2>
 ${section(0,5)}
 <div class="actions"><a href="#6-2">Mwasalat Misr im App-Kapitel</a><a href="#6-3">Swvl im App-Kapitel</a></div>
 <h2 id="fern">${icon('TrainFront',24)} Fernverkehr</h2>
 ${section(5,10)}
 <div class="actions"><a href="#7-1">GoBus herunterladen</a><a href="#7-2">Bahn-App herunterladen</a></div>
 </article>
 <div class="actions route"><a href="#15" onclick="window.scrollTo(0,0)">Zum Seitenanfang</a><a class="active" href="#kapitel-6">Weiter · Kultur und Tickets →</a></div>
 <footer>${pdf}<p id="status"></p></footer></div></div>`
}
pages[38]=['Nationalmuseum der ägyptischen Zivilisation (NMEC)',[]]
pages[39]=['Grand Egyptian Museum (GEM) in Gizeh',[]]
pages[40]=['Ägyptisches Museum am Tahrir-Platz',[]]
pages[41]=['Kirchen und Moscheen',[]]
const gemRide='Grand Egyptian Museum, Giza, Egypt'
function rideBox(address){
 return `<button type="button" class="copy rideCopy" data-ride="${encodeURIComponent(address)}" onclick="copyRide(this)" aria-live="polite">Uber ${icon('Copy',18)}</button>`
}
async function copyRide(btn){
 const address=decodeURIComponent(btn.dataset.ride)
 try{await navigator.clipboard.writeText(address)}
 catch{window.prompt('Uber-Adresse kopieren',address);return}
 btn.textContent='Kopiert'
 clearTimeout(btn.resetRide)
 btn.resetRide=setTimeout(()=>btn.innerHTML='Uber '+icon('Copy',18),1600)
}
function aiLesson(n,jump){
 if(n===30)return audioGuide(jump)
 const [title,b]=pages[n]
 const at=i=>block(b[i],i)
 const quote=t=>block(['quote',t])
 const steps=items=>'<h2>So startet ihr</h2><ol>'+items.map(t=>'<li>'+t+'</li>').join('')+'</ol>'
 const fold=([id,label,body])=>`<details name="lesson${n}" id="part${id}" ${String(id)===jump?'open':''}><summary>${label}</summary>${body}</details>`
 let intro,rows,heading='Beispielfragen',note=''
 if(n===28){
 intro=['Öffnet ChatGPT auf dem iPhone.','Tippt eure Frage auf Deutsch ein, sprecht sie ein oder fügt ein Foto hinzu.','Sendet die Frage und fragt nach, wenn etwas unklar bleibt.']
 rows=[[0,'Eine Frage stellen',quote('Wie unterscheiden sich die drei großen ägyptischen Museen in Kairo und Gizeh?')],[1,'Eine Antwort vereinfachen',quote('Erkläre mir das bitte in drei kurzen Sätzen.')],[2,'ChatGPT herunterladen',at(2)]]
 heading='Zum Ausprobieren';note=b[3][1]
 }else if(n===29){
 intro=b.slice(2,5).map(x=>x[1])
 heading='Beispiel mit Hieroglyphen'
 rows=[[1,'Beispielfoto ansehen',at(1)],[5,'Frage zum Foto',at(5)]]
 note=b[6][1]
 }else if(n===31){
 intro=['Wählt ein Ausstellungsstück aus.','Nennt den Namen von der Museumstafel oder fügt ein Foto hinzu, sofern Fotografieren erlaubt ist.','Wählt unten eine Frage und passt sie an euren Fund an.']
 rows=[1,4,7,10,13].map(i=>[i,b[i][1],at(i+1)+at(i+2)])
 note=b[16][1]
 }else if(n===32){
 intro=['Wählt unten eine Situation aus.','Kopiert die passende Frage in ChatGPT oder sprecht sie ein.','Ergänzt bei Bedarf ein Foto oder euren Standort.']
 rows=['Ein Bauwerk erkennen','Speisekarte und Gespräch übersetzen','Eine Moschee besuchen','Einen halben Tag planen','Pyramiden und Sphinx vergleichen','Erinnerungen festhalten'].map((t,j)=>[2*j+1,t,j===1?b[4][1].split('“ Oder: „').map(quote).join(''):at(2*j+2)])
 note=b[13][1]
 }else{
 intro=['Kopiert die Vorlage unten und fügt sie in einen neuen Chat ein.','Passt den Text an eure Interessen an und sendet ihn ab.','Öffnet unterwegs denselben Chat für weitere Fragen und Fotos.']
 heading='Vorlage und Beispiel'
 rows=[[1,'Vorlage für euren Reisechat',at(1)],[2,'Nach historischen Quellen fragen',quote('Was weiß man darüber aus historischen Quellen?')]]
 }
 return `<div class="wrap reading internet">${returnBar('kapitel-7').replace('Zurück zum Menü','Mit KI auf Reisen')}<div class="content">
 <div class="context"><h1>${title}</h1><button id="mark" onclick="mark(${n})"></button></div>
 <article class="tutorial holy">${steps(intro)}<h2>${heading}</h2>${rows.map(fold).join('')}${note?'<p>'+note+'</p>':''}</article>
 <footer><a href="#3">App-Downloads</a>${pdf}<p id="status"></p></footer></div></div>`
}
function audioGuide(jump){
 const blocks=pages[30][1]
 const examples=[[6,'Cheops-Pyramide'],[8,'Im Museum'],[10,'Inschrift entziffern']]
 return `<div class="wrap reading internet">${returnBar('kapitel-7').replace('Zurück zum Menü','Mit KI auf Reisen')}<div class="content">
 <div class="context"><h1>KI als Audioguide</h1><button id="mark" onclick="mark(30)"></button></div>
 <article class="tutorial holy"><h2 id="part1">So startet ihr</h2>
 <ol><li>Öffnet euren Reisechat in ChatGPT und tippt auf das Sprachsymbol.</li><li>Erlaubt bei Bedarf den Mikrofonzugriff und wählt eine Stimme.</li><li>Stellt eure Frage auf Deutsch. Ihr könnt jederzeit nachfragen.</li></ol>
 <h2 id="part5">Beispielfragen</h2>
 ${examples.map(([i,title])=>`<details name="audioExample" id="part${i}" ${Number(jump)===i?'open':''}><summary>${title}</summary>${i===6?'':'<p>Fügt zuerst das Foto im Chat ein.</p>'}${block(blocks[i+1],i+1)}</details>`).join('')}
 <p>Im Museum am besten Kopfhörer nutzen. Die Nutzungsdauer des Sprachmodus kann begrenzt sein.</p>
 ${block(blocks[12],12)}</article><footer><a href="#3">App-Downloads</a>${pdf}<p id="status"></p></footer></div></div>`
}
function sacredPlaces(){
 const places=[
 ['Koptische Kirchen',[
 ['Alt-Kairo','Hängende Kirche','The Hanging Church Coptic Cairo','Die Marienkirche ruht über dem Tor der römischen Festung Babylon. Achtet drinnen auf die hölzerne Decke. Zum Eingang führt eine Treppe.'],
 ['Alt-Kairo','Abu Serga','Saints Sergius and Bacchus Church Coptic Cairo','Die Kirche ist den Heiligen Sergius und Bacchus geweiht. Der Überlieferung nach fand die Heilige Familie in der Grotte unter der Kirche Schutz.'],
 ['Alt-Kairo','St. Barbara','Saint Barbara Church Coptic Cairo','Eine weitere Station im koptischen Viertel. Nehmt euch Zeit für die Ikonen und die Geschichte der Märtyrerin Barbara.'],
 ['Abbassia','Markuskathedrale','Saint Mark Coptic Orthodox Cathedral Abbassia','Hier befindet sich der Schrein des heiligen Markus. Die Kathedrale liegt außerhalb von Alt-Kairo. Klärt vor der Anfahrt, ob ein Besuch möglich ist.']]],
 ['Moscheen',[
 ['Fustat · Alt-Kairo','Amr-ibn-al-As-Moschee','Mosque of Amr ibn al As Fustat','Am Standort der ersten Moschee Ägyptens steht heute ein mehrfach umgebauter Bau. Diesen Besuch könnt ihr mit den Kirchen von Alt-Kairo verbinden.'],
 ['Zitadelle','Muhammad-Ali-Moschee','Muhammad Ali Mosque Citadel','Die helle Steinverkleidung gab ihr den Namen Alabastermoschee. Sie liegt innerhalb der Saladin-Zitadelle.'],
 ['Salah-ad-Din-Platz','Sultan-Hassan-Moschee','Mosque Madrasa of Sultan Hassan','Die Anlage aus dem 14. Jahrhundert war zugleich Moschee und Lehrstätte. Vom Innenhof aus seht ihr die vier großen, offenen Hallen.'],
 ['Salah-ad-Din-Platz','Al-Rifa’i-Moschee','Al Rifai Mosque','Direkt gegenüber der Sultan-Hassan-Moschee. Vergleicht die beiden Fassaden. Die Al-Rifa’i-Moschee entstand mehrere Jahrhunderte später.'],
 ['Islamisches Kairo','Al-Azhar-Moschee','Al Azhar Mosque','Die Moschee ist eng mit der Geschichte der islamischen Gelehrsamkeit verbunden. Achtet auf die unterschiedlichen Formen der Minarette.'],
 ['Al-Qata’i · nahe Sayyida Zeinab','Ibn-Tulun-Moschee','Mosque of Ibn Tulun','Besonders auffällig sind der weite Innenhof, die langen Arkaden und das Minarett mit seiner außen verlaufenden Wendeltreppe.']]]
 ]
 const row=([area,title,query,info])=>`<details><summary><small>${area}</small>${title}</summary><p>${info}</p><div class="actions">${ext('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query+', Cairo, Egypt'),'Google Maps')}${rideBox(query==='Muhammad Ali Mosque Citadel'?'Cairo Citadel, Salah El Din Citadel Entrance, Cairo, Egypt':query.replace(/ Cairo$/,'')+', Cairo, Egypt')}</div></details>`
 return `<div class="wrap reading internet">${returnBar('kapitel-6')}<div class="content">
 <div class="context"><h1>Kirchen und Moscheen</h1><button id="mark" onclick="mark(41)"></button></div>
 <article class="tutorial holy"><p>Für einen kurzen Rundgang in Alt-Kairo bieten sich die ersten drei Kirchen an. Tippt auf einen Namen für Besuchstipps und die Karte.</p>
 ${places.map(([title,items])=>'<h2>'+title+'</h2>'+items.map(row).join('')).join('')}
 <h2>Vor dem Besuch</h2><p>Bedeckt Schultern und Knie. Zieht vor dem Gebetsraum einer Moschee die Schuhe aus und nehmt ein Tuch für den Kopf mit. Während der Gebete kann der Zugang eingeschränkt sein. Fragt vor dem Fotografieren nach.</p></article>
 <footer>${pdf}<p id="status"></p></footer></div></div>`
}
pages[42]=['Museen',[]]
const museumInfo={38:()=>`<p>Das Museum liegt in Fustat am See Ain El-Sira. Das Große Ägyptische Museum bei den Pyramiden von Gizeh ist ein anderes Ziel.</p>
 <div class="actions">${ext('https://nmec.gov.eg/','Offizielle Museumsseite')}${ext('https://egymonuments.com/nmec/tickets','Tickets kaufen')}${ext('https://www.google.com/maps/search/?api=1&query=National%20Museum%20of%20Egyptian%20Civilization%20Fustat%20Cairo','Google Maps')}${rideBox('National Museum of Egyptian Civilization, Fustat, Cairo, Egypt')}</div>
 <h2>Was lohnt sich besonders?</h2><p>Beginnt in der Hauptgalerie mit einem Überblick über die Geschichte Ägyptens. Besucht anschließend die Galerie der königlichen Mumien. Wer sich für Stoffe und Kleidung interessiert, findet dafür eine eigene Textilgalerie.</p>`,
39:()=>`<p>Das Große Ägyptische Museum liegt bei den Pyramiden von Gizeh. Das Nationalmuseum der ägyptischen Zivilisation (NMEC) liegt in Fustat.</p>
 <div class="actions">${ext('https://tickets.gem.eg/','Öffnungszeiten und offizielle Tickets')}${ext('https://www.google.com/maps/search/?api=1&query=Grand%20Egyptian%20Museum%20Giza%20Egypt','Google Maps')}${rideBox(gemRide)}</div>
 <h2>Was lohnt sich besonders?</h2><p>Wenn ihr euch auf zwei Stationen konzentrieren möchtet, beginnt mit den Galerien zu Tutanchamun. Gönnt euch danach eine Pause und besucht das Museum der Boote des Pharaos Cheops.</p>
 <h2>Vor dem Besuch</h2><p>Tippt auf der offiziellen Seite auf „Book Tickets“. Wählt den Besuchstag und die Einlasszeit aus. Speichert die Eintrittskarten vor der Abfahrt auf dem iPhone, damit ihr sie auch ohne Internet zeigen könnt.</p>`,
40:()=>`<p>Prüft vor der Buchung, ob das Ziel am Tahrir-Platz in der Innenstadt von Kairo liegt. Die beiden anderen Museen liegen in Gizeh und Fustat.</p>
 <div class="actions">${ext('https://egyptianmuseumcairo.eg/ticket-opening-hours/','Öffnungszeiten und Eintrittspreise')}${ext('https://egymonuments.com/locations/details/EgyptianMuseum','Tickets kaufen')}${ext('https://www.google.com/maps/search/?api=1&query=The%20Egyptian%20Museum%20Tahrir%20Square%20Cairo','Google Maps')}${rideBox('The Egyptian Museum, Tahrir Square, Cairo, Egypt')}</div>
 <h2>Ein Tipp für euren Rundgang</h2><p>Fragt am Eingang nach der Narmer-Palette. Schaut euch die Krone des Königs auf beiden Seiten der Steintafel an. Auf der einen Seite trägt er die Krone Oberägyptens, auf der anderen die Unterägyptens. Deshalb wird die Darstellung oft als Hinweis auf die Vereinigung der beiden Landesteile gedeutet.</p>
 <div class="external">${ext('https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/','Die Narmer-Palette auf der Museumsseite')}</div>`}
pages[43]=['Oper, Theater und Konzerte',[]]
function stageWeek(){
 const venues=[
 ['Oper · Großer Saal','Cairo Opera House, Gezira, Zamalek, Cairo, Egypt'],
 ['Oper · Kleiner Saal','Cairo Opera House, Gezira, Zamalek, Cairo, Egypt'],
 ['Gomhouria Theatre','El Gomhouria Theatre, Abdeen, Cairo, Egypt'],
 ['Theatro Arkan · Sheikh Zayed','Theatro Arkan, Arkan Plaza, Sheikh Zayed, Giza, Egypt'],
 ['Arab Music Institute','Arab Music Institute, Ramses Street, Cairo, Egypt']]
 const ballet=['Princess of the Nile',0,'Ballett der Cairo Opera Ballet Company. Der Handlung könnt ihr auch ohne Arabischkenntnisse folgen.']
 const oliver=['Oliver! – Musical',3,'Fabrica spielt die Geschichte von Oliver Twist nach Charles Dickens auf Ägyptisch-Arabisch.','https://www.ticketsmarche.com/event/Oliver_9614']
 const days=[
 ['Mi., 27. Januar',[
 ['Cultural Evening',1,'Kulturabend. Thema und Sprache vorab bei der Oper erfragen. Ein Ticketverkauf ist auf der Programmseite nicht ausgewiesen.','cultural-evening-27-1-2027-2-1',19],oliver]],
 ['Do., 28. Januar',[[...ballet,'princess-of-the-nile28-1'],['Heritage Arab Music Ensemble',2,'Ein Abend mit traditioneller arabischer Musik. Das Theater liegt außerhalb des Operngeländes.','heritage-arab-music-ensemble-28-1'],oliver]],
 ['Fr., 29. Januar',[[...ballet,'princess-of-the-nile29-1'],['Harfe und Flöte · bitte prüfen',1,'Kammermusik mit Safaa El Gendi und Amira Hamed. Der Termin war angekündigt, die Detailseite zuletzt nicht erreichbar. Bitte vor der Fahrt bestätigen lassen.','harp-flute-recital-safaa-el-gendi-amira-hamed'],['Arabisches Konzert',2,'Arabische Musik mit Hamam Ibrahim und Nevin Ragab.','arab-29-1-27'],oliver]],
 ['Sa., 30. Januar',[['Talents Development Center',2,'Konzert der Nachwuchstalente der Kairoer Oper.','talents30-1-27'],oliver]],
 ['So., 31. Januar',[[...ballet,'princess-of-the-nile31-1'],['Kulthumiat',4,'Arabischer Musikabend im Arab Music Institute an der Ramses Street.','kulthumiat-31-1-2027']]]]
 const row=([title,id,desc,slug,time=20])=>{
 const [hall,place]=venues[id]
 const link=id===3?ext(slug,'Tickets · Datum wählen'):ext(slug.startsWith('harp')?'https://www.cairoopera.org/en/calendar/':'https://www.cairoopera.org/en/calendar/'+slug+'/','Programm')+(time===19?'':ext('https://www.tazkarti.com/','Ticketportal'))
 return `<details name="show"><summary><small>${time}:00 Uhr · ${hall}</small>${title}</summary><p>${desc}</p><div class="actions">${link}</div><div class="actions">${ext('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place),'Google Maps')}${rideBox(place)}</div></details>`
 }
 return `<div class="wrap reading internet">${returnBar('kapitel-6')}<div class="content">
 <div class="context"><h1>Oper, Theater und Konzerte</h1><button id="mark" onclick="mark(43)"></button></div>
 <article class="tutorial holy"><p>Das Opernhaus auf der Nilinsel Gezira heißt <strong>Cairo Opera House</strong>. Dort findet ihr den Großen Saal (Main Hall) und den Kleinen Saal (Small Hall).</p><p>Das <strong>Gomhouria Theatre</strong>, das <strong>Arab Music Institute</strong> und das <strong>Theatro Arkan</strong> haben jeweils eine eigene Adresse.</p><p>Tippt auf eine Vorstellung für Karten und Anfahrt. Vergleicht den Spielort mit eurem Ticket.</p>
 <details><summary>Anfahrt aus Gizeh</summary><p>Das Theatro Arkan liegt westlich der Innenstadt. Für die Oper auf der Nilinsel Gezira und die Bühnen im Zentrum prüft am Nachmittag die Fahrzeit in Uber und plant einen Zeitpuffer ein. Kontrolliert vor der Abfahrt den Spielort auf der Karte.</p></details>
 <p>Für den 25. und 26. Januar liegen hier noch keine bestätigten Termine vor.</p>
 ${days.map(([day,shows])=>'<h2>'+day+'</h2>'+shows.map(row).join('')).join('')}
 <p>Stand 21. Dezember 2026. Bitte prüft vor der Buchung Uhrzeit, Saal und freie Plätze.</p></article><footer><p id="status"></p></footer></div></div>`
}
function culturePage(n){
 if(n===43)return stageWeek()

 if(n===42){
 const museums=[[38,'Fustat · Königliche Mumien','Nationalmuseum der ägyptischen Zivilisation (NMEC)'],[39,'Gizeh · Tutanchamun','Grand Egyptian Museum (GEM)'],[40,'Tahrir-Platz · Narmer-Palette','Ägyptisches Museum']]
 const row=([id,area,title])=>`<details><summary><small>${area}</small>${title}</summary>${museumInfo[id]()}<div class="actions"><a href="#${id}">Einzelansicht und Merken →</a></div></details>`
 return `<div class="wrap reading internet">${returnBar('kapitel-6')}<div class="content">
 <div class="context"><h1>Museen</h1><button id="mark" onclick="mark(42)"></button></div>
 <article class="tutorial holy"><p>Tippt auf ein Museum für Tipps zum Rundgang, Eintrittskarten und die Anfahrt.</p>${museums.map(row).join('')}</article>
 <footer>${pdf}<p id="status"></p></footer></div></div>`
 }

 if(n===41)return sacredPlaces()

 if(n===40)return `<div class="wrap reading internet">${returnBar('42')}<div class="content">
 <div class="context"><h1>${pages[40][0]}</h1><button id="mark" onclick="mark(40)"></button></div>
 <article class="tutorial">${museumInfo[40]()}</article>
 <footer>${pdf}<p id="status"></p></footer></div></div>`

 if(n===39)return `<div class="wrap reading internet">${returnBar('42')}<div class="content">
 <div class="context"><h1>${pages[39][0]}</h1><button id="mark" onclick="mark(39)"></button></div>
 <article class="tutorial">${museumInfo[39]()}</article>
 <footer>${pdf}<p id="status"></p></footer></div></div>`

 if(n===38)return `<div class="wrap reading internet">${returnBar('42')}<div class="content">
 <div class="context"><h1>${pages[38][0]}</h1><button id="mark" onclick="mark(38)"></button></div>
 <article class="tutorial">${museumInfo[38]()}</article>
 <footer>${pdf}<p id="status"></p></footer></div></div>`

 const [title,blocks]=pages[n]
 const [intro,...rest]=blocks
 const app=n===27?null:pages[5][1][n-24]
 const website=rest.find(b=>b[0]==='link')
 const links=ext(website[2],n===27?'Experience Egypt öffnen':'Kairo auf '+title)+(app?'<a href="#5-'+(n-24)+'">'+title+' herunterladen</a>':'')
 const content=rest.map((b,i)=>b===website?'':block(b,i+1)).join('')
 return `<div class="wrap reading internet">${returnBar('kapitel-6')}<div class="content">
 <div class="context"><h1>${app?'<img src="icons/'+app[3]+'.png" alt="" width="34" height="34" style="border-radius:8px;vertical-align:middle;margin-right:8px">':''}${title}</h1><button id="mark" onclick="mark(${n})"></button></div>
 <article class="tutorial">${block(intro)}<div class="actions">${links}</div>${n===27?'':'<h2>'+(n===25?'Ausflüge vergleichen':'Eine Führung buchen')+'</h2>'}${content}</article>
 <div class="actions route"><a class="active" href="#${n===27?'kapitel-7':n+1}">Weiter · ${n===27?'Mit KI auf Reisen':pages[n+1][0]} →</a></div>
 <footer>${pdf}<p id="status"></p></footer></div></div>`
}
paths.Today='<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M7 14h3m4 0h3m-10 3h3"/>'
const todayLink='<section class="topic"><h3><a href="#aktuell" class="chapter direct"><span class="badge">'+icon('Today',23)+'</span><strong>Aktuelles</strong></a></h3></section>'
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function cairoDate(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Cairo'}).format(new Date())}
async function daily(){
 const area=$('#daily')
 if(!area)return
 let data,offline=false
 try{
 const response=await fetch('./briefing.json',{cache:'no-store',signal:AbortSignal.timeout(10000)})
 if(!response.ok)throw Error()
 data=await response.json()
 if(!data.date||!Array.isArray(data.news))throw Error()
 try{localStorage.kairoDaily=JSON.stringify(data)}catch{}
 }catch{
 offline=true
 try{data=JSON.parse(localStorage.kairoDaily)}catch{data=null}
 }
 if(!data?.date){area.innerHTML='<p>Das Briefing ist gerade nicht erreichbar. Bitte prüft die Internetverbindung und versucht es erneut.</p>';return}
 const old=data.date!==cairoDate()
 const date=new Date(data.date+'T12:00:00Z').toLocaleDateString('de-DE',{dateStyle:'full',timeZone:'Africa/Cairo'})
 const entries=items=>items.map(item=>'<h3>'+escapeText(item.title)+'</h3><p>'+escapeText(item.text)+'</p>'+(/^https:\/\//.test(item.url)?'<div class="external">'+ext(escapeText(item.url),escapeText(item.source))+'</div>':'')).join('')
 area.innerHTML='<p class="stamp '+(old||offline?'old':'')+'">'+(old?'Ältere Ausgabe · ':offline?'Gespeicherte Ausgabe · ':'')+date+'</p>'+
 (old?'<p>Für heute liegt noch kein neues Briefing vor. Wetter und Nachrichten stammen vom oben genannten Tag. Prüft aktuelle Reisehinweise direkt beim Auswärtigen Amt.</p>'+block(pages[34][1][8],8):'')+
 (!old&&data.safety?.length?'<section class="notice"><h2>Sicherheitshinweise</h2>'+entries(data.safety)+'</section>':'')+
 '<section class="weather"><h2>Wetter in Kairo</h2><p>'+escapeText(data.weather)+'</p></section>'+
 '<h2>Nachrichten aus Ägypten</h2>'+(entries(data.news)||'<p>Für diese Ausgabe liegen keine bestätigten neuen Meldungen vor.</p>')
}
window.addEventListener('online',daily)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)daily()})
const egyptQuestions=[[["Auf dem Totenpapyrus des Ani prüft ein Gott mit Schakalkopf die Waage. Wer ist es?","Anubis","Horus","Osiris","Thot","Anubis wacht über die Wägung des Herzens. Thot hält das Ergebnis fest."],["Wessen Feder liegt beim Totengericht auf der anderen Waagschale?","Maat","Isis","Bastet","Hathor","Maat verkörpert die gerechte Ordnung. Die Feder ist ihr Zeichen."],["Ihr seht eine Figur mit Schreibgerät und langem, gebogenem Ibisschnabel. Welcher Gott passt dazu?","Thot","Seth","Ptah","Sobek","Thot gilt als Gott der Schrift und des Wissens. Er kann auch als Pavian erscheinen."],["Wer ist im Osiris-Mythos der Sohn von Isis und Osiris?","Horus","Sobek","Ptah","Amun","Horus kämpft mit seinem Onkel Seth um die Herrschaft."],["Ein Falke breitet hinter dem Kopf der Chephren-Statue seine Flügel aus. Wen stellt er dar?","Horus","Chnum","Osiris","Ptah","Der Falke schützt den König. Von der Seite ist er besonders gut zu erkennen."],["Wer wird nach seinem Tod im Mythos zum Herrscher des Totenreichs?","Osiris","Seth","Sobek","Horus","Osiris erscheint oft in Mumiengestalt mit Krummstab und Geißel."],["Welche Göttin sucht im Mythos ihren getöteten Gemahl Osiris?","Isis","Sachmet","Maat","Nut","Isis setzt ihre Zauberkraft ein, um Osiris wiederzubeleben."],["Welcher Bruder des Osiris ist im Mythos für dessen Tod verantwortlich?","Seth","Horus","Ptah","Thot","Seth ist auch mit Wüste und Sturm verbunden."],["Im Museum sitzt eine bronzene Katze mit aufgerichteten Ohren. Welche Göttin ist gemeint?","Bastet","Maat","Nut","Nephthys","Bastet wurde besonders in Bubastis verehrt. Die Katze ist ihre bekannteste Gestalt."],["Der Name welcher löwenköpfigen Göttin bedeutet sinngemäß „die Mächtige“?","Sachmet","Isis","Selket","Neith","Ihr Name hängt mit dem ägyptischen Wort für Macht zusammen. In englischen Museen steht oft Sekhmet."],["Ein Gott formt Menschen auf einer Töpferscheibe. Welchen Kopf trägt Chnum dabei gewöhnlich?","Widderkopf","Falkenkopf","Ibiskopf","Krokodilkopf","Der widderköpfige Schöpfergott wurde unter anderem auf der Nilinsel Elephantine verehrt."],["Welches Tier müsst ihr auf einem Relief suchen, wenn der Museumsführer von Sobek spricht?","Krokodil","Schakal","Ibis","Löwe","Sobek wird als Krokodil oder als Mensch mit Krokodilkopf dargestellt."],["Welcher Gott war in Memphis besonders mit dem Handwerk und der Schöpfung verbunden?","Ptah","Seth","Hapi","Anubis","Ptah galt als Schutzgott der Handwerker. In Memphis bildete er mit Sachmet und Nefertem eine Götterfamilie."],["Eine Sonnenscheibe sendet Strahlen aus, die in kleinen Händen enden. Welche Gottheit verehrt die Familie Echnatons hier?","Aton","Osiris","Chnum","Thot","Auf Reliefs der Amarnazeit reichen die Hände der Königsfamilie oft das Lebenszeichen."],["Welche beiden Gottheiten verbindet der Name Amun-Re?","Amun und Re","Amun und Horus","Aton und Re","Amun und Ptah","Der Name verbindet den thebanischen Amun mit dem Sonnengott Re."]],[["Warum liegt Oberägypten auf der Landkarte südlich von Unterägypten?","Es liegt weiter flussaufwärts.","Es liegt näher am Mittelmeer.","Es liegt östlich des Nils.","Es war die jüngere Reichshälfte.","Der Nil fließt in Ägypten nach Norden. Sein Delta gehört zu Unterägypten."],["Was wechselt König Narmer auf den beiden Seiten seiner berühmten Palette?","Die Krone","Den Namen","Die Bartfarbe","Das Zepter gegen eine Schriftrolle","Er trägt einmal die weiße Krone Oberägyptens und einmal die rote Unterägyptens."],["Welche dieser Pyramiden wurde zuerst gebaut?","Djosers Stufenpyramide","Die Cheops-Pyramide","Die Chephren-Pyramide","Die Mykerinos-Pyramide","Djosers Anlage in Sakkara stammt aus der 3. Dynastie. Die drei großen Pyramiden von Gizeh folgten in der 4. Dynastie."],["In Dahschur ändert eine Pyramide auf halber Höhe auffällig ihre Neigung. Wer ließ sie bauen?","Snofru","Djoser","Chephren","Ramses II.","Die Knickpyramide gehört zu den Bauprojekten Snofrus, des Vaters von Cheops."],["Auf einer englischen Tafel steht „Khufu“. Welcher Name steht im deutschen Reiseführer meist dafür?","Cheops","Chephren","Mykerinos","Djoser","Khufu und Cheops bezeichnen denselben Herrscher. Für ihn entstand die größte Pyramide von Gizeh."],["Welche der drei großen Königspyramiden von Gizeh ist die kleinste?","Die des Mykerinos","Die des Cheops","Die des Chephren","Alle drei sind gleich hoch.","Mykerinos heißt auf vielen Museumstafeln Menkaure."],["In welche heutige Stadt reist ihr, um die Ruinen des ägyptischen Theben zu sehen?","Luxor","Assuan","Alexandria","Port Said","Zu Theben gehörten die Tempel von Karnak und Luxor sowie die Totenstadt am Westufer."],["Eine Reise führt euch zum Terrassentempel von Deir el-Bahari. Wessen Expedition ist dort auf Reliefs zu sehen?","Hatschepsuts Expedition nach Punt","Alexanders Zug nach Persien","Ramses’ Feldzug nach Kadesch","Kleopatras Reise nach Rom","Die Reliefs zeigen unter anderem Weihrauchbäume, die nach Ägypten gebracht wurden."],["Welche Stadt ließ Echnaton als neue Residenz für den Kult des Aton errichten?","Achetaton","Memphis","Alexandria","Pi-Ramesse","Der Ort ist heute als Tell el-Amarna bekannt."],["Gegen welches Großreich kämpfte Ramses II. bei Kadesch?","Das Hethiterreich","Das Römische Reich","Das Perserreich der Achämeniden","Das Reich Alexanders","Ramses ließ die Schlacht an mehreren Tempeln darstellen. Später schlossen beide Reiche Frieden."],["Welches Ereignis liegt dem Tod Kleopatras VII. zeitlich am nächsten?","Die erste Mondlandung","Der Bau der Cheops-Pyramide","Der Bau der Stufenpyramide von Sakkara","Der Bau der Knickpyramide von Dahschur","Kleopatra starb 30 v. Chr. Bis 1969 vergingen rund 2.000 Jahre. Die Cheops-Pyramide war bei ihrem Tod schon über 2.500 Jahre alt."],["Was wurde Ägypten nach dem Sieg Octavians und dem Tod Kleopatras im Jahr 30 v. Chr.?","Eine römische Provinz","Ein persisches Königreich","Ein unabhängiger Stadtstaat","Ein Teil des Osmanischen Reichs","Octavian, der spätere Kaiser Augustus, beendete die Herrschaft der Ptolemäer."],["Der Stein von Rosette trägt drei Schriften. Wie viele Sprachen sind darauf vertreten?","Zwei","Eine","Drei","Vier","Der Text steht auf Ägyptisch in Hieroglyphen und demotischer Schrift sowie auf Altgriechisch."],["Welche Dynastie gründete 969 die Palaststadt, aus der das heutige Kairo hervorging?","Die Fatimiden","Die Ayyubiden","Die Ptolemäer","Die Osmanen","Südlich der neuen Stadt bestand schon die ältere Siedlung Fustat."],["Wovor bewahrte die internationale Rettungsaktion die Tempel von Abu Simbel?","Vor der Überflutung durch den Nassersee","Vor dem Bau des Suezkanals","Vor einer Erweiterung Kairos","Vor dem Abbau eines Granitbruchs","Die Tempel wurden in Blöcke zerlegt und höher am Ufer wieder aufgebaut."]],[["Welches Gewässerpaar verbindet der 1869 eröffnete Suezkanal direkt?","Mittelmeer und Rotes Meer","Mittelmeer und Schwarzes Meer","Rotes Meer und Persischer Golf","Mittelmeer und Totes Meer","Im Norden liegt Port Said, im Süden erreicht der Kanal den Golf von Suez."],["Welche europäische Macht erklärte 1922 das Ende ihres Protektorats über Ägypten?","Großbritannien","Frankreich","Italien","Spanien","Großbritannien erkannte die Unabhängigkeit an, behielt sich aber Einfluss in wichtigen Bereichen vor."],["In welcher Stadt wurde 1945 die Arabische Liga gegründet?","Kairo","Beirut","Damaskus","Bagdad","Die Gründungsurkunde wurde am 22. März 1945 in Kairo unterzeichnet."],["Wer leitete im Juli 1952 den Sturz der ägyptischen Monarchie ein?","Die Freien Offiziere","Die Wafd-Partei","Die Arabische Liga","Die Vereinten Nationen","Die Bewegung um Muhammad Nagib und Gamal Abdel Nasser zwang den König zur Abdankung."],["Welcher König musste im Juli 1952 abdanken?","Faruk","Fuad I.","Hussein Kamil","Abbas II.","Sein kleiner Sohn Fuad II. war nominell noch König, bis Ägypten 1953 Republik wurde."],["Wer wurde 1953 der erste Präsident der ägyptischen Republik?","Muhammad Nagib","Gamal Abdel Nasser","Anwar as-Sadat","Husni Mubarak","Nasser war die prägende Figur der folgenden Jahre, doch Nagib bekleidete das Amt zuerst."],["Was ließ Nasser im Juli 1956 verstaatlichen und löste damit die Suezkrise aus?","Die Suezkanalgesellschaft","Die ägyptischen Baumwollspinnereien","Die Nationalbank Ägyptens","Die ausländischen Versicherungsgesellschaften","Mit den Kanaleinnahmen wollte Nasser den Bau des neuen Assuan-Staudamms finanzieren."],["Welche drei Staaten griffen Ägypten während der Suezkrise 1956 an?","Israel, Frankreich und Großbritannien","Israel, Italien und die USA","Großbritannien, Italien und Spanien","Frankreich, die USA und Israel","Israel rückte auf dem Sinai vor. Großbritannien und Frankreich griffen militärisch ein."],["Welche ägyptische Halbinsel besetzte Israel im Juni 1967?","Sinai","Katar","Anatolien","Die Arabische Halbinsel","Der Sinai liegt zwischen dem Golf von Suez und dem Golf von Akaba."],["Welches Ereignis zwang viele Schiffe auf der Route von Europa nach Asien zwischen 1967 und 1975 zum Umweg um Afrika?","Der Suezkanal war gesperrt.","Der Panamakanal war gesperrt.","Ägypten hatte den Nil umgeleitet.","Der Hafen von Alexandria wurde verlegt.","Die Sperrung begann während des Sechstagekrieges. Erst im Juni 1975 wurde der Kanal wieder geöffnet."],["An welches Ereignis erinnert der Name der Stadt „6th of October“ westlich von Kairo?","An den Kriegsbeginn im Oktober 1973","An die Gründung der Republik","An die Eröffnung des Suezkanals","An den Friedensvertrag mit Israel","Am 6. Oktober 1973 überquerten ägyptische Truppen den Suezkanal."],["Vor welchem Parlament sprach Anwar as-Sadat bei seinem historischen Besuch 1977 in Jerusalem?","Der Knesset","Dem US-Kongress","Dem britischen Unterhaus","Dem Europäischen Parlament","Der Besuch war ein wichtiger Schritt auf dem Weg zum Friedensvertrag mit Israel."],["Wer vermittelte 1978 in Camp David zwischen Sadat und Menachem Begin?","Jimmy Carter","Richard Nixon","Gerald Ford","Ronald Reagan","Carter empfing den ägyptischen Präsidenten und den israelischen Ministerpräsidenten auf dem Landsitz des US-Präsidenten."],["Was wurde im März 1979 in Washington unterzeichnet?","Der Friedensvertrag zwischen Ägypten und Israel","Die Abkommen von Camp David","Die Charta der Arabischen Liga","Das erste Oslo-Abkommen","Die Abkommen von Camp David aus dem Vorjahr hatten den Rahmen für den Friedensvertrag geschaffen."],["Auf welchem Platz in Kairo versammelten sich 2011 viele Menschen zu den Protesten gegen Mubarak?","Tahrir-Platz","Ramses-Platz","Opernplatz","Salah-ad-Din-Platz","Der Tahrir-Platz wurde zum Symbol der Proteste. Mubarak trat im Februar 2011 zurück."]],[["Welcher Baumeister wird traditionell mit Djosers Stufenpyramide verbunden?","Imhotep","Senenmut","Hemiunu","Ineni","Imhotep war ein hoher Beamter Djosers. Später wurde er sogar als Gott verehrt."],["Welche Frau regierte selbst als Pharao und ließ sich auch mit königlichem Zeremonialbart darstellen?","Hatschepsut","Nefertari","Teje","Merit-Amun","Der Bart war ein Zeichen des Königsamtes. Hatschepsut ließ sich in unterschiedlichen Gestalten darstellen."],["In Berlin steht die berühmte bemalte Büste einer Königin aus Amarna. Wer war ihr Gemahl?","Echnaton","Ramses II.","Cheops","Thutmosis III.","Nofretete und Echnaton erscheinen gemeinsam in vielen Darstellungen der Amarnazeit."],["Wem war der kleinere der beiden Tempel von Abu Simbel neben der Göttin Hathor gewidmet?","Nefertari","Nofretete","Hatschepsut","Kleopatra VII.","Nefertari war eine Große Königliche Gemahlin Ramses’ II. Ihre Statuen an der Fassade sind ebenso groß wie seine."],["Welcher Herrscher gab der 331 v. Chr. gegründeten Stadt Alexandria ihren Namen?","Alexander der Große","Ptolemaios I.","Julius Caesar","Augustus","Alexander wählte den Ort an der Mittelmeerküste. Die Ptolemäer machten ihn später zu ihrer Hauptstadt."],["Mit welchem Römer kämpfte Kleopatra VII. bei Actium gegen Octavian?","Marcus Antonius","Julius Caesar","Pompeius","Nero","Die Niederlage ihrer Flotte 31 v. Chr. leitete das Ende des Ptolemäerreichs ein."],["Wer führte 1798 die französische Expedition nach Ägypten an?","Napoleon Bonaparte","Jean-François Champollion","Ferdinand de Lesseps","Charles de Gaulle","Neben Soldaten reisten Wissenschaftler mit. Ihre Arbeit floss in die große Beschreibung Ägyptens ein."],["Welcher Herrscher ließ in der Zitadelle von Kairo die Alabastermoschee errichten?","Muhammad Ali Pascha","Saladin","Sultan Hassan","Khedive Ismail","Die Zitadelle geht auf Saladin zurück. Die weithin sichtbare Moschee entstand erst im 19. Jahrhundert."],["Wer gab 1822 den entscheidenden Durchbruch bei der Entzifferung der Hieroglyphen bekannt?","Jean-François Champollion","Howard Carter","Auguste Mariette","Giovanni Belzoni","Champollion zeigte, wie Lautzeichen und andere Zeichentypen zusammenspielen. Er baute auch auf Vorarbeiten anderer Forscher auf."],["Wessen Grab fand das Team von Howard Carter 1922 im Tal der Könige?","Tutanchamuns","Ramses’ II.","Echnatons","Cheops’","Das Grab trägt die Bezeichnung KV62. Sein außergewöhnlich reicher Inhalt machte den jungen König weltberühmt."],["Welche Ägypterin gründete 1923 die Ägyptische Feministische Union mit?","Huda Scha'arawi","Umm Kulthum","Nawal El Saadawi","Doria Shafik","Die Organisation setzte sich unter anderem für die Bildung von Mädchen und politische Teilhabe ein."],["Welche Sängerin wurde als „Stern des Orients“ berühmt?","Umm Kulthum","Fairuz","Asmahan","Warda","Ihre Stimme erreichte über das Radio ein Publikum weit über Ägypten hinaus."],["Welcher ägyptische Schauspieler spielte sowohl in „Lawrence von Arabien“ als auch die Titelrolle in „Doktor Schiwago“?","Omar Sharif","Adel Imam","Ahmed Zaki","Youssef Chahine","In „Lawrence von Arabien“ spielte Omar Sharif den Scherifen Ali."],["Wer schrieb die Kairoer Trilogie und erhielt 1988 den Literaturnobelpreis?","Nagib Mahfuz","Taha Hussein","Taufiq al-Hakim","Alaa al-Aswani","Die drei Romane begleiten mehrere Generationen einer Kairoer Familie. International findet ihr den Autor auch als Naguib Mahfouz."],["Welcher ägyptische Diplomat war von 1992 bis 1996 Generalsekretär der Vereinten Nationen?","Boutros Boutros-Ghali","Mohamed ElBaradei","Amr Mussa","Kofi Annan","Boutros-Ghali war der erste Afrikaner in diesem Amt. Kofi Annan folgte ihm 1997."]]]
const quizTopics=['Ägyptische Götter','Ägyptische Geschichte','Politik und Zeitgeschichte','Wichtige Persönlichkeiten']
const quizStorage='kairo.quiz.1'
let playerData={who:0,rounds:[{},{}]},quizStored=true
try{const old=JSON.parse(localStorage.getItem(quizStorage));if(old?.rounds?.length===2&&[0,1].includes(old.who))playerData=old}catch{}
function quizSave(){
 try{localStorage.setItem(quizStorage,JSON.stringify(playerData))}catch{quizStored=false}
}
function shuffled(a){
 a=a.slice()
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function newRound(ids,first=null){
 return {ids,first,pos:0,answers:[],order:ids.map(()=>shuffled([0,1,2,3]))}
}
function quizRank(n){return n===15?'Pharao':n>=13?'Hohepriester':n>=10?'Ägyptologe':n>=6?'Nil-Kenner':'Ägypten-Entdecker'}
function quizPanel(i,r){
 const n=r.ids.length,j=r.pos,score=r.answers.filter(x=>x===0).length
 const button=(act,txt)=>'<button type="button" class="qNext" data-action="'+act+'">'+txt+'</button>'
 if(j===n){
 const title=r.first===null?quizRank(score):'Wiederholung geschafft'
 return `<div class="qBody"><h2 tabindex="-1">${title}</h2><p>${score} von ${n} richtig${r.first===null?'':' · Erste Runde: '+r.first+' von 15'}</p>${score<n?button('retry','Fehler wiederholen ('+(n-score)+')'):''}${button('again','Neue Runde starten')}</div>`
 }
 const q=egyptQuestions[i][r.ids[j]],ans=r.answers[j],done=ans!==undefined
 const options=r.order[j].map((x,k)=>{
 const label=done?(x===0?'✓ Richtig':x===ans?'✕ Gewählt':''):''
 return `<button type="button" data-choice="${x}" class="qChoice ${done&&x===0?'qYes':done&&x===ans?'qNo':''}" ${done?'disabled':''}><b>${'ABCD'[k]}</b><span>${q[x+1]}${label?'<strong>'+label+'</strong>':''}</span></button>`
 }).join('')
 return `<div class="qBody"><small>${r.first===null?'Frage':'Wiederholung'} ${j+1} von ${n} · ${score} richtig</small><progress value="${r.answers.length}" max="${n}" aria-label="Beantwortete Fragen"></progress><h2 tabindex="-1">${q[0]}</h2>${options}
 ${done?'<div class="qFeedback" tabindex="-1" role="status"><b>'+(ans===0?'Richtig!':'Richtig ist „'+q[1]+'“.')+'</b><p>'+q[5]+'</p></div>'+button('next',j+1===n?'Zur Auswertung':'Nächste Frage →'):''}</div>`
}
function quizPage(open=-1,focus=''){
 const who=playerData.who,rounds=playerData.rounds[who]
 const list=quizTopics.map((topic,i)=>{
 const r=rounds[i]||(rounds[i]=newRound(egyptQuestions[i].map((_,j)=>j)))
 const score=r.answers.filter(x=>x===0).length
 const status=r.first!==null?'Erste Runde: '+r.first+'/15 · Wiederholung':r.pos===15?score+' von 15 richtig':r.answers.length?r.answers.length+' von 15 beantwortet':'15 Fragen'
 return `<details name="egyptQuiz" data-round="${i}" ${open===i?'open':''}><summary><small>${status}</small>${topic}</summary>${quizPanel(i,r)}</details>`
 }).join('')
 main.innerHTML=`<div class="wrap reading internet"><div class="returnBar"><a href="#start">← Zur Startseite</a></div><div class="content" id="quizEgypt"><h1>Ägypten-Quiz</h1>
 <p>Wählt euren Namen und ein Thema. Von vier Antworten stimmt jeweils eine.</p>
 <div class="qPlayers">${['Mama','Papa'].map((name,i)=>'<button type="button" data-player="'+i+'" aria-pressed="'+(who===i)+'">'+name+'</button>').join('')}</div>
 <article class="tutorial holy">${list}</article><p><small>${quizStored?'Euer Spielstand bleibt auf diesem Gerät.':'Speichern ist nur für diese Sitzung möglich.'}</small></p></div></div>`
 document.title='Ägypten-Quiz · Digital unterwegs'
 const root=$('#quizEgypt')
 root.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 if(b.hasAttribute('data-player')){playerData.who=+b.dataset.player;quizSave();quizPage();return}
 const i=+b.closest('details').dataset.round,r=rounds[i],act=b.dataset.action
 if(b.hasAttribute('data-choice')){
 if(r.answers.length!==r.pos)return
 r.answers.push(+b.dataset.choice)
 }else if(act==='next'&&r.answers.length===r.pos+1)r.pos++
 else if(act==='retry')rounds[i]=newRound(r.ids.filter((id,j)=>r.answers[j]!==0),r.first??r.answers.filter(x=>x===0).length)
 else if(act==='again')rounds[i]=newRound(egyptQuestions[i].map((_,j)=>j))
 else return
 quizSave();quizPage(i,act?'h2':'.qFeedback')
 }
 if(focus){const el=root.querySelector('details[open] '+focus);el?.focus({preventScroll:true});el?.scrollIntoView({block:focus==='h2'?'start':'center'})}
}

function render(){
if(location.hash==='#aktuell'){
 modal.close()
 main.innerHTML=`<div class="wrap reading daily">${returnBar('start').replace(/<a [^>]+>.*?<\/a>/,'')}<div class="content"><div class="context"><h1>Aktuelles</h1><button class="copy" onclick="daily()">Aktualisieren</button></div><article id="daily" aria-live="polite">Das Briefing wird geladen …</article><div class="actions route"><a href="#start">Zur Startseite</a></div></div></div>`
 $('nav').innerHTML='<a href="#start" class="on">'+icon('BookOpen')+'Kapitel</a><a href="#35">'+icon('ListChecks')+'Checkliste</a><a href="#gemerkt">'+icon('Bookmark')+'Gemerkt</a>'
 document.title='Aktuelles · Digital unterwegs'
 window.scrollTo(0,0);daily();return
}
if(/^#17(?:-|$)/.test(location.hash))history.replaceState(null,'',Number(location.hash.split('-')[1])>=5?'#15-fern':'#15-bus')
if(/^#16(?:-|$)/.test(location.hash))history.replaceState(null,'','#15')
if(/^#24(?:-|$)/.test(location.hash))history.replaceState(null,'','#27')
if(state.saved.some(v=>v===16||v===17||v===24)){state.saved=[...new Set(state.saved.map(v=>(v===16||v===17)?15:v===24?27:v))];save()}
if(location.hash==='#kapitel-4')history.replaceState(null,'','#15')
if(location.hash==='#kapitel-2')history.replaceState(null,'','#10')
if(location.hash==='#kapitel-1')history.replaceState(null,'','#8')
if(/^#(kapitel-5|1[89]|2[0-3])(?:-|$)/.test(location.hash))history.replaceState(null,'',/^#2[1-3]/.test(location.hash)?'#4-4':location.hash==='#kapitel-5'?'#3':'#4-3')
modal.close();let h=location.hash.slice(1),n=Number(h.split('-')[0]),jump=h.split('-')[1],g=group(n),saved=h=='gemerkt',home=!pages[n]&&!saved,category=/^kapitel-([0-9]+)$/.exec(h)?.[1]
$('nav').innerHTML=[['start','BookOpen','Kapitel'],['35','ListChecks','Checkliste'],['gemerkt','Bookmark','Gemerkt']].map(([l,s,t],i)=>`<a href="#${l}" class="${[!saved&&n!=35,n==35,saved][i]?'on':''}">${icon(s)}${t}</a>`).join('')
if(h==='quiz'){quizPage();window.scrollTo(0,0);return}
if((n>=3&&n<=7)||h==='kapitel-0'){
 if(state.saved.some(x=>x>=4&&x<=7)){state.saved=[...new Set(state.saved.map(x=>x>=4&&x<=7?3:x))];save()}
 main.innerHTML=downloadsPage()
 document.title='Vorbereitung und App-Downloads · Digital unterwegs'
 bookmark(3)
 $('#status').textContent=offlineText
 const selected=document.getElementById('app-'+n+'-'+(jump||(n===3?'':1)))
 if(selected){selected.classList.add('selected');selected.scrollIntoView({block:'start'})}
 else window.scrollTo(0,0)
 return
}
if(n===35||h==='kapitel-9'){
 main.innerHTML=departurePage()
 bookmark(35);progress()
 $('#status').textContent=offlineText
 document.title='Abreise-Checkliste · Digital unterwegs'
 window.scrollTo(0,0)
 return
}
if(n===34||h==='kapitel-8'){
 const item=everyday.find(row=>String(row[0])===jump)
 main.innerHTML=everydayPage(item)
 if(item?.[0]===6)checkMedical()
 if(!item)bookmark(34)
 document.title=(item?item[2]:pages[34][0])+' · Digital unterwegs'
 window.scrollTo(0,0)
 return
}
if(h==='kapitel-7'){
 main.innerHTML=aiOverview()
 document.title='Mit KI auf Reisen · Digital unterwegs'
 window.scrollTo(0,0)
 return
}
const mobility=h==='mobil'||category==='3'
if(mobility)main.innerHTML=`<section class="wrap reader"><div class="returnBar"><a href="#start">← Zur Startseite</a></div><h1>Mobil in Kairo</h1><div class="grid directory" id="topics">${[2,3,4].map(i=>directory(chapters[i],i)).join('')}</div><footer><p id="status" class="muted"></p></footer></section>`
else if(home)main.innerHTML=(category?'<div class="wrap returnHome">'+returnBar('start')+'</div>':'')+`<section class="hero"><div class="wrap"><div class="eyebrow">Ägypten &nbsp;·&nbsp; Januar 2027</div><h1>Kairo</h1><p>Für Mama und Papa</p></div></section><section class="wrap"><div class="line"><h2>Kapitel</h2><a class="muted" href="#34-6">${icon('LifeBuoy',19)} Hilfe im Notfall</a></div><div class="grid directory" id="topics">${todayLink}${chapters.map((c,i)=>i===2?directory(['Mobil in Kairo'],2).replace('href="#10"','href="#mobil"'):[3,4,5].includes(i)?'':directory(c,i)).join('')}<section class="topic"><h3><a href="#quiz" class="chapter direct"><span class="badge"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2M12 16v2"/></svg></span><strong>Ägypten-Quiz</strong></a></h3></section></div><footer>${pdf}<p id="status" class="muted"></p></footer></section>`
else if(saved)main.innerHTML='<div class="wrap reader"><h1>Gemerkt</h1><div class="grid">'+(state.saved.filter(j=>pages[j]).map(result).join('')||'<p>Tippt in einem Abschnitt auf „Merken“, um ihn hier wiederzufinden.</p><a class="call" href="#start">Zu den Kapiteln</a>')+'</div></div>'

else if(aiOrder.includes(n)){main.innerHTML=aiLesson(n,jump);bookmark(n)}
else if(n===43||n===42||n===41||n===40||n===39||n===38||(n>=25&&n<=27)){main.innerHTML=culturePage(n);bookmark(n)}
else if(n===15){
 main.innerHTML=transitPage()

 bookmark(15)
}
else if(n>=10&&n<=13){
 main.innerHTML=uberPage()
 if(state.saved.some(v=>v>=11&&v<=13)){state.saved=[...new Set(state.saved.map(v=>v>=11&&v<=13?10:v))];save()}
 bookmark(10)
}
else if(n===8||n===9){
 main.innerHTML=internetPage(n)
 if(state.saved.includes(9)){state.saved=[...new Set(state.saved.map(v=>v===9?8:v))];save()}
 bookmark(8)
}
else{
let list=sections(g),dest={9:4,10:3,11:3,12:3,13:3,14:3,15:6,16:6,17:6,18:4,19:4,20:4,21:4,22:4,23:4,25:5,26:5,29:28,30:28,31:28,32:28,33:28}[n]
const pos=list.indexOf(String(n))+1
const back=n===17?'start':'kapitel-'+g
const title=pages[n][0]
main.innerHTML=`<div class="wrap reading">${n===17?returnBar(back).replace(/<a [^>]+>.*?<\/a>/,''):returnBar(back)}<div class="content">
<div class="context"><span>${icon(symbols[g],19)} ${chapters[g][0]}</span><button id="mark" onclick="mark(${n})"></button></div>
<h1>${title}</h1><article>${n==35?'<div id="progress"></div>':''}${contents(n,jump)}</article>
<div class="actions route">${n===17?'<a href="#15">← Metro</a>':pos>1?'<a href="#'+(n-1)+'">← Voriger Abschnitt</a>':''}${n<37?'<a class="active" href="#'+(n===17?"kapitel-6":n+1)+'">'+(pos===list.length?'Nächstes Kapitel · '+(n===14?'ÖPNV':n===17?'Kultur und Tickets':chapters[g+1][0]):'Weiter · '+pages[n+1][0])+' →</a>':'<a class="active" href="#start">Zur Startseite</a>'}</div>
<footer>${dest?'<a href="#'+dest+'">App-Downloads</a>':''}${pdf}<p id="status"></p></footer></div></div>`
bookmark(n);if(n==35)progress()
}
if($('#status'))$('#status').textContent=offlineText;document.title=(mobility?'Mobil in Kairo':home?'Kairo':saved?'Gemerkt':n===10?'Uber':n===15?'ÖPNV':n>=18&&n<=20?'Google Maps':n>=21&&n<=23?'Google Übersetzer':pages[n][0])+' · Digital unterwegs';window.scrollTo(0,0)
if(home&&category&&chapters[category]){
 const b=$('#topic'+category+' button')
 b.setAttribute('aria-expanded','true')
 $('#rows'+category).hidden=false
 b.scrollIntoView({block:'start'})
}
if(n>=10&&n<=13){
 const target=/^\d+$/.test(jump)?$('#uber'+n+'-'+jump):null
 if(target||n>10)(target||$('#uber'+n)).scrollIntoView({block:'start'})
}


else if(n===15&&['metro','bus','fern'].includes(jump))$('#'+jump).scrollIntoView({block:'start'})
else if(n===9)$('#holafly').scrollIntoView({block:'start'})
else if(!home&&!saved&&/^\d+$/.test(jump))$('.reading #part'+jump)?.scrollIntoView({block:'start'})
}
window.onhashchange=render;render()
function offlineStatus(text){
 offlineText=text
 if($('#status'))$('#status').textContent=text
}
async function checkOffline(){
 try{
 if(!('serviceWorker' in navigator))throw Error()
 const sw=navigator.serviceWorker
 let updating=!!sw.controller
 sw.addEventListener('controllerchange',()=>{
 if(updating){updating=false;location.reload()}
 })
 await sw.register('./sw.js')
 await Promise.race([sw.ready,new Promise((_,reject)=>setTimeout(reject,30000))])
 const cacheNames=await caches.keys()
 const base=new URL('./',location.href).href
 const names=cacheNames.filter(name=>name.startsWith('kairo-'+base))
 let complete=false
 for(const name of names){
 const cache=await caches.open(name)
 const matches=await Promise.all(['./','app.js','guide.js','style.css','Digitaler_Reisebegleiter_Kairo.pdf','Aerzteliste-Kairo.pdf'].map(path=>cache.match(new URL(path,base).href)))
 if(matches.every(Boolean)){complete=true;break}
 }
 if(!complete)throw Error()
 await checkMedical()
 offlineStatus('Reiseführer offline verfügbar. Für externe Links und ein neues Briefing braucht ihr Internet.')
 }catch{offlineStatus('Offline-Zugriff nicht bestätigt. Öffnet die App vor der Reise noch einmal im WLAN.')}
}
checkOffline()
