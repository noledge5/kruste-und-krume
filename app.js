{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const R=window.REZEPTE,NACH=Object.fromEntries(R.map(r=>[r.id,r]));
const KAP={
 weizen:['Weizen und Helles','Milde Laibe mit offener Krume, dazu Focaccia, Ciabatta und Toast. Alles mit Sauerteig.','topfbrot'],
 dinkel:['Dinkel','Nussig, schnell verknetet und dank Kochstück, Karotte oder Joghurt lange saftig.','dinkellaib'],
 roggen:['Roggen und Mischbrot','Kräftige Alltagsbrote, die am zweiten Tag noch besser schmecken.','bauernlaib'],
 klein:['Brötchen und Kleines','Fürs Frühstück, die Grillparty und den Pizzaabend.','sonntagsbroetchen'],
 suess:['Süßes','Zöpfe, Schnecken und Buchteln, bei denen der Sauerteig jung und mild bleibt.','zimtschnecken'],
 reste:['Restliches Anstellgut','Beim Auffrischen bleibt etwas übrig? Hier wird daraus Frühstück, Knabberzeug oder Kuchen.','reste-pfannkuchen'],
 klassiker:['Dreißig Klassiker','Berühmte Brote aus aller Welt, einfach erklärt. Mit Hefe oder ganz ohne Triebmittel.','brezeln']};
// Blaudruck-Muster je Kapitel: [Kachelgröße, Inhalt]
const MUSTER={
 weizen:[54,'<path d="M27 46V14M27 22c-6 0-8-4-8-8 5 0 8 3 8 8zm0 0c6 0 8-4 8-8-5 0-8 3-8 8zm0 11c-6 0-8-4-8-8 5 0 8 3 8 8zm0 0c6 0 8-4 8-8-5 0-8 3-8 8z"/><circle cx="0" cy="0" r="2.500"/><circle cx="54" cy="0" r="2.500"/><circle cx="0" cy="54" r="2.500"/><circle cx="54" cy="54" r="2.500"/>'],
 dinkel:[48,'<path d="M8 40C16 34 30 24 40 8M18 32c-1-6 1-10 5-13 1 5 0 9-5 13zm8-8c6 1 10-1 13-5-5-1-9 0-13 5z"/><circle cx="40" cy="40" r="2"/><circle cx="8" cy="8" r="2"/>'],
 roggen:[44,'<path d="M22 4 40 22 22 40 4 22z"/><path d="M22 14l8 8-8 8-8-8z"/><circle cx="22" cy="22" r="1.500"/><circle cx="0" cy="0" r="2.500"/><circle cx="44" cy="0" r="2.500"/><circle cx="0" cy="44" r="2.500"/><circle cx="44" cy="44" r="2.500"/>'],
 klein:[46,'<circle cx="23" cy="23" r="10"/><path d="M17 26c3-4 8-7 12-8"/><circle cx="0" cy="0" r="4"/><circle cx="46" cy="0" r="4"/><circle cx="0" cy="46" r="4"/><circle cx="46" cy="46" r="4"/><circle cx="23" cy="0" r="1.200"/><circle cx="0" cy="23" r="1.200"/>'],
 suess:[50,'<g transform="translate(25 25)"><circle r="3"/><path d="M0-4c-5-5-3-12 0-13 3 1 5 8 0 13zM4 0c5-5 12-3 13 0-1 3-8 5-13 0zM0 4c5 5 3 12 0 13-3-1-5-8 0-13zM-4 0c-5 5-12 3-13 0 1-3 8-5 13 0z"/></g><circle cx="0" cy="0" r="3"/><circle cx="50" cy="0" r="3"/><circle cx="0" cy="50" r="3"/><circle cx="50" cy="50" r="3"/>'],
 reste:[40,'<circle cx="8" cy="10" r="2.500"/><circle cx="27" cy="6" r="1.300"/><circle cx="34" cy="22" r="3"/><circle cx="18" cy="24" r="1.600"/><circle cx="7" cy="33" r="1.300"/><circle cx="25" cy="35" r="2.200"/>'],
 klassiker:[52,'<path d="M26 34c-7-5-11-8-11-13 0-4 2.500-6 5.500-6 2.500 0 4.500 1.500 5.500 4 1-2.500 3-4 5.500-4 3 0 5.500 2 5.500 6 0 5-4 8-11 13z"/><path d="M0 46c3 0 6 3 6 6M52 46c-3 0-6 3-6 6M0 6c3 0 6-3 6-6M52 6c-3 0-6-3-6-6M26 42v6M23 45h6"/>']};
const druck=k=>`<svg class="druck" aria-hidden="true"><defs><pattern id="m-${k}" width="${MUSTER[k][0]}" height="${MUSTER[k][0]}" patternUnits="userSpaceOnUse"><g fill="none" stroke="#fff" stroke-width="1.500">${MUSTER[k][1]}</g></pattern></defs><rect width="100%" height="100%" fill="url(#m-${k})"/></svg>`;
window.KAP=KAP;window.MUSTER=MUSTER;

/* Zeit */
const summe=r=>r.s.reduce((a,s)=>a+s[1],0);
const dauer=m=>{if(m<60)return m+' Min.';if(m<120&&m%60)return `1 Std. ${m%60} Min.`;const h=Math.round(m/30)/2;return (h%1?Math.floor(h)+'½':h)+' Std.'};
const gesamt=m=>{if(m<180)return dauer(m);const h=Math.round(m/60);return h+' Std.'};
const kalt=r=>r.s.some(s=>/^Kalt/.test(s[0]));
window.dauer=dauer;window.gesamt=gesamt;window.summe=summe;
const back=r=>r.s.filter(s=>/^Backen/.test(s[0])).reduce((a,s)=>a+s[1],0);
window.werte=r=>[['hand','Arbeit',dauer(r.a)],['uhr','Von Anfang bis Ende',gesamt(summe(r))],['ofen','Backen',dauer(back(r))+(/°/.test(r.t)?' ab '+r.t:', '+r.t)],['laib','Ergibt',r.e]];

/* Speicher */
let merk=new Set();try{merk=new Set(JSON.parse(localStorage.getItem('krume-merk')||'[]').filter(i=>NACH[i]))}catch{}
const sichern=()=>{try{localStorage.setItem('krume-merk',JSON.stringify([...merk]))}catch{}};
let mt;const melde=t=>{const m=$('#meldung');m.textContent=t;m.classList.add('an');clearTimeout(mt);mt=setTimeout(()=>m.classList.remove('an'),2600)};
window.melde=melde;
const merkZahl=()=>$('#nav-merk').textContent='Gemerkt'+(merk.size?` ${merk.size}`:'');
const umschalten=id=>{merk.has(id)?merk.delete(id):merk.add(id);sichern();merkZahl();melde(merk.has(id)?'Gemerkt':'Nicht mehr gemerkt')};

/* Übersicht */
const FILTER=[
 ['kurz','zeit','Bis 3 Stunden',r=>summe(r)<=180],['tag','zeit','Bis 15 Stunden',r=>summe(r)<=900],['nacht','zeit','Mit Nacht im Kühlschrank',kalt],
 ['leicht','stufe','Für den Einstieg',r=>r.l===1],
 ['sauer','art','Mit Sauerteig',r=>r.k!=='klassiker'],['klass','art','Klassiker',r=>r.k==='klassiker'],
 ...['Weizen','Dinkel','Roggen'].map(m=>[m,'mehl',m,r=>r.m.includes(m)]),['voll','korn','Vollkorn',r=>r.m.includes('Vollkorn')]];
let aktiv={},nurMerk=false,such='';
$('#chips').innerHTML=FILTER.map(f=>`<button class="chip" data-f="${f[0]}" aria-pressed="false">${f[2]}</button>`).join('');
const karte=(r,gross)=>`<div class="karte${gross?' gross':''}"><a href="#${r.id}"><div class="foto"><img src="bilder/${r.id}.jpg" alt="" width="680" height="680" loading="lazy"></div><h3>${r.n}</h3><p>${gesamt(summe(r))}, ${['','einfach','mittel','für Geübte'][r.l]}</p><p class="satz">${r.x}</p></a><button class="herz" data-merk="${r.id}" aria-pressed="${merk.has(r.id)}" aria-label="${r.n} merken">${icon('herz')}</button></div>`;
const heu=Object.fromEntries(R.map(r=>[r.id,(r.n+' '+r.x+' '+r.m.join(' ')+' '+KAP[r.k][0]+' '+r.z.map(z=>z[1].join(' ')).join(' ')).toLowerCase()]));
function zeichne(){
 const fs=FILTER.filter(f=>aktiv[f[1]]===f[0]),w=such.toLowerCase().split(/\s+/).filter(Boolean);
 const da=R.filter(r=>(!nurMerk||merk.has(r.id))&&fs.every(f=>f[3](r))&&w.every(x=>heu[r.id].includes(x)));
 const roh=!fs.length&&!w.length&&!nurMerk;
 $$('#chips .chip').forEach(c=>c.setAttribute('aria-pressed',fs.some(f=>f[0]===c.dataset.f)));
 $('#treffer').innerHTML=roh?'':`${da.length} ${da.length===1?'Rezept':'Rezepte'}${nurMerk?' gemerkt':''} <button data-leeren>Alle anzeigen</button>${nurMerk&&da.length&&speicherbar?'<button data-heft>Als Backheft speichern (PDF)</button>':''}`;
 $('#liste').innerHTML=roh?
  `<nav class="kapitel" aria-label="Kapitel">${Object.entries(KAP).map(([k,v])=>`<a href="#kapitel-${k}"><img src="bilder/${v[2]}.jpg" alt="" width="680" height="680"><span>${v[0]}<small>${R.filter(r=>r.k===k).length} Rezepte</small></span></a>`).join('')}</nav>`+
  Object.entries(KAP).map(([k,v])=>`<section id="kapitel-${k}"><div class="band">${druck(k)}<div><h2>${v[0]}</h2><p>${v[1]}</p></div></div><div class="regal">${R.filter(r=>r.k===k).map((r,i)=>karte(r,!i)).join('')}</div></section>`).join('')
  :da.length?`<div class="regal">${da.map(r=>karte(r)).join('')}</div>`
  :nurMerk&&!merk.size?`<div class="leer">Noch nichts gemerkt. Tippe bei einem Rezept auf das Herz, dann findest du es hier wieder und kannst alle zusammen als Backheft speichern.<br><button class="knopf" data-leeren>Rezepte ansehen</button></div>`
  :`<div class="leer">Dazu gibt es kein Rezept. Nimm einen Filter weg oder suche nach einer einzelnen Zutat.<br><button class="knopf" data-leeren>Alle Rezepte anzeigen</button></div>`;
}
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const f=FILTER.find(f=>f[0]===b.dataset.f);aktiv[f[1]]=aktiv[f[1]]===f[0]?null:f[0];zeichne();zuListe()};
const zuListe=()=>{const y=$('#rezepte').getBoundingClientRect().top+scrollY-56;if(scrollY>y)scrollTo(0,y)};
$('#suche').oninput=e=>{such=e.target.value;zeichne();zuListe()};
$('#suche').onfocus=()=>{if(matchMedia('(max-width:760px)').matches)$('#rezepte').scrollIntoView()};
const leeren=()=>{aktiv={};such='';$('#suche').value='';if(nurMerk){location.hash='rezepte'}else zeichne()};

