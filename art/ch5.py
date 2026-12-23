"""Capítulo 5: Telmo (tortuga telegrafista), Enredo (duende de los líos) y el sótano de las máquinas.
   python3 art/ch5.py; node art/render.js telmo enredo; python3 art/pack.py telmo enredo; node art/bgpack.js cellar; python3 art/bgpack.py cellar"""
import os,sys
D_=os.path.dirname(os.path.abspath(__file__))
exec(open(D_+'/friends.py').read().split('# =================== OLIVIA')[0].replace('os.path.abspath(__file__)','D_+"/x"'))

# =================== TELMO (560x640) ===================
reset();L='#2c4a34'
rad('sk',230,150,360,(0,'#dff2b0'),(.5,'#a9d27c'),(1,'#5f9a5a'));rad('sh',280,300,300,(0,'#d79a5c'),(.55,'#a5663a'),(1,'#5c3222'))
lin('be',0,330,0,600,(0,'#fff2c8'),(1,'#e6c488'));lin('vis',0,40,0,150,(0,'#7fd8f0'),(1,'#2f7fc8'));lin('vst',0,360,0,600,(0,'#6a5ae0'),(1,'#3a2a98'))
LAY=[('sh',shadow(280,612,176))]
# shell seen from the front: a big dome behind the body, with plates
sd='M280 196 C 420 196 512 306 512 430 C 512 520 460 584 280 584 C 100 584 48 520 48 430 C 48 306 140 196 280 196 Z'
i=R([(498,330),(506,460),(430,574)],[50,70,50],'#3a1c18',f'opacity=".6" {B(12)}')+R([(70,410),(110,300),(210,226)],[10,34,10],'#ffd9a0',f'opacity=".8" {B(6)}')
for d in('M118 296 L 170 330 L 164 410 L 58 436','M164 410 L 190 500 L 110 556','M190 500 L 190 590','M442 296 L 390 330 L 396 410 L 502 436','M396 410 L 370 500 L 450 556','M370 500 L 370 590','M170 330 L 220 250 L 340 250 L 390 330','M220 250 L 200 200 M340 250 L 360 200'):i+=S(d,'#5c3222',7,'opacity=".75"')+S(d,'#f0bc80',2.4,'opacity=".5" transform="translate(-3 -4)"')
shell=part(sd,'url(#sh)',i,'#3f2018',3.6)
shell+=S('M60 470 C 78 552 160 592 280 592 C 400 592 482 552 500 470','#3f2018',20)+S('M60 470 C 78 552 160 592 280 592 C 400 592 482 552 500 470','#e8b878',13)
b=shell
# feet
for x in(196,364):b+=part(f'M{x-54} 604 C {x-60} 566 {x-30} 548 {x} 548 C {x+30} 548 {x+60} 566 {x+54} 604 C {x+34} 622 {x-34} 622 {x-54} 604 Z','url(#sk)',R([(x-50,612),(x,620),(x+50,612)],[18,22,18],'#4a7f4c',f'opacity=".7" {B(3)}')+soft(x-10,564,24,8,'#fff',.6,3)+''.join(E(x+k,606,10,8,'#fff6dc',f'stroke="{L}" stroke-width="2"') for k in(-28,0,28)),L,3)
# belly and waistcoat
b+=part('M280 330 C 190 330 150 410 156 490 C 162 560 210 584 280 584 C 350 584 398 560 404 490 C 410 410 370 330 280 330 Z','url(#be)',''.join(S(f'M{190-k*3} {420+k*46} C 230 {434+k*46} 330 {434+k*46} {370+k*3} {420+k*46}','#c89c60',3.4,'opacity=".7"') for k in range(4))+soft(280,346,110,26,'#8a5a3a',.6),'#8a5c3a',2.8)
for s in(-1,1):
    X=lambda a:280+a*s
    b+=part(f'M{X(40)} 336 C {X(92)} 340 {X(134)} 400 {X(132)} 490 C {X(130)} 536 {X(112)} 562 {X(84)} 574 C {X(90)} 520 {X(76)} 440 {X(26)} 384 Z','url(#vst)',R([(X(126),400),(X(130),500),(X(100),570)],[20,28,20],'#1f1660',f'opacity=".6" {B(6)}')+R([(X(46),350),(X(86),440),(X(92),560)],[4,6,4],'#ffcf5c'),'#1f1660',3)
