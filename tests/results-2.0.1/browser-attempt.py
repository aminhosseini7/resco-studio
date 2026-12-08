import subprocess, time
from playwright.sync_api import sync_playwright
p=subprocess.Popen(['python','serve.py'],cwd='/tmp/resco201',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(.3)
 with sync_playwright() as q:
  browser=q.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'],headless=True)
  page=browser.new_page()
  page.goto('http://127.0.0.1:8765/tools/resco/launch-2.0.1.html',timeout=12000)
  page.get_by_role('button',name='Load benchmark').click(timeout=8000)
  page.get_by_role('button',name='Run optimization').click(timeout=8000)
  page.get_by_text('Optimal within solver tolerances',exact=True).wait_for(timeout=30000)
  print('BROWSER BENCHMARK SUCCESS')
  browser.close()
except Exception as e:print('BROWSER BLOCKED OR FAILED:',e)
finally:p.terminate();p.wait()
