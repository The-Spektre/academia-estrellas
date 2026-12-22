# crops rendered layers, writes webp + rigs.json
import json,os,sys,glob
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));pre=sys.argv[1:]
R=json.load(open(D+'/rigs.json')) if os.path.exists(D+'/rigs.json') else {}
os.makedirs(D+'/img',exist_ok=True)
for jf in sorted(glob.glob(D+'/svg/*.json')):
    c=os.path.basename(jf)[:-5]
    if pre and c not in pre:continue
    r=json.load(open(jf));L={}
    for f in sorted(glob.glob(f'{D}/out/{c}__*.png')):
        n=os.path.basename(f)[:-4].split('__')
        if len(n)==3:continue
        im=Image.open(f).convert('RGBA');bb=im.getchannel('A').point(lambda v:255 if v>3 else 0).getbbox()
        if not bb:continue
        im.crop(bb).save(f'{D}/img/{c}__{n[1]}.webp',quality=86,alpha_quality=90,method=5)
        s=r['scale'];L[n[1]]=[round(bb[0]/s-r['pad'],1),round(bb[1]/s-r['pad'],1),round((bb[2]-bb[0])/s,1),round((bb[3]-bb[1])/s,1)]
        mf=f'{D}/out/{c}__{n[1]}__mask.png'
        if os.path.exists(mf):
            m=Image.open(mf).convert('RGB').crop(bb)
            if m.getbbox():m.resize((m.width//2,m.height//2)).save(f'{D}/img/{c}__{n[1]}__mask.webp',quality=70,method=5);
    R[c]={'vb':r['vb'],'l':L}
json.dump(R,open(D+'/rigs.json','w'),separators=(',',':'))
