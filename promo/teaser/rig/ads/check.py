"""Check the delivered MP4, including the last frame, against the editorial timeline."""
import json
import subprocess
import sys
import numpy as np
from PIL import Image
from edit import Reel, SIGN

mode, root, file = sys.argv[1:]
edit = Reel(mode, root)
probe = json.loads(subprocess.check_output([
    'ffprobe','-v','error','-show_streams','-show_packets',
    '-show_entries','stream=index,codec_name,codec_type,width,height,pix_fmt,avg_frame_rate,channels,sample_rate:packet=stream_index,pts,duration',
    '-of','json',file]))
v,a = probe['streams']
assert (v['codec_name'],v['width'],v['height'],v['pix_fmt'],v['avg_frame_rate']) == ('h264',1080,1920,'yuv420p','60/1')
assert (a['codec_name'],a['channels'],a['sample_rate']) == ('aac',2,'48000')
packets = [p for p in probe['packets'] if p['stream_index']==v['index']]
assert len(packets)==len(edit.frames)
assert sorted(p['pts'] for p in packets)==[n*packets[0]['duration'] for n in edit.frames]
# Large cuts at shot boundaries and the last two seconds must match their intended sources.
if mode=='museum':
    picks = [0,107,108,144,216,360,684,720,1008,1080,1151]
else:
    picks = [0,129,130,211,212,292,392,393,546]
picks += [SIGN[mode], SIGN[mode]+40, len(edit.frames)-1]
selector = '+'.join(f'eq(n,{n})' for n in picks)
data = subprocess.check_output([
    'ffmpeg','-v','error','-xerror','-i',file,'-vf',f"select='{selector}',scale=180:320:flags=area",
    '-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'])
frames = np.frombuffer(data,np.uint8).reshape(len(picks),320,180,3)
for frame,n in zip(frames,picks):
    ref = np.asarray(edit.shot(n).resize((180,320),Image.Resampling.BOX),dtype=np.int16)
    err = np.abs(ref-frame).mean()
    assert err < 6, (mode,n,err)
for title,y in [('cta',981),('one',443),('more',443),('mix',469)]:
    with Image.open(edit.title/(title+'.png')) as im:
        x0,y0,x1,y1 = im.getbbox()
        assert 65<=x0<x1<=1015 and 270<=y0+y-im.height/2<y1+y-im.height/2<=1250
print(mode, len(packets), 'frames. Format, cadence, shot boundaries, end card and title bounds passed.')
