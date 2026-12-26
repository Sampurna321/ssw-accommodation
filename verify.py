from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 page=b.new_page(viewport={"width":375,"height":780})
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(sys.argv[1] if len(sys.argv)>1 else Path('index.html').resolve().as_uri())
 page.set_default_timeout(3000)
 def click(go):
  page.locator('[data-go="'+go+'"]').first.evaluate('el=>el.click()')
 def check(s):
  assert page.evaluate(s),s
 click('exam')
 check("!document.querySelector('[data-go=begin]')")
 click('home')
 click('open0')
 click('cards')
 click('show')
 click('again')
 for i in range(page.evaluate("days[0].v.length")):
  click('show')
  click('known')
 click('home')
 click('words')
 page.fill('input','よやく')
 check("document.querySelectorAll('.grid>div:not([hidden])').length>=2")
 click('home')
 for d in range(14):
  check(f'state.done==={d}')
  check("document.body.scrollWidth<=innerWidth")
  click('open'+str(d))
  check("document.body.scrollWidth<=innerWidth")
  click('begin')
  for i in range(page.evaluate("run().ids.length")):
   click('pick2' if d==0 and i==0 else 'pick1')
   check("document.body.scrollWidth<=innerWidth")
   if d==0 and i==0:
    page.reload()
    click('open0')
    click('ruby')
    click('en')
    check("getComputedStyle(document.querySelector('rt')).display==='none'")
    click('ruby')
    click('en')
   click('next')
  click('home')
 click('miss')
 click('retry')
 click('pick1')
 click('next')
 check('state.miss.length===0')
 click('exam')
 click('begin')
 for i in range(36):
  click('pick1' if i<20 or 30<=i<34 else 'pick3')
  click('next')
 click('jump30')
 click('pick3')
 for i in range(6): click('next')
 click('submit')
 check("document.body.innerText.includes('Keep practicing')")
 check("state.done===15")
 click('exam')
 click('begin')
 page.evaluate('run().until=Date.now()-1;tick()')
 check("state.miss.length===49")
 click('exam')
 click('begin')
 for i in range(36):
  click('pick1')
  click('next')
 click('submit')
 check("document.body.innerText.includes('Practice pass')")
 check("state.miss.length===49")
 check('state.history.length===3')
 check('state.papers.length===0')
 click('exam')
 check("document.body.innerText.includes('Exam history')")
 click('begin')
 ids=page.evaluate('run().ids')
 check('run().ids.every(k=>!state.last.ids.includes(k))')
 page.reload()
 click('exam')
 click('resume')
 assert ids==page.evaluate('run().ids')
 click('miss')
 click('retry')
 for i in range(49):
  click('pick1')
  click('next')
 check('state.miss.length===0')
 # Simulate an older student with six questions saved mid-lesson.
 page.evaluate("""localStorage.setItem(key,JSON.stringify({done:1,miss:['0-2'],runs:{1:{
   ids:Array.from({length:6},(_,i)=>'1-'+i),orders:Array.from({length:6},()=>[3,2,1]),
   pos:3,answers:{0:1,1:1,2:1}}}}))""")
 page.reload()
 click('open1')
 check("run().pos===3 && run().answers[2]===1 && run().orders[0][0]===3")
 check("run().ids.length===days[1].q.length && state.done===1 && state.miss[0]==='0-2'")
 assert not errors,errors
 print('Passed all days, mobile width, flashcards, search, saved progress, toggles, review, mock navigation, scoring and timeout.')
 b.close()



