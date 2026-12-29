"""Both 9:16 edits. All frame numbers are 60 Hz, including audio cue positions."""
from pathlib import Path
from bisect import bisect_right
import json
import sys
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'blue'))
from cut import Edit, ease

# Round, tap take, first frame after cutting out the replay on Mix, last frame + 1.
ROUNDS = [(0,0,121,251),(1,82,107,187),(2,101,132,286)]
HANG = [360,432,468,486,504,540,576,612,648,684]
ART = [258,264,270,276,282,288,294,300,306,312,318,324,330]
SIGN = {'mix':sum(t+b-a for _,t,a,b in ROUNDS), 'museum':1152}
CARD = 144

class Reel(Edit):
    def __init__(self,mode,root):
        self.mode=mode
        self.root=Path(root)
        self.title=self.root/'titles'
        self.size=(1080,1920)
        self.rate=60
        self.frames=range(SIGN[mode]+CARD)
        self.store=False
        if mode=='museum':
            self.d=self.root/'wave/reels'
            self.art=json.loads((self.d/'meta.json').read_text())['art']
            self.lobby=sorted((self.root/'lobby').glob('*.jpg'))

    def mix(self,n):
        for j,t,a,b in ROUNDS:
            if n<t+b-a: break
            n-=t+b-a
        f=n if n<t else n-t+a
        pic=self.source(self.root/'colour'/str(j)/f'f{f:03}.jpg')
        if j==0:
            # Begin inside the swirl. Reveal the target as the paint jumps to it.
            u=ease(11,70,n)
            return self.lens(pic,2.32-1.32*u,.457+.043*u,.494+.006*u)
        if j==1:
            u=ease(38,96,n)*(1-ease(113,160,n))
            return self.lens(pic,1.0+.65*u,.5-.043*u,.5)
        u=ease(69,129,n)*(1-ease(136,194,n))
        return self.lens(pic,1.0+.89*u,.5-.043*u,.5)

    def stage(self,i):
        return self.source(self.root/'room'/f'{i:02}.jpg')

    def walk(self,f):
        return self.source(self.root/'move'/f'f{f:03}.jpg').crop((0,0,*self.size))

    def museum(self,n):
        if n<108:
            return self.text(self.walk(n+16),'one',443,1-ease(93,107,n))
        if n<144:
            # Keep the wall and the empty frame in register with the completed room.
            return self.lens(self.stage(0),1.60+.096*ease(97,152,n),.5,.493)
        if n<216:
            u=ease(151,214,n)
            return self.lens(self.take(86+n-144),1.34-.11*u,.5,.54-.02*u)
        if n<360:
            if n<258: f=self.art[0]+n-216
            elif n<336: f=self.art[bisect_right(ART,n)]+54
            else: f=self.art[-1]+n-305
            return self.lens(self.take(f),1.32-.076*ease(219,360,n),.5,.51)
        if n<720:
            i=bisect_right(HANG,n)
            u=1-ease(330,720,n)
            return self.lens(self.stage(i),1+.58*u,.5,.493)
        if n<1008:
            return self.walk(n-720)
        # A second locked shot in the Lobby as new exhibits open.
        i=bisect_right([1008,1044,1062,1080,1098,1116,1134],n)
        im=self.lens(self.source(self.lobby[i]),1.08-.08*ease(1008,1152,n),.5,.49)
        return self.text(im,'more',443,ease(1008,1018,n)*(1-ease(1138,1152,n)))

    def shot(self,n):
        if n>=SIGN[self.mode]: return self.card(n-SIGN[self.mode])
        return self.mix(n) if self.mode=='mix' else self.museum(n)

    def cover(self):
        if self.mode=='mix':
            return self.text(self.mix(10),'mix',469)
        return self.text(self.walk(29),'one',472)

    def proofs(self):
        picks=([0,10,27,42,60,82,103,128,146,176,202,216,235,258,280,295,340,370,387,410,428,442,458,488,526,546,561,580,604,645] if self.mode=='mix'
               else [0,48,105,109,145,163,196,221,260,320,351,364,441,483,512,562,592,630,673,707,721,795,869,940,1006,1022,1079,1121,1159,1200])
        sheet=Image.new('RGB',(6*198,5*352))
        for i,n in enumerate(picks):
            sheet.paste(self.shot(n).resize((198,352)),(i%6*198,i//6*352))
        sheet.save(self.root/(self.mode+'-proof.jpg'),quality=94)

if __name__=='__main__':
    reel=Reel(*sys.argv[1:3])
    if sys.argv[3]=='proof': reel.proofs()
    else:
        reel.cover().save(sys.argv[3]+'-cover.jpg',quality=96,subsampling=0)
        reel.encode(str(reel.root/(reel.mode+'-video.mp4')), hold_from=SIGN[reel.mode]+33)
