# shared scenery
nc=[0]
def cloud(cx,cy,w,h,top,bot,op=1,n=9,hi='#fff'):
    nc[0]+=1;k=f'cl{nc[0]}';lin(k,0,cy-h,0,cy+h*.45,(0,top),(1,bot))
    d='';hl=''
    for i in range(n):
        u=(i+.5)/n;x=cx-w/2+u*w;q=h*(.32+.62*math.sin(u*math.pi)**.8)*(0.8+.4*random.random());y=cy-q*.35
        d+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{q:.0f}"/>'
        hl+=f'<path d="M{x-q*.72:.0f} {y-q*.52:.0f} A{q*.89:.0f} {q*.89:.0f} 0 0 1 {x+q*.5:.0f} {y-q*.74:.0f}" stroke="{hi}" stroke-width="{max(4,q*.12):.0f}" fill="none" stroke-linecap="round" opacity="{.5 if op>=.9 else .16}" {B(6)}/>'
    d+=f'<rect x="{cx-w/2-h*.2:.0f}" y="{cy-h*.12:.0f}" width="{w+h*.4:.0f}" height="{h*.5:.0f}" rx="{h*.25:.0f}"/>'
    return f'<g opacity="{op}"><g fill="url(#{k})">{d}</g>{hl}</g>'
def tree(x,y,k,c=('#6fd0a8','#2f8f86')):
    s=f'<g transform="translate({x} {y}) scale({k})">'+P('M-7 0 C -4 -20 -4 -40 -5 -50 L 5 -50 C 4 -40 4 -20 8 0 Z','#6b4a7a')
    for a,b2,w in((-30,-74,44),(-66,-112,34),(-104,-146,23)):
        s+=part(f'M{-w} {a} C {-w*.5} {a+9} {w*.5} {a+9} {w} {a} C {w*.5} {a-14} {w*.3} {b2+14} 0 {b2-14} C {-w*.3} {b2+14} {-w*.5} {a-14} {-w} {a} Z',c[1],R([(-w*.7,a-2),(-w*.3,b2+6),(0,b2-10)],[14,16,6],c[0],f'opacity=".9" {B(3)}'))
    return s+'</g>'
CL='#3b2683'
0 and lin('stoneV',0,560,0,1180,(0,'#fff8ff'),(1,'#d6c0f4'))
def win(x,y,w,h):
    d=f'M{x-w/2} {y+h/2} V{y-h/6} C {x-w/2} {y-h*.46} {x-w*.2} {y-h/2} {x} {y-h*.62} C {x+w*.2} {y-h/2} {x+w/2} {y-h*.46} {x+w/2} {y-h/6} V{y+h/2} Z'
    return f'<ellipse cx="{x}" cy="{y}" rx="{w*1.5}" ry="{h*1.1}" fill="#ffd36b" opacity=".4" {B(6)}/>'+part(d,'#ffd873',f'<ellipse cx="{x}" cy="{y+h*.2}" rx="{w*.4}" ry="{h*.4}" fill="#fff6d0" {B(3)}/>'+S(f'M{x} {y-h} V{y+h} M{x-w} {y} H{x+w}','#a4652a',2),'#6a4aa8',4)
def flag(x,y,c,k=1):
    return S(f'M{x} {y} V{y-56*k}','#f2c65a',4)+part(f'M{x} {y-56*k} C {x+22*k} {y-66*k} {x+38*k} {y-44*k} {x+66*k} {y-52*k} C {x+52*k} {y-42*k} {x+52*k} {y-36*k} {x+64*k} {y-24*k} C {x+38*k} {y-18*k} {x+20*k} {y-38*k} {x} {y-28*k} Z',c,'',CL,2)
