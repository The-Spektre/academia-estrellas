import os,sys
D_=os.path.dirname(os.path.abspath(__file__))
exec(open(D_+'/lib.py').read());exec(open(D_+'/kitbg.py').read())
defs.append('<filter id="b40" x="-30%" y="-150%" width="160%" height="400%"><feGaussianBlur stdDeviation="38"/></filter>');BASE.append(defs[-1])
os.makedirs(D_+'/bsvg',exist_ok=True)
rn=random
def out(name,W,H,inner,scale):
    open(f'{D_}/bsvg/{name}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{round(W*scale)}" height="{round(H*scale)}"><defs>'+''.join(defs)+'</defs>'+inner+'</svg>')
OR={'L':(1600,900,1.4),'P':(1080,1920,1.05)}
def E(cx,cy,rx,ry,f,ex=''):return f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{f}" {ex}/>'
def T(x,y,s,r=0):return f'<g transform="translate({x:.1f} {y:.1f}) rotate({r}) scale({s})">'
def sky(W,H,*st):
    lin('sky',0,0,0,H,*st);return P(f'M0 0H{W}V{H}H0Z','url(#sky)')
def stars(W,n,ym,big=6):
    o=''
    for _ in range(n):o+=f'<circle cx="{rn.random()*W:.0f}" cy="{rn.random()**1.3*ym:.0f}" r="{rn.choice([1.2,1.6,2,2.6])}" fill="#fff" opacity="{.35+rn.random()*.6:.2f}"/>'
    for _ in range(big):o+=P(spark(round(rn.random()*W),round(rn.random()*ym*.8),round(8+rn.random()*9)),'#fff3cf','opacity=".9"')
    return o
def aur(W,y,cols,amp=60,w=120,op=.45):
    o=''
    for k,c in enumerate(cols):
        yy=y+k*w*.75;o+=R([(-80,yy+amp*.5),(W*.22,yy-amp),(W*.5,yy+amp*.6),(W*.78,yy-amp*.7),(W+80,yy+amp*.2)],[w*.5,w,w*.7,w*1.1,w*.5],c,f'opacity="{op}" filter="url(#b40)"')
    return o
mc=[0]
def moon(x,y,r,glow='#e9d8ff',col=('#fffdf2','#fbefff','#dfcdfb')):
    mc[0]+=1;k=mc[0];rad(f'mg{k}',x,y,r*2.7,(0,glow,.75),(.45,glow,.3),(1,glow,0));rad(f'mo{k}',x,y,r,(0,col[0]),(.75,col[1]),(1,col[2]))
    o=f'<circle cx="{x}" cy="{y}" r="{r*2.7}" fill="url(#mg{k})"/><circle cx="{x}" cy="{y}" r="{r}" fill="url(#mo{k})"/>'
    for a,b,q in((-.45,-.34,.14),(.4,-.5,.09),(.6,.05,.15),(-.62,.2,.08),(.05,.45,.11)):o+=E(x+a*r,y+b*r,q*r,q*r*.86,col[2],'opacity=".55"')
    return o
pk=[0]
def peak(x,y,w,base,lt,md,dk,cap=.34,ln=None,capc=('#ffffff','#b8c4f0')):
    pk[0]+=1;k=pk[0];h=base-y;r=rn.Random(k*7+int(x))
    lin(f'pk{k}',x-w*.6,y,x+w*.7,base,(0,lt),(.55,md),(1,dk))
    def side(s):
        pts=[(x,y)]
        for t in(.12,.26,.4,.56,.72,.88,1):pts.append((x+s*w*(t+r.uniform(-.035,.035)),y+h*(t**.92)+(r.uniform(-.02,.02)*h if t<1 else 0)))
        return pts
    a=side(-1);b=side(1);d='M'+' L'.join(f'{p[0]:.0f} {p[1]:.0f}' for p in a[::-1]+b[1:])+f' L{x+w*1.02:.0f} {base+60:.0f} L{x-w*1.02:.0f} {base+60:.0f} Z'
    mid=[(x,y)]+[(x+w*q,y+h*t) for q,t in((.05,.18),(-.05,.34),(.09,.52),(0,.74),(.1,1.1))]
    sh='M'+' L'.join(f'{p[0]:.0f} {p[1]:.0f}' for p in mid)+f' L{x+w*1.1:.0f} {base+60:.0f} '+' '.join(f'L{p[0]:.0f} {p[1]:.0f}' for p in b[::-1])+' Z'
    i=P(sh,dk,f'opacity=".55"')
    for q in range(5):
        u=r.uniform(-.7,.7);i+=R([(x+u*w*.25,y+h*(.25+abs(u)*.3)),(x+u*w*.6,y+h*.62),(x+u*w*.9,base)],[2,w*.05,w*.1],lt if u<0 else dk,f'opacity=".4" {B(6)}')
    i+=R([(x-w*.02,y),(x-w*.4,y+h*.42),(x-w*.9,base)],[3,w*.03,w*.05],'#fff',f'opacity=".35" {B(6)}')
    if cap:
        c=y+h*cap;z=[(x-w*.6,c-h*.02),(x-w*.3,c+h*.05),(x-w*.2,c-h*.04),(x-w*.1,c+h*.09),(x-w*.015,c-h*.03),(x+w*.08,c+h*.08),(x+w*.17,c-h*.03),(x+w*.27,c+h*.06),(x+w*.6,c-h*.03)]
        i+=P(f'M{x-w*.7:.0f} {y-20:.0f} '+' '.join(f'L{p[0]:.0f} {p[1]:.0f}' for p in z)+f' L{x+w*.7:.0f} {y-20:.0f} Z',capc[0])
        i+=P('M'+' L'.join(f'{p[0]:.0f} {p[1]:.0f}' for p in mid[:3])+f' L{x-w*.015:.0f} {c-h*.03:.0f} '+' '.join(f'L{p[0]:.0f} {p[1]:.0f}' for p in z[5:])+f' L{x+w*.7:.0f} {y:.0f} Z',capc[1])
    return part(d,f'url(#pk{k})',i,ln,2.6 if ln else 0)