b+=''.join(f'<circle cx="{x}" cy="{y}" r="8" fill="url(#gld)" stroke="#8a4c1c" stroke-width="2.2"/>' for x,y in((206,470),(212,520)))
b+=S('M352 474 C 336 502 318 508 300 500','#8a4c1c',6)+S('M352 474 C 336 502 318 508 300 500','#ffcf5c',3.4)
LAY.append(('body',b))
def arm(s,wave):
    X=lambda a:280+a*s
    d=f'M{X(112)} 380 C {X(160)} 396 {X(186)} 450 {X(176)} 510 C {X(168)} 536 {X(132)} 536 {X(126)} 508 C {X(124)} 474 {X(112)} 440 {X(98)} 420 Z' if not wave else f'M{X(104)} 420 C {X(150)} 418 {X(190)} 376 {X(208)} 318 C {X(218)} 290 {X(188)} 268 {X(166)} 290 C {X(152)} 330 {X(130)} 356 {X(102)} 372 Z'
    q=[(X(170),420),(X(180),500)] if not wave else [(X(120),424),(X(200),350)]
    h=[(X(124),392),(X(156),440)] if not wave else [(X(120),376),(X(172),300)]
    sc=''.join(E(X(a),y,9,7,'#5f9a5a','opacity=".45"') for a,y in(((150,440),(160,470),(144,476)) if not wave else ((160,360),(178,334),(146,380))))
    return part(d,'url(#sk)',R(q,[24,24],'#4a7f4c',f'opacity=".7" {B(6)}')+R(h,[8,12],'#fff',f'opacity=".6" {B(3)}')+sc,L,3.2)
