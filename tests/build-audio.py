# Tạo audio/en/*.mp3 + audio/en/index.json cho app Cú Bông bằng Kokoro (af_heart)
import json, re, os, hashlib, subprocess, sys
SITE=os.environ.get('SITE','/home/claude/site'); TTS=os.environ.get('TTS','/home/claude/tts'); OUT=SITE+'/audio/en'; os.makedirs(OUT,exist_ok=True)
NAME={'a':'ay','b':'bee','c':'see','d':'dee','e':'ee','f':'eff','g':'jee','h':'aitch','i':'eye','j':'jay','k':'kay','l':'el','m':'em','n':'en','o':'oh','p':'pee','q':'cue','r':'ar','s':'ess','t':'tee','u':'you','v':'vee','w':'double you','x':'ex','y':'why','z':'zee'}
def key(t): t=t.replace('’',"'").strip(); t=re.sub(r'[.!?]+$','',t).strip(); return re.sub(r'\s+',' ',t).lower()
def letters_to_names(t): return re.sub(r'\b([A-Za-z])\b(?!\')', lambda m: NAME[m.group(1).lower()], t)
items={}  # key -> text to synthesize
def add(t, abc=False):
    if not t: return
    k=key(t)
    if k and k not in items: items[k]=letters_to_names(t) if abc else t
e=json.load(open(SITE+'/units.json'))
for u in e['units']:
    for w in u.get('words',[])+u.get('extra',[]): add(w['en'])
    for s in u.get('sentences',[]): add(s.get('en') or s.get('s'))
    L=u.get('letter')
    if L and len(L)==1: add(f'Which word starts with {L}?',1); add(f'Which word has {L}?',1)
    if L and len(L)>1:
        snd={'sh':'shh','er':'er','ch':'ch','th':'th'}.get(L,L); items[key(L)]=snd; items[key(f'Which word starts with {L}?')]=f'Which word starts with {snd}?'; items[key(f'Which word has {L}?')]=f'Which word has {snd}?'
    for x in u.get('letters',[]):
        add(x['w']); l=x['l']
        add((f"{l} is for {x['w']}" if x['w'][0].upper()==l else f"{l}, as in {x['w']}"),1)
        add(f'Which word starts with {l}?',1)
for c in 'abcdefghijklmnopqrstuvwxyz': items[c]=NAME[c]
for t in ['Well done!','Amazing! You finished the unit!']: add(t)
# câu hỏi và câu mẫu của phần Cú Bông hỏi, con trả lời (ASK trong src/42)
ask=open(SITE+'/src/42-doc-to-tra-loi.js').read(); ask=ask[ask.index('const ASK={'):ask.index('const HD=')]
for m in re.finditer(r'''[{,][sab]:(?:'([^']*)'|"([^"]*)")''',ask): add(m.group(1) or m.group(2))
old=json.load(open(OUT+'/index.json')) if os.path.exists(OUT+'/index.json') else {}
idx=dict(old)  # giữ các bản ghi khác: phonics (build-phonics.py), câu hỏi và đoạn nghe của bài ôn
todo=[]
for k,t in items.items():
    if k in old and os.path.exists(OUT+'/'+old[k]): continue  # đã có bản ghi (kể cả tên file kiểu khác) thì giữ
    f=re.sub(r'[^a-z0-9]+','-',k).strip('-')[:40]+'-'+hashlib.md5(t.encode()).hexdigest()[:6]+'.mp3'
    idx[k]=f
    if not os.path.exists(OUT+'/'+f): todo.append((t,f))
print(len(items),'clips,',len(todo),'to make')
from kokoro_onnx import Kokoro
import soundfile as sf
K=Kokoro(TTS+'/kokoro-v1.0.onnx',TTS+'/voices-v1.0.bin')
for n,(t,f) in enumerate(todo):
    s,sr=K.create(t if t[-1] in '.!?' else t+'.',voice='af_heart',speed=0.9,lang='en-us')
    sf.write('/tmp/clip.wav',s,sr)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/clip.wav','-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse','-ac','1','-ar','24000','-b:a','40k',OUT+'/'+f],check=True)
    if n%40==0: print(n,t)
for f in os.listdir(OUT):
    if f.endswith('.mp3') and f not in idx.values(): os.remove(OUT+'/'+f)
json.dump(idx,open(OUT+'/index.json','w'),ensure_ascii=False,separators=(',',':'))
print('done', sum(os.path.getsize(OUT+'/'+f) for f in os.listdir(OUT))//1024,'KB')