def pine(x,y,k,snow=True,c=('#5fb0c8','#1f5a86'),ln='#173a62'):
    s=T(x,y,k)+P('M-8 4 C -5 -16 -5 -30 -5 -40 L 6 -40 C 5 -30 5 -16 9 4 Z','#5a3f5a')
    for a,b2,w in((-22,-82,58),(-64,-122,46),(-104,-158,34),(-140,-190,21)):
        i=R([(-w*.75,a-2),(-w*.35,b2+12),(0,b2-6)],[14,18,6],c[0],f'opacity=".9" {B(3)}')
        if snow:i+=P(f'M{-w*1.2} {a+14} L{-w*1.1} {a-6} C{-w*.7} {a-8} {-w*.62} {a+4} {-w*.42} {a-4} C{-w*.2} {a-14} {-w*.1} {a} {w*.12} {a-8} C{w*.34} {a-16} {w*.4} {a-2} {w*.66} {a-8} L{w*1.2} {a-4} L0 {b2-30} Z','#f6fbff')+R([(w*.2,b2),(w*.6,a-14),(w*.9,a-6)],[4,14,8],'#a8c4ec',f'opacity=".8" {B(3)}')+R([(-w*1.05,a+2),(0,a+13),(w*1.05,a+2)],[7,9,7],c[1],f'opacity=".6" {B(1)}')
        s+=part(f'M{-w} {a} C {-w*.5} {a+11} {w*.5} {a+11} {w} {a} C {w*.55} {a-14} {w*.3} {b2+14} 0 {b2-14} C {-w*.3} {b2+14} {-w*.55} {a-14} {-w} {a} Z',c[1],i,ln,2)
    return s+'</g>'
cy_=[0]
CR=[('#eafaff','#8fd3ff','#3a78d8','#1c3f8c'),('#fbecff','#cfa6ff','#7a48d8','#3f2088'),('#e6fff8','#86ecd6','#259c98','#0f5560'),('#fff0f8','#ffa2d2','#cc4c92','#7a205a'),('#fffbe6','#ffdc78','#d88c2a','#80480e')]
def crystal(x,y,w,h,ang,ci,line=2.4):
    cy_[0]+=1;k=f'cr{cy_[0]}';l,m,d,ln=CR[ci%5];a=w/2;tip=w*.75
    lin(k,-a,0,a,0,(0,l),(.45,m),(1,d))
    sh=f'M{-a*.82} 0 L {-a} {-h} L {-a*.1} {-h-tip} L {a} {-h*.93} L {a*.8} 0 Z'
    i=P(f'M{a*.15} 0 L {a*.2} {-h*.96} L {-a*.1} {-h-tip} L {a*1.2} {-h*.93} L {a*1.2} 0 Z',d,'opacity=".6"')+P(f'M{-a*1.1} {-h} L {-a*.1} {-h-tip} L {a*.2} {-h*.96} L {-a*.4} {-h*.88} Z',l,'opacity=".95"')
    i+=P(f'M{-a} {-h} L {-a*.4} {-h*.88} L {-a*.34} 0 L {-a} 0 Z','#fff','opacity=".28"')+R([(-a*.66,-h*.12),(-a*.7,-h*.5),(-a*.74,-h*.82)],[w*.02,w*.09,w*.02],'#fff','opacity=".9"')
    i+=R([(-a*1.2,-6),(0,2),(a*1.2,-6)],[h*.3,h*.34,h*.3],ln,f'opacity=".5" {B(6)}')+R([(a*.5,-h*.2),(a*.56,-h*.55)],[w*.03,w*.05],'#fff','opacity=".4"')
    return T(x,y,1,ang)+part(sh,f'url(#{k})',i,ln,line)+'</g>'
def cluster(x,y,s,ci,n=5,seed=0):
    r=rn.Random(seed+int(x));c=CR[ci%5];o=E(x,y-90*s,190*s,170*s,c[1],f'opacity=".4" {B(24)}');it=[]
    for i in range(n):
        a=-40+80*i/(n-1)+r.uniform(-5,5);m=1-abs(a)/46;it.append((a,(70+170*m+r.random()*50)*s,(38+26*m)*s))
    it.sort(key=lambda q:-abs(q[0]))
    for a,h,w in it:o+=crystal(x+a*1.5*s,y,w,h,round(a,1),ci)
    return o+''.join(crystal(x+q*s,y+4*s,20*s,34*s,q*.35,ci,2) for q in(-92,-58,64,100))
def gbush(cx,cy,w,c,n=7):return cloud(cx,cy,w,w*.3,c[0],c[1],1,n)
def haze(W,y,h,c,o=.6):return f'<rect x="-60" y="{y}" width="{W+120}" height="{h}" fill="{c}" opacity="{o}" {B(24)}/>'
def ground(W,H,y,c,bump=22,name='gr'):
    lin(name,0,y,0,H,*c);return f'M-20 {y+bump*.5:.0f} C {W*.2:.0f} {y-bump:.0f} {W*.4:.0f} {y+bump*.4:.0f} {W*.55:.0f} {y:.0f} C {W*.72:.0f} {y-bump*.6:.0f} {W*.86:.0f} {y+bump*.8:.0f} {W+20} {y:.0f} L {W+20} {H+20} L -20 {H+20} Z'

def mini(x,y,k):
    lin('mr',0,0,0,110,(0,'#9f82e0'),(1,'#5d42ac'))
    return T(x,y,k)+part('M-90 0 C -70 40 -40 60 -20 110 C 0 90 10 70 40 56 C 60 46 80 24 90 0 Z','url(#mr)',R([(-60,10),(-20,90)],[20,8],'#d6c0ff',f'opacity=".5" {B(3)}'))+part('M-98 0 C -80 -26 -30 -34 10 -32 C 60 -30 96 -16 98 2 C 60 16 -60 18 -98 0 Z','#7fd6ae',R([(-80,8),(0,14),(80,8)],[10,14,10],'#3f9f88',f'opacity=".7" {B(3)}'))+tree(-30,-24,.55)+tree(30,-26,.75)+'</g>'
