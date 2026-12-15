"""Package the original score and five independent dry lock samples for file:// use."""
from pathlib import Path
import base64, json
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
here=Path(__file__).resolve().parent
root=here.parents[1]
def fit(name,length,cuts):
    """Splice on audible gestures. Preserve measured timing and soften each cut."""
    src,rate=sf.read(here/('eleven-'+name+('.wav' if name=='scratch' else '.mp3')))
    x=src.mean(axis=1)
    out=np.zeros(round(rate*length))
    for at,start,span,hold,level,bend in cuts:
        s=np.arange(round(hold*rate))/rate
        u=s/hold
        delta=u+bend*(u-u*u)
        y=np.interp((start+delta*span)*rate,np.arange(len(x)),x)
        y*=np.minimum(np.clip(s/.003,0,1),np.clip((s[-1]-s)/.012,0,1))
        j=round(at*rate)
        out[j:j+len(y)]+=level*y/max(abs(y))
    out=resample_poly(out,24000,rate)
    sf.write(here/(name+'.wav'),out*.80/max(abs(out)),24000,subtype='PCM_16')
fit('scratch',.85,[(0,.314,.233,.223,.88,0),(.25,1.19,.259,.238,.95,.02),(.50,1.819,.432,.35,1,.34)])
fit('tape',.610,[(0,.018,.110,.11,.58,0),(.13,.665,.128,.135,.78,0),(.31,1.721,.282,.30,1,0)])
sources=['audio/BACKSPIN.mp3']+[f'audio/cues/lock-{k}.wav' for k in range(1,6)]
sources.extend(['audio/runtime/scratch.wav','audio/runtime/tape.wav'])
sources.extend(['audio/runtime/'+key+'.mp3' for key in ['base','fast','hidden']])
bank={}
for path in sources:
    mime='audio/mpeg' if path.endswith('.mp3') else 'audio/wav'
    bank[path]='data:'+mime+';base64,'+base64.b64encode((root/path).read_bytes()).decode()
(here/'bank.js').write_text('window.BACKSPIN_AUDIO='+json.dumps(bank,separators=(',',':'))+';\n',encoding='utf-8')
print('Packed',len(bank),'static sources')

