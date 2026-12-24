// Strichsymbole, 24×24. Schlüssel = Name, Wert = SVG-Inhalt.
{
const S={
lupe:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
herz:'<path d="M12 20S4 15 4 9.2C4 6.500 6 5 8 5c1.800 0 3.200 1 4 2.500C12.800 6 14.200 5 16 5c2 0 4 1.500 4 4.200C20 15 12 20 12 20z"/>',
links:'<path d="m14.500 5-7 7 7 7"/>',
uhr:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
hand:'<path d="M7 12V6.500a1.500 1.500 0 0 1 3 0V11m0-6a1.500 1.500 0 0 1 3 0v6m0-4.500a1.500 1.500 0 0 1 3 0V12m0-2.500a1.500 1.500 0 0 1 3 0V15a6 6 0 0 1-6 6h-1c-2.500 0-4-1-5.300-3L4 13.800c-.9-1.500 1-2.800 2.200-1.500L7 13.500"/>',
ofen:'<rect x="4" y="3.500" width="16" height="17" rx="1"/><path d="M4 8h16M7.500 5.800h.1M10.500 5.800h.1"/><rect x="7" y="11" width="10" height="6.500"/>',
laib:'<path d="M3 15c0-5 4-8.500 9-8.500s9 3.500 9 8.500c0 2-1.300 3-3 3H6c-1.700 0-3-1-3-3z"/><path d="m9 9.500-1.500 4M13 9l-1.500 4.500M17 10.500 15.500 14"/>',
blatt:'<path d="M12 4v11m-4-4 4 4 4-4M5 19.500h14"/>',
druck:'<path d="M7 9V4h10v5M7 17H4V9h16v8h-3"/><path d="M7 14h10v6H7z"/>',
tipp:'<path d="M8.500 15.500C6.800 14.300 6 12.500 6 10.500a6 6 0 0 1 12 0c0 2-.8 3.800-2.500 5V18h-7zM10 21h4"/>',
mehl:'<path d="M12 21V9M12 9c-2-1.500-2-4 0-6 2 2 2 4.500 0 6zM12 13.500c-2.800.2-4.500-1.300-4.700-4 2.700 0 4.500 1.300 4.700 4zm0 0c2.800.2 4.500-1.300 4.700-4-2.700 0-4.500 1.300-4.700 4zM12 18.500c-2.800.2-4.500-1.300-4.700-4 2.700 0 4.500 1.300 4.700 4zm0 0c2.800.2 4.500-1.300 4.700-4-2.700 0-4.500 1.300-4.700 4z"/>',
wasser:'<path d="M12 3.500c3.500 4.200 5.500 7 5.500 10a5.500 5.500 0 0 1-11 0c0-3 2-5.800 5.500-10z"/><path d="M9.500 14a2.700 2.700 0 0 0 2.500 2.500"/>',
glas:'<path d="M7 4h10v3H7zM7 7c-1 1-1.500 2-1.500 3.500V18a2.500 2.500 0 0 0 2.500 2.500h8a2.500 2.500 0 0 0 2.500-2.500v-7.500C18.500 9 18 8 17 7M5.500 12c2-1 4 1 6.500 0s4.500 1 6.500 0"/><path d="M9.500 16h.1M13.500 15h.1M12 18h.1"/>',
salz:'<path d="M8 8h8l1.500 12.500h-11zM8 8c0-3 1.500-4.500 4-4.500S16 5 16 8M10.700 6h.1M13.200 6h.1"/>',
hefe:'<path d="m4 9 8-4 8 4-8 4zM4 9v7l8 4 8-4V9M12 13v7"/>',
butter:'<path d="M3 16.500h18M5 16.500V11l3-3h11v8.500M5 11h11l3-3M16 11v5.500"/>',
milch:'<path d="M9 3.500h6M9.500 3.500V8L7 11.500v9h10v-9L14.500 8V3.500M7 14.500h10"/>',
ei:'<path d="M12 3.500c3.500 0 6 5.500 6 9.500a6 6 0 0 1-12 0c0-4 2.500-9.500 6-9.500z"/>',
zucker:'<path d="m4 14 4-2 4 2v4l-4 2-4-2zM12 14l4-2 4 2v4l-4 2-4-2zM8 8l4-2 4 2v3.500M8 8v4m0-4 4 2 4-2"/>',
honig:'<path d="M12 11v10M8 5.500h8M7.500 8h9M8.500 10.500h7M9.500 3.500h5c2 2 2 5 0 7.500h-5c-2-2.500-2-5.500 0-7.500z"/>',
oel:'<path d="M10 3.500h4V8c2 1.500 3 3 3 5v7.500H7V13c0-2 1-3.500 3-5zM7 13.500h10"/>',
nuss:'<path d="M12 3.500c4.500 2 7 5 7 9 0 4.500-3 8-7 8s-7-3.500-7-8c0-4 2.500-7 7-9zM12 3.500v17M8.500 9c1 1 1 2 0 3s-1 2 0 3M15.500 9c-1 1-1 2 0 3s1 2 0 3"/>',
saat:'<path d="M7 5c2 1.500 2 4.500 0 6-2-1.500-2-4.500 0-6zM16 4c2 1.500 2 4.500 0 6-2-1.500-2-4.500 0-6zM11.500 13c2 1.500 2 4.500 0 6-2-1.500-2-4.500 0-6zM19 13.500c1.500 1.200 1.500 3.800 0 5-1.500-1.200-1.500-3.800 0-5zM4.500 14.500c1.500 1.200 1.500 3.300 0 4.500-1.500-1.200-1.500-3.300 0-4.500z"/>',
kaese:'<path d="m3 13 12-8c3.500.5 6 3.500 6 8v6H3zM3 13h18M8 16.200h.1M16.500 9.500h.1M14 16.500h.1"/>',
frucht:'<path d="M12 8c-4-2-7.500.5-7.500 5S8 21 10 21c1 0 1.300-.5 2-.5s1 .5 2 .5c2 0 5.500-3.500 5.500-8S16 6 12 8zM12 8c0-2.500 1-4 3-5"/>',
gemuese:'<path d="M14.500 9.500c2 2 1.500 3.500 0 5L6 20.500c-1.500.8-3.300-1-2.500-2.500l6-8.500c1.500-1.500 3-2 5 0zM14.500 9.500 20 4M15 9V4M15 9h5M9 14l1.500 1.500M12 11l1 1"/>',
kraut:'<path d="M12 21C12 14 13 9 18 4M12 16c-4 .5-6.500-1.500-7-5.500 4 0 6.500 1.500 7 5.500zM13 12c-3-1.500-3.800-4-2.500-7.500 3 1.500 4 4 2.500 7.500zM13.500 14c1-3 3-4.500 6.500-4-.5 3.300-2.700 4.800-6.500 4z"/>',
gewuerz:'<path d="M5 12h14c0 4.500-3 8-7 8s-7-3.500-7-8zM3.500 12h17M13 12l5-8"/>',
schoko:'<path d="M6 3.500h12v17H6zM12 3.500v17M6 9.200h12M6 14.800h12"/>',
fleisch:'<path d="M4 8c3-3 5 2 8-1s5 1 8-1v5c-3 2-5-2-8 1s-5-2-8 1zM4 15c3-3 5 2 8-1s5 1 8-1v3.500c-3 2-5-2-8 1s-5-2-8 1z"/>',
bier:'<path d="M6 8h10v12.500H6zM16 11h2.500a1.500 1.500 0 0 1 1.500 1.500v3a1.500 1.500 0 0 1-1.500 1.500H16M6 8a2.500 2.500 0 0 1 2-4 3.500 3.500 0 0 1 6 0 2.500 2.500 0 0 1 2 4M9.500 12v5M12.500 12v5"/>'
};
document.getElementById('symbole').innerHTML=Object.entries(S).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('');
const REGEL=[
[/Anstellgut/,'glas'],[/Weizen|Dinkel|Roggen|Emmer|mehl|Haferflocken|Maisgrieß|schrot/,'mehl'],[/Buttermilch|\bMilch\b|oghurt|Crème/i,'milch'],
[/Wasser/,'wasser'],[/Bier|bier|saft/,'bier'],[/Kürbiskernöl|öl$/,'oel'],[/Schokolade|Kakao/,'schoko'],[/Zucker|zucker/,'zucker'],
[/[Hh]onig|[Ss]irup|malz|armelade/,'honig'],[/Salz|salz|Natron|Backpulver/,'salz'],[/Hefe/,'hefe'],[/Butter|butter/,'butter'],[/\bEi|Eigelb/,'ei'],
[/nuss|nüsse|Mandel/i,'nuss'],[/kerne|samen|Sesam|Saaten|Mohn|Hirse|kümmel/,'saat'],[/käse|Mozzarella/,'kaese'],[/Speck/,'fleisch'],
[/Zwiebel|Karotte|Kartoffel|Knoblauch|zwiebel/,'gemuese'],[/Apfel|Birne|Feige|Zwetschge|Rosinen|Kirschen|Banane|beeren|Oliven|omate|Zitrone/,'frucht'],
[/Rosmarin|Petersilie|Schnittlauch|Basilikum|Koriander|Oregano|klee/,'kraut'],[/Altbrot/,'laib'],[/./,'gewuerz']];
window.icon=(n,c='')=>`<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
window.zutatIcon=t=>/essig/.test(t)?'oel':/saft/.test(t)&&/Zitr/.test(t)?'frucht':REGEL.find(r=>r[0].test(t))[1];
window.SYMBOLE=S;
}