def academy(o):
    W,H,s=OR[o];p=o=='P';rn.seed(11);reset()
    a=sky(W,H,(0,'#120c3c'),(.26,'#2c1c78'),(.52,'#5a3bb0'),(.74,'#a374dc'),(.9,'#f3b6dc'),(1,'#f3b6dc'))+aur(W,H*(.24 if p else .3),['#6fe3f0','#c99bff'],50,130 if p else 100)+stars(W,130,H*.5)
    a+=moon(690,585,222) if p else moon(1090,250,165)
    if p:a+=cloud(80,900,420,90,'#b493ea','#8a66cf',.7)+cloud(1010,820,420,100,'#c4a2f0','#9570d6',.7)+mini(150,760,.8)
    else:a+=cloud(180,520,520,90,'#b493ea','#8a66cf',.7)+cloud(1500,470,420,90,'#c4a2f0','#9570d6',.7)+mini(360,360,.75)+mini(1440,330,.6)
    a+=cloud(W*.3,H*.76,W*.8,150,'#f3dcff','#b58fe6',.9,11)+cloud(W*.85,H*.75,W*.5,130,'#ffeafc','#c79be9',.9,9)+P(f'M0 {H*.76}H{W}V{H}H0Z','#d8b0ee')
    out(f'academy{o}_a',W,H,a,s);reset();rn.seed(12)
    out(f'academy{o}_b',W,H,('<g>' if p else '<g transform="translate(560 -232) scale(.76)">')+castle()+'</g>',s);reset();rn.seed(13)
    if p:c=cloud(170,1420,700,150,'#ffeafc','#c79be9',1,9)+cloud(960,1470,620,140,'#ffe6f8','#c295e6',1,9)+cloud(560,1540,900,120,'#fff2fd','#c9a0ea',1,11)
    else:c=cloud(260,700,900,110,'#ffeafc','#c79be9',1,11)+cloud(1380,710,760,110,'#ffe6f8','#c295e6',1,10)+cloud(820,730,900,80,'#fff2fd','#c9a0ea',1,12)
    c+=f'<rect x="-40" y="{H*.79}" width="{W+80}" height="200" fill="#d8b0ee" {B(12)}/>'
    if p:
        c+='<g transform="translate(545 1920) scale(1.17) translate(-545 -1920)">'+hill()
        for _ in range(70):
            x=rn.random()*W;y=1500+rn.random()*380
            if abs(x-545)<70+(y-1484)*.4:continue
            c+=tuft(x,y,.6+(y-1480)/420,rn.choice(['#8be3ae','#5cc39c','#2c8579'] if y<1700 else ['#3f9f8a','#24706f']))
        c+=mush(70,1690,1.25,'#a8e4ff','#4a8fe0')+mush(140,1722,.75,'#dcb8ff','#8a5ad8')+mush(1010,1640,.95,'#ffc0e0','#d864a8')
        for q in((210,1735,.8,'#ffa6d2','#b04f8c'),(30,1770,1,'#c9a6ff','#6d45bd'),(275,1790,.95,'#c9a6ff','#6d45bd'),(130,1815,.9,'#ffa6d2','#b04f8c'),(890,1745,.85,'#8fd6ff','#3a78c4'),(960,1780,1.05,'#ffa6d2','#b04f8c'),(1040,1745,.9,'#c9a6ff','#6d45bd'),(830,1800,.7,'#fff1a8','#c4862e')):c+=flower(*q)
        c+='</g>'
    else:
        # stretch the hill to landscape
        c+='<g transform="translate(-60 -640) scale(1.62 .92)">'+hill()+'</g>'
        for _ in range(80):
            x=rn.random()*W;y=745+rn.random()*140
            if abs(x-800)<60+(y-730)*1.3:continue
            c+=tuft(x,y,.6+(y-740)/300,rn.choice(['#8be3ae','#5cc39c','#2c8579']))
        c+=mush(90,820,1,'#a8e4ff','#4a8fe0')+mush(150,846,.62,'#dcb8ff','#8a5ad8')+mush(1520,810,.9,'#ffc0e0','#d864a8')
        for q in((230,830,.7,'#ffa6d2','#b04f8c'),(30,846,.8,'#c9a6ff','#6d45bd'),(330,842,.7,'#c9a6ff','#6d45bd'),(1230,832,.7,'#8fd6ff','#3a78c4'),(1330,846,.8,'#ffa6d2','#b04f8c'),(1430,834,.75,'#c9a6ff','#6d45bd'),(1570,850,.8,'#fff1a8','#c4862e')):c+=flower(*q)
    out(f'academy{o}_c',W,H,c,s)
def lake(o):
    W,H,s=OR[o];p=o=='P';rn.seed(3);reset();k=1.35 if p else 1;hz=H*.7
    a=sky(W,H,(0,'#081238'),(.3,'#1b2a76'),(.55,'#3d62b8'),(.72,'#9cc4f0'),(1,'#d8ecff'))+aur(W,H*.17,['#5ff0cc','#7fc8ff','#c9a0ff'],60,110*k,.5)+stars(W,140,H*.5)+moon(W*(.76 if p else .8),H*.2 if p else 160,90*k,'#cfe8ff',('#ffffff','#eef8ff','#c4dcf8'))
    for x,y,w in((.02,.46,.3),(.95,.44,.32),(.62,.5,.24)):a+=peak(W*x,H*y,W*w*(1.7 if p else 1),hz,'#a8c4f0','#6f90d4','#4a68b4',.36)
    for x,y,w in((.3,.4,.3),(.8,.5,.26)):a+=peak(W*x,H*y,W*w*(1.7 if p else 1),hz+10,'#8cb0ea','#5678c4','#34509c',.34,'#2c4488')
    a+=haze(W,hz-70,110,'#e2f1ff',.75)
    out(f'lake{o}_a',W,H,a,s);reset();rn.seed(4)
    b=''
    for x,y,q in((.03,.71,.75),(.14,.705,.55),(.24,.7,.4),(.97,.71,.8),(.86,.705,.55),(.76,.7,.4),(.35,.698,.32),(.66,.698,.3)):b+=pine(W*x,H*y,q*k)
    d=ground(W,H,H*.71,((0,'#ffffff'),(.4,'#dcebff'),(1,'#9ab8e8')),16)
    i=part(f'M{-W*.1} {H*.79} C {W*.1} {H*.735} {W*.9} {H*.735} {W*1.1} {H*.79} C {W*1.1} {H*.93} {W*.8} {H*.98} {W*.5} {H*.98} C {W*.2} {H*.98} {-W*.1} {H*.93} {-W*.1} {H*.79} Z','url(#ice)',''.join(R([(W*x,H*.75),(W*(x+.06),H*.86),(W*(x+.02),H)],[10,60*k,20],'#fff',f'opacity=".45" {B(6)}') for x in(.12,.44,.72))+S(f'M{W*.2} {H*.85} L {W*.3} {H*.87} L {W*.34} {H*.91} M{W*.3} {H*.87} L {W*.37} {H*.855} M{W*.68} {H*.82} L {W*.62} {H*.845} L {W*.66} {H*.88} M{W*.62} {H*.845} L {W*.55} {H*.84}','#ffffff',3,'opacity=".85"')+R([(-W*.1,H*.79),(W*.5,H*.748),(W*1.1,H*.79)],[20,24,20],'#3a7ac8',f'opacity=".5" {B(6)}'),'#ffffff',7)
    lin('ice',0,H*.75,0,H,(0,'#8fd0f8'),(.5,'#b8e6ff'),(1,'#7ab4ea'))
    i+=R([(-20,H*.72),(W*.4,H*.715),(W+20,H*.72)],[10,16,10],'#ffffff',f'opacity=".9" {B(6)}')
    b+=part(d,'url(#gr)',i)
    for x,y,q in((.06,.8,1),(.95,.83,1.1),(.02,.93,1.2),(.99,.95,1.3)):b+=T(W*x,H*y,q*k)+cloud(0,0,150,46,'#ffffff','#b8d0f4',1,5)+'</g>'
    for x,y,q in((.09,.815,.35),(.91,.845,.4),(.05,.95,.45)):b+=crystal(W*x,H*y,60*q*k,120*q*k,-8,0)+crystal(W*x+26*k*q,H*y+4,44*q*k,80*q*k,14,0)
    out(f'lake{o}_b',W,H,b,s)
