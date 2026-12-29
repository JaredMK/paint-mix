"""Offline game sounds, the museum's footsteps, and an edit of the game's CC0 track."""
import json,sys,subprocess
from pathlib import Path
import numpy as np
from cut import STEPS, FINAL, FRAME, WALK, NAME, timeline

mode,root=sys.argv[1:3]
root=Path(root)
repo=Path(__file__).resolve().parents[4]
short=mode=='short'
name='store' if mode=='store' else 'reels'
d=root/name
sr=48000
samples=len(timeline(mode))*(1600 if name=='store' else 800)
def read(path,start=0,duration=90):
    data=subprocess.check_output(['ffmpeg','-v','error','-ss',str(start),'-i',str(path),'-t',str(duration),'-ac','2','-ar',str(sr),'-f','f32le','-'])
    return np.frombuffer(data,dtype=np.float32).reshape(-1,2)
def gain(db):return 10**(db/20)
def ramp(t,a,b):
    u=np.clip((t-a)/(b-a),0,1)
    return u*u*(3-2*u)
audio=np.zeros((samples,2),np.float32)
def lay(clip,frame,db,fade=.06,attack=.004):
    at=frame*800
    c=clip[:samples-at]
    t=np.arange(len(c))/sr
    audio[at:at+len(c)]+=c*(gain(db)*ramp(t,0,attack)*(1-ramp(t,len(c)/sr-fade,len(c)/sr)))[:,None]

fx=read(d/'audio-0.wav')
meta=json.loads((d/'meta.json').read_text())
steps=STEPS
final,walk,title=FINAL,WALK,NAME
if short:
    steps=[182+(i-280)//2 for i in STEPS]
    final,walk,title=273,335,490
    lay(fx[96*800:280*800],0,3,fade=.21)
else:
    lay(read(root/(name+'-pickup')/'audio-0.wav',0,1.48),0,7)
    lay(fx[88*800:281*800],88,3,fade=.20)
    lay(fx[(meta['done']+42)*800:],FRAME,4,.52)
# Score the color changes with the same little brush from the game; leave space between strokes.
paper=read(repo/'assets/sfx/sfx.mp3',7.9068,.5)
for j,n in enumerate(steps):
    if short and j%2:continue
    if j in [5,7,9,11]:continue
    lay(paper[0:int(sr*(.26 if j<4 else .19))],n,-7 if j%2 else -5,.08)
tail=meta['art'][-1]*800
lay(fx[tail:tail+62*800],final,2,.24)
hall=read(root/'wall'/name/'audio-1.wav')
lay(hall[(213 if short else 0)*800:],walk,5,.27,.05)
if name!='store':
    # The game's completion flourish, as the label lands.
    at=meta['done']*800
    lay(fx[at:at+sr*2],title,-3,.36)
music=read(repo/'assets/music/legend.mp3',116.82 if short else 108.09,22)[:samples]
t=np.arange(samples)/sr
vol=-8+7*ramp(t,.35 if short else 2.80,1.68 if short else 3.30)
if not short:vol-=3*(ramp(t,8.50,8.92)-ramp(t,9.88,10.55))
vol-=2*(ramp(t,walk/60-.12,walk/60+.34)-ramp(t,walk/60+1.1,walk/60+2.6))
music=music*(gain(vol)*ramp(t,0,.052)*(1-ramp(t,samples/sr-.58,samples/sr-.018)))[:,None]
def master(stem,wave):
    cmd=['ffmpeg','-hide_banner','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-']
    limiter='alimiter=limit=0.535:attack=4:release=80:level=0:latency=1'
    raw=wave.astype(np.float32).tobytes()
    report=subprocess.run(cmd+['-af',limiter+',loudnorm=I=-15:TP=-1.5:LRA=12:print_format=json','-f','null','-'],input=raw,capture_output=True,check=True).stderr.decode()
    info=json.loads(report[report.rindex('{'):report.rindex('}')+1])
    db=min(-15-float(info['input_i']),-1.65-float(info['input_tp']))
    print(stem,info['input_i'],info['input_tp'],'gain',db)
    subprocess.run(cmd+['-v','error','-af',limiter+f',volume={db}dB','-c:a','pcm_s24le',str(root/(stem+'.wav'))],input=raw,check=True)
master(mode,audio+music)
if mode=='reels':master('game-sounds',audio)
