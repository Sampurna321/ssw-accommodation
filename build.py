# python -m pip install fugashi unidic-lite jaconv
from pathlib import Path
import json,re,fugashi,jaconv
tag=fugashi.Tagger()
fix=dict(x.split(':') for x in '宿泊日:しゅくはくび 一泊二食:いっぱくにしょく 一汁三菜:いちじゅうさんさい 地産地消:ちさんちしょう 普通礼:ふつうれい 最敬礼:さいけいれい 仲居:なかい 名簿:めいぼ 氏名:しめい 手数料:てすうりょう 二人:ふたり 一人:ひとり 一室:いっしつ 客室:きゃくしつ 客室稼働率:きゃくしつかどうりつ 売上:うりあげ お客様:おきゃくさま 預り金:あずかりきん 入湯税:にゅうとうぜい 椀盛:わんもり 会席料理:かいせきりょうり 何番:なんばん 四本:よんほん 二泊:にはく 一泊:いっぱく 出入り口:でいりぐち お造り:おつくり 宿泊約款:しゅくはくやっかん 館内利用:かんないりよう 連泊:れんぱく 田中様:たなかさま 税込:ぜいこみ 普通:ふつう 身だしなみ:みだしなみ 一品:いっぴん 一緒:いっしょ 足し:たし 足す:たす 食中毒:しょくちゅうどく 食器:しょっき 盲導犬:もうどうけん 旅券番号:りょけんばんごう 非常口:ひじょうぐち 支払い:しはらい 手すり:てすり'.split())
fix.update(dict(x.split(':') for x in '午後:ごご 後ろ:うしろ 最後:さいご 最初:さいしょ 食後:しょくご 前後:ぜんご 15時:じゅうごじ 10時:じゅうじ 3時:さんじ 時差:じさ 火災時:かさいじ 緊急時:きんきゅうじ 何時:なんじ 何に:なにに 何を:なにを 何と:なんと 時:とき 4時:よじ 5時:ごじ 人数:にんずう 外国人:がいこくじん 日本:にほん 利用者:りようしゃ 食事中:しょくじちゅう 一つ:ひとつ 二つ:ふたつ 三つ:みっつ 五つ:いつつ 一度:いちど 以上:いじょう 後:あと 閉店後:へいてんご 先に:さきに 金曜日:きんようび 日曜日:にちようび 出入り口:でいりぐち 二重:にじゅう 事務所:じむしょ 調理場:ちょうりば 作業場:さぎょうば 食習慣:しょくしゅうかん 大浴場:だいよくじょう 原材料:げんざいりょう 利用時間:りようじかん 予定時刻:よていじこく 時期:じき 時間:じかん 時刻:じこく 三歩:さんぽ 下半分:したはんぶん 廃棄物:はいきぶつ 受話器:じゅわき 何が:なにが 自分:じぶん 車いす:くるまいす 自由:じゆう 予約者:よやくしゃ 旅行会社:りょこうがいしゃ 個人:こじん 手助け:てだすけ 来る:くる 来ま:きま 指示:しじ 四人:よにん 4人:よにん 一万円札:いちまんえんさつ 一万円:いちまんえん 当日:とうじつ 一回:いっかい'.split()))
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
days.append(dict(title=pair('模擬試験/Mock exam'),v=[],q=[m['q'] for m in mock],source=[m['day'] for m in mock]))
Path('data.js').write_text('const days='+json.dumps(days,ensure_ascii=False,indent=1),encoding='utf8')
print(' '.join(t+':'+r for t,r in used.items() if len(t)<2 or not r))
print([(len(d['v']),len(d['q'])) for d in days])


