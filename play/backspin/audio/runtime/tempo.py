"""Analyse the selected take via low-band transients before choosing loop points."""
from pathlib import Path
from scipy import signal
import numpy as np, soundfile as sf
here=Path(__file__).resolve().parent
a,r=sf.read(here/'suno-original.mp3')
def amplitude(band):
    mono=a.mean(axis=1)
    filtered=signal.sosfilt(signal.butter(3,band,btype='bandpass',fs=r,output='sos'),mono)
    return np.sqrt(np.mean(filtered[:len(filtered)//240*240].reshape((-1,240))**2,axis=1))
lo=amplitude([32,135]);hi=amplitude([2500,10000])
def acf(v):
    x=np.maximum(0,np.diff(np.log(.005+v)))
    cor=signal.correlate(x-x.mean(),x-x.mean(),method='fft')[len(x)-1:]
    return cor/cor[0]
for b in [lo,hi]:
    cor=acf(b)
    indices=signal.find_peaks(cor[:1650],distance=17)[0]
    print('strongest tempo lags',[(round(i/200,3),round(float(cor[i]),3)) for i in sorted(indices,key=lambda k:-cor[k])[:12]])
def onset(v):
    return signal.find_peaks(np.maximum(0,np.diff(v)),distance=31,prominence=.031)[0]
k=onset(lo)
for i in range(0,109,4):
    print(i,' '.join(f'{q/200:.3f}'for q in k if i<=q/200<i+4))
for t in [0,15,30,45,60,75,90,105]:
    block=a[int(t*r):int((t+12)*r)].mean(axis=1)
    f,p=signal.welch(block,r,nperseg=r)
    inds=signal.find_peaks(p,distance=4)[0]
    print(t,'Hz',' '.join(str(int(f[k])) for k in sorted(inds,key=lambda i:-p[i])[:7]))