def flight(o):
    W,H,s=OR[o];p=o=='P';rn.seed(4);reset()
    a=sky(W,H,(0,'#2f2284'),(.3,'#7a4cc8'),(.58,'#e084cc'),(.82,'#ffb8b4'),(1,'#ffe0c0'))+stars(W,60,H*.3,4)
    x,y,r=(W*.72,H*.56,130 if p else 105);rad('sg',x,y,r*4.4,(0,'#fff8d8',.95),(.25,'#ffe6b0',.6),(1,'#ffb0d0',0));a+=f'<circle cx="{x}" cy="{y}" r="{r*4.4}" fill="url(#sg)"/><circle cx="{x}" cy="{y}" r="{r}" fill="#fffae0"/>'
    for x,y,w,h in((.16,.3,.4,60),(.85,.24,.34,50),(.5,.42,.36,44),(.12,.52,.4,70)):a+=cloud(W*x,H*y,W*w,h*(1.5 if p else 1),'#ffd8f0','#c48ade',.65,8)
    a+=mini(W*.2,H*.38,.8 if p else .55)+mini(W*.88,H*.47,.6 if p else .5)
    out(f'flight{o}_a',W,H,a,s)
def strips():
    for nm,y,h,n,t,b,seed in(('flight_s1',300,95,9,'#eec4ee','#b880d2',1),('flight_s2',360,100,8,'#fbdcf2','#d098de',2),('flight_s3',415,110,7,'#ffffff','#eebce6',3)):
        rn.seed(seed);reset();o='';
        for i in range(n):
            x=(i+.5)*1600/n;w=1600/n*1.5;hh=h*(.8+rn.random()*.4);st=rn.getstate()
            for dx in(-1600,0,1600):
                rn.setstate(st)
                if -w<x+dx<1600+w:o+=cloud(x+dx,y,w,hh,t,b,1,6)
        o+=f'<rect x="0" y="{y+h*.2}" width="1600" height="400" fill="{b}"/>'
        out(nm,1600,460,o,1.15)
    def kelp(x,h,c,w,seed):
        r=rn.Random(seed);p=[(x,470)];y=470;k=0
        while y>470-h:y-=h/5;k+=1;p.append((x+math.sin(k*1.5+seed)*w*1.1,y))
        ws=[w*.6]+[w]*(len(p)-2)+[1];d=rib(p,ws);i=R(p,[w*.2]*(len(p)-1)+[.5],c[2],'opacity=".7"')+R([(a-w*.28,b) for a,b in p],[w*.12]*(len(p)-1)+[.5],'#fff','opacity=".5"')
        lv=''
        for j in range(1,len(p)-1):
            for s_ in(-1,1):lv+=R([p[j],(p[j][0]+s_*w*1.1,p[j][1]-w*.7),(p[j][0]+s_*w*2,p[j][1]-w*1.6)],[w*.35,w*.62,1],c[1])
        return lv+part(d,c[0],i,c[3],2)
    def coral(x,y,k,c):
        o=T(x,y,k);br=[([(0,10),(-4,-60),(-40,-110),(-46,-160)],[34,28,22,16]),([(0,-10),(14,-80),(46,-120),(48,-176)],[30,26,20,15]),([(-2,-50),(4,-120),(-6,-190)],[24,20,14]),([(-26,-94),(-66,-110),(-84,-150)],[18,16,12]),([(30,-98),(70,-104),(92,-138)],[18,15,12])]
        o+=''.join(S('M'+' L'.join(f'{a:.0f} {b:.0f}' for a,b in cr(q,6)),c[2],w[1]+5) for q,w in br)+''.join(S('M'+' L'.join(f'{a:.0f} {b:.0f}' for a,b in cr(q,6)),c[1],w[1]) for q,w in br)+''.join(S('M'+' L'.join(f'{a-w[1]*.2:.0f} {b:.0f}' for a,b in cr(q,6)),c[0],w[1]*.3,f'opacity=".8" {B(1)}') for q,w in br)
        return o+'</g>'
    K=[('#2f86a8','#2a7494','#5ab4cc','#1a4c74'),('#2a7a98','#256a8a','#58a8c4','#17466c')];K2=[('#3fb898','#2f9a84','#8ae8c4','#14584e'),('#5a96dc','#4a80c4','#a4ccff','#234c8c'),('#9a7ae0','#8464cc','#d0b8ff','#4a2f94')];K3=[('#ff9ccf','#e87cb4','#ffd6ec','#a03a78'),('#ffb878','#ec985a','#ffe2c0','#a4561e'),('#c49cff','#a87ce8','#ecdcff','#5c34a8')]
    for nm,n,hm,w,cols,seed in(('deep_s1',11,250,17,K,3),('deep_s2',8,300,21,K2,5),('deep_s3',5,120,22,K3,9)):
        rn.seed(seed);reset();o='';its=[]
        for i in range(n):its.append(((i+.2+rn.random()*.6)*1600/n,90+rn.random()*hm,cols[i%len(cols)],seed*10+i))
        sand={'deep_s1':('#2a6a9c','#1d4c80'),'deep_s2':('#3a86a8','#245e88'),'deep_s3':('#ffeec8','#d4a878')}[nm];y0={'deep_s1':400,'deep_s2':415,'deep_s3':395}[nm]
        lin('sd',0,y0-20,0,460,(0,sand[0]),(1,sand[1]))
        for dx in(-1600,0,1600):
            for x,h,c,sd in its:
                if -160<x+dx<1760:
                    o+=kelp(x+dx,h+60,c,w,sd)+kelp(x+dx+w*2.4,h*.6+60,c,w*.8,sd+3)
        sdp=f'M0 {y0} C 200 {y0-26} 400 {y0+14} 800 {y0-6} S 1400 {y0+20} 1600 {y0} L 1600 470 L 0 470 Z'
        i=''.join(E(rn.random()*1600,y0+20+rn.random()*50,6+rn.random()*10,3+rn.random()*3,sand[1],'opacity=".6"') for _ in range(40))+R([(0,y0+6),(800,y0),(1600,y0+6)],[8,10,8],'#fff',f'opacity=".5" {B(3)}')
        o+=part(sdp,'url(#sd)',i)
        if nm=='deep_s3':o+=coral(260,430,.62,('#ffd0dc','#ff7f9c','#a02a50'))+coral(900,436,.52,('#ffe6b8','#ffb04a','#a4561e'))+coral(1330,432,.6,('#ecd6ff','#b07cf0','#5a2ca0'))+T(620,428,.5)+P(star(0,0,44,.5),'#ff9a5a','stroke="#a4481e" stroke-width="5" stroke-linejoin="round"')+P(star(-2,-4,22,.5),'#ffd0a0','opacity=".8"')+'</g>'
        out(nm,1600,460,o,1.15)
