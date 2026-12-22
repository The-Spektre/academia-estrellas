import os
D_=os.path.dirname(os.path.abspath(__file__))
exec(open(D_+'/animals.py').read().split("A={}\n")[0])
os.makedirs(D_+'/osvg',exist_ok=True)
SZ={}
def ob(id,w,h,f,k):
    reset();hc[0]=0;b=f();SZ[id]=(w,h)
    open(f'{D_}/osvg/o_{id}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{round(w*k)}" height="{round(h*k)}"><defs>{"".join(defs)}</defs>{b}</svg>')
def shd(x,y,rx,ry=None):return E(x,y,rx,ry or rx*.2,'#140c40',f'opacity=".35" {B(1)}')
def rock():
    lin('g',20,20,90,90,(0,'#b8a4f0'),(.5,'#7c68c4'),(1,'#473690'))
    return shd(50,86,42,7)+part('M12 84 C 6 66 14 44 28 34 C 34 18 58 12 70 24 C 86 30 96 62 88 84 C 70 91 30 91 12 84 Z','url(#g)',P('M52 20 L 58 44 L 44 62 L 54 92 L 100 92 L 96 24 Z','#3a2a80','opacity=".4"')+P('M20 46 L 40 42 L 44 62 L 24 74 L 8 66 Z','#d8c8ff','opacity=".35"')+P('M4 44 C 20 44 24 36 34 42 C 42 48 46 36 56 40 C 66 46 72 38 84 48 L 90 10 L 10 6 Z','#fff')+R([(20,42),(38,44),(56,42),(82,48)],[4,6,6,4],'#a8c0f0',f'opacity=".8" {B(1)}'),'#2e1f66',3.4)
def snow():
    lin('g',0,30,0,90,(0,'#ffffff'),(1,'#a8c4f0'))
    return shd(50,86,44,7)+part('M6 80 C 2 64 18 56 26 58 C 28 40 52 36 60 48 C 74 42 86 54 82 64 C 96 64 98 78 92 84 C 70 92 28 92 6 80 Z','url(#g)',R([(20,84),(50,88),(88,80)],[9,12,10],'#7c9cdc',f'opacity=".6" {B(3)}')+R([(20,66),(32,52),(48,46)],[3,6,2],'#fff',f'{B(1)}')+S('M40 66 q 8 8 18 2 M64 60 q 6 4 12 1','#8ab0e8',2.6,'opacity=".7"')+P(spark(34,70,6)+spark(70,74,5),'#fff'),'#6a8ccc',3)
def star_():
    rad('g',44,36,60,(0,'#fff8c8'),(.45,'#ffd84a'),(1,'#f09a1c'));d=star(50,54,44,.54)
    return part(d,'url(#g)',P(star(47,49,24,.56),'#fff6c0','opacity=".65"')+R([(84,40),(74,80),(40,92)],[10,16,12],'#d8741c',f'opacity=".55" {B(3)}')+R([(26,40),(40,34),(46,18)],[2,5,2],'#fff',f'opacity=".9" {B(1)}'),'#a85a10',3.4)
def storm():
    cs=[(70,140,46),(118,96,54),(186,88,58),(246,132,48),(120,160,50),(190,158,54)];ln='#262048'
    rad('g',130,70,190,(0,'#b0a8d8'),(.5,'#6e68a0'),(1,'#3a3468'))
    o=''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#g)" stroke="{ln}" stroke-width="9"/>' for x,y,r in cs)+''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#g)"/>' for x,y,r in cs)
    o+=''.join(S(f'M{x-r*.7:.0f} {y-r*.5:.0f} A{r*.86:.0f} {r*.86:.0f} 0 0 1 {x+r*.4:.0f} {y-r*.76:.0f}','#e0dcff',r*.14,f'opacity=".6" {B(3)}') for x,y,r in cs)+R([(50,176),(150,204),(260,166)],[16,24,16],'#1e1844',f'opacity=".45" {B(6)}')
    for s in(-1,1):o+=E(160+s*30,132,14,17,'#fff')+E(160+s*28,135,9,11,'#1c1638')+E(160+s*28+3,130,3.4,4,'#fff')+P(f'M{160+s*8} 122 L {160+s*52} 104 L {160+s*54} 114 L {160+s*10} 132 Z','#1c1638')
    return o+S('M146 172 C 152 162 168 162 174 172','#1c1638',6)
