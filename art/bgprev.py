import sys
from PIL import Image
D=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','img','');fs=[]
for n,ls in(('academy','abc'),('lake','ab'),('forest','abc'),('mountain','ab'),('sea','abc'),('flight','a'),('deep','a'),('valley','a')):
    for o in 'LP':
        im=None
        for l in ls:
            i=Image.open(f'{D}{n}{o}_{l}.webp').convert('RGBA');im=i if im is None else Image.alpha_composite(im,i)
        if n in('flight','deep'):
            for q in '123':
                s=Image.open(f'{D}{n}_s{q}.webp').convert('RGBA')
                if o=='P':s=s.crop((0,0,int(im.width),s.height))
                s=s.resize((im.width,int(s.height*im.width/s.width)));im.alpha_composite(s,(0,im.height-s.height))
        im.convert('RGB').save(f'/tmp/b_{n}{o}.png')
