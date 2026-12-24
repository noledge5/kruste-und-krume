# Laufzyklen freistellen: Gruen weg, Bodenstriche weg, Schleife finden, als transparentes animiertes WebP
import cv2,numpy as np
from PIL import Image
def key(f):
    f=f.astype(np.int32);b,g,r=f[...,0],f[...,1],f[...,2]
    d=g-np.maximum(r,b);a=np.clip((110-d)*255//85,0,255).astype(np.uint8)
    g2=np.minimum(g,np.maximum(r,b)+4)
    m=(a>90).astype(np.uint8)
    dick=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9),np.uint8));ys=np.where(dick.any(1))[0];u=ys.max()
    k=int(u-22);nah=cv2.dilate(dick,np.ones((7,7),np.uint8));a[k:][nah[k:]==0]=0
    n,l,s,_=cv2.connectedComponentsWithStats((a>60).astype(np.uint8),connectivity=8)
    for i in range(1,n):
        if s[i,4]<12:a[l==i]=0
    return np.dstack([r,g2,b,a]).clip(0,255).astype(np.uint8)
def mach(q,ziel,h):
    c=cv2.VideoCapture(q);F=[]
    while True:
        ok,f=c.read()
        if not ok:break
        F.append(f)
    k=[cv2.resize(f,(120,120),interpolation=cv2.INTER_AREA).astype(float) for f in F]
    best=min(((np.abs(k[i]-k[j]).mean()+np.abs(k[i+2]-k[min(j+2,len(k)-1)]).mean(),i,j) for i in range(4,50) for j in range(i+16,min(i+50,len(k)-2))))
    print(q,len(F),best);_,i,j=best
    B=[key(f) for f in F[i:j:2]];A=np.max([x[...,3] for x in B],0)>40
    y=np.where(A.any(1))[0];x=np.where(A.any(0))[0];box=(max(x[0]-2,0),max(y[0]-2,0),x[-1]+3,y[-1]+2)
    P=[Image.fromarray(b,'RGBA').crop(box) for b in B];w=round(P[0].width*h/P[0].height);P=[p.resize((w,h),Image.LANCZOS) for p in P]
    P[0].save(ziel,save_all=True,append_images=P[1:],duration=83,loop=0,quality=78,method=5,disposal=1,background=(0,0,0,0));print(ziel,w,h,len(P))
    S=Image.new('RGB',(w*min(len(P),7),h*2),(210,120,120))
    for n,p in enumerate(P[:14]):S.paste(p,(n%7*w,n//7*h),p)
    return S
S=[mach('l1.mp4','../site/bilder/lauf-henni.webp',380),mach('l2.mp4','../site/bilder/lauf-socke.webp',250)]
i=Image.open('wink.png').convert('RGBA');a=np.array(i);m=(a[...,3]>90).astype(np.uint8)
dick=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((25,25),np.uint8));u=np.where(dick.any(1))[0].max();nah=cv2.dilate(dick,np.ones((17,17),np.uint8));k=u-70;a[k:,:,3][nah[k:]==0]=0
i=Image.fromarray(a);i=i.crop(i.getchannel('A').point(lambda v:255*(v>40)).getbbox());i=i.resize((round(i.width*380/i.height),380),Image.LANCZOS);i.save('../site/bilder/henni-winkt.webp',quality=86);print(i.size)
T=Image.new('RGB',(max(s.width for s in S),S[0].height+S[1].height+400),(210,120,120));T.paste(S[0],(0,0));T.paste(S[1],(0,S[0].height));T.paste(i,(10,S[0].height+S[1].height+10),i);
s=Image.open('../site/bilder/socke-sitz.webp').convert('RGBA');T.paste(s.resize((390,390)),(500,S[0].height+S[1].height+5),s.resize((390,390)));T.save('lauf.png')