def forest(o):
    W,H,s=OR[o];p=o=='P';rn.seed(31);reset();k=1.5 if p else 1
    a=sky(W,H,(0,'#091a44'),(.3,'#1c3f8c'),(.55,'#4a7ccc'),(.74,'#9ce0e4'),(1,'#c4f4ea'))+aur(W,H*.2,['#7ff0d4','#c9a6ff','#ff9ccf'],60,105*k,.45)+stars(W,130,H*.48)+moon(W*.76,H*.17,80*k,'#bfefff',('#ffffff','#effcff','#b8e0f4'))
    x,y,r=W*.76,H*.17,80*k;a+=f'<g transform="rotate(-14 {x} {y})">'+S(f'M{x-r*1.9} {y} A {r*1.9} {r*.36} 0 0 0 {x+r*1.9} {y}','#dff8ff',9*k,'opacity=".85"')+'</g>'
    for x,y,w,c in((.05,.47,.24,1),(.32,.42,.26,0),(.6,.46,.25,1),(.9,.43,.28,0)):a+=peak(W*x,H*y,W*w*(1.6 if p else 1),H*.72,*(('#a4c8f8','#6a92dc','#4668bc') if c else ('#b8b4f8','#8480dc','#5a56b8')),.3)
    a+=haze(W,H*.62,H*.1,'#c8f6f4',.7)
    for i in range(12):a+=crystal(W*(.04+rn.random()*.92),H*(.14+rn.random()*.34),(12+rn.random()*12)*k,(18+rn.random()*22)*k,rn.uniform(-26,26),i,1.6)
    out(f'forest{o}_a',W,H,a,s);reset();rn.seed(32)
    b=''
    for q,(x,y,z,c) in enumerate(((.08,.72,.9,1),(.28,.7,1.05,0),(.5,.71,.8,2),(.7,.7,1.15,1),(.92,.715,.95,3))):b+=cluster(W*x,H*y,z*k*.85,c,5,q)
    d=ground(W,H,H*.705,((0,'#58c4c0'),(.3,'#2f8a9c'),(1,'#123f66')),16,'g1');b+=part(d,'url(#g1)',R([(-20,H*.715),(W*.5,H*.71),(W+20,H*.715)],[12,18,12],'#dcfff8',f'opacity=".7" {B(6)}'))
    out(f'forest{o}_b',W,H,b,s);reset();rn.seed(33)
    d=ground(W,H,H*.78,((0,'#54d0b8'),(.3,'#2a9098'),(1,'#0e3a5e')),20,'g2')
    c='';side=((.03,.8,1.15,2),(.2,.785,.6,3),(.82,.785,.7,0),(.98,.8,1.25,1))
    for q,(x,y,z,ci) in enumerate(side):c+=cluster(W*x,H*y,z*k*.9,ci,6,q+50)
    i=R([(-20,H*.79),(W*.5,H*.783),(W+20,H*.79)],[12,18,12],'#e6fff4',f'opacity=".75" {B(6)}')
    m=W*.5;q=lambda t:H*(.783+t*.217);w0=k
    pd=f'M{m+14*w0} {q(0)} C {m-30*w0} {q(.18)} {m-70*w0} {q(.3)} {m-60*w0} {q(.45)} C {m-50*w0} {q(.62)} {m-160*w0} {q(.8)} {m-230*w0} {H+20} L {m+190*w0} {H+20} C {m+170*w0} {q(.8)} {m+150*w0} {q(.62)} {m+110*w0} {q(.45)} C {m+80*w0} {q(.3)} {m+90*w0} {q(.18)} {m+70*w0} {q(0)} Z'
    lin('fp',0,q(0),0,H,(0,'#d8fff6'),(1,'#7cc4d4'))
    i+=part(pd,'url(#fp)',R([(m+80*w0,q(0)),(m+100*w0,q(.45)),(m+200*w0,H)],[16*w0,40*w0,70*w0],'#4a9ab8',f'opacity=".6" {B(6)}')+''.join(P(f'M{W*.5+rn.uniform(-1,1)*(26+t*130)*k:.0f} {H*(.795+t*.2):.0f} l {10+t*16:.0f} {-4-t*5:.0f} l {12+t*16:.0f} {4+t*5:.0f} l {-8-t*8:.0f} {6+t*7:.0f} Z','#5fb0c8','opacity=".7"') for t in [u/26 for u in range(26)]),'#2a7a8c',2.6)
    c+=part(d,'url(#g2)',i)
    for _ in range(60):
        x=rn.random()*W;y=H*(.8+rn.random()*.18)
        if abs(x-W*.5)<(80+(y/H-.78)*900)*k:continue
        c+=tuft(x,y,(.5+(y/H-.78)*4)*k*.8,rn.choice(['#8cf0cc','#4cc0b0','#1f7484']))
    for x,y,z,c0,c1 in((.13,.86,1,'#a8f4e4','#2fa89c'),(.2,.885,.62,'#ffc0e0','#d864a8'),(.87,.865,.9,'#dcb8ff','#8a5ad8'),(.8,.9,.6,'#a8e4ff','#4a8fe0')):c+=mush(W*x,H*y,z*k*.85,c0,c1)
    for i in range(14):
        x=rn.random()*W;y=H*(.84+rn.random()*.13)
        if abs(x-W*.5)<(110+(y/H-.78)*900)*k:continue
        c+=crystal(x,y,16*k,(14+rn.random()*16)*k,rn.uniform(-24,24),i,1.8)
    out(f'forest{o}_c',W,H,c,s)
