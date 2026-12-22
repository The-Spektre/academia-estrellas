import numpy as np,os
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))
k=np.asarray(Image.open(D+'/bout/vk.png').convert('RGB'));w=np.asarray(Image.open(D+'/bout/vw.png').convert('RGB'))
a=255-(w.astype(np.int16)-k).mean(2).clip(0,255);al=a.astype(np.float32)[...,None]
c=np.where(al>0,k.astype(np.float32)*255/np.maximum(al,1),0).clip(0,255).astype(np.uint8)
Image.fromarray(np.dstack([c,a.astype(np.uint8)]),'RGBA').save(D+'/../img/valley_over.webp',quality=84,alpha_quality=90,method=5)
print(os.path.getsize(D+'/../img/valley_over.webp'))
