// Setzt Rezepte als A4-Blatt. jsPDF und Schriften werden erst beim ersten Speichern geladen.
{
let bereit;const bildCache={},iconCache={};
const b64=async u=>{const a=new Uint8Array(await(await fetch(u)).arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
const laden=()=>bereit??=(async()=>{
 await new Promise((ok,nein)=>{const s=document.createElement('script');s.src='lib/jspdf.umd.min.js';s.onload=ok;s.onerror=nein;document.head.append(s)});
 return Promise.all(['grenze-600','alegreya-400','alegreya-700','patrick-hand'].map(f=>b64(`fonts/${f}.ttf`)));
})().catch(e=>{bereit=null;throw e});
const malen=(src,w,h)=>new Promise((ok,nein)=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0,w,h);ok(c)};i.onerror=nein;i.src=src});
const bild=id=>bildCache[id]??=b64(`bilder/${id}.jpg`);
const sym=(n,f)=>iconCache[n+f]??=malen('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="${f}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${SYMBOLE[n]}</svg>`),96,96).then(c=>c.toDataURL());
const figur=g=>iconCache['h'+g]??=malen(`bilder/${g}.webp`,420,420).then(c=>c.toDataURL('image/png'));
const feld=(k,mw,mh)=>iconCache['m'+k+mw+mh]??=(()=>{const g=MUSTER[k][0]*.11,W=Math.round(mw*8),H=Math.round(mh*8);return malen('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${mw} ${mh}"><defs><pattern id="p" width="${g}" height="${g}" patternUnits="userSpaceOnUse"><g transform="scale(.11)" fill="none" stroke="#fff" stroke-width="1.5" stroke-opacity=".5">${MUSTER[k][1]}</g></pattern></defs><rect width="100%" height="100%" fill="#1b3667"/><rect width="100%" height="100%" fill="url(#p)"/></svg>`),W,H).then(c=>c.toDataURL('image/jpeg',.9))})();
const BLAU=[27,54,103],TINTE=[23,35,60],LEISE=[81,96,126],LINIE=[205,215,231];
const F={t:['Grenze','normal'],n:['Alegreya','normal'],b:['Alegreya','bold'],c:['Patrick','normal']};
const PT=.3528;

async function seite(d,r,faktor){
 const text=(t,x,y,f,g,c,o={})=>{d.setFont(...F[f]);d.setFontSize(g);d.setTextColor(...c);d.text(t,x,y,o)};
 const teile=(t,w,f,g)=>{d.setFont(...F[f]);d.setFontSize(g);return d.splitTextToSize(t,w)};
 const K=76;
 // Kopf
 d.addImage(await feld(r.k,210-K,K),'JPEG',K,0,210-K,K);
 d.addImage(await bild(r.id),'JPEG',0,0,K,K,r.id,'FAST');
 let g=40,z;do{z=teile(r.n,106,'t',g);g-=2}while((z.length>2||z.some(l=>d.getTextWidth(l)>106))&&g>20);g+=2;
 const x1=teile(r.x,106,'n',13.5),hT=z.length*g*PT*.92,hX=x1.length*13.5*PT*1.2,hh=hT+hX+13.5,y0=(K-hh)/2;
 d.setFillColor(...BLAU);d.rect(K+7,y0-2,210-K-14,hh+4,'F');d.setDrawColor(255,255,255);d.setLineWidth(.3);d.rect(K+8.500,y0-.5,210-K-17,hh+1,'S');
 z.forEach((l,i)=>text(l,K+14,y0+5+g*PT*.72+i*g*PT*.92,'t',g,[255,255,255]));
 x1.forEach((l,i)=>text(l,K+14,y0+5+hT+5+i*13.5*PT*1.2,'n',13.5,[255,255,255]));
 // Werte
 const sp=[14,50,99,150];let i=0,wh=0;
 for(const[ic,a,b]of werte(r)){const x=sp[i],w=(sp[i+1]||198)-x-11;d.addImage(await sym(ic,'#1b3667'),'PNG',x,K+7,8,8,ic,'FAST');text(a,x+10,K+10,'n',9.5,LEISE);const l=teile(b,w,'b',11);l.forEach((q,j)=>text(q,x+10,K+14.500+j*4.300,'b',11,TINTE));wh=Math.max(wh,l.length);i++}
 const oben=K+22+(wh-1)*4.300;d.setDrawColor(...LINIE);d.setLineWidth(.3);d.line(14,oben,196,oben);
 // Tipp unten
 const tz=teile(r.p,52,'n',11),[hh1,ht,hs,hg]=HENNI[r.id],z1=teile(ht,42,'c',10.5),z2=teile(hg,42,'c',10.5),zl=Math.max(z1.length,z2.length),th=Math.max(23.5+zl*4.1,13+tz.length*4.6),ty=284-th;
 // Spalten: größte Schrift suchen, die passt
 const zut=async(s,echt)=>{let y=oben+10;const X=14,W=61;if(echt)text('Zutaten',X,y,'t',20,BLAU);y+=3;
  for(const[gr,zs]of r.z){y+=6.500*s;if(echt){text(gr,X,y,'t',14*s,BLAU);d.setDrawColor(...BLAU);d.setLineWidth(.4);d.line(X,y+1.500,X+W,y+1.500)}y+=1.800;
   for(const t of zs){const[a,n]=zutat(t,faktor),bw=W-(a?19.5:7);let gz=11*s;d.setFont(...F.n);for(;gz>6;gz-=.25){d.setFontSize(gz);if(n.split(/\s/).every(w=>d.getTextWidth(w)<=bw))break}const l=teile(n,bw,'n',gz),lh=11*s*PT*1.12,zh=Math.max(5.600*s,l.length*lh+1.700*s);
    if(echt){const c=await sym(zutatIcon(t),'#1b3667');d.addImage(c,'PNG',X,y+zh/2-2.200,4.400,4.400,zutatIcon(t),'FAST');const y1=y+zh/2-(l.length-1)*lh/2+11*s*PT*.33;if(a)text(a,X+17.5,y1,'b',11*s,TINTE,{align:'right'});l.forEach((q,j)=>text(q,X+(a?19.5:7),y1+j*lh,'n',gz,TINTE));d.setDrawColor(...LINIE);d.setLineWidth(.15);d.line(X,y+zh,X+W,y+zh)}
    y+=zh}y+=2*s}
  if(faktor!==1){y+=3;if(echt)text(`Menge ${String(faktor).replace('.',',')}-fach gerechnet`,X,y+2,'n',10,LEISE);y+=3}return y};
 const zub=(s,echt)=>{let y=oben+10;const X=84,T=94,W=102;if(echt)text('Zubereitung',X,y,'t',20,BLAU);y+=4;
  r.s.forEach((q,j)=>{const l=teile(q[2],W,'n',11*s),lh=11*s*PT*1.22;y+=5*s;
   if(echt){d.setDrawColor(...BLAU);d.setLineWidth(.45);d.circle(X+3.300,y-1.300,3.300,'S');text(String(j+1),X+3.300,y+.2,'t',12,BLAU,{align:'center'});text(q[0],T,y,'t',14*s,TINTE);const w=d.getTextWidth(q[0]);text(dauer(q[1]),T+w+3,y,'n',10*s,LEISE)}
   y+=4.700*s;l.forEach((a,m)=>{if(echt)text(a,T,y+m*lh,'n',11*s,TINTE)});y+=(l.length-1)*lh+3.400*s});return y};
 let s1=1.16,s2=1.16;while(s1>.7&&await zut(s1)>ty-3)s1-=.03;while(s2>.7&&zub(s2)>ty-3)s2-=.03;
 await zut(s1,1);zub(s2,1);
 d.setFillColor(...BLAU);d.rect(14,ty,76,th,'F');d.addImage(await sym('tipp','#ffffff'),'PNG',19,ty+4,9,9,'tippw','FAST');
 text('Gut zu wissen',33,ty+7.500,'t',14,[255,255,255]);tz.forEach((l,j)=>text(l,33,ty+13+j*4.6,'n',11,[255,255,255]));
 for(const[i,z,bi,f]of[[0,z1,'comic-'+hh1,[246,216,121]],[1,z2,'socke-'+hs,[169,203,224]]]){const x=94+i*52,w=50,bh=z.length*4.1+4,my=ty+3+bh;
  d.setFillColor(...f);d.setDrawColor(20,20,20);d.setLineWidth(.6);d.rect(x,ty,w,th,'FD');d.addImage(await figur(bi),'PNG',x+w/2-9,ty+th-18.6,18,18,bi,'FAST');
  d.setFillColor(255,255,255);d.setLineWidth(.45);
  if(i){d.circle(x+20,my+1.3,1.1,'FD');d.circle(x+22,my+3.1,.6,'FD')}else d.triangle(x+16,my-.4,x+20,my-.4,x+20.5,my+3.4,'FD');
  d.roundedRect(x+2,ty+2.5,w-4,bh,i?5:2.5,i?5:2.5,'FD');if(!i)d.rect(x+16.4,my-1,3.3,.9,'F');
  z.forEach((l,j)=>text(l,x+w/2,ty+7+j*4.1,'c',10.5,[20,20,20],{align:'center'}))}
 text('Kruste und Krume: Backen mit Henni',14,291,'t',11,BLAU);text(KAP[r.k][0],196,291,'n',10,LEISE,{align:'right'});
}
async function deckblatt(d,rs){
 d.setFillColor(20,40,79);d.rect(0,0,210,297,'F');
 const c=await malen('bilder/titel.jpg',1800,1201),k=document.createElement('canvas');k.width=1000;k.height=1000;k.getContext('2d').drawImage(c,700,130,1070,1070,0,0,1000,1000);
 const w=140;d.addImage(k.toDataURL('image/jpeg',.86),'JPEG',210-w,0,w,w);
 d.setFont(...F.t);d.setTextColor(255,255,255);d.setFontSize(64);d.text(['Mein','Backheft'],16,166,{lineHeightFactor:.85});d.setFontSize(20);d.text('Kruste und Krume: Backen mit Henni',16,197);d.setFillColor(246,216,121);d.setDrawColor(20,20,20);d.setLineWidth(.9);d.rect(16,14,46,54,'FD');d.addImage(await figur('comic-klau'),'PNG',18,23,42,42,'dk','FAST');d.setFillColor(169,203,224);d.rect(16,72,46,54,'FD');d.addImage(await figur('socke-kruemel'),'PNG',18,81,42,42,'ds','FAST');
 d.setFont(...F.n);const zwei=rs.length>14,gr=rs.length>28?9:13,h=gr*.46,n=zwei?Math.ceil(rs.length/2):rs.length;d.setFontSize(gr);
 rs.forEach((r,i)=>{const sp=Math.floor(i/n),x=16+sp*92;d.text(r.n,x,206+(i%n)*h);d.text(String(i+2),x+80,206+(i%n)*h,{align:'right'})});
}
window.baueKrumePdf=async(rs,heft)=>{
 const[g,a,b,c]=await laden(),d=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
 for(const[n,x,f,st]of[['g.ttf',g,'Grenze','normal'],['a.ttf',a,'Alegreya','normal'],['b.ttf',b,'Alegreya','bold'],['c.ttf',c,'Patrick','normal']]){d.addFileToVFS(n,x);d.addFont(n,f,st)}
 d.setProperties({title:heft?'Mein Backheft':rs[0].n,creator:'Kruste und Krume'});
 if(heft)await deckblatt(d,rs);
 for(let i=0;i<rs.length;i++){if(i||heft)d.addPage();await seite(d,rs[i],heft?1:FAKTOR)}
 return d};
window.speicherePdf=async(rs,heft)=>{
 const d=await baueKrumePdf(rs,heft),name=(heft?'mein-backheft':rs[0].id)+'.pdf';
 if(window.claude?.use){const dl=await claude.use('downloads');if(!dl){melde('Hier lässt sich keine Datei speichern. Auf der Webseite geht es.');return false}
  try{await dl.save({filename:name,data:d.output('blob')});return true}catch(e){if(/declin|cancel|denied|abort/i.test((e.code||'')+e.message))return melde('Speichern abgebrochen'),false;throw e}}
 d.save(name);return true};
}