def tower(x,yb,yt,w,rh,wins,seed,fl=None):
    h2=w/2;d=f'M{x-h2} {yt} L {x-h2-4} {yb} C {x-h2*.4} {yb+12} {x+h2*.4} {yb+12} {x+h2+4} {yb} L {x+h2} {yt} Z'
    rr=random.Random(seed);i=R([(x+h2*.75,yt),(x+h2*.75,yb+10)],[h2*1.0]*2,'#8a68cf',f'opacity=".75" {B(6)}')+R([(x-h2*.95,yt),(x-h2*.95,yb+10)],[h2*.35]*2,'#a98be0',f'opacity=".5" {B(3)}')+R([(x-h2*.4,yt),(x-h2*.4,yb)],[h2*.3]*2,'#fff',f'opacity=".8" {B(3)}')
    i+=f'<rect x="{x-w}" y="{yt-4}" width="{w*2}" height="26" fill="#5b3ba6" opacity=".6" {B(6)}/>'
    for _ in range(int((yb-yt)/26)):
        bx=x-h2*.8+rr.random()*w*.75;by=yt+30+rr.random()*(yb-yt-50);i+=S(f'M{bx:.0f} {by:.0f} q 7 3 {w*.16:.0f} 2 v 9','#8f70cc',2.2,'opacity=".6"')
    s=part(d,'url(#stoneV)',i,CL,2.8)
    c=h2+w*.13+4
    s+=part(f'M{x-c} {yt-14} C {x-c*.4} {yt-4} {x+c*.4} {yt-4} {x+c} {yt-14} L {x+c-3} {yt+12} C {x+c*.4} {yt+23} {x-c*.4} {yt+23} {x-c+3} {yt+12} Z','#efe2ff',R([(x+c*.7,yt-20),(x+c*.7,yt+24)],[c*.8]*2,'#8a68cf',f'opacity=".6" {B(6)}'),CL,2.6)
    e=c+9;y0=yt-14
    rf=f'M{x-e} {y0} C {x-e*.55} {y0-rh*.22} {x-e*.22} {y0-rh*.6} {x} {y0-rh} C {x+e*.22} {y0-rh*.6} {x+e*.55} {y0-rh*.22} {x+e} {y0} C {x+e*.4} {y0+13} {x-e*.4} {y0+13} {x-e} {y0} Z'
    k=f'rf{seed}';lin(k,x-e,0,x+e,0,(0,'#5f7df0'),(.35,'#86a8ff'),(1,'#3436a4'))
    ti=''
    for q in range(1,7):
        yy=y0-rh*q/7.5;ti+=S(f'M{x-e} {yy} C {x-e*.4} {yy+13} {x+e*.4} {yy+13} {x+e} {yy}','#2b2f94',2.4,'opacity=".5"')
    ti+=R([(x-e*.5,y0+4),(x-e*.18,y0-rh*.45),(x-1,y0-rh*.95)],[e*.22,e*.12,1],'#d9e6ff',f'opacity=".7" {B(3)}')
    s+=part(rf,f'url(#{k})',ti,CL,2.8)+S(f'M{x-e} {y0} C {x-e*.4} {y0+13} {x+e*.4} {y0+13} {x+e} {y0}','#ffd36b',5)
    s+=f'<circle cx="{x}" cy="{y0-rh}" r="{max(6,w*.07)}" fill="#ffd36b" stroke="#a4652a" stroke-width="2"/>'
    if fl:s+=flag(x,y0-rh-4,fl)
    return s+''.join(win(*q) for q in wins)
def wall(x0,x1,yt,yb):
    s=part(f'M{x0} {yt} H{x1} V{yb} H{x0} Z','url(#stoneV)',f'<rect x="{x0}" y="{yt-6}" width="{x1-x0}" height="34" fill="#5b3ba6" opacity=".5" {B(6)}/>'+''.join(S(f'M{random.randint(int(x0)+8,int(x1)-34)} {random.randint(int(yt)+36,int(yb)-14)} q 8 2 22 1 v 9','#8f70cc',2.2,'opacity=".55"') for _ in range(int((x1-x0)/12))),CL,2.8)
    m=''.join(f'M{x} {yt+4} v-22 h20 v22 Z' for x in range(int(x0)+4,int(x1)-18,34));return s+P(m,'#efe2ff',f'stroke="{CL}" stroke-width="2.4" stroke-linejoin="round"')+S(f'M{x0-4} {yt+4} H{x1+4}','#f7efff',7)
def bush(x,y,k,c0='#8be0b0',c1='#2f8f86'):
    nc[0]+=1;g=f'bu{nc[0]}';lin(g,0,-50,0,14,(0,c0),(1,c1));pts=((-34,-8,22),(-12,-24,27),(16,-22,25),(38,-7,20),(2,-4,26))
    return f'<g transform="translate({x} {y}) scale({k})"><g fill="{CL}" opacity=".45">'+''.join(f'<circle cx="{a}" cy="{b}" r="{r+3}"/>' for a,b,r in pts)+f'</g><g fill="url(#{g})">'+''.join(f'<circle cx="{a}" cy="{b}" r="{r}"/>' for a,b,r in pts)+'</g>'+''.join(f'<circle cx="{a}" cy="{b}" r="4" fill="{c}"/>' for a,b,c in((-22,-22,'#ffb3da'),(6,-36,'#fff'),(26,-18,'#ffb3da'),(-2,-12,'#fff')))+'</g>'
