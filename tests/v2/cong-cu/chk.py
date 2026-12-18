import json,re,sys
d=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'gens.json'))
issues={}
def add(g,m):issues.setdefault(g,[]).append(m)
def num(s):
  m=re.findall(r'\d+',str(s));return [int(x) for x in m]
for g,L in d.items():
  for q in L:
    if 'err' in q: add(g,'ERR '+q['err']);continue
    a=str(q.get('ans'));o=q.get('opts')
    if o is not None:
      o=[str(x) for x in o]
      if a not in o: add(g,'ans not in opts: '+q['q'][:60])
      if len(set(o))!=len(o): add(g,'dup opts: '+str(o)+' '+q['q'][:50])
    s=q['q'];m=re.fullmatch(r'(\d+) ([+\-×:]) (\d+) = \?',s)
    if m:
      x,op,y=int(m[1]),m[2],int(m[3]);r={'+':x+y,'-':x-y,'×':x*y,':':x//y if y else None}[op]
      if str(r)!=a: add(g,'WRONG '+s+' ans '+a)
      if op=='+' and g=='cong-qua10' and not (x<10 and y<10 and x+y>10): add(g,'range '+s)
      if op=='-' and g=='tru-qua10' and not (10<x<=18 and y<10 and x%10<y): add(g,'range '+s)
      if g=='cong-nho' and not ((x%10+y%10)>=10 and x+y<=100): add(g,'not carry '+s)
      if g=='tru-nho' and not (x%10<y%10): add(g,'not borrow '+s)
      if g=='cong-kn' and (x%10+y%10)>=10: add(g,'has carry '+s)
      if g=='tru-kn' and (x%10<y%10): add(g,'has borrow '+s)
      if op==':' and x%y: add(g,'non-exact div '+s)
    if 'col' in q:
      c=q['col'];r=c['a']+c['b'] if c['op']=='+' else c['a']-c['b']
      if str(r)!=a: add(g,'WRONG col '+s)
      cr=(c['a']%10+c['b']%10>=10) if c['op']=='+' else (c['a']%10<c['b']%10)
      if g in('dat-tinh-cong','dat-tinh-tru') and not cr: add(g,'no carry '+s)
      if g=='dat-tinh-kn' and cr: add(g,'carry '+s)
      if r>100 or r<0: add(g,'range '+s)
for g,L in issues.items():
  from collections import Counter
  c=Counter(x.split(':')[0] if x.startswith(('dup','ans')) else x for x in L)
  print(g,len(L),list(c.items())[:5])
print('checked',sum(len(L) for L in d.values()))
