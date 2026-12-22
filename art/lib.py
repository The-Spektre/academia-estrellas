import math,random
random.seed(4)
defs=[];cid=[0]
def cr(pts,n=14):
    P=[pts[0]]+list(pts)+[pts[-1]];o=[]
    for i in range(1,len(P)-2):
        a,b,c,d=P[i-1:i+3]
        for k in range(n):
            t=k/n
            o.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    o.append(tuple(pts[-1]));return o
def interp(ws,t):
    x=t*(len(ws)-1);i=min(int(x),len(ws)-2);f=x-i;f=f*f*(3-2*f);return ws[i]*(1-f)+ws[i+1]*f
def smooth(p):  # closed/open polyline -> quadratic smoothing
    s=f'M{p[0][0]:.1f} {p[0][1]:.1f}'
    for i in range(1,len(p)-1):
        mx,my=(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2
        s+=f'Q{p[i][0]:.1f} {p[i][1]:.1f} {mx:.1f} {my:.1f}'
    return s+f'L{p[-1][0]:.1f} {p[-1][1]:.1f}'
def rib(pts,ws,n=8):
    c=cr(pts,n);L=[];R=[]
    for i,(x,y) in enumerate(c):
        a=c[max(0,i-1)];b=c[min(len(c)-1,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy) or 1
        w=interp(ws,i/(len(c)-1))/2;L.append((x-dy/l*w,y+dx/l*w));R.append((x+dy/l*w,y-dx/l*w))
    return smooth(L)+smooth(R[::-1]).replace('M','L',1)+'Z'
def P(d,f,extra=''):return f'<path d="{d}" fill="{f}" {extra}/>'
def S(d,c,w=3,extra=''):return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def R(pts,ws,c,extra=''):return P(rib(pts,ws),c,extra)
def lin(id,x1,y1,x2,y2,*st):
    defs.append(f'<linearGradient id="{id}" gradientUnits="userSpaceOnUse" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">'+''.join(f'<stop offset="{o}" stop-color="{c}"'+(f' stop-opacity="{a[0]}"' if a else '')+'/>' for o,c,*a in st)+'</linearGradient>')
def rad(id,x,y,r,*st):
    defs.append(f'<radialGradient id="{id}" gradientUnits="userSpaceOnUse" cx="{x}" cy="{y}" r="{r}">'+''.join(f'<stop offset="{o}" stop-color="{c}"'+(f' stop-opacity="{a[0]}"' if a else '')+'/>' for o,c,*a in st)+'</radialGradient>')
def part(d,fill,inner='',line=None,lw=2.6):
    cid[0]+=1;k=f'c{cid[0]}'
    defs.append(f'<clipPath id="{k}"><path d="{d}"/></clipPath>')
    return P(d,fill)+f'<g clip-path="url(#{k})">{inner}</g>'+(S(d,line,lw) if line else '')
for b in(1,3,6,12,24):defs.append(f'<filter id="b{b}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="{b}"/></filter>')
B=lambda n:f'filter="url(#b{n})"'
def star(cx,cy,r,k=.5,rot=0):
    q=[]
    for i in range(10):
        a=-math.pi/2+i*math.pi/5+rot;rr=r*k if i%2 else r;q.append((cx+math.cos(a)*rr,cy+math.sin(a)*rr))
    # rounded
    s=''
    for i in range(10):
        p0,p1,p2=q[i-1],q[i],q[(i+1)%10];f=.28
        a=(p1[0]+(p0[0]-p1[0])*f,p1[1]+(p0[1]-p1[1])*f);b=(p1[0]+(p2[0]-p1[0])*f,p1[1]+(p2[1]-p1[1])*f)
        s+=('M' if i==0 else 'L')+f'{a[0]:.1f} {a[1]:.1f}Q{p1[0]:.1f} {p1[1]:.1f} {b[0]:.1f} {b[1]:.1f}'
    return s+'Z'
def spark(cx,cy,r):
    e=r*.12;return f'M{cx} {cy-r}Q{cx+e} {cy-e} {cx+r} {cy}Q{cx+e} {cy+e} {cx} {cy+r}Q{cx-e} {cy+e} {cx-r} {cy}Q{cx-e} {cy-e} {cx} {cy-r}Z'

import os,json,re
A2=os.path.dirname(os.path.abspath(__file__))
RIG={}
def gld():defs.append('<linearGradient id="gld" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#ffcf5c"/><stop offset="1" stop-color="#e2952f"/></linearGradient>')
BASE=list(defs)
def reset():
    defs[:]=BASE;gld()
def emit(char,vb,layers,scale=1,mask=None):
    """vb=(x,y,w,h). layers=[(name,inner)]. mask={layer:[(hexes..)x3]} writes a recolour mask too."""
    d='<defs>'+''.join(defs)+'</defs>'
    pad=80
    for n,s in layers:
        def w(name,body,dd):
            open(f'{A2}/svg/{name}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb[0]-pad} {vb[1]-pad} {vb[2]+2*pad} {vb[3]+2*pad}" width="{(vb[2]+2*pad)*scale}" height="{(vb[3]+2*pad)*scale}">{dd}{body}</svg>')
        w(f'{char}__{n}',s,d)
        if mask:
            g=mask(n)
            def rp(m):
                h=m.group(0).lower()
                for k,st in enumerate(g):
                    if h in st:return ('#ff0000','#00ff00','#0000ff')[k]
                return '#000000'
            f=lambda t:re.sub(r'#[0-9a-fA-F]{6}\b',rp,re.sub(r'#fff(?=["\'])','#ffffff',t))
            w(f'{char}__{n}__mask',f(s),f(d))
    RIG[char]={'vb':[vb[2],vb[3]],'pad':pad,'scale':scale}
    json.dump(RIG[char],open(f'{A2}/svg/{char}.json','w'))
