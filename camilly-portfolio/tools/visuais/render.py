import asyncio, sys
from playwright.async_api import async_playwright
IDS=sys.argv[1].split(',')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    pg=await b.new_page(viewport={'width':1600,'height':1200})
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    for i in IDS:
      await pg.goto(f'http://localhost:4190/tools/visuais/index.html?id={i}'); await pg.wait_for_function('document.body.dataset.done==="1"'); await pg.wait_for_timeout(200)
      await pg.screenshot(path=f'out/{i}.png')
    print(errs[:5]); await b.close()
asyncio.run(main())