def ring():
    lin('g',0,0,100,0,(0,'#b8701c'),(.3,'#ffe27a'),(.5,'#fff8d0'),(.7,'#ffd04a'),(1,'#b8701c'))
    e=lambda w,c,x='':f'<ellipse cx="50" cy="120" rx="38" ry="106" fill="none" stroke="{c}" stroke-width="{w}" {x}/>'
    return e(24,'#ffe27a',f'opacity=".5" {B(6)}')+e(16,'#8a4a10')+e(11,'url(#g)')+S('M18 76 C 20 50 28 30 40 22','#fff',3.4,'opacity=".9"')+''.join(P(star(x,y,11),'#fff4b0','stroke="#a85a10" stroke-width="2"') for x,y in((50,14),(50,226),(12,120),(88,120)))
def cry(i):
    c=[('#f0e4ff','#b48cf4','#6a3cc8','#3a1f7a'),('#e4f8ff','#8fd3ff','#3a80d8','#1c3f8c'),('#ffe8f4','#ff9ccf','#cc4c92','#7a205a'),('#e4fff2','#7fe8b8','#269c78','#0f5540')][i]
    lin('g',0,0,100,0,(0,c[0]),(.45,c[1]),(1,c[2]))
    return E(50,160,40,8,'#140c40',f'opacity=".35" {B(3)}')+part('M50 6 C 54 6 84 48 87 56 C 86 80 76 134 70 150 C 60 157 40 157 30 150 C 24 134 14 80 13 56 C 16 48 46 6 50 6 Z','url(#g)',P('M50 4 L 66 58 L 56 160 L 100 160 L 92 50 Z',c[2],'opacity=".6"')+P('M50 4 L 10 56 L 34 66 L 66 58 Z','#fff','opacity=".55"')+P('M10 56 L 34 66 L 40 158 L 26 158 Z','#fff','opacity=".28"')+R([(22,66),(28,100),(33,134)],[2,7,2],'#fff','opacity=".9"')+R([(20,140),(50,150),(80,140)],[14,18,14],c[3],f'opacity=".5" {B(3)}')+S('M34 66 L 40 156 M66 58 L 58 156 M12 56 L 34 66 L 66 58 L 88 55 M34 66 L 50 6 L 66 58','#fff',1.6,'opacity=".6"'),c[3],3.6)
def mirror():
    lin('g',0,40,0,60,(0,'#ffffff'),(.5,'#a8e4ff'),(1,'#5a9ae0'))
    return shd(50,62,40,5)+part('M8 50 C 8 38 14 38 20 39 H 80 C 86 38 92 38 92 50 C 92 62 86 62 80 61 H 20 C 14 62 8 62 8 50 Z','url(#gld)',R([(12,44),(50,42),(88,44)],[2,3,2],'#fff','opacity=".8"'),'#8a4c1c',2.8)+part('M18 44 H 82 V 56 H 18 Z','url(#g)',P('M28 40 L 40 40 L 32 60 L 20 60 Z M46 40 L 51 40 L 43 60 L 38 60 Z','#fff','opacity=".85"'),'#2c5fa8',2)+f'<circle cx="50" cy="50" r="8" fill="#b48cf4" stroke="#3a1f7a" stroke-width="2.600"/>'+E(47.5,47,2.6,2.2,'#fff')
def sun():
    rad('g',44,42,34,(0,'#fffbe0'),(.6,'#ffdc5a'),(1,'#f8a82a'));o=E(50,50,46,46,'#ffe27a',f'opacity=".45" {B(3)}')
    for a in range(8):o+=T(50,50,1,a*45)+P('M-7 -28 C -4 -36 -2 -42 0 -46 C 2 -42 4 -36 7 -28 Z','#ffc83a','stroke="#c0741c" stroke-width="2.4" stroke-linejoin="round"')+'</g>'
    return o+'<circle cx="50" cy="50" r="25" fill="url(#g)" stroke="#c0741c" stroke-width="3"/>'+E(42,48,3,4,'#6a3a10')+E(58,48,3,4,'#6a3a10')+S('M43 57 C 46 62 54 62 57 57','#6a3a10',2.6)+E(36,55,4,2.6,'#ff8a5a','opacity=".7"')+E(64,55,4,2.6,'#ff8a5a','opacity=".7"')