def tuft(x,y,k,c):return ''.join(R([(x+a*3*k,y),(x+a*6*k,y-16*k),(x+a*12*k,y-(30-abs(a)*5)*k)],[6*k,4*k,.5],c) for a in(-2,-1,0,1,2))
def flower(x,y,k,c,c2):
    s=f'<g transform="translate({x} {y}) scale({k})">'+S('M0 60 C -3 40 3 24 0 0','#1f6f66',6)+P('M0 42 C 14 24 30 24 36 30 C 26 44 12 46 0 46 Z','#3da28a','stroke="#175a58" stroke-width="2"')
    for i in range(5):s+=f'<g transform="rotate({i*72})">'+P('M0 0 C -20 -14 -16 -38 0 -36 C 16 -38 20 -14 0 0 Z',c,f'stroke="{c2}" stroke-width="2.4"')+P('M0 -8 C -5 -16 -4 -26 0 -28 C 4 -26 5 -16 0 -8 Z','#fff','opacity=".5"')+'</g>'
    return s+'<circle r="8.5" fill="#ffe08a" stroke="#c4862e" stroke-width="2.4"/></g>'
def mush(x,y,k,c0,c1):
    nc[0]+=1;g=f'mu{nc[0]}';lin(g,0,-60,0,0,(0,c0),(1,c1))
    return f'<g transform="translate({x} {y}) scale({k})"><ellipse cy="-24" rx="80" ry="60" fill="{c0}" opacity=".45" {B(12)}/>'+part('M-13 -12 C -9 14 -13 34 -17 48 C -6 56 8 56 18 48 C 12 34 9 14 13 -12 Z','#fff4ea',R([(10,-10),(14,50)],[12,14],'#b79ad8',f'opacity=".7" {B(3)}'),'#4b3390',2.6)+part('M-52 -8 C -50 -48 -24 -66 0 -66 C 26 -66 52 -46 52 -8 C 24 4 -24 4 -52 -8 Z',f'url(#{g})','<ellipse cx="-20" cy="-36" rx="10" ry="8" fill="#fff" opacity=".9"/><ellipse cx="14" cy="-46" rx="8" ry="6" fill="#fff" opacity=".9"/><ellipse cx="28" cy="-22" rx="9" ry="7" fill="#fff" opacity=".9"/>','#2c4f9c',2.8)+'</g>'

