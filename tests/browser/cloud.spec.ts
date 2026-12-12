import {test,expect} from '@playwright/test';
import {onboard} from './helpers';
test('real backend: same-browser tabs sync notes and another browser stays isolated',async({page,context,browser})=>{
 test.setTimeout(90_000);
 test.skip(process.env.JOYSLIP_TEST_CLOUD!=='1','Requires the actual local Convex backend and cloud-configured web build.');
 await onboard(page,{cloud:true});
 const second=await context.newPage();await second.goto('/');
 await expect(second.getByRole('button',{name:"I'm in",exact:true})).toBeVisible();
 await page.getByRole('button',{name:'You',exact:true}).click();await page.getByRole('button',{name:'What I remember'}).click();
 await page.getByRole('textbox',{name:'Add a note…'}).fill('Fictional shared-tab fixture');await page.getByRole('button',{name:'Save this note'}).click();
 await second.getByRole('button',{name:'You',exact:true}).click();await second.getByRole('button',{name:'What I remember'}).click();
 await expect(second.getByText('Fictional shared-tab fixture',{exact:true})).toBeVisible();
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await context.setOffline(true);await page.reload();
 await page.getByRole('button',{name:'You',exact:true}).click();await page.getByRole('button',{name:'What I remember'}).click();
 await expect(page.getByText('Fictional shared-tab fixture',{exact:true})).toBeVisible();
 await context.setOffline(false);await page.keyboard.press('Escape');
 const isolated=await browser.newContext();try{
  const other=await isolated.newPage();await onboard(other,{cloud:true});await other.getByRole('button',{name:'You',exact:true}).click();await other.getByRole('button',{name:'What I remember'}).click();
  await expect(other.getByText('No notes saved yet.',{exact:true})).toBeVisible();
  await expect(other.getByText('Fictional shared-tab fixture',{exact:true})).toHaveCount(0);
  await other.keyboard.press('Escape');await other.getByRole('button',{name:'Delete everything',exact:true}).click();await other.getByRole('dialog').getByRole('button',{name:'Delete everything',exact:true}).click();
 }finally{await isolated.close();}
 await page.keyboard.press('Escape');await page.getByRole('button',{name:'You',exact:true}).click();await page.getByRole('button',{name:'Delete everything',exact:true}).click();await page.getByRole('dialog').getByRole('button',{name:'Delete everything',exact:true}).click();
 await expect(page.getByRole('button',{name:'Find my first try'})).toBeVisible();
 expect(await page.evaluate(()=>Object.keys(localStorage).filter(key=>key.startsWith('joyslip:offline:')).length)).toBe(0);
 await expect(second.getByRole('button',{name:'Find my first try'})).toBeVisible();
});