def petals():
    lin('g',0,-46,0,0,(0,'#ffe4f6'),(.5,'#e8a0f0'),(1,'#a05ad8'));o=''
    for a in range(6):o+=T(50,50,1,a*60)+part('M0 -2 C -18 -14 -15 -40 0 -46 C 15 -40 18 -14 0 -2 Z','url(#g)',P('M0 -46 L -4 -20 L 0 0 L 20 0 L 20 -46 Z','#7a3cc8','opacity=".3"')+R([(-6,-16),(-6,-34)],[2,4],'#fff','opacity=".8"'),'#5a2a9a',2.8)+'</g>'
    return o
def pcent():rad('g',46,46,18,(0,'#fffbe0'),(1,'#ffc83a'));return '<circle cx="50" cy="50" r="12" fill="url(#g)" stroke="#a8641c" stroke-width="2.800"/>'+E(46,46,4,3,'#fff')
def rockc():
    o=shd(50,90,38,6)
    for x,w,h,a,l,m,d in((32,22,34,-24,'#f0ecff','#b0acd0','#6a6694'),(70,22,30,22,'#f0ecff','#b0acd0','#6a6694'),(50,30,52,-3,'#ffffff','#c0bce0','#726e9e')):
        cid[0]+=1;k=f'r{cid[0]}';q=w/2;lin(k,-q,0,q,0,(0,l),(.45,m),(1,d));o+=T(x,90,1,a)+part(f'M{-q*.8} 0 L {-q} {-h} L {-q*.1} {-h-w*.7} L {q} {-h*.94} L {q*.8} 0 Z',f'url(#{k})',P(f'M{q*.15} 0 L {q*.2} {-h} L {-q*.1} {-h-w*.7} L {q*1.2} {-h} L {q} 0 Z',d,'opacity=".55"')+R([(-q*.6,-h*.15),(-q*.7,-h*.85)],[2,3],'#fff','opacity=".9"'),'#3c386a',2.8)+'</g>'
    return o
def bottle():
    d='M22 6 H 38 V 25 C 52 31 56 44 56 58 C 56 76 44 87 30 87 C 16 87 4 76 4 58 C 4 44 8 31 22 25 Z'
    return part(d,'none',R([(54,40),(52,74),(28,88)],[8,14,10],'#2a1a78',f'opacity=".45" {B(3)}')+R([(11,48),(9,60),(16,74)],[2,5,2],'#fff','opacity=".9"')+E(40,64,3,3,'#fff','opacity=".7"')+E(34,72,2,2,'#fff','opacity=".7"')+E(44,54,1.8,1.8,'#fff','opacity=".7"'),'#2a1f6a',3)+part('M17 2 H 43 V 12 H 17 Z','#c08a58',R([(20,4),(40,4)],[3,3],'#f0c898'),'#5a3018',2.6)+S('M21 22 H 39','#ffd36b',3.4)
def caul():
    rad('g',110,130,170,(0,'#9a88e8'),(.45,'#5a48b0'),(1,'#251a5c'))
    return E(150,246,112,12,'#0a0630',f'opacity=".45" {B(3)}')+S('M70 226 L 58 250 M230 226 L 242 250','#1a1248',18)+S('M70 226 L 59 248 M230 226 L 241 248','#4a3a98',9)+part('M26 100 C 14 196 70 241 150 241 C 230 241 286 196 274 100 Z','url(#g)',R([(276,120),(260,200),(170,250)],[30,50,30],'#120a3a',f'opacity=".6" {B(12)}')+R([(44,130),(52,176),(86,214)],[5,14,5],'#e0d4ff',f'opacity=".7" {B(3)}')+R([(22,122),(150,156),(278,122)],[14,16,14],'#120a3a',f'opacity=".4" {B(6)}')+P(star(150,196,24),'url(#gld)','stroke="#8a4c1c" stroke-width="2.6"')+P(star(96,184,12)+star(204,184,12),'url(#gld)','stroke="#8a4c1c" stroke-width="2"'),'#140c3a',5)+f'<ellipse cx="150" cy="100" rx="130" ry="33" fill="#7a68cc" stroke="#140c3a" stroke-width="5"/><ellipse cx="150" cy="102" rx="113" ry="25" fill="#1c1248"/>'+S('M30 92 C 60 68 130 66 170 68','#e0d4ff',5,f'opacity=".8" {B(1)}')