/* Mengen */
const bruch=n=>{const g=Math.floor(n+.01),r=n-g;const b=[[.25,'¼'],[.33,'⅓'],[.5,'½'],[.75,'¾']].find(x=>Math.abs(x[0]-r)<.06);return b?(g||'')+b[1]:String(Math.round(n*10)/10).replace('.',',')};
const PL=[['Ei','Eier'],['Prise','Prisen'],['Knoblauchzehe','Knoblauchzehen'],['Zwiebel','Zwiebeln'],['Zweig','Zweige']];
window.zutat=(t,f)=>{
 const m=t.match(/^(\d+\/\d+|\d+)\s(?:(g|TL|EL|Bund|Prise|Zweige)\s)?(.*)$/);if(!m)return[null,t];
 let n=m[1].includes('/')?m[1].split('/')[0]/m[1].split('/')[1]:+m[1],u=m[2]||'',x=m[3];n*=f;
 for(const[a,b]of PL){if(u===a&&n>1)u=b;else if(u===b&&n<=1)u=a;x=x.replace(new RegExp(`^(${b}|${a})(?=,|$)`),n>1?b:a)}
 const z=u==='g'?(n<10?bruch(n):Math.round(n)):bruch(n);return[`${z}${u?' '+u:''}`,x]};
window.FAKTOR=1;