LAY.append(('wingL',arm(-1,0)));LAY.append(('wingR',arm(1,1)))
# neck + head
h=part('M226 372 C 236 330 232 300 226 280 L 334 280 C 328 300 324 330 334 372 C 310 392 250 392 226 372 Z','url(#sk)',soft(280,296,70,22,'#3d6b3e',.8)+S('M234 336 C 262 348 298 348 326 336 M232 358 C 262 370 298 370 328 358','#5f9a5a',3.4,'opacity=".7"'),L,3.2)
h+=part('M218 362 C 250 384 310 384 342 362 L 346 386 C 310 406 250 406 214 386 Z','#ff7f9c',R([(216,384),(344,384)],[14,14],'#a82c5c',f'opacity=".6" {B(3)}'),'#6a1c48',2.8)+part('M280 384 L 238 366 C 226 376 226 402 238 412 Z','#ff7f9c',soft(240,384,10,6,'#fff',.7,3),'#6a1c48',2.8)+part('M280 384 L 322 366 C 334 376 334 402 322 412 Z','#ff7f9c',soft(318,380,10,6,'#fff',.7,3),'#6a1c48',2.8)+f'<circle cx="280" cy="386" r="11" fill="#ff9cb4" stroke="#6a1c48" stroke-width="2.6"/>'
hd='M280 74 C 376 74 424 134 420 206 C 416 276 360 316 280 316 C 200 316 144 276 140 206 C 136 134 184 74 280 74 Z'
h+=part(hd,'url(#sk)',R([(414,150),(420,230),(340,316)],[36,54,40],'#4a7f4c',f'opacity=".7" {B(12)}')+R([(154,190),(186,116),(250,88)],[6,16,6],'#fff',f'opacity=".75" {B(6)}')+soft(176,250,30,17,'#ff8a80',.65,6)+soft(384,250,30,17,'#ff8a80',.65,6)+''.join(E(x,y,r,r*.75,'#6fae62','opacity=".6"') for x,y,r in((160,170,9),(172,150,6),(402,170,9),(390,150,6),(152,196,6),(408,196,6))),L,3.4)
h+=E(268,238,5,3.6,'#3d6b3e')+E(292,238,5,3.6,'#3d6b3e')
h+=part('M222 262 C 254 278 306 278 338 262 C 334 292 308 302 280 302 C 252 302 226 292 222 262 Z','#7a2a3c',E(280,302,24,11,'#ff8f9c'),L,3)+S('M222 262 C 216 260 212 256 210 250 M338 262 C 344 260 348 256 350 250',L,3.2)
LAY.append(('head',h))
LAY.append(('eyes',eye(222,200,33,IR['brown'],'#2a2418',4)+eye(338,200,33,IR['brown'],'#2a2418',-2)))
# round spectacles low on the nose, white brows, telegraphist's eyeshade
f=''
for x in(222,338):f+=f'<circle cx="{x}" cy="204" r="45" fill="#dff4ff" fill-opacity=".1" stroke="#7a3f1c" stroke-width="8"/><circle cx="{x}" cy="204" r="45" fill="none" stroke="#f0b04c" stroke-width="4.6"/>'
f+=S('M266 200 C 272 192 288 192 294 200','#7a3f1c',8)+S('M266 200 C 272 192 288 192 294 200','#f0b04c',4.6)
f+=part(rib([(170,158),(204,138),(250,150)],[6,20,8]),'#ffffff',R([(170,164),(250,158)],[8,8],'#b8c8d8',f'opacity=".8" {B(3)}'),'#5a6a5a',2.4)+part(rib([(310,150),(356,138),(390,158)],[8,20,6]),'#ffffff',R([(310,158),(390,164)],[8,8],'#b8c8d8',f'opacity=".8" {B(3)}'),'#5a6a5a',2.4)
f+=part('M150 122 C 170 66 230 44 280 44 C 330 44 390 66 410 122 C 380 104 330 96 280 96 C 230 96 180 104 150 122 Z','#3f56c8',R([(160,116),(280,88),(400,116)],[16,16,16],'#1c2470',f'opacity=".6" {B(6)}')+R([(180,90),(230,62),(290,54)],[4,10,4],'#c4d0ff',f'opacity=".8" {B(3)}'),'#1c2470',3.2)
f+=part('M138 122 C 190 88 370 88 422 122 C 434 134 432 146 418 146 C 370 118 190 118 142 146 C 128 146 126 134 138 122 Z','url(#vis)',R([(160,116),(280,98),(400,116)],[3,7,3],'#fff',f'opacity=".8" {B(1)}'),'#1c3a70',3.2)
f+=P(star(280,74,17,.5),'url(#gld)','stroke="#8a4c1c" stroke-width="2.4" stroke-linejoin="round"')
LAY.append(('front',f));emit('telmo',(0,0,560,640),LAY,.85)

# =================== ENREDO (520x600) ===================
reset();L='#123f4a'
rad('en',220,170,330,(0,'#b8fbe6'),(.5,'#4fd0bd'),(1,'#1c7f8c'));rad('es',220,360,240,(0,'#ffb870'),(.55,'#f0803c'),(1,'#a83c28'))
LAY=[('sh',shadow(260,576,120))]
CB=[('#ff9ccf','#a83a7a'),('#ffd86b','#b0702a'),('#8fd3ff','#2f6ab8'),('#b48cf0','#5a2fa0'),('#7fe0b0','#2a8a68')]
def cable(p,k,w=17):
    d=smooth(cr(p,12));c,e=CB[k%5];return S(d,'#1c1440',w+5)+S(d,e,w)+S(d,c,w*.62,f'transform="translate(-1.5 -2)"')+S(d,'#fff',w*.14,'opacity=".7" transform="translate(-3 -4)"')
