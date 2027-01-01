"""The second set of John's Tetum pictures: trims the empty border and saves for the web. Nothing is redrawn.
Use: python3 tools/tetum-scenes.py BUFFALO COOKING GAME MAN GATE BOAT WATER  (the seven PNG files)"""
import sys,pathlib
from PIL import Image
T=pathlib.Path(__file__).resolve().parents[1]/'tetum/art'
for f,n in zip(sys.argv[1:8],('karau','tein','uma-laran','mane','odamatan','ro','bee')):
    i=Image.open(f).convert('RGBA');a=i.getchannel('A');lo,hi=a.getextrema()
    a=a.point(lambda v:0 if v<24 else v);i.putalpha(a);i=i.crop(a.point(lambda v:255*(v>40)).getbbox());w=min(i.width,{'mane':760}.get(n,1480));i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(T/f'{n}.webp','WEBP',quality=74 if n not in('bee','mane') else 84,method=6);print(n,i.size,(lo,hi),(T/f'{n}.webp').stat().st_size//1024)