/* Zeitplan */
const TAG=['So','Mo','Di','Mi','Do','Fr','Sa'],zwei=n=>String(n).padStart(2,'0');
const uhr=d=>`${zwei(d.getHours())}:${zwei(d.getMinutes())}`,tagUhr=x=>{const d=new Date(Math.round(x/3e5)*3e5);return `${TAG[d.getDay()]} ${uhr(d)}`};
const lokal=d=>`${d.getFullYear()}-${zwei(d.getMonth()+1)}-${zwei(d.getDate())}T${uhr(d)}`;
const plus=(d,m)=>new Date(d.getTime()+m*6e4);
const nacht=d=>{const h=d.getHours()+d.getMinutes()/60;return h>=23||h<6.5};
const start=(r,d)=>{let t=d;return r.s.map(s=>{const a=t;t=plus(t,s[1]);return a})};
const nachts=(r,d)=>start(r,d).filter(nacht).length;
const viertel=()=>{const d=new Date();d.setSeconds(0,0);d.setMinutes(Math.ceil((d.getMinutes()+1)/15)*15);return d};
const guterStart=(r,ab)=>{let b=null,bk=1e9;for(let i=0;i<=96;i++){const d=plus(ab,i*15),e=plus(d,summe(r));const k=nachts(r,d)*100+(nacht(e)?60:0)+i*.2;if(k<bk)bk=k,b=d}return b};
let plan;

