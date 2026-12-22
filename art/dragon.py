import os
exec(open(os.path.dirname(os.path.abspath(__file__))+'/lib.py').read())
WING={0:('#d6f3ff','#8fd0fa','#5a9fe8','#4a86d8','#3f6fc8'),1:('#fbe6ff','#e2a8f4','#b468dc','#9a4cc8','#8438b4')}
LAY=[]
b=[]
def fl(n):
    LAY.append((n,''.join(b)));b.clear()
def draw(VAR,EVO):
    global L
    reset();LAY.clear();random.seed(3)
    L='#3a1f78'
    rad('hd',290,170,300,(0,'#e3cbff'),(.45,'#c39bf6'),(1,'#9465dc'))
    rad('bd',300,430,240,(0,'#d3b2fd'),(.5,'#b487f0'),(1,'#8250cc'))
    W0,W1,W2,W3,W4=WING[VAR]
    lin('wing',0,170,0,470,(0,W0),(.5,W1),(1,W2))
    lin('fin',0,30,0,300,(0,W0),(.5,W1),(1,W2))
    lin('finT',0,360,0,460,(0,W0),(.4,W1),(1,W2))
    lin('bel',0,390,0,640,(0,'#eefaff'),(1,'#a3dbf8'))
    lin('horn',0,20,0,120,(0,'#fff6ea'),(1,'#ffb9cf'))
    rad('iris',0,18,40,(0,'#b98cff'),(.5,'#6b3fd0'),(1,'#2a1270'))
    b.append(f'<ellipse cx="350" cy="668" rx="190" ry="20" fill="#150b3a" opacity=".4" {B(6)}/>');fl('sh')
    # tail
    t=[(430,590),(530,632),(612,604),(640,520),(622,440)];w=[110,76,52,34,16]
    if EVO:
        b.append(part('M626 456 C 590 452 548 424 540 366 C 572 384 594 372 612 340 C 624 368 640 372 668 344 C 680 384 690 372 706 366 C 704 424 672 456 630 458 Z','url(#finT)',''.join(R([(626,456),((626+x)/2,(456+y)/2-6),(x,y)],[8,7,2],W3,'opacity=".55"') for x,y in((548,376),(612,350),(666,356),(700,376))),L,3))
    else:
        b.append(part('M622 452 C 590 440 584 404 606 366 C 616 396 632 386 652 362 C 668 404 658 440 628 454 Z','url(#finT)',R([(604,380),(612,420),(624,450)],[3,6,4],'#fff','opacity=".5"'),L,3))
    b.append(part(rib(t,w),'url(#bd)',R([(430,630),(536,662),(640,622),(664,520),(634,440)],[40,36,28,20,8],'#5f33ab',f'opacity=".6" {B(6)}')+R([(450,560),(530,604),(594,586),(622,520),(616,450)],[8,10,8,6,3],'#efdcff',f'opacity=".7" {B(3)}'),L,3.2))
    fl('tail')
    # wings
    def wing(s,cx):
        X=lambda a:cx+a*s
        d=f'M{X(0)} 440 C {X(30)} 350 {X(80)} 250 {X(176)} 214 C {X(196)} 210 {X(206)} 222 {X(202)} 240 C {X(190)} 268 {X(196)} 296 {X(214)} 322 C {X(182)} 322 {X(166)} 344 {X(168)} 382 C {X(140)} 376 {X(118)} 396 {X(112)} 430 C {X(80)} 424 {X(40)} 444 {X(10)} 480 Z'
        i=''
        for e in((214,322),(168,382)):i+=R([(X(10),450),(X(e[0]*.5+10),(450+e[1])/2-30),(X(e[0]),e[1])],[12,9,3],W3,f'opacity=".75" {B(1)}')
        i+=R([(X(20),470),(X(90),420),(X(120),430)],[60,50,20],W4,f'opacity=".5" {B(12)}')+R([(X(60),350),(X(120),280),(X(180),240)],[10,30,20],'#fff',f'opacity=".6" {B(6)}')
        bone=rib([(X(0),446),(X(38),346),(X(100),262),(X(190),220)],[26,24,16,3])
        return part(d,'url(#wing)',i,L,3)+part(bone,'url(#bd)',R([(X(4),420),(X(44),330),(X(180),218)],[3,6,3],'#f0dfff','opacity=".7"'),L,2.8)
    b.append(wing(-1,250));fl('wingL');b.append(wing(1,410));fl('wingR')
    if EVO:
        for s_,cx in((-1,206),(1,470)):
            X=lambda a:cx+a*s_
            b.append(part(f'M{X(-10)} 500 C {X(30)} 492 {X(62)} 512 {X(78)} 546 C {X(58)} 542 {X(52)} 554 {X(56)} 574 C {X(36)} 562 {X(22)} 572 {X(18)} 592 C {X(6)} 580 {X(-4)} 566 {X(-14)} 560 Z','url(#finB)',R([(X(-4),524),(X(36),526),(X(70),544)],[6,6,2],W3,'opacity=".6"')+R([(X(-4),540),(X(26),550),(X(52),570)],[6,6,2],W3,'opacity=".6"'),L,3))
    lin('finB',0,490,0,600,(0,W0),(.5,W1),(1,W2))
    fl('hip')
    # body
    bod='M232 400 C 196 460 184 540 204 600 C 220 648 280 664 336 664 C 396 664 454 646 468 596 C 484 536 466 458 430 400 Z'
    b.append(part(bod,'url(#bd)',f'<ellipse cx="330" cy="392" rx="130" ry="42" fill="#4a2596" opacity=".7" {B(12)}/>'+R([(466,440),(478,540),(440,640)],[40,50,40],'#5f33ab',f'opacity=".6" {B(12)}')+R([(214,470),(206,540),(222,600)],[6,12,6],'#f2e2ff',f'opacity=".8" {B(3)}'),L,3.2))
    bel='M250 420 C 226 490 232 570 262 632 C 296 654 350 654 380 634 C 412 570 410 490 384 420 Z'
    bi=f'<ellipse cx="320" cy="404" rx="100" ry="40" fill="#5b7fd0" opacity=".65" {B(12)}/>'
    for y in(476,524,572,618):bi+=S(f'M226 {y-10} C 270 {y+12} 360 {y+12} 412 {y-10}','#5fa8de',3.4,'opacity=".75"')+S(f'M236 {y-2} C 276 {y+18} 356 {y+18} 402 {y-2}','#fff',4,f'opacity=".7" {B(1)}')
    b.append(part(bel,'url(#bel)',bi,'#5b6cc0',2.6))
    # feet
    def foot(x,s,r):
        c=part(f'M{x-58} 634 C {x-66} 596 {x-30} 576 {x+2} 578 C {x+40} 580 {x+64} 606 {x+56} 640 C {x+50} 670 {x-50} 672 {x-58} 634 Z','url(#bd)',R([(x-50,664),(x,674),(x+50,664)],[22,24,22],'#5f33ab',f'opacity=".65" {B(6)}')+f'<ellipse cx="{x-10}" cy="594" rx="30" ry="9" fill="#f2e2ff" opacity=".75" {B(6)}/>',L,3)
        for k in(-32,-4,24):c+=P(f'M{x+k-11} 654 C {x+k-9} 638 {x+k+9} 638 {x+k+11} 654 C {x+k+6} 666 {x+k-6} 666 {x+k-11} 654 Z','#fff6ea',f'stroke="{L}" stroke-width="2.4"')
        return c
    b.append(foot(240,-1,0)+foot(416,1,0))
    fl('body')
    # arms: right resting on belly, left raised greeting
    def paw(x,y,rot):
        return f'<g transform="translate({x} {y}) rotate({rot})">'+''.join(S(f'M{k} -8 L {k*1.35} -25',L,17)+S(f'M{k} -8 L {k*1.35} -25','#c9a3f8',12.5) for k in(-15,0,15))+part('M-24 -4 C -24 -22 24 -22 24 -4 C 26 18 12 28 0 28 C -12 28 -26 18 -24 -4 Z','#c39bf6',f'<ellipse cy="4" rx="12" ry="9" fill="#f6c7ea" opacity=".9"/>',L,2.6)+'</g>'
    defs.append('<linearGradient id="m1" gradientUnits="userSpaceOnUse" x1="0" y1="448" x2="0" y2="500"><stop offset="0"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="m2" gradientUnits="userSpaceOnUse" x1="236" y1="0" x2="206" y2="0"><stop offset="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="ma" maskUnits="userSpaceOnUse" x="0" y="0" width="700" height="700"><rect width="700" height="700" fill="url(#m1)"/></mask><mask id="mb" maskUnits="userSpaceOnUse" x="0" y="0" width="700" height="700"><rect width="700" height="700" fill="url(#m2)"/></mask>')
    b.append('<g mask="url(#ma)">'+part(rib([(432,436),(444,496),(420,536),(388,532)],[36,42,40,36]),'url(#bd)',R([(452,440),(466,506),(430,560),(386,552)],[14,20,18,14],'#5f33ab',f'opacity=".6" {B(6)}')+R([(426,440),(434,488),(420,520)],[4,7,3],'#f0dfff',f'opacity=".7" {B(3)}'),L,3)+'</g>')
    b.append(''.join(S(f'M396 {y} L 380 {y+1}',L,17)+S(f'M396 {y} L 380 {y+1}','#c9a3f8',12.5) for y in(519,532,545)))
    b.append('<g mask="url(#mb)">'+part(rib([(240,462),(196,478),(154,452),(138,412)],[46,46,38,34]),'url(#bd)',R([(250,480),(196,506),(140,470),(118,420)],[16,20,16,8],'#5f33ab',f'opacity=".6" {B(6)}')+R([(240,440),(196,458),(166,436),(150,410)],[4,7,6,3],'#f0dfff',f'opacity=".7" {B(3)}'),L,3)+'</g>'+paw(134,396,-14))
    fl('arms')
    # --- head
    HT='<g transform="translate(0 58) rotate(-5 330 240)">'
    h=[]
    # ear fins
    for s,cx in((-1,192),(1,478)):
        X=lambda a:cx+a*s
        h.append(part(f'M{X(-14)} 216 C {X(20)} 180 {X(60)} 170 {X(92)} 178 C {X(78)} 196 {X(80)} 210 {X(90)} 226 C {X(68)} 226 {X(60)} 240 {X(62)} 262 C {X(36)} 254 {X(10)} 264 {X(-14)} 284 Z','url(#fin)',R([(X(0),240),(X(44),216),(X(86),226)],[7,6,2],W3,'opacity=".6"')+R([(X(0),256),(X(34),244),(X(62),260)],[7,6,2],W3,'opacity=".6"')+R([(X(-6),216),(X(-6),280)],[30,30],W4,f'opacity=".6" {B(6)}'),L,3))
    # crest + horns
    if EVO:
        h.append(part('M262 108 C 246 72 262 40 286 28 C 288 44 298 50 306 50 C 304 22 322 -2 346 -14 C 350 12 362 26 378 34 C 392 30 398 28 406 22 C 418 52 414 84 398 108 Z','url(#fin)',''.join(R([(330,110),((330+x)/2,(110+y)/2),(x,y)],[9,7,2],W3,'opacity=".6"') for x,y in((284,40),(344,0),(402,36)))+R([(276,96),(272,66),(282,44)],[4,8,2],'#fff','opacity=".6"'),L,3))
    else:
        h.append(part('M300 98 C 296 62 312 40 334 22 C 332 44 340 54 356 60 C 352 74 356 88 366 100 Z','url(#fin)',R([(312,96),(318,64),(330,34)],[4,8,2],'#fff','opacity=".7"'),L,3))
    for s,cx in((-1,232),(1,430)):
        X=lambda a:cx+a*s
        h.append(part(f'M{X(-26)} 118 C {X(-22)} 76 {X(-4)} 44 {X(34)} 22 C {X(44)} 60 {X(44)} 100 {X(26)} 132 Z','url(#horn)',R([(X(18),130),(X(34),84),(X(34),30)],[20,16,6],'#e07fa8',f'opacity=".6" {B(3)}')+''.join(S(f'M{X(-22+k*8)} {104-k*24} C {X(4)} {112-k*24} {X(20)} {108-k*24} {X(46)} {98-k*24}','#d98aa8',2.6,'opacity=".7"') for k in range(3)),L,3))
    head='M176 236 C 166 140 236 84 326 84 C 424 84 492 146 486 236 C 484 312 424 362 330 366 C 236 366 182 316 176 236 Z'
    hi=R([(480,180),(488,270),(420,350),(320,384)],[40,60,60,40],'#5f33ab',f'opacity=".6" {B(12)}')+R([(206,176),(250,122),(320,104)],[8,20,8],'#fff',f'opacity=".75" {B(6)}')
    hi+=f'<ellipse cx="206" cy="284" rx="32" ry="20" fill="#ff7fb4" opacity=".55" {B(12)}/><ellipse cx="440" cy="284" rx="34" ry="20" fill="#ff7fb4" opacity=".55" {B(12)}/>'
    if EVO:hi+=P(star(322,142,19),'#fff3c0',f'opacity=".95"')+f'<circle cx="322" cy="142" r="26" fill="#fff3c0" opacity=".4" {B(6)}/>'
    for x,y,q in((392,120,9),(420,136,6),(404,152,5)):hi+=f'<ellipse cx="{x}" cy="{y}" rx="{q}" ry="{q*.75}" fill="#8a57d6" opacity=".6"/>'
    h.append(part(head,'url(#hd)',hi,L,3.4))
    # muzzle: soft, no hard outline
    mz='M228 296 C 230 262 266 250 310 250 C 356 250 394 262 396 296 C 398 336 356 356 312 356 C 266 356 226 336 228 296 Z'
    h.append(P(mz,'#f1e2ff',f'opacity=".85" {B(6)}')+R([(262,268),(306,260),(350,268)],[2,12,2],'#fff',f'opacity=".8" {B(3)}'))
    for x in(286,330):h.append(f'<ellipse cx="{x}" cy="280" rx="6" ry="4.6" fill="#6a3fb0"/>')
    h.append(part('M262 302 C 288 314 332 314 360 300 C 356 330 334 344 312 344 C 288 344 266 330 262 302 Z','#8a2a55','<ellipse cx="312" cy="342" rx="28" ry="15" fill="#ff8fa8"/>'+P('M282 304 L 300 306 L 291 322 Z M326 306 L 344 302 L 337 320 Z','#fff'),L,3)+S('M252 297 C 255 301 258 302 263 302 M360 300 C 365 299 368 297 370 293',L,3.4))
    h.append(R([(214,148),(238,138),(262,146)],[3,8,3],'#7a48c8')+R([(364,144),(390,136),(414,150)],[3,8,3],'#7a48c8'))
    b.append(HT+''.join(h)+'</g>');h.clear();fl('head')
    # eyes
    for x,sx in((244,.95),(382,1)):
        e=f'<g transform="translate({x} 208) scale({sx} 1)">'
        e+=part('M-40 2 C -40 -30 -20 -46 2 -46 C 26 -46 40 -26 40 4 C 40 32 24 46 0 46 C -24 46 -40 32 -40 2 Z','#fffdfb',P('M-50 -50 L 50 -50 L 50 -16 C 20 -32 -20 -32 -50 -16 Z','#8f86c8',f'opacity=".6" {B(3)}')+f'<g transform="translate(-5 0)"><ellipse rx="33" ry="39" fill="url(#iris)" stroke="#1f0c58" stroke-width="3"/><ellipse rx="16" ry="20" fill="#150740"/><path d="M-20 18 C -12 34 12 34 20 18 C 14 27 -14 27 -20 18 Z" fill="#e9c8ff" opacity=".9" {B(3)}/></g>')
        e+=R([(-42,8),(-38,-22),(-18,-45),(4,-48),(28,-38),(43,-6)],[2,6,9,10,9,2],'#2a1260')+'</g>'
        e+=f'<ellipse cx="{x+8}" cy="192" rx="11" ry="13" fill="#fff"/><circle cx="{x-18}" cy="228" r="6" fill="#fff" opacity=".9"/>'
        h.append(e)

    b.append(HT+''.join(h)+'</g>');fl('eyes')

    keep=lambda *n:[(k,v) for k,v in LAY if k in n]
    ren=lambda l,suf:[(k+suf,v) for k,v in l]
    vb=(0,0,700,700)
    if not VAR and not EVO:emit('drg',vb,keep('sh','body','arms','eyes'),.8)
    if not EVO:emit(f'drgw{VAR}',vb,keep('wingL','wingR'),.8)
    emit(f'drgf{VAR}{EVO}',vb,keep('tail','head','hip') if EVO else keep('tail','head'),.8)
for v in(0,1):
    for e in(0,1):draw(v,e)
