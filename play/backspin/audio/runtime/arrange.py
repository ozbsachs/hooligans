"""Cut three eight-bar, 120 BPM loops from one licensed-access Suno take and print picture cues."""
from pathlib import Path
import subprocess,json
import numpy as np, soundfile as sf
R=48000
here=Path(__file__).resolve().parent
source=next((p for p in (here/'suno-original.wav',here/'suno-original.mp3') if p.is_file()))
def run(cmd,raw=None):
    proc=subprocess.run(['ffmpeg','-v','error','-nostdin','-y']+cmd,input=raw,capture_output=True)
    if proc.returncode:raise RuntimeError(proc.stderr.decode())
    return proc.stdout
spec=['-f','f32le','-ac','2','-ar',str(R)]
def audioio(cmd,v=None):
    return np.frombuffer(run(cmd+spec+['pipe:1'],v),dtype='<f4').reshape((-1,2)).astype(float)
src=audioio(['-i',str(source)])
def read(v,a,d):
    k=round(a*R)
    return v[k:k+round(R*d)]
def avg(x):return np.sqrt(np.mean(x*x))
def stamp(t):return int(round(t*R))
def detect(a,pred,w=.06):
    energy=np.diff(a.mean(axis=1))
    L=len(energy)//48
    e=np.sqrt(np.mean(energy[:L*48].reshape((-1,48))**2,axis=1))
    smooth=np.convolve(e,np.ones(6)/6,'same')
    onset=smooth-np.roll(smooth,9)
    return np.asarray([int(t*1000-w*1000)+np.argmax(onset[int((t-w)*1000):int((t+w)*1000)]) for t in pred])/1000
def groove(name,anchors):
    # Timing markers are measured attacks in source seconds for each bar, not a BPM guess.
    factor=(anchors[-1]-anchors[0])/16
    pre=.75
    block=read(src,anchors[0]-pre*factor,17.5*factor)
    v=audioio(spec+['-i','pipe:0','-af',f'rubberband=tempo={factor}:transients=crisp:channels=together'],block.astype('<f4').tobytes())
    index=np.arange(9)*2+pre
    times=detect(v,index)
    assert np.all(abs(index-times)<.052),times
    # Correct any residual marker drift after transient-preserving time stretch.
    # Only a few milliseconds are distributed across each 2-second bar.
    targets=np.arange(17*R)/R-.5
    xp=np.r_[-.75,index-pre,16.75]
    fp=np.r_[times[0]-.75,times,times[-1]+.75]-.011
    readAt=np.interp(targets,xp,fp)*R
    a=np.column_stack([np.interp(readAt,np.arange(len(v)),c) for c in v.T])
    a*=min(.865/np.max(abs(a)),.155/avg(a))
    path=here/(name+'.mp3')
    run(spec+['-i','pipe:0','-codec:a','libmp3lame','-b:a','160k',str(path)],a.astype('<f4').tobytes())
    check=audioio(['-i',str(path)])
    assert len(check)==17*R
    beats=.511+np.arange(32)*.5
    offset=(detect(check,beats,.031)-beats)*1000
    out=read(check,.5,16).copy()
    seam=stamp(.018)
    blend=np.sin(np.linspace(0,np.pi/2,seam))[:,None]**2
    out[-seam:]=out[-seam:]*(1-blend)+check[R//2-seam:R//2]*blend
    stats[name]={'source_bar_attacks_s':list(anchors),'source_bpm':round(120/factor,3),'loop_s':16,'loop_bpm':120,
      'measured_offset_ms':np.round(offset,1).tolist(),'median_abs_error_ms':round(float(np.median(abs(offset))),2),
      'peak_dbfs':round(float(20*np.log10(np.max(abs(out)))),2),'loop_seam_step':float(np.max(abs(out[0]-out[-1])))}
    return out
stats={}
base=groove('base',[92.199,94.091,95.984,97.876,99.771,101.663,103.556,105.448,107.336])
fast=groove('fast',[30.519,32.421,34.328,36.225,38.129,40.029,41.930,43.831,45.733])
hidden=groove('hidden',[60.933,62.827,64.726,66.622,68.521,70.416,72.318,74.210,76.105])
trailer=np.zeros((R*26,2))
def lay(audio,t,dur,gain,srcT=0,tail=.03,attack=.003):
    y=read(audio,srcT,dur)*gain
    y[:stamp(attack)]*=np.linspace(0,1,stamp(attack))[:,None]
    y[-stamp(tail):]*=np.linspace(1,0,stamp(tail))[:,None]
    start=stamp(t)
    trailer[start:start+len(y)]+=y
old=audioio(['-i',str(here.parent/'BACKSPIN.wav')])
lay(old,0,2,1.25,tail=.045)
lay(base,2,8,1.04,tail=.043)
scratch=audioio(['-i',str(here/'scratch.wav')])
lay(scratch,3.5,.748,.77,tail=.06)
lay(audioio(['-i',str(here/'tape.wav')]),7.10,.61,.81)
for when in (5.5,8.5,13.267,16.5,19):
    lay(old,when,.461,.39,24,tail=.264)
locks=[audioio(['-i',str(here/f'../cues/lock-{k}.wav')]) for k in range(1,6)]
for i,at in enumerate((9.5,14.5,15.,15.5,16.)):
    lay(locks[i],at,.348,.49,tail=.097)
lay(old,10,3,.93,10)
lay(scratch,13,.702,.62)
lay(fast,14,8,1.045,tail=.038)
lay(scratch,15.96,.514,.55)
lay(scratch[::-1],18.55,.45,.49)
lay(old,22,4,1.03,22)
trailer*=.815/np.max(abs(trailer))
sf.write(here/'trailer.wav',trailer,R,subtype='PCM_24')
stats['trailer']={'seconds':len(trailer)/R,'peak_dbfs':round(float(20*np.log10(np.max(abs(trailer)))),2),'rms_dbfs':round(float(20*np.log10(avg(trailer))),2)}
(here/'timing.json').write_text(json.dumps(stats,indent=2))
for name,report in stats.items(): print(name,report)