def plug(x,y,a):return G(x,y,1,a)+'<path d="M-6 -30 V-16 M6 -30 V-16" stroke="#1c1440" stroke-width="8" stroke-linecap="round"/><path d="M-6 -30 V-16 M6 -30 V-16" stroke="#e8ecff" stroke-width="4" stroke-linecap="round"/>'+part('M-15 -16 H15 V2 C 15 12 6 16 0 16 C -6 16 -15 12 -15 2 Z','#fff4d8',R([(12,-14),(12,10)],[9,9],'#c89c60',f'opacity=".7" {B(1)}'),'#1c1440',2.8)+'</g>'
# tail: a cable that ends in a plug
LAY.append(('tail',cable([(310,500),(400,520),(450,460),(410,400),(440,340)],3,18)+plug(444,322,14)))
b=''
for x in(212,308):b+=part(f'M{x-38} 566 C {x-46} 536 {x-20} 520 {x+4} 522 C {x+36} 524 {x+48} 546 {x+40} 566 C {x+20} 580 {x-20} 580 {x-38} 566 Z','#6a4ad0',R([(x-34,572),(x+36,572)],[16,16],'#2a1a70',f'opacity=".7" {B(3)}')+soft(x-8,534,18,6,'#fff',.6,3),'#231458',3)
b+=part('M260 330 C 190 334 164 400 170 470 C 176 530 206 548 260 548 C 314 548 344 530 350 470 C 356 400 330 334 260 330 Z','url(#en)',soft(260,350,90,26,'#0f5a68',.8),L,3.2)
b+=part('M174 420 C 220 440 300 440 346 420 C 356 480 348 548 316 552 L 268 540 L 260 516 L 252 540 L 204 552 C 172 548 164 480 174 420 Z','url(#es)',R([(340,430),(344,540)],[26,30],'#8a2a20',f'opacity=".6" {B(6)}')+R([(186,440),(184,520)],[8,10],'#ffe0b8',f'opacity=".7" {B(3)}')+S('M260 440 V516','#8a2a20',3,'opacity=".6"'),'#5a1c18',3.2)
b+=S('M196 426 L 214 352','#5a1c18',15)+S('M196 426 L 214 352','#ff9a50',9)+S('M324 426 L 306 352','#5a1c18',15)+S('M324 426 L 306 352','#ff9a50',9)+''.join(f'<circle cx="{x}" cy="432" r="9" fill="url(#gld)" stroke="#8a4c1c" stroke-width="2.4"/>' for x in(196,324))
b+=part('M228 452 H292 V486 C 292 500 280 506 260 506 C 240 506 228 500 228 486 Z','#ffb870',P(spark(260,476,13),'#fff3cf'),'#5a1c18',2.6)
LAY.append(('body',b))
def earm(s):
    X=lambda a:260+a*s
    # both hands hold a tangle of wire
    return part(f'M{X(74)} 372 C {X(124)} 380 {X(140)} 424 {X(116)} 458 C {X(98)} 480 {X(66)} 478 {X(46)} 462 C {X(40)} 446 {X(54)} 434 {X(72)} 440 C {X(88)} 438 {X(88)} 420 {X(64)} 408 Z','url(#en)',R([(X(128),400),(X(120),450),(X(80),476)],[16,20,14],'#0f5a68',f'opacity=".6" {B(6)}')+R([(X(84),378),(X(114),400)],[4,10],'#fff',f'opacity=".6" {B(3)}'),L,3.2)