/* Rezept */
const RUHE=/gare|reif|ruh|gehen|Auskühlen|Akklim|Sauerteig|Vorteig|einweichen|Gare/i;
const art=s=>/^Backen/.test(s[0])?'ofen':s[1]>40||RUHE.test(s[0])&&s[1]>24?'':'hand';
const imKasten=!!window.claude;
// Im Artefakt dürfen fremde Besucher nichts speichern: dann führt der Knopf zum PDF auf der Webseite.
const WEB='https://noledge5.github.io/kruste-und-krume/';let speicherbar=true;
const pdfKnopf=r=>speicherbar?`<button class="knopf voll" data-pdf="${r.id}">${icon('blatt')}Als PDF speichern</button>`:`<a class="knopf voll" data-pdfweb href="${WEB}#${r.id}">${icon('blatt')}PDF auf der Webseite</a>`;
if(imKasten&&claude.use)claude.use('downloads').catch(()=>null).then(d=>{if(d)return;speicherbar=false;$$('[data-heft]').forEach(b=>b.remove());const b=$('.tun [data-pdf]');if(b)b.outerHTML=pdfKnopf(NACH[b.dataset.pdf])});
function rezept(r){
 FAKTOR=1;const ab=viertel();plan={modus:'start',start:summe(r)<200?ab:guterStart(r,ab)};
 const i=R.indexOf(r),v=R[(i+R.length-1)%R.length],n=R[(i+1)%R.length];
 $('#rezept').innerHTML=`<div class="doppel"><div class="links"><div class="klebt"><a class="zurueck" href="#rezepte" data-zurueck>${icon('links')}Alle Rezepte</a><div class="foto"><img src="bilder/${r.id}.jpg" alt="${r.n}" width="680" height="680"></div><div class="kopftext"><h1>${r.n}</h1><p>${r.x}</p></div></div></div>
 <div class="rechts"><dl class="werte">${werte(r).map(w=>`<div>${icon(w[0])}<dt>${w[1]}</dt><dd>${w[2]}</dd></div>`).join('')}</dl>
 <div class="tun">${pdfKnopf(r)}${imKasten?'':`<button class="knopf" data-druck>${icon('druck')}Drucken</button>`}<button class="knopf" data-merk="${r.id}" aria-pressed="${merk.has(r.id)}">${icon('herz')}<span>${merk.has(r.id)?'Gemerkt':'Merken'}</span></button></div>
 <div class="zeile"><h2>Zutaten</h2><div class="menge" role="group" aria-label="Menge">${[.5,1,1.5,2].map(f=>`<button data-f="${f}" aria-pressed="${f===1}">${bruch(f)}×</button>`).join('')}</div></div><div class="gruppen" id="zutaten"></div>
 <div class="zubereitung"><h2>Zubereitung</h2><div class="plan"><h3>Wann soll es losgehen?</h3><div class="planfeld"><select id="modus" aria-label="Bezugspunkt"><option value="start">Ich fange an</option><option value="ende">Fertig sein soll es</option></select><input type="datetime-local" id="zeit" step="900" aria-label="Datum und Uhrzeit"><button class="knopf" data-tag>Ohne Nachtschicht</button></div><p class="plansatz" id="plansatz" aria-live="polite"></p><div class="balken" aria-hidden="true">${r.s.map(s=>`<i class="${art(s)}" style="flex:${Math.sqrt(s[1]).toFixed(1)}"></i>`).join('')}</div><div class="legende"><span style="--f:var(--stark)">Hand anlegen</span><span style="--f:var(--linie)">Der Teig ruht</span><span style="--f:#c97a2b">Im Ofen oder in der Pfanne</span></div></div>
 <ol class="schritte">${r.s.map((s,j)=>`<li><button class="nr" aria-pressed="false" aria-label="Schritt ${j+1} erledigt">${j+1}</button><div><h3>${s[0]}</h3><p class="wann"><b class="druckfehlt"></b>${dauer(s[1])}</p><p>${s[2]}</p></div></li>`).join('')}</ol>
 <div class="tipp">${icon('tipp')}<div><h3>Gut zu wissen</h3><p>${r.p}</p></div></div></div></div></div>
 <nav class="weiter" aria-label="Weiterblättern"><a href="#${v.id}"><img src="bilder/${v.id}.jpg" alt="" loading="lazy"><span><small>Zurückblättern</small>${v.n}</span></a><a href="#${n.id}"><span><small>Weiterblättern</small>${n.n}</span><img src="bilder/${n.id}.jpg" alt="" loading="lazy"></a></nav>`;
 zutaten(r);planen(r);
 $('#modus').onchange=e=>{plan.modus=e.target.value;planen(r)};
 $('#zeit').onchange=e=>{const d=new Date(e.target.value);if(isNaN(d))return planen(r);plan.start=plan.modus==='start'?d:plus(d,-summe(r));planen(r)};
}
const zutaten=r=>$('#zutaten').innerHTML=r.z.map(([g,z])=>`<div class="gruppe"><h3>${g}</h3>${z.map(t=>{const[a,x]=zutat(t,FAKTOR);return`<label class="zutat${a?'':' ohne'}"><input type="checkbox">${icon(zutatIcon(t))}${a?`<b>${a}</b>`:''}<span>${x}</span></label>`}).join('')}</div>`).join('');
function planen(r){
 const t=start(r,plan.start),e=plus(plan.start,summe(r)),k=nachts(r,plan.start);
 $('#zeit').value=lokal(plan.modus==='start'?plan.start:e);
 $('#plansatz').innerHTML=`Los geht es <strong>${tagUhr(plan.start)}</strong>, fertig ist es <strong>${tagUhr(e)}</strong>.${plan.start<Date.now()-6e4?' Dieser Start liegt schon in der Vergangenheit.':''}${k?` ${k===1?'Ein Schritt fällt':k+' Schritte fallen'} in die Nacht.`:''}`;
 $$('.schritte .wann').forEach((w,i)=>{w.classList.toggle('nacht',nacht(t[i]));$('b',w).textContent=tagUhr(t[i])+' Uhr, '});
}

