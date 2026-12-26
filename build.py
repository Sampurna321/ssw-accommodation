"""Builds data.js. Run: python build.py"""
import json,re
from furigana import groups,here,pair,read_stories,report,row,ruby

days=[]
for l in (here/'course.txt').read_text(encoding='utf8').splitlines():
 if l.startswith('#'):
  title,p,v=l[1:].split('|')
  days.append(dict(title=pair(title),p=p,v=list(map(pair,re.split(' (?=[^ /]*[/])',v))),q=[]))
 elif l:days[-1]['q'].append(row(l))
mock=[]
for l in (here/'mock.txt').read_text(encoding='utf8').splitlines():
 d,s=l.split('|',1)
 mock.append(dict(day=int(d)-1,q=row(s)))
def old_groups(filename):
 """cases.txt and exams.txt use the same layout as exams/*.txt but a simpler question ending."""
 lines=(here/filename).read_text(encoding='utf8').splitlines()
 for i in range(0,len(lines),4):
  header,*opts=lines[i].split('|')
  options=list(map(pair,opts))
  for index,line in enumerate(lines[i+1:i+4]):
   prompt,explanation=row(line)
   if not prompt[0].endswith(('？','か。')):prompt[0]+=ruby('どれが合いますか。')
   if not prompt[1].endswith('?'):prompt[1]+=' Which option fits?'
   yield int(header[1:])-1,[prompt,*options[index:],*options[:index],explanation]

for d in days:d['base']=len(d['q'])
for n,q in old_groups('cases.txt'):
 days[n]['q'].append(q)
for d in days:d['terms']=len(d['q'])
for line in (here/'definitions.txt').read_text(encoding='utf8').splitlines():
 if line.startswith('#'):
  d=days[int(line[1:])-1]
  index=0
  continue
 v=d['v']
 definition,english=line.split('/',1)
 prompt=pair(f'「{definition}」を表す言葉はどれですか。/Which term means “{english}”?')
 opts=[v[(index+j)%len(v)] for j in (0,1,3)]
 answer,meaning=opts[0]
 explanation=[answer+ruby('は「'+definition+'」という意味です。'),meaning+' — '+english+'.']
 d['q'].append([prompt,*opts,explanation])
 index+=1
for d in days:assert len(d['q'])-d['terms']==len(d['v'])
for n,q in old_groups('exams.txt'):
 mock.append(dict(day=n,q=q))

for d,r in zip(days,read_stories(here/'reading.txt')):d.update(r)
# Extra words for the list and flashcards. They have no "which term" question.
for l in (here/'words.txt').read_text(encoding='utf8').splitlines():
 d,*w=l.split('|')
 days[int(d)-1]['v']+=map(pair,w)

# Exams 4-10: seven more blocks of 36, laid out like the first three.
topics=[groups(f) for f in sorted((here/'exams').glob('c*.txt'))]
assert len(topics)==6 and all(len(t)==14 for t in topics)
for block in range(7):
 for t in topics:
  for day,qs in t[block*2:block*2+2]:
   mock+=[dict(day=int(day)-1,q=q) for q in qs]
assert len(mock)==360

days.append(dict(title=pair('模擬試験/Mock exam'),v=[],q=[m['q'] for m in mock],source=[m['day'] for m in mock]))
(here/'data.js').write_text('const days='+json.dumps(days,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf8',newline='\n')
print([(len(d['v']),len(d['q'])) for d in days])
report()
