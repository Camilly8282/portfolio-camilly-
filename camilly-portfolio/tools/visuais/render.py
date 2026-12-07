import asyncio, sys
from playwright.async_api import async_playwright
IDS=sys.argv[1].split(',')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=await b.new_page(viewport={'width':1600,'height':1200})
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    for i in IDS:
      await pg.goto(f'http://localhost:4180/index.html?id={i}'); await pg.wait_for_function('document.body.dataset.done==="1"',timeout=120000); await pg.wait_for_timeout(300)
      await pg.locator('canvas').screenshot(path=f'out/{i}.png'); print('ok',i)
    print(errs[:5]); await b.close()
asyncio.run(main())