def mountain(o):
    W,H,s=OR[o];p=o=='P';rn.seed(41);reset();k=1.4 if p else 1
    a=sky(W,H,(0,'#0c0a34'),(.3,'#2c2478'),(.55,'#6a46ac'),(.75,'#e08cc0'),(1,'#ffc8c8'))+stars(W,140,H*.5)
    x,y=(W*.84,H*.15);rad('pla',x-14*k,y-14*k,60*k,(0,'#fff0c8'),(.6,'#f0c47c'),(1,'#b87838'))
    ring=lambda f,q:f'<g transform="rotate(-18 {x} {y})">'+S(f'M{x-84*k} {y} A {84*k} {18*k} 0 0 {f} {x+84*k} {y}','#ffe8b8',q)+'</g>'
    a+=ring(1,9*k)+f'<circle cx="{x}" cy="{y}" r="{44*k}" fill="url(#pla)"/>'+R([(x-42*k,y-10*k),(x,y-2*k),(x+42*k,y-14*k)],[4,8,4],'#c88c4a','opacity=".5"')+ring(0,9*k)
    x2,y2=W*.14,H*.22;rad('plb',x2-8*k,y2-8*k,34*k,(0,'#ffd0b0'),(.6,'#f08a64'),(1,'#a8402c'));a+=f'<circle cx="{x2}" cy="{y2}" r="{25*k}" fill="url(#plb)"/>'
    for x_,y_,w in((.03,.5,.24),(.97,.48,.26),(.22,.42,.26),(.78,.42,.26)):a+=peak(W*x_,H*y_,W*w*(1.6 if p else 1),H*.76,'#a49cf0','#7468cc','#4c429c',.34)
    X,Y=W*.5,H*(.3 if p else .28)
    a+=peak(X,Y,W*(.62 if p else .3),H*.78,'#b4a4fa','#7c68d4','#453a98',.3,'#30266e')
    # observatory
    a+=T(X,Y+18*k,1.15*k);rad('ob',0,-60,190,(0,'#fff3b8',.8),(1,'#ffd86b',0));a+='<circle cx="0" cy="-50" r="190" fill="url(#ob)"/>'
    lin('dm',-60,0,60,0,(0,'#fff8ff'),(.5,'#d8c4f6'),(1,'#8a68cf'));lin('dm2',-56,0,56,0,(0,'#86a8ff'),(.5,'#5b74e6'),(1,'#3436a4'))
    a+=part('M-60 24 L -56 -30 L 56 -30 L 60 24 Z','url(#dm)',''.join(S(f'M{q} {w} q 6 2 13 1 v 8','#8f70cc',2) for q,w in((-44,-16),(-10,4),(22,-14),(32,8))),CL,2.8)+part('M-62 -28 C -62 -104 62 -104 62 -28 Z','url(#dm2)',R([(-46,-36),(-34,-72),(-8,-86)],[4,9,3],'#d9e6ff',f'opacity=".9" {B(3)}')+S('M-20 -28 C -24 -60 -14 -84 0 -90 M26 -28 C 26 -56 16 -80 2 -90','#2b2f94',2.4,'opacity=".6"'),CL,2.8)
    a+='<g transform="rotate(32 6 -66)">'+part('M-9 -132 L 15 -132 L 13 -64 L -7 -64 Z','url(#gld)',R([(-3,-130),(-2,-66)],[4,4],'#fff','opacity=".7"'),'#8a4c1c',2.6)+part('M-13 -142 L 19 -142 L 17 -128 L -11 -128 Z','#8fd3ff','','#2c4f9c',2.6)+'</g>'
    a+=part('M-68 -34 H 68 V -20 H -68 Z','url(#gld)','','#8a4c1c',2.4)+win(-32,0,15,28)+win(32,0,15,28)+part('M-13 24 V -4 C -13 -20 13 -20 13 -4 V 24 Z','#8a5236','',CL,2.4)+'</g>'
    a+=haze(W,H*.66,H*.09,'#f4c4e4',.6)
    out(f'mountain{o}_a',W,H,a,s);reset();rn.seed(42)
    b=''
    for x_,y_,w in((-.02,.58,.2),(.2,.64,.16),(.82,.63,.17),(1.03,.58,.2)):b+=peak(W*x_,H*y_,W*w*(1.5 if p else 1),H*.8,'#8c84e4','#5c50b8','#352c84',.3,'#271f66')
    for x_,y_,q in((.02,.79,.8),(.1,.78,.6),(.18,.775,.45),(.27,.772,.34),(.98,.79,.85),(.9,.78,.6),(.82,.775,.45),(.73,.772,.34)):b+=pine(W*x_,H*y_,q*k,True,('#7a94d8','#2f3f86'),'#1c2458')
    d=ground(W,H,H*.775,((0,'#ffffff'),(.35,'#e2e4ff'),(1,'#9a9cdc')),16)
    i=R([(-20,H*.785),(W*.5,H*.778),(W+20,H*.785)],[12,18,12],'#fff',f'opacity=".95" {B(6)}')
    for y_,q in((.83,20),(.89,30),(.95,36)):i+=R([(-20,H*y_),(W*.3,H*(y_-.012)),(W*.65,H*(y_+.01)),(W+20,H*(y_-.008))],[4,q,q*.7,4],'#8a8cd0',f'opacity=".35" {B(12)}')+R([(-20,H*(y_-.016)),(W*.3,H*(y_-.028)),(W*.65,H*(y_-.006)),(W+20,H*(y_-.024))],[3,q*.5,q*.5,3],'#fff',f'opacity=".9" {B(6)}')
    for _ in range(50):i+=P(spark(round(rn.random()*W),round(H*(.8+rn.random()*.19)),rn.choice([4,6,8])),'#fff','opacity=".9"')
    b+=part(d,'url(#gr)',i)
    for x_,y_,q in((.08,.85,1),(.93,.87,1.15),(.04,.95,1.2),(.98,.96,1.2)):
        rx=62*q*k;b+=part(f'M{W*x_-rx} {H*y_} C {W*x_-rx} {H*y_-rx*.9} {W*x_-rx*.2} {H*y_-rx*1.1} {W*x_+rx*.2} {H*y_-rx*.9} C {W*x_+rx*.8} {H*y_-rx*.9} {W*x_+rx*1.1} {H*y_-rx*.3} {W*x_+rx} {H*y_} Z','#8478c0',R([(W*x_+rx*.8,H*y_-rx),(W*x_+rx*.7,H*y_)],[rx*.6]*2,'#4a3f8c',f'opacity=".7" {B(6)}')+P(f'M{W*x_-rx*1.2} {H*y_-rx*.5} C {W*x_-rx*.6} {H*y_-rx*.4} {W*x_-rx*.4} {H*y_-rx*.7} {W*x_} {H*y_-rx*.55} C {W*x_+rx*.4} {H*y_-rx*.4} {W*x_+rx*.6} {H*y_-rx*.75} {W*x_+rx*1.2} {H*y_-rx*.6} L {W*x_+rx} {H*y_-rx*1.4} L {W*x_-rx} {H*y_-rx*1.4} Z','#fff'),'#352c74',2.8)
    out(f'mountain{o}_b',W,H,b,s)