def castle():
    random.seed(11);o=[]
    lin('isl',0,1180,0,1250,(0,'#8ce6b0'),(1,'#3f9f88'))
    lin('rock',440,1200,900,1560,(0,'#a78be6'),(.5,'#6d4fc0'),(1,'#3b2688'))
    lin('stoneV',0,560,0,1180,(0,'#fff8ff'),(1,'#d6c0f4'))
    lin('mr',0,0,0,110,(0,'#9f82e0'),(1,'#5d42ac'))
    isl='M352 1196 C 400 1262 470 1290 506 1366 C 530 1420 560 1440 590 1520 C 616 1590 650 1600 668 1546 C 684 1490 730 1480 756 1418 C 776 1366 850 1340 900 1290 C 950 1256 1000 1236 1030 1196 Z'
    ii=''
    for p,w,c,a in(([(420,1210),(520,1330),(600,1500)],[10,40,8],'#d2b8ff',.6),([(620,1220),(640,1380),(650,1570)],[20,44,6],'#2c1a70',.45),([(760,1220),(730,1340),(690,1490)],[10,30,6],'#c3a6fb',.5),([(960,1220),(860,1300),(760,1400)],[60,70,30],'#2c1a70',.5),([(860,1220),(810,1300),(770,1370)],[6,16,4],'#b99af5',.5)):ii+=R(p,w,c,f'opacity="{a}" {B(3)}')
    o.append(part(isl,'url(#rock)',ii+f'<ellipse cx="690" cy="1206" rx="360" ry="40" fill="#20125c" opacity=".55" {B(12)}/>','#2b1a6b',3))
    # waterfall

    top='M340 1194 C 380 1150 520 1132 690 1132 C 870 1132 1006 1152 1042 1196 C 1026 1222 1000 1216 984 1232 C 960 1216 940 1232 912 1226 C 880 1244 850 1222 810 1234 C 770 1250 740 1228 700 1238 C 660 1252 620 1230 580 1238 C 540 1246 510 1226 470 1232 C 430 1230 380 1222 340 1194 Z'
    o.append(part(top,'url(#isl)',R([(360,1222),(690,1246),(1030,1222)],[26,30,26],'#1f6f74',f'opacity=".6" {B(6)}')+R([(400,1160),(690,1140),(980,1160)],[6,12,6],'#dcffd8',f'opacity=".7" {B(3)}'),'#1d5a63',2.6))
    o.append(tower(560,1100,800,62,120,[(560,870,18,34)],1)+tower(815,1100,830,60,116,[(815,900,18,34)],2))
    o.append(tower(690,1120,680,104,210,[(690,770,28,54)],3,'#ff8fc4'))
    o.append(wall(470,900,1010,1176))
    # gabled hall
    o.append(part('M596 1180 V960 L690 868 L784 960 V1180 Z','url(#stoneV)',R([(784,940),(784,1190)],[70,70],'#8a68cf',f'opacity=".5" {B(12)}'),CL,2.8)+part('M576 972 L690 858 L804 972 L786 986 L690 894 L594 986 Z','#5b74e6',R([(584,972),(690,866)],[5,5],'#cfdcff','opacity=".8"'),CL,2.8))
    o.append(f'<circle cx="690" cy="962" r="44" fill="#ffd36b" opacity=".45" {B(12)}/><circle cx="690" cy="962" r="29" fill="#ffe08a" stroke="#6a4aa8" stroke-width="5"/>'+P(star(690,963,24),'#8fd0fa','stroke="#6a4aa8" stroke-width="2.4"'))
    door='M644 1182 V1092 C 644 1052 668 1036 690 1024 C 712 1036 736 1052 736 1092 V1182 Z'
    o.append(P(door,'#efe2ff',f'stroke="{CL}" stroke-width="13"')+part(door,'#8a5236',R([(650,1190),(650,1040)],[26,20],'#4a2328',f'opacity=".6" {B(6)}')+S('M668 1020 V1190 M690 1020 V1190 M712 1020 V1190','#4a2328',2.6,'opacity=".7"')+S('M640 1080 H740 M640 1146 H740','#ffcf5c',5),'#efe2ff',6)+'<circle cx="698" cy="1118" r="5" fill="#ffe9a0"/>')
    o.append(win(545,1090,20,38)+win(840,1090,20,38))
    o.append(tower(470,1184,930,82,150,[(470,1010,22,42),(470,1100,18,34)],4,'#8fd3ff')+tower(905,1184,910,86,160,[(905,992,22,42),(905,1088,18,34)],5,'#c9a0ff'))
    # steps + path
    for k in range(3):o.append(P(f'M{640-k*12} {1180+k*11} H{740+k*12} L {744+k*12} {1191+k*11} H{636-k*12} Z',['#f7efff','#e4d4fb','#cdb8f0'][k],f'stroke="{CL}" stroke-width="2"'))
    o.append(tree(400,1184,.85)+tree(975,1184,.95)+tree(1008,1190,.62)+bush(560,1190,.8)+bush(806,1192,.75)+bush(430,1196,.6)+bush(940,1196,.7))
    return ''.join(o)
def hill():
    random.seed(5);o=[]
    lin('grass',0,1450,0,1920,(0,'#74d6a8'),(.3,'#3da28a'),(1,'#155062'))
    hill='M0 1560 C 160 1488 360 1470 560 1484 C 780 1498 960 1530 1080 1500 L 1080 1920 L 0 1920 Z'
    hi=R([(-20,1572),(300,1492),(620,1496),(1100,1512)],[14,22,20,14],'#e6ffd2',f'opacity=".75" {B(6)}')
    pp=[(612,1478),(592,1525),(552,1585),(532,1660),(536,1760),(540,1940)];pw=[26,44,78,120,190,300]
    pi=R([(x+w*.42,y) for (x,y),w in zip(pp,pw)],[w*.3 for w in pw],'#a5839f',f'opacity=".65" {B(6)}')+R([(x-w*.4,y) for (x,y),w in zip(pp,pw)],[w*.2 for w in pw],'#fff6e4',f'opacity=".8" {B(6)}')
    cc=cr(pp,14);y=1492;row=0
    while y<1900:
        q=min(cc,key=lambda c:abs(c[1]-y));t=(y-1478)/460;w=26+274*t
        for m in((-.3,.04,.34) if row%2 else (-.14,.2)):
            pi+=f'<ellipse cx="{q[0]+m*w:.0f}" cy="{y:.0f}" rx="{w*.13:.1f}" ry="{w*.055:.1f}" fill="#cdb0a4"/><ellipse cx="{q[0]+m*w:.0f}" cy="{y-w*.012:.0f}" rx="{w*.115:.1f}" ry="{w*.04:.1f}" fill="#eadbce"/>'
        y+=9+w*.13;row+=1
    hi+=part(rib(pp,pw),'#e6cdb6',pi,'#2f7f78',3)
    hi+=f'<rect x="-20" y="1740" width="1120" height="220" fill="#0f2a50" opacity=".6" {B(24)}/>'
    o.append(part(hill,'url(#grass)',hi))
    return ''.join(o)