def lamp():
    return S('M22 10 C 22 -2 38 -2 38 10','#8a4c1c',4)+part('M19 8 H 41 L 47 20 H 13 Z','url(#gld)',R([(20,11),(38,11)],[3,3],'#fff','opacity=".7"'),'#5a3010',2.8)+part('M13 20 H 47 L 51 62 H 9 Z','none',R([(18,26),(15,58)],[4,5],'#fff','opacity=".85"')+R([(46,24),(50,60)],[8,8],'#1a1050',f'opacity=".35" {B(1)}'),'#2a1f6a',3)+part('M8 60 H 52 L 48 74 H 12 Z','url(#gld)',R([(12,63),(46,63)],[3,3],'#fff','opacity=".7"'),'#5a3010',2.8)
def planet(k):
    c={'Mercurio':('#f0e8e4','#b0a4a0','#5a5058'),'Venus':('#fff0c0','#f0b860','#a86024'),'Tierra':('#a8e0ff','#3f8ae8','#163a8c'),'Marte':('#ffb088','#e0603a','#8a2820'),'Júpiter':('#fff0d8','#e8b888','#8a5434'),'Saturno':('#fff6d0','#f0d080','#a87830'),'Urano':('#e8ffff','#8ce0e8','#3a8ca8'),'Neptuno':('#b0ccff','#4a6ae8','#1c2a90')}[k]
    rad('g',78,72,92,(0,c[0]),(.45,c[1]),(1,c[2]));i=''
    if k=='Júpiter' or k=='Saturno':
        q='#a86038' if k=='Júpiter' else '#d09a4c'
        for y,w in((60,9),(84,14),(116,10),(140,7)):i+=R([(20,y-3),(70,y+4),(130,y-2),(180,y+3)],[w,w*1.3,w*.8,w],q,f'opacity=".55" {B(1)}')
        i+=R([(20,72),(100,76),(180,72)],[5,7,5],'#fff','opacity=".4"')
        if k=='Júpiter':i+=E(126,118,17,11,'#d0483a','stroke="#ffe0c0" stroke-width="3"')
    if k=='Tierra':i+=P('M46 64 C 60 44 92 48 98 64 C 104 82 86 84 82 98 C 78 118 60 112 54 96 C 48 86 38 78 46 64 Z M116 84 C 134 74 160 84 158 106 C 154 130 132 146 120 132 C 110 118 104 94 116 84 Z M72 132 C 84 126 98 134 94 146 C 86 156 70 148 72 132 Z','#5cc86a','stroke="#2a8a48" stroke-width="2"')+R([(34,92),(80,78),(130,72)],[2,8,2],'#fff','opacity=".8"')+R([(80,138),(120,128),(164,130)],[2,8,2],'#fff','opacity=".8"')
    if k in('Mercurio','Marte'):i+=''.join(E(x,y,r,r*.85,c[2],'opacity=".45"')+S(f'M{x-r*.8} {y+r*.4} A{r} {r*.85} 0 0 0 {x+r*.9} {y+r*.2}','#fff',2,'opacity=".5"') for x,y,r in((70,72,12),(120,64,8),(112,112,15),(66,122,9),(146,96,7)))
    if k=='Marte':i+=E(100,40,24,8,'#fff','opacity=".85"')
    if k in('Venus','Urano','Neptuno'):i+=''.join(R([(34,y),(90,y-7),(166,y+3)],[2,8,2],'#fff',f'opacity=".35" {B(1)}') for y in(66,92,122,146))
    b=f'<circle cx="100" cy="100" r="62" fill="url(#g)"/>';cid[0]+=1;kk=f'c{cid[0]}';defs.append(f'<clipPath id="{kk}"><circle cx="100" cy="100" r="62"/></clipPath>')
    b+=f'<g clip-path="url(#{kk})">{i}'+R([(166,70),(150,140),(80,168)],[20,40,20],'#120a40',f'opacity=".5" {B(6)}')+R([(50,84),(64,60),(88,48)],[3,9,3],'#fff',f'opacity=".8" {B(3)}')+f'</g><circle cx="100" cy="100" r="62" fill="none" stroke="#1a1440" stroke-width="3.500"/>'
    if k=='Saturno':
        a=lambda f,w,c_:S(f'M8 100 A 92 22 0 0 {f} 192 100',c_,w)
        b='<g transform="rotate(-16 100 100)">'+a(1,15,'#5a3c14')+a(1,10,'#f0d8a0')+'</g>'+b+'<g transform="rotate(-16 100 100)">'+a(0,15,'#5a3c14')+a(0,10,'#ffe8b8')+a(0,2.4,'#c89a50')+'</g>'
    return b