def stormcloud():
    reset();rn.seed(7);out('stormcloud',520,220,cloud(260,140,380,120,'#8a88b8','#3c3868',1,7,'#d8d4ff'),1.3)
def berg(x,y,w,h):
    pk[0]+=1;k=pk[0];lin(f'be{k}',x-w/2,0,x+w/2,0,(0,'#ffffff'),(.5,'#d4ebff'),(1,'#7ab0ea'))
    d=f'M{x-w*.5} {y} L {x-w*.42} {y-h*.36} L {x-w*.28} {y-h*.5} L {x-w*.18} {y-h*.8} L {x-w*.02} {y-h} L {x+w*.1} {y-h*.74} L {x+w*.24} {y-h*.62} L {x+w*.34} {y-h*.34} L {x+w*.5} {y} Z'
    i=P(f'M{x-w*.02} {y-h} L {x+w*.03} {y-h*.6} L {x-w*.05} {y-h*.36} L {x+w*.06} {y} L {x+w*.6} {y} L {x+w*.4} {y-h*.7} Z','#5a96dc','opacity=".5"')+P(f'M{x-w*.28} {y-h*.5} L {x-w*.2} {y-h*.3} L {x-w*.3} {y} L {x-w*.5} {y} L {x-w*.42} {y-h*.36} Z','#fff','opacity=".8"')+R([(x-w*.5,y),(x,y+4),(x+w*.5,y)],[h*.2]*3,'#5ad0e8',f'opacity=".6" {B(6)}')
    return part(d,f'url(#be{k})',i,'#4a80c0',2.6)
