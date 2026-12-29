"""Edit the blue mix. Integer timeline in 60ths. No motion interpolation."""
import sys, subprocess, json
from pathlib import Path
from functools import lru_cache
from PIL import Image
from bisect import bisect_right

STEPS = [280,300,320,340,360,370,380,390,400,410,420,430,440]
FINAL, FRAME, WALK, NAME, END = 462,524,646,1014,1170
# Short version opens on the mixing well and cuts directly to the frame on the wall.
def timeline(mode):
    if mode=='short':
        return [*range(96,278),*range(280,462,2),*range(462,524),*range(WALK+213,NAME),*range(NAME,END)]
    return range(0, WALK+420, 2) if mode=='store' else range(END)

def ease(a,b,n):
    u=max(0,min((n-a)/(b-a),1))
    return u*u*(3-2*u)

class Edit:
    def __init__(self,mode,root):
        self.mode=mode
        self.store=mode=='store'
        self.size=(886 if self.store else 1080,1920)
        self.rate=30 if self.store else 60
        self.root=Path(root)
        self.d=self.root/('store' if self.store else 'reels')
        self.meta=json.loads((self.d/'meta.json').read_text())
        self.title=self.root/'titles'
        assert self.meta['art'][0]==218 and len(self.meta['art'])==15
        self.walk=self.root/'wall'/self.d.name
        self.frames=timeline(mode)

    @lru_cache(12)
    def source(self,p):
        pic=Image.open(p)
        pic.load()
        return pic

    def take(self,f):
        return self.source(self.d/f'f{f:05}.jpg')

    def lens(self,im,z=1,cx=.5,cy=.5):
        w,h=im.size
        if z==1 and im.size==self.size: return im.copy()
        a,b=w/max(1,z),h/max(1,z)
        x=min(w-a,max(0,cx*w-a/2))
        y=min(h-b,max(0,cy*h-b/2))
        return im.resize(self.size,Image.Resampling.BICUBIC,box=(x,y,x+a,y+b))

    def text(self,im,key,y,amount=1):
        if amount<=0: return im
        label=self.source(self.title/(key+'.png'))
        mask=label.getchannel('A')
        if amount<1: mask=mask.point(lambda x:round(x*amount))
        im.paste(label,(0,round(y-label.height/2)),mask)
        return im

    def card(self,n):
        im=self.source(self.title/'paper.png').resize(self.size,Image.Resampling.LANCZOS)
        t=ease(0,32,n)
        w=1100-round(42*t)
        palette=self.source(self.title/'board.png')
        a=palette.resize((w,round(w*palette.height/palette.width)),Image.Resampling.LANCZOS)
        im.paste(a,((1080-w)//2,round(267-16*(1-t))),a)
        return self.text(im,'cta',981,ease(10,25,n))

    def shot(self,n):
        short=self.mode=='short'
        if n<218:
            im=self.source(self.root/(self.d.name+'-pickup')/f'f{n:05}.jpg') if n<92 else self.take(n)
            if self.store: return self.lens(im)
            if short:
                u=ease(117,185,n)
                return self.lens(im,2.04-1.04*u,.61-.11*u,.56-.06*u)
            # Settle on both swatches during the stir. Pull back before the game's starburst.
            u=ease(32,100,n)
            v=ease(134,193,n)
            z=1.26+.10*u-.36*v
            im=self.lens(im,z,.5,(.518+.010*u)*(1-v)+.5*v)
            return self.text(im,'hook',430,1-ease(118,141,n))
        if n<FRAME:
            marks=self.meta['art']
            if n<280: f=n
            elif n<FINAL: f=marks[bisect_right(STEPS,n)]+54
            else: f=marks[-1]+n-FINAL
            im=self.take(f)
            if self.store: return self.lens(im)
            # Each new layer arrives in register with the previous one.
            u=ease(218,518,n)
            im=self.lens(im,1.31-.058*u,.5,.51)
            return self.text(im,'build',337,ease(219,234,n)*(1-ease(328,351,n))) if not short else im
        if n<WALK:
            return self.lens(self.take(self.meta['done']+42+n-FRAME))
        if n<NAME or self.store:
            f=(n-WALK)//(2 if self.store else 1)
            im=self.source(self.walk/f'f{f:05}.jpg').crop((0,0,*self.size))
            if not self.store and not short:
                self.text(im,'wall',429,ease(648,661,n)*(1-ease(731,748,n)))
            return im
        return self.card(n-NAME)

    def encode(self,dest,hold_from=NAME+33):
        rate=self.rate
        opts=['-level:v','4.0','-b:v','11M','-maxrate','12M','-bufsize','12M'] if self.store else ['-level:v','4.2','-crf','16','-maxrate','32M','-bufsize','40M']
        cmd=['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{self.size[0]}x1920','-r',str(rate),'-i','-','-filter_threads','1','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-threads','3','-preset','veryfast','-profile:v','high','-refs','4','-g',str(2*rate),'-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-color_range','tv',*opts,dest]
        with subprocess.Popen(cmd,stdin=subprocess.PIPE) as enc:
            card=None
            for j,n in enumerate(self.frames):
                if j%120==0:print(j,n,flush=True)
                if card is None: raw=self.shot(n).tobytes()
                if n>=hold_from and not self.store:card=raw
                enc.stdin.write(raw)
        if enc.returncode:raise RuntimeError('Encoder failed')
if __name__=='__main__':
    e=Edit(*sys.argv[1:3])
    if sys.argv[3]=='review':
        sheet=Image.new('RGB',(6*216,3*384))
        for j,n in enumerate([0,38,66,110,142,168,195,210,225,255,318,412,494,600,681,1015,1034,1080]):
            sheet.paste(e.shot(n).resize((216,384)),(j%6*216,j//6*384))
        sheet.save(e.root/(e.mode+'-review.jpg'),quality=94)
    else:e.encode(sys.argv[3])