/* Grundlagen */
function grundlagen(){
 $('#grundlagen-seite').innerHTML=`<header class="gl-kopf"><div><h1>Mehl, Wasser, fünf Tage</h1><p>Mehr brauchst du nicht für einen eigenen Sauerteig. Danach hält er bei guter Pflege ein Leben lang.</p></div><img src="bilder/g-starter.jpg" alt="Glas mit blubberndem Sauerteig" width="680" height="680"></header>
 <div class="gl"><section><h2>Sauerteig ansetzen</h2><p class="vor">Nimm Roggenvollkornmehl und lauwarmes Wasser. Am wohlsten fühlt sich der Ansatz bei 25 bis 28 °C, zum Beispiel im Ofen mit eingeschalteter Lampe.</p>
 <ol class="tage">${[['Tag 1','50 g Mehl und 50 g Wasser in einem sauberen Glas verrühren. Deckel nur auflegen.'],['Tag 2','Noch einmal je 50 g zugeben und umrühren. Erste Bläschen sind möglich.'],['Tag 3','50 g vom Ansatz behalten, mit je 50 g füttern. Der Geruch darf jetzt streng sein.'],['Tag 4','Genauso wie gestern. Oft passiert an diesem Tag wenig, das ist normal.'],['Tag 5','Wieder füttern. Verdoppelt er sich in 6 bis 8 Stunden und riecht mild säuerlich, ist er backbereit. Sonst zwei Tage weiterfüttern.']].map(t=>`<li><h3>${t[0]}</h3>${t[1]}</li>`).join('')}</ol></section>
 <section><h2>Auffrischen und aufheben</h2><p class="vor">Was du nach dem Ansetzen übrig behältst, heißt Anstellgut. Einmal pro Woche will es gefüttert werden, dazwischen schläft es im Kühlschrank.</p>
 <table><thead><tr><th>Wofür</th><th>Mischung</th><th>Danach</th></tr></thead><tbody><tr><td>Wöchentliche Pflege</td><td>10 g Anstellgut, 50 g Mehl, 50 g Wasser</td><td>Warm stellen, bis er sich fast verdoppelt hat, dann kühlen</td></tr><tr><td>Vor dem Backen</td><td>Wie im Rezept angegeben, mit Anstellgut, das höchstens drei Tage alt ist</td><td>Am Höhepunkt verwenden, bevor er zusammenfällt</td></tr><tr><td>Anderes Mehl</td><td>10 g Roggen-Anstellgut, 50 g Weizen- oder Dinkelmehl, 50 g Wasser</td><td>Zwei bis drei Mal wiederholen, dann ist er umgezüchtet</td></tr></tbody></table>
 <p class="vor" style="margin-top:22px">Nicht mehr verwenden bei Schimmel, also bei pelzigen, rosa oder orangen Stellen. Graue Flüssigkeit an der Oberfläche ist dagegen nur Hunger: abgießen oder einrühren und füttern.</p></section>
 <section><h2>Drei Handgriffe</h2><div class="griffe">${[['g-falten','Dehnen und falten','Mit nassen Händen eine Seite des Teigs hochziehen und zur Mitte legen. Schüssel drehen, viermal wiederholen. Das ersetzt langes Kneten.'],['g-gare','Reife erkennen','Mit bemehltem Finger leicht eindrücken. Kommt die Delle langsam zurück und bleibt ein wenig sichtbar, ist der Teig so weit.'],['g-schnitt','Einschneiden','Scharfe Klinge, ein entschlossener Schnitt, etwa einen Zentimeter tief. So bestimmst du, wo das Brot aufreißt.']].map(g=>`<div><img src="bilder/${g[0]}.jpg" alt="" width="680" height="680" loading="lazy"><h3>${g[1]}</h3><p>${g[2]}</p></div>`).join('')}</div></section>
 <section><h2>Kleines Wörterbuch</h2><dl class="worte">${[['Anstellgut','Der Rest reifer Sauerteig, mit dem der nächste angesetzt wird.'],['Stockgare','Die erste Ruhe, bei der der ganze Teig zusammen geht.'],['Stückgare','Die zweite Ruhe, wenn der Laib schon geformt ist.'],['Schwaden','Dampf im Ofen zu Beginn des Backens. Eine Tasse heißes Wasser in ein mit aufgeheiztes Blech gießen und die Tür sofort schließen. Handschuh tragen und Gesicht wegdrehen.'],['Rund wirken','Teig mit Spannung zur Kugel formen, bis die Oberfläche glatt ist.'],['Kochstück, Brühstück, Quellstück','Mehl, Flocken oder Saaten, die vorab Wasser aufnehmen. Das hält Brot lange frisch.'],['Trockenhefe statt frischer','Ein Drittel der angegebenen Menge reicht.'],['Kerntemperatur','Helle Brote sind bei etwa 96 °C fertig, Roggenbrote bei 98 °C, Süßes bei 92 °C.']].map(w=>`<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('')}</dl></section></div>`;
}

/* Wege */
let hoehe=0,vorher='';
function weg(){
 const h=decodeURIComponent(location.hash.slice(1)),r=NACH[h],g=h==='grundlagen',uebersicht=!r&&!g;
 if(vorher==='liste'&&!uebersicht)hoehe=letzte;
 $('#start').hidden=!uebersicht;$('#rezept').hidden=!r;$('#grundlagen-seite').hidden=!g;$('.fuss').classList.toggle('eng',!!r);
 $$('.kopf nav a').forEach(a=>a.getAttribute('href')==='#'+(uebersicht&&h!=='gemerkt'?'rezepte':h)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=r?`${r.n} – Kruste und Krume`:'Kruste und Krume';
 if(r){rezept(r);scrollTo(0,0)}else if(g){grundlagen();scrollTo(0,0)}
 else{const m=h==='gemerkt';if(m!==nurMerk||!$('#liste').innerHTML||vorher!=='liste'){nurMerk=m;if(m){aktiv={};such='';$('#suche').value=''}zeichne()}
  if(zurueck){scrollTo(0,hoehe)}else{const z=h==='gemerkt'?$('#rezepte'):h&&h!=='start'?document.getElementById(h):null;z?z.scrollIntoView():scrollTo(0,0)}}
 zurueck=false;vorher=uebersicht?'liste':'seite';
}
let zurueck=false,letzte=0;
addEventListener('scroll',()=>{if(vorher==='liste'&&!$('#start').hidden)letzte=scrollY},{passive:true});
if('scrollRestoration'in history)history.scrollRestoration='manual';
addEventListener('popstate',()=>{});addEventListener('hashchange',weg);
document.addEventListener('click',async e=>{
 const q=s=>e.target.closest(s);let b;
 if(b=q('[data-zurueck]')){if(hoehe)zurueck=true;return}
 if(b=q('a[href="#'+location.hash.slice(1)+'"]')){if(location.hash){e.preventDefault();weg()}return}
 if(b=q('[data-merk]')){umschalten(b.dataset.merk);const an=merk.has(b.dataset.merk);b.setAttribute('aria-pressed',an);if($('span',b))$('span',b).textContent=an?'Gemerkt':'Merken';if(nurMerk&&!$('#start').hidden)zeichne();return}
 if(q('[data-leeren]'))return leeren();
 if(q('[data-druck]'))return print();
 const r=NACH[location.hash.slice(1)];
 if(b=q('.menge button')){FAKTOR=+b.dataset.f;$$('.menge button').forEach(x=>x.setAttribute('aria-pressed',x===b));return zutaten(r)}
 if(b=q('.nr'))return b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 if(q('[data-tag]')){const p=plan.start<new Date()?viertel():plan.start;const n=guterStart(r,viertel());const k=nachts(r,n);plan.start=n;planen(r);return melde(k?`Ganz ohne Nacht geht es nicht. So bleibt es bei ${k===1?'einem Schritt':k+' Schritten'}.`:`Start ${tagUhr(n)}: alle Schritte liegen am Tag`)}
 if(b=q('[data-pdf],[data-heft]')){b.disabled=true;melde('PDF wird gesetzt …');try{const ok=await speicherePdf(b.dataset.pdf?[r]:[...merk].map(i=>NACH[i]),!b.dataset.pdf);if(ok)melde('PDF gespeichert')}catch(x){console.error(x);melde('Das PDF ließ sich nicht speichern. Bitte noch einmal versuchen.')}b.disabled=false}
});
merkZahl();weg();
}