def sea(o):
    W,H,s=OR[o];p=o=='P';rn.seed(31);reset();k=1.5 if p else 1;hz=H*.64
    a=sky(W,H,(0,'#070a30'),(.28,'#17246a'),(.5,'#3a54ac'),(.64,'#8fa4e0'),(1,'#8fa4e0'))+stars(W,170,H*.55)+moon(W*.82,H*.14,62*k,'#dcd8ff',('#ffffff','#f4f0ff','#cfc8f0'))
    a+=peak(W*.1,H*.5,W*.28,hz+6,'#8ea8e8','#5c78c8','#3c549c',.4)+peak(W*.9,H*.48,W*.3,hz+6,'#8ea8e8','#5c78c8','#3c549c',.4)
    out(f'sea{o}_a',W,H,a,s);reset();rn.seed(32)
    lin('wa',0,hz,0,H,(0,'#6ab4e8'),(.25,'#2f74c4'),(1,'#143a80'));b=berg(W*.1,hz+14,W*.24*(1.4 if p else 1),H*.13)+berg(W*.93,hz+14,W*.26*(1.4 if p else 1),H*.16)+berg(W*.36,hz+8,W*.11*(1.3 if p else 1),H*.055)+berg(W*.66,hz+8,W*.13*(1.3 if p else 1),H*.07)
    i=R([(-20,hz+4),(W*.5,hz+2),(W+20,hz+4)],[10,14,10],'#e6f8ff',f'opacity=".8" {B(6)}')
    for x_,w_ in((.1,.24),(.93,.26),(.36,.11),(.66,.13)):i+=E(W*x_,hz+34*k,W*w_*.6,22*k,'#d8f0ff',f'opacity=".45" {B(6)}')
    for _ in range(90):
        y_=hz+12+rn.random()**1.4*(H*.24);t=(y_-hz)/(H*.24);w_=(16+t*70)*k;x_=rn.random()*W;i+=R([(x_-w_,y_+2),(x_,y_-3),(x_+w_,y_+2)],[.5,2.5+t*5,.5],rn.choice(['#d8f4ff','#a4dcff','#ffffff']),f'opacity="{.25+rn.random()*.5:.2f}"')
    b+=part(f'M-20 {hz} H {W+20} V {H+20} H -20 Z','url(#wa)',i)
    out(f'sea{o}_b',W,H,b,s);reset();rn.seed(33)
    y0=H*.775;d=f'M-20 {y0+10} L {W*.08} {y0-6} L {W*.2} {y0+8} L {W*.33} {y0-4} L {W*.47} {y0+8} L {W*.6} {y0-4} L {W*.74} {y0+8} L {W*.88} {y0-6} L {W+20} {y0+8} L {W+20} {H+20} L -20 {H+20} Z';lin('ic',0,y0,0,H,(0,'#ffffff'),(.3,'#dff0ff'),(1,'#8ab4e8'))
    c=f'<path d="{d}" transform="translate(0 {26*k})" fill="#4a90d0"/><path d="{d}" transform="translate(0 {20*k})" fill="#8ccaf2"/>'
    i=''
    for x_ in(.12,.4,.66,.9):i+=R([(W*x_,y0),(W*(x_+.05),H*.88),(W*(x_-.02),H)],[10,70*k,30],'#fff',f'opacity=".7" {B(12)}')
    i+=S(f'M{W*.16} {H*.85} L {W*.25} {H*.87} L {W*.27} {H*.92} M{W*.25} {H*.87} L {W*.33} {H*.86} M{W*.8} {H*.83} L {W*.72} {H*.86} L {W*.75} {H*.91} M{W*.72} {H*.86} L {W*.64} {H*.855}','#7ab4ea',3.4,'opacity=".8"')
    for _ in range(40):i+=P(spark(round(rn.random()*W),round(H*(.8+rn.random()*.19)),rn.choice([4,6,8])),'#fff','opacity=".95"')
    c+=part(d,'url(#ic)',i,'#ffffff',4)
    for x_,y_,q in((.04,.83,1),(.96,.85,1.1),(.02,.94,1.2),(.98,.96,1.3)):c+=T(W*x_,H*y_,q*k)+cloud(0,0,150,46,'#ffffff','#a8ccf4',1,5)+'</g>'
    for x_,y_,q in((.09,.85,.4),(.92,.875,.45)):c+=crystal(W*x_,H*y_,60*q*k,130*q*k,-8,0)+crystal(W*x_+26*k*q,H*y_+4,44*q*k,80*q*k,14,0)
    out(f'sea{o}_c',W,H,c,s)
def deep(o):
    W,H,s=OR[o];p=o=='P';rn.seed(91);reset();k=1.4 if p else 1
    a=sky(W,H,(0,'#8fe8f4'),(.18,'#48b4e4'),(.5,'#2a74c8'),(.8,'#1c4a9c'),(1,'#163a80'))
    lin('ry',0,0,0,H*.95,(0,'#ffffff',.5),(1,'#ffffff',0))
    for x_,w in((.08,.05),(.26,.08),(.47,.05),(.63,.1),(.85,.06)):a+=P(f'M{W*x_} -10 L {W*(x_+w)} -10 L {W*(x_+w*2.6+.06)} {H} L {W*(x_+.04)} {H} Z','url(#ry)',f'{B(12)}')
    a+=R([(-20,14),(W*.3,26),(W*.6,8),(W+20,22)],[24,34,26,34],'#e6fcff',f'opacity=".8" {B(12)}')
    for x_,y_,w in((.1,.72,.3),(.9,.7,.34),(.5,.8,.4)):a+=peak(W*x_,H*y_,W*w*(1.4 if p else 1),H*.95,'#3f88cc','#2c68b0','#1e4c90',0)
    fishc=(('#ffd27a','#f08a3c'),('#ffb0d4','#e0609c'),('#bff0ff','#5ab0ec'))
    for q in range(9):
        x_,y_=W*rn.random(),H*(.25+rn.random()*.45);f=rn.choice(fishc);z=(.35+rn.random()*.4)*k;lin(f'fi{q}',0,-20,0,20,(0,f[0]),(1,f[1]))
        a+=f'<g opacity=".75" transform="translate({x_:.0f} {y_:.0f}) scale({z})">'+P('M34 0 C 50 -18 62 -20 66 -20 C 60 -6 60 6 66 20 C 60 20 50 18 34 0 Z',f[1])+P('M-44 0 C -26 -30 14 -28 40 0 C 14 28 -26 30 -44 0 Z',f'url(#fi{q})')+'<circle cx="-24" cy="-4" r="4.6" fill="#1a1440"/><circle cx="-25.500" cy="-5.500" r="1.600" fill="#fff"/></g>'
    out(f'deep{o}_a',W,H,a,s)
def vsky(o):
    W,H,s=OR[o];p=o=='P';rn.seed(8);reset();k=1.4 if p else 1
    a=sky(W,H,(0,'#4a42c0'),(.25,'#9a70dc'),(.5,'#f0a4d4'),(.7,'#ffd6c0'),(1,'#fff0d8'))+stars(W,40,H*.2,3)
    x,y,r=W*.77,H*.32,70*k;rad('sg',x,y,r*4.6,(0,'#fff8d8',.95),(.25,'#ffe6a8',.6),(1,'#ffb890',0));a+=f'<circle cx="{x}" cy="{y}" r="{r*4.6}" fill="url(#sg)"/><circle cx="{x}" cy="{y}" r="{r}" fill="#fffae0"/>'
    for x_,y_,w,h in((.15,.2,.3,60),(.5,.12,.26,46),(.92,.18,.3,54),(.35,.36,.3,50),(.05,.42,.26,56)):a+=cloud(W*x_,H*y_,W*w,h*k,'#fff2fa','#e0a8dc',.85,7)
    out(f'valley{o}_a',W,H,a,s)
if __name__=='__main__':
    w=sys.argv[1:]
    for o in 'LP':
        for f in(academy,lake,flight,forest,mountain,sea,deep,vsky):
            if not w or f.__name__ in w:f(o)
    if not w or 'strips' in w:strips();stormcloud()
