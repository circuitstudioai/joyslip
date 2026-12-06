import asyncio,glob,re
from pathlib import Path
from playwright.async_api import async_playwright
SCREENS=Path(__file__).resolve().parent.parent
OUT=str(SCREENS)+'/'
HTML=(Path(__file__).resolve().parent/'screens.html').resolve().as_uri()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':2200,'height':1000},device_scale_factor=2)
        await pg.goto(HTML)
        await pg.wait_for_timeout(1200)
        ids=await pg.eval_on_selector_all('.cellw','els=>els.map(e=>e.id)')
        for i in ids:
            el=await pg.query_selector(f'#{i} .phone')
            await el.screenshot(path=f'{OUT}{i}.png')
        await b.close()
        print(ids)
asyncio.run(main())
