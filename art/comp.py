import json,sys
from PIL import Image
D=__import__('os').path.dirname(__import__('os').path.abspath(__file__));r=json.load(open(D+'/rigs.json'))
def mk(o,seq,bg=(120,105,205,255),pad=60):
    c0=seq[0][0];w,h=r[c0]['vb'];im=Image.new('RGBA',(int(w)+2*pad,int(h)+2*pad),bg)
    for c,l in seq:
        x,y,a,b=r[c]['l'][l];i=Image.open(f'{D}/img/{c}__{l}.webp').convert('RGBA').resize((max(1,round(a)),max(1,round(b))));im.alpha_composite(i,(max(0,round(x)+pad),max(0,round(y)+pad)))
    im.convert('RGB').save(o)
O=['sh','tail','capa','wingL','wingR','hip','body','wingL','scarf','flip','head','eyes','front']
if __name__=='__main__':
    ch=['olivia','bunny','fox','penguin','brisa','marea','bruma','brumac','egg','ped']
    fs=[]
    for c in ch:
        seq=[(c,l) for l in (['sh','tail','body','wingL','wingR','flip','scarf','head','eyes','front']) if l in r[c]['l']];mk(f'/tmp/f_{c}.png',seq);fs.append(f'/tmp/f_{c}.png')
    base=[('drg','sh'),('drgf00','tail'),('drgw0','wingL'),('drgw0','wingR'),('drg','body')];top=[('drg','arms')]
    hd=[('drgf00','head'),('drg','eyes')]
    for i,(bk,nk,fa,he) in enumerate((('capa','bufanda','gafas','lazo'),(None,'collar',None,'corona'),(None,None,None,'gorro'),(None,None,None,'diadema'))):
        s=base[:]
        if bk:s.insert(4,('acc',bk))
        s+=([('acc',nk)] if nk else [])+top+hd+([('acc',fa)] if fa else [])+[('acc',he)]
        mk(f'/tmp/f_a{i}.png',s,pad=120);fs.append(f'/tmp/f_a{i}.png')
    import subprocess;subprocess.run(['python3','/root/tools/sheet.py','/tmp/f.png','390','5']+fs)
