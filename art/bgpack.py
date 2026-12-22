import glob,os,sys
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));os.makedirs(D+'/../img',exist_ok=True)
for f in glob.glob(D+'/bout/*.png'):
    n=os.path.basename(f)[:-4]
    if sys.argv[1:] and not any(n.startswith(p) for p in sys.argv[1:]):continue
    im=Image.open(f).convert('RGBA')
    if im.getchannel('A').getextrema()[0]==255:im=im.convert('RGB')
    im.save(f'{D}/../img/{n}.webp',quality=82,alpha_quality=85,method=5)
