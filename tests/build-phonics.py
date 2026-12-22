# Ghi "Nghe âm" cho phần Chữ cái Tiếng Anh: đọc ÂM của chữ (không đọc tên chữ) rồi đọc từ.
# Cách làm: Kokoro đọc một từ mẫu, pocketsphinx tìm đúng chỗ âm đó trong từ, cắt ra, ghép với từ của bài.
# Chạy: REPO=<thư mục repo> python3 tests/build-phonics.py (cần /tmp/k/m.onnx, v.bin; pip kokoro-onnx soundfile pocketsphinx; ffmpeg)
import os;os.makedirs('/tmp/ph',exist_ok=True)
import numpy as np,soundfile as sf,subprocess
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
K=Kokoro('/tmp/k/m.onnx','/tmp/k/v.bin')
# âm: (từ mẫu, [phone cần lấy], số giây nguyên âm kèm theo, kéo dài tới)
C={'p':('pup',['P'],.10,0),'k':('cup',['K'],.10,0),'t':('tub',['T'],.10,0),'j':('jug',['JH'],.10,0),'y':('yum',['Y'],.11,0),'q':('quick',['K','W'],.08,0),
 'r':('run',['R'],.10,0),'x':('box',['K','S'],0,0),'s':('sun',['S'],0,.6),'z':('zoo',['Z'],0,.55),'sh':('shoe',['SH'],0,.6),'v':('van',['V'],0,.5),'n':('sun',['N'],0,.5),'er':('her',['ER'],0,.5)}
def to16(s,sr):
    n=int(len(s)*16000/sr);return np.interp(np.arange(n)*sr/16000,np.arange(len(s)),s)
def align(s,sr,w):
    y=to16(s,sr);g=np.random.default_rng(1);y=np.concatenate([np.zeros(4800),y,np.zeros(4800)])+g.normal(0,.0008,len(y)+9600)
    x=(np.clip(y,-1,1)*32000).astype('<i2').tobytes()
    d=Decoder(lm=None,loglevel='FATAL');d.set_align_text(w);d.start_utt();d.process_raw(x,full_utt=True);d.end_utt()
    d.set_alignment();d.start_utt();d.process_raw(x,full_utt=True);d.end_utt()
    return [(p.name,p.start*.01-.3,(p.start+p.duration)*.01-.3) for W in d.get_alignment() for p in W if p.name!='SIL']
def hf(s,sr):
    S=np.abs(np.fft.rfft(s))**2;f=np.fft.rfftfreq(len(s),1/sr);return round(float(S[f>2500].sum()/S.sum()),2)
def ext(seg,sr,T):
    """kéo dài âm liên tục: nối các đoạn giữa âm, chồng mép; âm hữu thanh thì khớp pha"""
    n=len(seg);mid=seg[int(n*.25):int(n*.8)];out=seg[:int(n*.8)].copy();X=int(sr*.02)
    while len(out)<T*sr:
        L=int(sr*.012);best=0;bv=-9
        for o in range(0,max(1,min(L,len(mid)-X-1))):
            c=float(np.dot(out[-X:],mid[o:o+X])/(np.linalg.norm(out[-X:])*np.linalg.norm(mid[o:o+X])+1e-9))
            if c>bv:bv,best=c,o
        m=mid[best:];w=np.linspace(0,1,X);out=np.concatenate([out[:-X],out[-X:]*(1-w)+m[:X]*w,m[X:]])
        if len(m)<=X+10:break
    return out[:int(T*sr)]
for k,(w,ps,v,T) in C.items():
    s,sr=K.create(w+'.',voice='af_heart',speed=.75,lang='en-us');A=[(n,round(a,2),round(b,2)) for n,a,b in align(s,sr,w)];names=[a[0] for a in A]
    i=next(j for j in range(len(names)) if names[j:j+len(ps)]==ps);a,b=A[i][1],A[i+len(ps)-1][2]
    raw=s[int(max(0,a-.005)*sr):int((b+v)*sr)];h=hf(raw,sr)
    if T: raw=ext(raw,sr,T)
    raw=raw.copy();fi=int(.004*sr) if v or k=='x' else int(.04*sr);fo=int((.05 if v else .09)*sr);raw[:fi]*=np.linspace(0,1,fi);raw[-fo:]*=np.linspace(1,0,fo)
    r=np.sqrt(np.mean(raw**2));raw*=min(.09/r,.85/np.abs(raw).max());sf.write(f'/tmp/ph/{k}.wav',raw,sr)
    print(k,w,A,'cắt',round(len(raw)/sr,2),'hf',h)
# ghép: âm, âm, từ cho từng từ của bài
import json,os,sys
R=os.environ['REPO']+'/audio/en/';idx=json.load(open(R+'index.json'));demo=[]
def rd(f):
    b=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','24000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout;return np.frombuffer(b,'<f4')
gap=lambda t:np.zeros(int(24000*t),'f4')
for u in json.load(open(os.environ['REPO']+'/units.json'))['units']:
    k=u.get('letter')
    if not k: continue
    a=rd(R+idx[k]) if k in 'ai' else rd(f'/tmp/ph/{k}.wav')
    P=[gap(.05)]
    for w in u['words']: P+=[a,gap(.45),a,gap(.45),rd(R+idx[w['en'].lower()]),gap(.75)]
    s=np.concatenate(P[:-1]);sf.write('/tmp/ph/o.wav',s,24000);f=f'phonics-{k}.mp3'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/ph/o.wav','-ac','1','-ar','24000','-b:a','48k',R+f],check=True);idx['phonics '+k]=f;demo.append(f);print(u['id'],k,round(len(s)/24000,1))
json.dump(idx,open(R+'index.json','w'),ensure_ascii=False,separators=(',',':'))