tang=cable([(206,452),(230,412),(286,418),(300,460),(254,486),(218,460),(252,430),(310,446)],0,12)+cable([(214,470),(262,452),(306,472),(280,496),(228,484),(236,440),(288,434)],1,11)
LAY.append(('front',tang+earm(-1)+earm(1)))
h=''
for s in(-1,1):
    X=lambda a:260+a*s
    h+=part(f'M{X(116)} 196 C {X(160)} 150 {X(216)} 136 {X(244)} 146 C {X(236)} 196 {X(190)} 246 {X(122)} 256 Z','url(#en)',P(f'M{X(130)} 208 C {X(168)} 174 {X(204)} 162 {X(226)} 162 C {X(212)} 194 {X(176)} 226 {X(132)} 236 Z','#ff9ab0',f'opacity=".8" {B(3)}'),L,3.2)
h+=part('M260 92 C 352 92 396 156 392 220 C 388 296 330 338 260 338 C 190 338 132 296 128 220 C 124 156 168 92 260 92 Z','url(#en)',R([(388,170),(392,250),(316,336)],[40,56,40],'#0f5a68',f'opacity=".65" {B(12)}')+R([(142,210),(166,140),(220,108)],[6,16,6],'#fff',f'opacity=".75" {B(6)}')+soft(168,262,28,16,'#ff7f9c',.65,6)+soft(352,262,28,16,'#ff7f9c',.65,6)+''.join(E(x,y,4,3.4,'#1c7f8c') for x,y in((170,246),(182,254),(338,254),(350,246))),L,3.4)
h+=part('M246 236 C 252 226 270 226 276 236 C 278 250 268 256 261 256 C 252 256 244 250 246 236 Z','#2fa79c',E(256,236,6,3.4,'#fff','opacity=".8"'),L,2.8)
h+=part('M196 270 C 236 290 300 288 336 258 C 334 300 300 318 262 318 C 226 316 202 300 196 270 Z','#7a2348',E(270,318,34,14,'#ff8fa8')+P('M224 270 L 236 294 L 250 276 Z','#fff')+P('M286 276 L 300 292 L 312 266 Z','#fff'),L,3.2)+S('M196 270 C 190 266 187 262 186 256 M336 258 C 341 253 343 249 344 243',L,3.4)
# wild hair of cables
hr=''
for k,p in enumerate(([(180,130),(120,90),(100,30),(150,10),(166,54)],[(340,130),(400,96),(420,40),(376,14),(352,56)],[(210,112),(176,56),(200,-8),(244,6),(232,60)],[(312,112),(346,60),(330,-6),(284,2),(288,56)],[(260,106),(250,50),(272,-30),(306,-40),(300,-8)],[(152,150),(96,140),(70,100),(94,80)],[(368,150),(424,142),(450,106),(428,84)])):hr+=cable(p,k,20)
hr+=cable([(142,150),(190,104),(250,122),(312,100),(378,148)],2,22)+cable([(156,166),(206,128),(262,142),(326,120),(366,164)],3,18)
hr+=plug(300,-10,160)
LAY.append(('head',h+hr))
LAY.append(('eyes',eye(206,206,36,('#fff08a','#e0a81e','#7a4a08','#fffbd0'),'#123038',6)+eye(316,206,36,('#fff08a','#e0a81e','#7a4a08','#fffbd0'),'#123038',2)+S('M164 170 C 188 156 222 160 244 182',L,9)+S('M276 182 C 298 158 332 150 358 164',L,9)))
emit('enredo',(0,0,520,600),LAY,.85)

# =================== THE CELLAR OF MACHINES ===================
exec(open(D_+'/scenes.py').read().split("if __name__=='__main__':")[0].replace("D_=os.path.dirname(os.path.abspath(__file__))",""))
BR=((0,'#fff0b0'),(.4,'#f0b04c'),(1,'#96501e'))
def tube(p,w):  # brass pipe with light along it
    d=smooth(cr(p,12));return S(d,'#3a1c30',w+7)+S(d,'#9a5a28',w)+S(d,'#e8a848',w*.7,f'transform="translate(-{w*.08:.1f} -{w*.08:.1f})"')+S(d,'#fff0b8',w*.16,f'opacity=".9" transform="translate(-{w*.22:.1f} -{w*.22:.1f})"')
