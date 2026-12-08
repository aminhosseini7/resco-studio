from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import sys
root=Path(sys.argv[1]); server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)));Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'],timeout=7000)
  page=browser.new_page(); page.on('pageerror',lambda e: print('PAGE ERROR',e)); url=f'http://127.0.0.1:{server.server_port}/tools/resco/'
  page.goto(url,wait_until='domcontentloaded',timeout=7000);page.wait_for_timeout(1000);print('URL',page.url);print('TITLE',page.title());print(page.locator('body').inner_text()[:4000]);browser.close()
except Exception as e:
 print('BROWSER BLOCKED OR FAILED:',type(e).__name__,str(e));sys.exit(1)
finally: server.shutdown()
