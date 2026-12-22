# prev.py out char layer,layer,... [bg]
import sys,json
from PIL import Image
D=__import__('os').path.dirname(__import__('os').path.abspath(__file__));o,c,ls=sys.argv[1:4];r=json.load(open(D+'/rigs.json'))[c];w,h=map(int,r['vb'])
im=Image.new('RGBA',(w+120,h+60),(120,105,205,255))
for l in ls.split(','):
    x,y,a,b=r['l'][l];i=Image.open(f'{D}/img/{c}__{l}.webp').convert('RGBA').resize((max(1,round(a)),max(1,round(b))));im.alpha_composite(i,(max(0,round(x)+60),max(0,round(y)+30)))
im.convert('RGB').save(o)