def collar(x,y,w,a=0):return T(x,y,1,a)+part(f'M{-w*.72} -11 H{w*.72} V11 H{-w*.72} Z','url(#brs)',P(f'M{-w*.72} 4 H{w*.72} V11 H{-w*.72} Z','#7a3c18','opacity=".5"'),'#3a1c30',3)+'</g>'
def lamp5(x,y,k):
    rad(f'lg{int(x)}',x,y,190*k,(0,'#ffe9a8',.75),(.4,'#ffc060',.28),(1,'#ff9a40',0))
    return f'<circle cx="{x}" cy="{y}" r="{190*k}" fill="url(#lg{int(x)})"/>'+S(f'M{x} {y-400} V{y-44*k}','#2a1848',5)+T(x,y,k)+part('M-44 -20 C -34 -52 34 -52 44 -20 Z','#5a3cb0',R([(-34,-24),(0,-42)],[4,8],'#d0b8ff',f'opacity=".8" {B(1)}'),'#231458',3)+E(0,-8,20,22,'#fff3c0','stroke="#a8641c" stroke-width="3"')+E(-6,-14,6,8,'#fff')+'</g>'
def shelf(x,y,w,seed):
    r=rn.Random(seed);o='';u=x+12
    while u<x+w-34:
        k=r.random();c=r.choice([('#e0607e','#8a2a4c'),('#6a8af0','#2c3a98'),('#7fd6ae','#2a7a68'),('#ffc860','#a8641c'),('#b48cf0','#5a2fa0')])
        if k<.62:
            bw=r.randint(15,24);bh=r.randint(56,84);o+=part(f'M{u} {y-bh} H{u+bw} V{y} H{u} Z',c[0],P(f'M{u+bw*.65} {y-bh} H{u+bw} V{y} H{u+bw*.65} Z',c[1],'opacity=".5"')+S(f'M{u} {y-bh+12} h{bw} M{u} {y-14} h{bw}','#ffe9a8',2.6,'opacity=".8"'),'#241448',2.2);u+=bw+1
        elif k<.82:
            o+=part(f'M{u+4} {y} V{y-44} C {u+4} {y-60} {u+46} {y-60} {u+46} {y-44} V{y} Z','#a5663a',P(f'M{u+4} {y-40} H{u+46} V{y-34} H{u+4} Z','#5c3222')+E(u+25,y-20,11,11,'#fff0d0','stroke="#5c3222" stroke-width="2.4"')+S(f'M{u+25} {y-20} l 0 -8 M{u+25} {y-20} l 5 3','#5c3222',2),'#241448',2.4);u+=54
        else:
            o+=E(u+24,y-22,22,22,c[0],'stroke="#241448" stroke-width="2.6"')+E(u+24,y-22,14,14,'#f7e4c4','stroke="#241448" stroke-width="2"')+E(u+24,y-22,5,5,'#5c3222');u+=52
    return P(f'M{x} {y} H{x+w} V{y+14} H{x} Z','#8a5236','stroke="#241448" stroke-width="3"')+P(f'M{x} {y} H{x+w} V{y+4} H{x} Z','#d79a5c')+o
