from playwright.sync_api import sync_playwright
from pathlib import Path
import tempfile
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 page=b.new_page()
 page.on('pageerror',lambda error:print(error))
 page.goto(Path('index.html').resolve().as_uri())
 for w in [1250,390]:
  page.set_viewport_size(dict(width=w,height=840))
  page.screenshot(path=tempfile.gettempdir()+f'/web{w}.png')
 b.close()
