# Sandful ikon taslakları (C, D, E; 30 Aralık 2026, karar bekliyor). Depo kökünde: python3 araclar/ikon-taslak.py <çıktı klasörü>
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageFont
S=1536;out=sys.argv[1];Y,X=np.mgrid[0:S,0:S].astype(float);X/=S;Y/=S
hx=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)],float)
ss=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
AA=1.2/S
def blur(m,r):return np.asarray(Image.fromarray(np.clip(m*255,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(r*S)),float)/255
def over(img,c,m):return img*(1-m[...,None])+(c if getattr(c,'ndim',1)==3 else np.asarray(c,float))*m[...,None]
def sdrr(cx,cy,hw,hh,r):  # yuvarlak köşeli dikdörtgenin uzaklık alanı
    qx=np.abs(X-cx)-hw+r;qy=np.abs(Y-cy)-hh+r
    return np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-r
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def ic(d):return np.clip(.5-d/(2*AA),0,1)
def ciz(bg,manzara):
    rng=np.random.default_rng(5);cx=.5
    r=np.clip(np.hypot(X-.40,Y-.30)/.95,0,1)[...,None];img=hx(bg[0])*(1-r)+hx(bg[1])*r
    img=over(img,hx(bg[2]),blur(ic(np.hypot((X-.5)/.42,(Y-.47)/.42)*.42-.36),.07)*.55)      # arkada yumuşak ışık
    bw,by0,by1=.305,.225,.895                                                            # gövde yarı genişliği, üst, alt
    body=sdrr(cx,(by0+by1)/2,bw,(by1-by0)/2,.105);neck=sdrr(cx,.225,.225,.06,.02);d=smin(body,neck,.05)
    sh=blur(ic(np.hypot((X-.535)/.36,(Y-.895)/.05)*.05-.05),.018);img=over(img,hx(bg[3]),sh*.55)
    glass=ic(d);inn=ic(d+.017);u=(X-(cx-bw))/(2*bw);v=2*u-1;cv=np.sqrt(np.clip(1-v*v,0,1))
    img=over(img,(255,254,250),glass*.42)
    # kum
    top=.375;eg=.030                                                                      # yüzeyin yüksekliği, elips yüksekliği
    def w(a,f,p):return a*np.sin(u*f+p)
    col=np.zeros((S,S,3))
    def kat(c,yb):
        nonlocal col;m=ic(yb-Y);col=over(col,hx(c),m)
    if manzara:
        col[:]=hx('#8f74c6');kat('#ef8fae',.475+cv*eg+w(.008,5,1));kat('#f6a55f',.575+cv*eg+w(.008,6,2.2))
        gun=ic(np.hypot(X-.585,Y-.640)-.082);col=over(col,hx('#ffe27a'),gun)
        kat('#5a9fd8',.690+cv*eg*.6+w(.010,11,.4));kat('#3a7dbb',.752+cv*eg*.7+w(.011,10,2.4));kat('#2c5f97',.822+cv*eg*.6+w(.010,9,.8))
        tepe=.735-.115*np.exp(-((u-.17)/.17)**2);kat2=ic(tepe-Y)*ic(Y-(.690+cv*eg*.6+w(.010,11,.4))-.0);
        t2=ic(tepe-Y)*(1-ic(.690+cv*eg*.6+w(.010,11,.4)-Y));col=over(col,hx('#6fae6a'),t2)
    else:
        col[:]=hx('#8f74c6')
        for c,y,a,f,p in [('#ef8fae',.478,.020,6.3,1.6),('#f39c52',.560,-.017,6.3,1.4),('#f7d765',.640,.021,6.3,1.9),('#5aa2dc',.722,-.022,6.3,1.5),('#2f6da9',.808,.016,6.3,1.8)]:kat(c,y+cv*eg+w(a,f,p))
    g=np.kron(rng.random((S//4,S//4)),np.ones((4,4)));tn=.955+.09*g;tn[g>.988]=.80;tn[g<.012]=1.14
    # silindir gölgesi: ışık sol üstten, kenarlar koyu (düz çizgi yok)
    isik=.80+.28*np.exp(-((u-.38)/.40)**2)-.06*ss(.85,1,u);sand=np.clip(col*(tn*isik)[...,None],0,255)
    yon=top+cv*eg;yark=top-cv*eg
    img=over(img,sand,inn*ic(yon-Y))
    yuz=hx('#a88fdb')*(tn*(.96+.14*(1-u)))[...,None];img=over(img,np.clip(yuz,0,255),inn*ic(yark-Y)*(1-ic(yon-Y)))   # üst yüzey (elips)
    # cam: kenar kalınlığı, omuzda kıvrık yansıma
    kn=glass*(1-inn);img=over(img,(255,255,255),kn*(.80-.35*ss(.5,1,u)));img=over(img,(120,90,70),ic(np.abs(d+.017)-.0012)*.16)
    par=ic(np.abs(d+.040)-.0105)*ss(.43,.33,Y)*ss(.215,.27,Y)*ss(.42,.12,u);img=over(img,(255,255,255),blur(par,.0025)*.85)
    nok=ic(np.hypot((X-.237)/.011,(Y-.655)/.020)*.011-.011);img=over(img,(255,255,255),blur(nok,.002)*.0)
    alt=ic(np.abs(d+.036)-.007)*ss(.76,.86,Y)*ss(.62,.90,u);img=over(img,(255,255,255),blur(alt,.004)*.38)
    # kapak: yan yüz + üst elips
    lw,l0,l1,le=.272,.112,.205,.026;vl=(X-cx)/lw;cl=np.sqrt(np.clip(1-vl*vl,0,1));ins=ic(np.abs(X-cx)-lw)
    gl=ic((l1+.020+cl*le)-0-Y) # kapağın cama düşen gölgesi
    img=over(img,(95,65,45),blur(ins*ic(l1-Y)*ic(Y-(l1+.014+cl*le)),.006)*glass*.40)
    yan=ins*ic(l0-Y)*ic(Y-(l1+cl*le));ul=(vl+1)/2;isl=.72+.38*np.exp(-((ul-.36)/.36)**2)
    dam=1+.045*np.sin(Y*230+np.sin(X*9)*2.0)+.025*np.sin(Y*520+X*14);img=over(img,np.clip(hx('#c98f57')*(isl*dam)[...,None],0,255),yan)
    ust=ic((np.hypot(vl,(Y-l0)/le)-1)*le);hal=1+.05*np.sin(np.hypot((X-.47)*26,(Y-l0)*230)*2.1);img=over(img,np.clip(hx('#e6b680')*hal[...,None],0,255),ust)
    return Image.fromarray(np.clip(img,0,255).astype('uint8')).resize((1024,1024),Image.LANCZOS)
KR=('#fbf1df','#e3c79d','#fffaf0','#7a5530');TZ=('#bfe6e4','#62b3b8','#eafaf8','#1f5f66')
cur=Image.open('uygulamalar/sandful/resources/icon.png').convert('RGB')
from multiprocessing import Pool
def _c(a):return ciz(*a)
with Pool(3) as p:c,dd,e=p.map(_c,[(KR,False),(KR,True),(TZ,True)])
opt=[('Şimdiki',cur),('C · yeni şişe',c),('D · manzaralı',dd),('E · D, serin zemin',e)]
for n,i in opt[1:]:i.save(f'{out}/ikon-{n[0]}.png')
F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
def mask(i,s,k):
    i=i.resize((s,s),Image.LANCZOS);m=Image.new('L',(s*4,s*4),0);d=ImageDraw.Draw(m)
    d.ellipse([0,0,s*4-1,s*4-1],fill=255) if k else d.rounded_rectangle([0,0,s*4-1,s*4-1],radius=int(s*4*.225),fill=255)
    return i,m.resize((s,s),Image.LANCZOS)
sh=Image.new('RGB',(1960,860),(236,238,242));d=ImageDraw.Draw(sh)
for k,(n,i) in enumerate(opt):
    x=40+k*480;d.text((x,28),n,fill=(40,40,50),font=F(26));a,m=mask(i,440,0);sh.paste(a,(x,76),m)
    d.text((x,545),'iPhone',fill=(100,100,115),font=F(18));a,m=mask(i,120,0);sh.paste(a,(x,575),m)
    d.text((x+160,545),'Android',fill=(100,100,115),font=F(18));a,m=mask(i,120,1);sh.paste(a,(x+160,575),m)
    d.text((x,720),'Küçük',fill=(100,100,115),font=F(18));a,m=mask(i,58,0);sh.paste(a,(x,750),m);a,m=mask(i,58,1);sh.paste(a,(x+80,750),m)
sh.save(f'{out}/karsilastirma3.png');print('ok')