def cellar(o):
    W,H,s=OR[o];p=o=='P';rn.seed(51);reset();defs.append('<linearGradient id="brs" x1="0" y1="0" x2="1" y2="0">'+''.join(f'<stop offset="{a}" stop-color="{c}"/>' for a,c in BR)+'</linearGradient>')
    fy=H*.72
    lin('wl',0,0,0,fy,(0,'#251a5c'),(.6,'#4a36a0'),(1,'#6a4cba'));a=P(f'M0 0H{W}V{H}H0Z','url(#wl)')
    # stone blocks
    bh=62;row=0;y=0
    while y<fy:
        x=-60-(row%2)*66
        while x<W+60:
            w=rn.randint(110,160);c=rn.choice(['#5a44b4','#6450c0','#4e3aa4','#6c58c8']);a+=f'<rect x="{x+3}" y="{y+3}" width="{w-6}" height="{bh-6}" rx="12" fill="{c}" opacity=".5"/>'+S(f'M{x+14} {y+9} h{w-40}','#b8a4f4',3,'opacity=".28"');x+=w
        y+=bh;row+=1
    # round window with the night sky
    wx,wy,wr=(W*.5,H*.2,130) if p else (W*.5,H*.24,118)
    rad('nw',wx,wy,wr,(0,'#5a7ae8'),(1,'#1c2470'));a+=f'<circle cx="{wx}" cy="{wy}" r="{wr*1.9}" fill="#8fb0ff" opacity=".28" {B(24)}/>'
    a+=part(f'M{wx-wr} {wy} a{wr} {wr} 0 1 0 {wr*2} 0 a{wr} {wr} 0 1 0 {-wr*2} 0 Z','url(#nw)',''.join(P(spark(wx+u*wr,wy+v*wr,q),'#fff3cf') for u,v,q in((-.5,-.3,11),(.4,-.5,14),(.1,.1,9),(-.2,.55,12),(.6,.25,10)))+f'<circle cx="{wx+wr*.05:.0f}" cy="{wy-wr*.25:.0f}" r="3" fill="#fff"/>')+f'<circle cx="{wx}" cy="{wy}" r="{wr}" fill="none" stroke="#231458" stroke-width="26"/><circle cx="{wx}" cy="{wy}" r="{wr}" fill="none" stroke="#b79af0" stroke-width="17"/>'+S(f'M{wx-wr} {wy} h{wr*2} M{wx} {wy-wr} v{wr*2}','#231458',12)+S(f'M{wx-wr} {wy} h{wr*2} M{wx} {wy-wr} v{wr*2}','#9a7ce0',7)
    # shelves
    sh=((.03,.4,.27,1),(.03,.53,.27,2),(.7,.4,.27,3),(.7,.53,.27,4)) if not p else ((.02,.36,.3,1),(.02,.45,.3,2),(.68,.36,.3,3),(.68,.45,.3,4),(.02,.54,.3,5),(.68,.54,.3,6))
    for x,y,w,q in sh:a+=f'<rect x="{W*x}" y="{H*y+14}" width="{W*w}" height="26" fill="#1c1048" opacity=".4" {B(6)}/>'+shelf(W*x,H*y,W*w,q)
    # brass tubes along the wall, the pneumatic post
    tw=30
    if p:T_=[[(-40,330),(150,330),(300,420),(300,620),(180,720),(-40,720)],[(W+40,250),(900,250),(800,340),(800,560),(900,660),(W+40,660)]]
    else:T_=[[(-40,130),(300,130),(470,200),(480,330),(560,420),(560,680)],[(W+40,90),(1320,90),(1140,170),(1120,320),(1040,420),(1040,680)]]
    for t in T_:a+=f'<g opacity=".35" transform="translate(12 16)">{S(smooth(cr(t,12)),"#140a3a",tw+6,B(6))}</g>'+tube(t,tw)
    for x,y,g in(((300,520,0),(800,450,0)) if p else ((560,560,0),(1040,560,0),(160,130,90),(1440,90,90))):a+=collar(x,y,tw*1.25,g)
    a+=''.join(lamp5(*q) for q in(((250,190,1.1),(830,130,1.1)) if p else ((330,250,1),(1270,240,1))))
    # wooden floor
    lin('fl',0,fy,0,H,(0,'#a5663a'),(.35,'#8a5236'),(1,'#4a2838'));f=''
    for k in range(-9,10):f+=S(f'M{W/2+k*W*.07:.0f} {fy} L {W/2+k*W*.2:.0f} {H+20}','#5c3222',4,'opacity=".7"')
    for k in range(26):
        t=rn.random();x=rn.random()*W;f+=S(f'M{x:.0f} {fy+20+t*(H-fy):.0f} h{30+60*t:.0f}','#d79a5c',3,'opacity=".3"')
    f+=soft(W/2,fy+(H-fy)*.42,W*.36,(H-fy)*.2,'#ffd890',.35,24)+f'<rect x="-20" y="{fy-6}" width="{W+40}" height="34" fill="#1c1048" opacity=".6" {B(12)}/>'
    a+=part(f'M-20 {fy} H{W+20} V{H+20} H-20 Z','url(#fl)',f)+P(f'M-20 {fy-20} H{W+20} V{fy+4} H-20 Z','#6a3f2c','stroke="#241448" stroke-width="3"')+S(f'M-20 {fy-15} H{W+20}','#c08850',4)
    # round rug
    ry=fy+(H-fy)*.42;rw=W*(.44 if p else .3);a+=E(W/2,ry+6,rw,(H-fy)*.2,'#241448','opacity=".5"')+E(W/2,ry,rw,(H-fy)*.2,'#6a4ad0','stroke="#2a1a70" stroke-width="4"')+E(W/2,ry,rw*.86,(H-fy)*.165,'none','stroke="#ffcf5c" stroke-width="6"')+E(W/2,ry,rw*.6,(H-fy)*.115,'#8a6ae8')+E(W/2,ry,rw*.5,(H-fy)*.095,'none','stroke="#bfeaff" stroke-width="4"')
    out(f'cellar{o}_a',W,H,a,s);reset();rn.seed(52)
    defs.append('<linearGradient id="brs" x1="0" y1="0" x2="1" y2="0">'+''.join(f'<stop offset="{a}" stop-color="{c}"/>' for a,c in BR)+'</linearGradient>')
    # foreground: crates, cable reel, an old telegraph key
    def crate(x,y,w,h):return part(f'M{x} {y-h} H{x+w} V{y} H{x} Z','#b87840',''.join(P(f'M{x} {y-h+q*h/4+h/4-5} h{w} v5 h{-w} Z','#5c3222') for q in range(3))+P(f'M{x+w*.72} {y-h} H{x+w} V{y} H{x+w*.72} Z','#5c3222',f'opacity=".45" {B(6)}')+S(f'M{x+10} {y-h+9} H{x+w-14}','#ffd9a0',4,'opacity=".7"')+S(f'M{x+9} {y-h+10} V{y-8} M{x+w-9} {y-h+10} V{y-8}','#8a5236',14),'#2a1430',4)
    def reel(x,y,k):return T(x,y,k)+E(0,8,96,20,'#140a3a',f'opacity=".5" {B(6)}')+part('M-66 -110 H66 V0 H-66 Z','#8fd3ff',''.join(S(f'M-70 {-104+q*13} C -30 {-96+q*13} 30 {-96+q*13} 70 {-104+q*13}','#2f6ab8',4) for q in range(9))+R([(56,-110),(56,0)],[40,40],'#1c3a80',f'opacity=".5" {B(6)}'),'#231458',3)+part('M-92 -8 C -92 -22 92 -22 92 -8 V6 C 92 22 -92 22 -92 6 Z','#b87840',R([(-80,14),(80,14)],[12,12],'#5c3222',f'opacity=".7" {B(3)}'),'#2a1430',3.4)+part('M-92 -118 C -92 -138 92 -138 92 -118 C 92 -98 -92 -98 -92 -118 Z','#d79a5c',E(0,-118,20,5,'#5c3222'),'#2a1430',3.4)+'</g>'
    k=1.35 if p else 1;b=crate(-50*k,H*.93,190*k,130*k)+crate(-20,H*.93-130*k,120*k,84*k)+crate(W-170*k,H*.94,210*k,120*k)+reel(W-70*k,H*.94-120*k,.8*k)+reel(190*k,H*.965,.8*k)
    out(f'cellar{o}_b',W,H,b,s)
for o in'LP':cellar(o)
