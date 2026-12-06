import {expect} from '@playwright/test';
export async function onboard(page:import('@playwright/test').Page){
 await page.goto('/');await page.getByRole('button',{name:'Find my first try'}).click();
 await page.getByRole('button',{name:'Make something',exact:true}).click();
 await page.getByRole('button',{name:'Next',exact:true}).click();
 await page.getByRole('button',{name:'20 min',exact:true}).click();
 await page.getByRole('button',{name:'Next',exact:true}).click();
 await page.getByRole('button',{name:'Just me',exact:true}).click();
 await page.getByRole('button',{name:'No cost',exact:true}).click();
 await page.getByRole('button',{name:'Deal me a card',exact:true}).click();
 await expect(page.getByRole('button',{name:"I'm in",exact:true})).toBeVisible();
}