def floe():
    lin('g',0,16,0,64,(0,'#ffffff'),(1,'#d0e8ff'));lin('g2',0,44,0,82,(0,'#a8d8fc'),(1,'#4a90dc'))
    return E(80,76,76,11,'#0c2a6a',f'opacity=".5" {B(3)}')+part('M8 42 L 14 62 L 38 76 L 76 82 L 122 76 L 146 62 L 152 42 Z','url(#g2)',P('M38 50 L 44 80 L 80 84 L 78 50 Z','#fff','opacity=".3"')+P('M122 50 L 118 80 L 150 66 L 152 44 Z','#1c5cb0','opacity=".35"'),'#2c64b0',3)+part('M8 40 L 26 22 L 62 14 L 108 15 L 140 24 L 152 41 L 138 56 L 92 64 L 46 62 L 18 54 Z','url(#g)',R([(20,36),(48,22),(100,19)],[3,6,3],'#fff')+R([(24,55),(80,63),(146,46)],[8,10,8],'#8cc4f4',f'opacity=".6" {B(3)}'),'#4a8cd0',3)
def ice():
    d='M42 10 C 100 4 200 4 258 10 C 280 12 290 24 291 44 C 296 100 296 150 291 206 C 290 228 280 238 258 240 C 200 246 100 246 42 240 C 20 238 10 228 9 206 C 4 150 4 100 9 44 C 10 24 20 12 42 10 Z'
    return part(d,'rgba(176,226,255,.42)',R([(4,20),(4,230)],[40,40],'#e8f8ff',f'opacity=".8" {B(12)}')+R([(4,8),(296,8)],[34,34],'#fff',f'opacity=".8" {B(12)}')+R([(296,60),(290,240),(60,246)],[36,60,36],'#3a8cdc',f'opacity=".6" {B(12)}')+P('M40 -10 L 96 -10 L 30 130 L -10 130 Z M116 -10 L 134 -10 L 50 180 L 32 180 Z','#fff','opacity=".32"')+P(spark(254,40,18)+spark(228,66,9)+spark(40,206,12),'#fff'),'#ffffff',5)+S(d,'#4a9ae0',2,'opacity=".6"')
def pearl():
    rad('g',16,14,24,(0,'#ffffff'),(.5,'#fdeefc'),(.8,'#d8c4f0'),(1,'#a890d0'));return '<circle cx="20" cy="20" r="15.500" fill="url(#g)" stroke="#8a74b8" stroke-width="1.600"/>'+E(14.5,13,4.6,3.6,'#fff')+S('M10 27 C 15 32 26 32 30 25','#ffd0ec',2.4,'opacity=".9"')
