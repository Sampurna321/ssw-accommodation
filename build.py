# python -m pip install fugashi unidic-lite jaconv
from pathlib import Path
import json,re,fugashi,jaconv
tag=fugashi.Tagger()
fix=dict(x.split(':') for x in '宿泊日:しゅくはくび 一泊二食:いっぱくにしょく 一汁三菜:いちじゅうさんさい 地産地消:ちさんちしょう 普通礼:ふつうれい 最敬礼:さいけいれい 仲居:なかい 名簿:めいぼ 氏名:しめい 手数料:てすうりょう 二人:ふたり 一人:ひとり 一室:いっしつ 客室:きゃくしつ 客室稼働率:きゃくしつかどうりつ 売上:うりあげ お客様:おきゃくさま 預り金:あずかりきん 入湯税:にゅうとうぜい 椀盛:わんもり 会席料理:かいせきりょうり 何番:なんばん 四本:よんほん 二泊:にはく 一泊:いっぱく 出入り口:でいりぐち お造り:おつくり 宿泊約款:しゅくはくやっかん 館内利用:かんないりよう 連泊:れんぱく 田中様:たなかさま 税込:ぜいこみ 普通:ふつう 身だしなみ:みだしなみ 一品:いっぴん 一緒:いっしょ 足し:たし 足す:たす 食中毒:しょくちゅうどく 食器:しょっき 盲導犬:もうどうけん 旅券番号:りょけんばんごう 非常口:ひじょうぐち 支払い:しはらい 手すり:てすり'.split())
fix.update(dict(x.split(':') for x in '午後:ごご 後ろ:うしろ 最後:さいご 最初:さいしょ 食後:しょくご 前後:ぜんご 15時:じゅうごじ 10時:じゅうじ 3時:さんじ 時差:じさ 火災時:かさいじ 緊急時:きんきゅうじ 何時:なんじ 何に:なにに 何を:なにを 何と:なんと 時:とき 4時:よじ 5時:ごじ 人数:にんずう 外国人:がいこくじん 日本:にほん 利用者:りようしゃ 食事中:しょくじちゅう 一つ:ひとつ 二つ:ふたつ 三つ:みっつ 五つ:いつつ 一度:いちど 以上:いじょう 後:あと 閉店後:へいてんご 先に:さきに 金曜日:きんようび 日曜日:にちようび 出入り口:でいりぐち 二重:にじゅう 事務所:じむしょ 調理場:ちょうりば 作業場:さぎょうば 食習慣:しょくしゅうかん 大浴場:だいよくじょう 原材料:げんざいりょう 利用時間:りようじかん 予定時刻:よていじこく 時期:じき 時間:じかん 時刻:じこく 三歩:さんぽ 下半分:したはんぶん 廃棄物:はいきぶつ 受話器:じゅわき 何が:なにが 自分:じぶん 車いす:くるまいす 自由:じゆう 予約者:よやくしゃ 旅行会社:りょこうがいしゃ 個人:こじん 手助け:てだすけ 来る:くる 来ま:きま 指示:しじ 四人:よにん 4人:よにん 一万円札:いちまんえんさつ 一万円:いちまんえん 当日:とうじつ 一回:いっかい'.split()))
fix.update(dict(x.split(':') for x in '11時:じゅういちじ 2時:にじ 1時間:いちじかん 名前:なまえ 下の名前:したのなまえ 名字:みょうじ 一晩:ひとばん 二晩:ふたばん 三泊:さんぱく 二本:にほん 空だ:からだ 五泊:ごはく 一皿:ひとさら 一番:いちばん 生肉:なまにく 生ごみ:なまごみ 生の:なまの 生で:なまで 氏名:しめい 下側:したがわ 左側:ひだりがわ 右側:みぎがわ 右奥:みぎおく 正面:しょうめん 二台:にだい 二食:にしょく 火災報知器:かさいほうちき 満室:まんしつ 空室:くうしつ 敬礼:けいれい 日付:ひづけ 今日:きょう 何名:なんめい 翌朝:よくあさ 翌日:よくじつ 地方税:ちほうぜい 身に:みに 主菜:しゅさい 副菜:ふくさい 右手:みぎて 左手:ひだりて 何度:なんど 一方:いっぽう 一品:いっぴん 装飾品:そうしょくひん 足元:あしもと 三菜:さんさい 取材:しゅざい 何か:なにか 何時:なんじ 指定:してい 五回目:ごかいめ 例年:れいねん 予約時:よやくじ 来店時:らいてんじ 先月:せんげつ 営業時間:えいぎょうじかん 時期:じき 同僚:どうりょう 漬物:つけもの 下半分:したはんぶん 預かり:あずかり 清潔:せいけつ 筆談:ひつだん 取引先:とりひきさき 段階:だんかい 目じり:めじり 電話番号:でんわばんごう 言葉:ことば 何度も:なんども 何について:なにについて 日帰り:ひがえり 見方:みかた 来店:らいてん'.split()))
pat='('+'|'.join(sorted(fix,key=len,reverse=True))+')'
used={}
def ruby(s):
 out=''
 for bit in re.split(pat,s):
  for w in ([bit] if bit in fix else tag(bit)):
   t=str(w)
   if re.search('[一-龯々]',t):
    r=fix[t] if t in fix else jaconv.kata2hira(w.feature.kana or '')
    used[t]=r
    out+=f'<ruby>{t}<rt>{r}</rt></ruby>'
   else: out+=t
 return out
def pair(p):
 a,b=p.split('/',1)
 return [ruby(a),b]
def row(s):return list(map(pair,s.split('|')))
days=[]
for l in Path('course.txt').read_text(encoding='utf8').splitlines():
 if l.startswith('#'):
  title,p,v=l[1:].split('|')
  days.append(dict(title=pair(title),p=p,v=list(map(pair,re.split(' (?=[^ /]*[/])',v))),q=[]))
 elif l:days[-1]['q'].append(row(l))
mock=[]
for l in Path('mock.txt').read_text(encoding='utf8').splitlines():
 d,s=l.split('|',1)
 mock.append(dict(day=int(d)-1,q=row(s)))
# Each group contains three choices followed by one situation per choice.
def groups(filename):
 lines=Path(filename).read_text(encoding='utf8').splitlines()
 assert len(lines)%4==0
 for i in range(0,len(lines),4):
  header,*opts=lines[i].split('|')
  assert header.startswith('@') and len(opts)==3
  options=list(map(pair,opts))
  for index,line in enumerate(lines[i+1:i+4]):
   prompt,explanation=row(line)
   if not prompt[0].endswith(('？','か。')):
    prompt[0]+=ruby('どれが合いますか。')
   if not prompt[1].endswith('?'):
    prompt[1]+=' Which option fits?'
   yield int(header[1:])-1,[prompt,*options[index:],*options[:index],explanation]

for d in days:d['base']=len(d['q'])
for n,q in groups('cases.txt'):
 days[n]['q'].append(q)
for d in days:d['terms']=len(d['q'])
for line in Path('definitions.txt').read_text(encoding='utf8').splitlines():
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
for n,q in groups('exams.txt'):
 mock.append(dict(day=n,q=q))

days.append(dict(title=pair('模擬試験/Mock exam'),v=[],q=[m['q'] for m in mock],source=[m['day'] for m in mock]))
Path('data.js').write_text('const days='+json.dumps(days,ensure_ascii=False,indent=1),encoding='utf8')
print(' '.join(t+':'+r for t,r in used.items() if len(t)<2 or not r))
print([(len(d['v']),len(d['q'])) for d in days])






