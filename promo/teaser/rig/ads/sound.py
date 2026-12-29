"""60 fps picture, 800 stereo samples per frame. All sound is from the game."""
import sys
import json
import subprocess
from pathlib import Path
import numpy as np
from edit import ROUNDS, SIGN, CARD, HANG, ART

mode, root = sys.argv[1:3]
root = Path(root)
assets = Path(__file__).resolve().parents[4]/'assets'
sr = 48000
end = SIGN[mode] + CARD
master = np.zeros((800*end,2),np.float32)

def read(path,start=0,duration=8):
    args=['ffmpeg','-v','error','-ss',str(start),'-i',str(path),'-t',str(duration),
          '-ac','2','-ar',str(sr),'-f','f32le','-']
    data=subprocess.check_output(args)
    return np.frombuffer(data,dtype=np.float32).reshape(-1,2)

def gain(db):
    return 10**(db/20)

def ramp(t,a,b):
    v=np.clip((t-a)/(b-a),0,1)
    return v*v*(3-2*v)

def cue(source,frame,db,attack=.003,fade=.05,pan=0,rate=1):
    if rate!=1:
        x=np.arange(len(source))
        source=np.stack([np.interp(np.arange(0,len(x),rate),x,y) for y in source.T],axis=1)
    first=frame*800
    a=source[:len(master)-first]
    t=np.arange(len(a))/sr
    env=gain(db)*ramp(t,0,attack)*(1-ramp(t,len(a)/sr-fade,len(a)/sr))
    master[first:first+len(a)]+=a*env[:,None]*np.sqrt([1-pan,1+pan])

kit=read(assets/'sfx/sfx.mp3',0,18)
def fx(start,duration):
    return kit[round(start*sr):round((start+duration)*sr)]

plop=fx(8.5268,.195)
wood=fx(7.0268,.215)
paper=fx(7.9068,.49)
squish=read(assets/'sfx-opt/options.mp3',15.0599,.24)

if mode=='mix':
    # Cut each replay out of the recorded effects too. Keep the natural harp tail
    # over the next cut and bring the quieter wet sounds closer to the listener.
    pos=0
    for j,t,a,b in ROUNDS:
        folder=root/'colour'/str(j)
        raw=read(folder/'audio-0.wav')
        meta=json.loads((folder/'meta.json').read_text())
        if t:
            cue(raw[4*800:t*800],pos,3)
            for i,f in enumerate(meta['taps']):
                pan=(i-1)*.11
                cue(squish,pos+f+15,-16,fade=.09,pan=pan,rate=.84+.06*i)
                cue(plop,pos+f+19,-14,pan=pan,rate=.78+.07*i)
        spin=pos+t
        wet=fx(3.56+j*.99,.87)
        cue(wet,spin,-11,attack=.075,fade=.42,rate=.92 if j else 1.18)
        cue(raw[a*800:min(len(raw),(b+19)*800)],spin,-3,fade=.29)
        # Match the landing of the colored dab on the swatch.
        cue(plop,spin+int(meta['stir']+68)-a,-16,rate=1.10)
        pos+=t+b-a
    cue(wood,SIGN[mode],-11,rate=.9)
    cue(paper,SIGN[mode]-5,-10,fade=.14)
    cue(plop,SIGN[mode]+15,-15,rate=.82)
    cue(fx(14.8868,2.06),SIGN[mode]+15,-14,fade=1.28)
    # The same little wet pickup that leads into the opening green swirl.
    cue(fx(2.0668,.29),end-22,-14,fade=.09,rate=.91)
else:
    # In-game CC0 recording. The main change at 43.26 lands on the blue walls.
    music=read(assets/'music/grass.mp3',33.66,end/60)
    t=np.arange(len(music))/sr
    db=-10+4*ramp(t,3.4,6.0)-6*ramp(t,5.2,6.1)+3*ramp(t,9.2,10.4)
    db-=3*ramp(t,19.0,19.3)
    cue(music*gain(db[:,None]),0,0,attack=.075,fade=.81)
    steps=read(root/'steps/audio-1.wav')
    cue(steps[24000:110400],0,-1,fade=.21)
    cue(steps[16000:222400],720,0,attack=.23,fade=.31)
    wave=read(root/'wave/reels/audio-0.wav')
    cue(wave[86*800:168*800],144,2,fade=.22)
    cue(paper,101,-7,fade=.19,rate=1.1)
    for i,f in enumerate([216]+ART[::3]):
        cue(paper,f-8,-9,fade=.21,rate=1.08+.035*i)
    for i,f in enumerate(HANG):
        if i in (5,6,8): cue(paper,f-9,-8,fade=.14,rate=.92)
        cue(wood,f,-8 if i==0 else -11,rate=.8+.07*(i%5))
        cue(plop,f+1,-15,rate=.84+.08*(i%5))
    cue(paper,711,-8,fade=.15)
    for i,f in enumerate([1008,1044,1062,1080,1098,1116,1134]):
        cue(wood,f,-11,rate=.89+.05*i)
    cue(plop,SIGN[mode],-8)
    cue(paper,SIGN[mode]-3,-9,fade=.15)

# Apply one fixed gain after transient protection. No shifting of sync cues.
command=['ffmpeg','-hide_banner','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-']
limit=('volume=6dB,' if mode=='mix' else 'volume=4dB,')+'alimiter=limit=0.45:attack=4:release=70:level=0:latency=1'
raw=master.tobytes()
report=subprocess.run(command+['-af',limit+',loudnorm=I=-15:TP=-1.7:LRA=12:print_format=json',
                               '-f','null','-'],input=raw,capture_output=True,check=True).stderr.decode()
measure=json.loads(report[report.rindex('{'):report.rindex('}')+1])
db=min((-16 if mode=='mix' else -15)-float(measure['input_i']),-1.9-float(measure['input_tp']))
print(mode,measure['input_i'],measure['input_tp'],'gain',round(db,2))
subprocess.run(command+['-v','error','-af',limit+f',volume={db}dB','-c:a','pcm_s24le',
                        str(root/(mode+'.wav'))],input=raw,check=True)
