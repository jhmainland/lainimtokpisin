"""Cuts John's Timor pictures into the files in tetum/art, tetum/covers and guide/flag.webp. Crops and lays flat only: nothing is redrawn.
Use: python3 tools/tetum-art.py FLAG LIGHTHOUSE VILLAGE STORM OBJECTS  (the five PNG files)"""
import sys,json,pathlib,numpy as np
from PIL import Image
from scipy import ndimage as nd
T=pathlib.Path(__file__).resolve().parents[1]/'tetum';flag,light,village,storm,objs=sys.argv[1:6];out={}
def tight(i):return i.crop(i.getchannel('A').point(lambda v:255*(v>40)).getbbox())
def save(i,n,q=86):i.save(T/n,'WEBP',quality=q,method=6);out[n]=i.size
i=tight(Image.open(flag));save(i.resize((820,round(820*i.height/i.width)),Image.LANCZOS),'guide/flag.webp',88)
for f,n in((light,'farol'),(storm,'ilha')):save(tight(Image.open(f)),f'art/{n}.webp',74)
Image.open(village).convert('RGB').crop((130,300,880,975)).save(T/'covers/vol-1.webp','WEBP',quality=86);S=Image.open(objs);A=np.array(S);L,_=nd.label(A[:,:,3]>100,np.ones((3,3)));sl=nd.find_objects(L)
# a point inside each object, and the figure number printed beside it on the plate
for n,(x0,y0,x1,y1) in {'fig-1':(386,40,689,491),'fig-3':(646,17,884,276),'fig-4':(688,280,879,440),'fig-5':(31,22,187,271),'fig-6':(268,359,413,531),'fig-7':(908,34,1042,218),'fig-8':(910,237,1037,429),'fig-9':(100,886,380,1467),'fig-10':(633,1266,1035,1450),'fig-11':(399,1158,609,1462),'fig-12':(391,928,555,1128),'fig-13':(581,1006,774,1132),'fig-14':(791,998,1018,1249),'fig-15':(43,339,245,532),'fig-16':(593,475,864,972),'fig-17':(877,446,1053,963),'fig-18':(25,545,154,1015)}.items():
    keep=np.zeros(L.shape,bool);best=max(range(len(sl)),key=lambda k:(L[y0:y1,x0:x1]==k+1).sum())+1
    for k,(ys,xs) in enumerate(sl):
        if k+1==best or(n=='fig-9' and xs.start>=x0 and xs.stop<=x1 and ys.start>=y0 and ys.stop<=y1 and (L[sl[k]]==k+1).sum()>60 and not(xs.stop<142 and 1110<ys.start<1150)):keep|=L==k+1
    if n=='fig-18':  # the hole in the handle keeps its paper: leave it as it is
        pass
    m=nd.gaussian_filter(nd.binary_dilation(keep,iterations=2).astype(float),.7);a=A.copy();a[:,:,3]=(a[:,:,3]*np.clip(m*1.2,0,1)).astype('uint8');i=Image.fromarray(a).crop((max(0,x0-6),max(0,y0-6),x1+6,y1+6));i=tight(i)
    if n=='fig-18':i=i.rotate(90,expand=True);i=i.resize((260,round(260*i.height/i.width)),Image.LANCZOS)
    save(i,f'art/{n}.webp',90)
print(json.dumps(out))
