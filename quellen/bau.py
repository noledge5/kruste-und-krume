import re,json,os,sys
M={'{reif}':'Reif ist er, wenn er sich verdoppelt hat, oben leicht gewölbt ist und mild säuerlich riecht.',
'{df}':'In den ersten zwei Stunden viermal dehnen und falten: Hände anfeuchten, jede Teigseite hochziehen und zur Mitte legen. Dann ruhen lassen, bis der Teig um die Hälfte gewachsen ist.',
'{klopf}':'Fertig ist es, wenn es beim Klopfen auf den Boden hohl klingt.'}
R=[];ch=None
for f in('r1.txt','r2.txt','r3.txt'):
  for l in open(f):
    l=l.rstrip('\n')
    for k,v in M.items(): l=l.replace(k,v)
    if l.startswith('== '): ch=l[3:]
    elif l.startswith('# '):
      p=[x.strip() for x in l[2:].split('|')]; assert len(p)==7,l
      R.append(dict(id=p[0],n=p[1],k=ch,l=int(p[2]),e=p[3],a=int(p[4]),t=p[5],m=p[6].split(', '),z=[],s=[]))
    elif l.startswith('> '): R[-1]['x']=l[2:]
    elif l.startswith('@ '): R[-1]['z'].append([l[2:],[]])
    elif l.startswith('- '):
      p=l[2:].split(' | ',2); assert len(p)==3,l; R[-1]['s'].append([p[0],int(p[1]),p[2]])
    elif l.startswith('! '): R[-1]['p']=l[2:]
    elif l.strip(): R[-1]['z'][-1][1].append(l.strip())
from collections import Counter
print(len(R),Counter(r['k'] for r in R)); assert len({r['id'] for r in R})==90
for r in R:
  assert os.path.exists(f"../bilder/{r['id']}.jpg"),r['id']; assert r['x'] and r['p']
  fl=wa=sa=0
  for g,zs in r['z']:
    if g in('Lauge','Kochwasser','Außen','Belag','Zum Bestreichen','Guss','Füllung','Früchte','Zum Servieren'):continue
    for z in zs:
      m=re.match(r'(\d+) g (.*)',z)
      if not m: 
        if re.match(r'\d+ Ei(er)?$',z): wa+=int(z.split()[0])*38
        continue
      n,t=int(m[1]),m[2]
      if 'Anstellgut' in t: fl+=n/2;wa+=n/2
      elif re.search(r'mehl|Mehl|schrot|Maisgrieß|Haferflocken',t): fl+=n
      elif re.match(r'(Wasser|Buttermilch|Malzbier|dunkles)',t): wa+=n
      elif t.startswith('Milch'): wa+=n*.88
      elif re.search('oghurt',t): wa+=n*.85
      elif t.startswith('Salz'): sa+=n
  r['h']=round(wa/fl*100) if fl else 0
  h=r['h'];s=sa/fl*100
  fl_=' <<<' if not(56<=h<=86 and 1.4<=s<=2.6) else ''
  if '-v' in sys.argv or fl_: print(f"{r['id']:24} TA {h} Salz {s:.1f}% Mehl {fl:.0f} ges {sum(x[1] for x in r['s'])/60:.1f}h{fl_}")
  del r['h']
open('../rezepte.js','w').write('window.REZEPTE=[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in R)+'\n];\n')