def shell():
    lin('g',0,8,0,84,(0,'#ffe0ee'),(.6,'#ff9cc8'),(1,'#d8589a'))
    d='M50 84 C 42 84 36 80 34 76 C 14 72 4 56 6 42 C 10 36 14 34 16 26 C 24 24 26 16 32 12 C 40 14 44 6 50 6 C 56 6 60 14 68 12 C 74 16 76 24 84 26 C 86 34 90 36 94 42 C 96 56 86 72 66 76 C 64 80 58 84 50 84 Z'
    return shd(50,84,30,5)+part(d,'url(#g)',''.join(S(f'M50 82 Q {50+(x-50)*.6} {50+(y-50)*.4} {x} {y}','#c0407c',2.4,'opacity=".6"') for x,y in((12,40),(28,18),(50,8),(72,18),(88,40)))+R([(16,46),(28,28),(44,16)],[2,6,2],'#fff',f'opacity=".8" {B(1)}'),'#8a2458',3.4)+f'<circle cx="50" cy="52" r="17" fill="#fff" opacity=".6" {B(3)}/>'+T(29,31,1.05)+pearl().replace('url(#g)','#fdf0ff')+'</g>'
def swirl():
    o=''
    rad('g',50,46,60,(0,'#c4c0dc'),(.6,'#8a86ac'),(1,'#524e78'))
    p='M60 60 m -6 0 a 6 6 0 1 1 12 0 a 14 14 0 1 1 -28 0 a 22 22 0 1 1 44 0 a 30 30 0 1 1 -60 0 a 38 38 0 1 1 76 0'
    return E(60,60,48,46,'#6a6690',f'opacity=".5" {B(6)}')+S(p,'#3a3660',14)+S(p,'#9a96bc',9)+S(p,'#e4e0f8',2.6,'opacity=".8"')+f'<circle cx="60" cy="60" r="25" fill="url(#g)" stroke="#3a3660" stroke-width="3"/>'+eye(51,57,6,'#1c1838')+eye(69,57,6,'#1c1838')+S('M44 46 L 55 50 M76 46 L 65 50','#1c1838',3.4)+S('M54 73 C 57 69 63 69 66 73','#1c1838',3)
def gem():
    lin('g',10,0,90,100,(0,'#f0fcff'),(.45,'#a0dcff'),(1,'#a07cf0'))
    d='M50 3 C 54 3 90 26 93 30 C 94 40 94 60 93 70 C 90 75 54 97 50 97 C 46 97 10 75 7 70 C 6 60 6 40 7 30 C 10 26 46 3 50 3 Z'
    return part(d,'url(#g)',P('M50 3 L 93 30 L 74 36 L 50 24 L 26 36 L 7 30 Z','#fff','opacity=".6"')+P('M7 30 L 26 36 L 26 66 L 7 70 Z','#fff','opacity=".35"')+P('M93 30 L 74 36 L 74 66 L 93 70 Z','#4a3cc0','opacity=".28"')+P('M7 70 L 26 66 L 50 78 L 74 66 L 93 70 L 50 98 Z','#4a3cc0','opacity=".32"')+P('M50 24 L 74 36 V 66 L 50 78 L 26 66 V 36 Z','#fff','opacity=".5"')+R([(14,34),(30,20),(44,12)],[2,4,2],'#fff'),'#2a1f6a',4)
for n,w,h,f,k in(('rock',100,100,rock,1.6),('snow',100,100,snow,1.6),('star',100,100,star_,1.5),('storm',320,240,storm,1.1),('ring',100,240,ring,1.3),('mirror',100,100,mirror,1.6),('sun',100,100,sun,1.5),('petals',100,100,petals,1.6),('pcent',100,100,pcent,1.2),('rockc',100,100,rockc,1.6),('bottle',60,90,bottle,2.4),('caul',300,260,caul,1.5),('lamp',60,80,lamp,2.4),('floe',160,90,floe,1.8),('ice',300,250,ice,1.4),('pearl',40,40,pearl,2.5),('shell',100,90,shell,1.5),('swirl',120,120,swirl,1.5),('gem',100,100,gem,1.6)):ob(n,w,h,f,k)
for i in range(4):ob(f'cry{i}',100,170,lambda:cry(i),1.6)
for i,n in enumerate(['Mercurio','Venus','Tierra','Marte','Júpiter','Saturno','Urano','Neptuno']):ob(f'pl{i}',200,200,lambda:planet(n),1)
json.dump(SZ,open(D_+'/../src/objs.json','w'))
