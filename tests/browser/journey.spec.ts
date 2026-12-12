import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {onboard} from './helpers';
test('onboarding, details, slot, check-in and shelf',async({page})=>{
 await onboard(page);
 await page.getByRole('button',{name:'How to start'}).click();await expect(page.getByRole('dialog')).toBeVisible();
 await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).not.toBeVisible();
 await page.getByRole('button',{name:"I'm in",exact:true}).click();
 await page.getByRole('dialog').getByRole('button',{name:"I'm in",exact:true}).click();
 await page.getByRole('button',{name:'How did it go?',exact:true}).click();
 await page.getByRole('button',{name:'Loved it',exact:true}).click();
 await page.getByRole('button',{name:'Your shelf',exact:true}).click();await expect(page.getByText('tried',{exact:true})).toBeVisible();
});
test('rest, pause, resume, saved notes and confirmed deletion',async({page})=>{
 await onboard(page);await page.getByRole('button',{name:'Not this week',exact:true}).click();
 await page.getByRole('button',{name:'Pause',exact:true}).click();await page.getByRole('button',{name:'2 weeks',exact:true}).click();
 await expect(page.getByRole('heading',{name:"Paused. I'll be here."})).toBeVisible();
 await page.getByRole('button',{name:'Resume',exact:true}).click();
 await page.getByRole('button',{name:'You',exact:true}).click();await page.getByRole('button',{name:'What I remember'}).click();
 await page.getByRole('textbox',{name:'Add a note…'}).fill('A fictional quiet window');await page.getByRole('button',{name:'Save this note'}).click();
 await expect(page.getByText('A fictional quiet window',{exact:true})).toBeVisible();
 await page.keyboard.press('Escape');await page.getByRole('button',{name:'Delete everything',exact:true}).click();
 await page.getByRole('dialog').getByRole('button',{name:'Delete everything',exact:true}).click();
 await expect(page.getByRole('heading',{name:'One small, joyful thing to try this week.'})).toBeVisible();
});
test('landing and card meet automated accessibility checks and fit narrow screens',async({page},testInfo)=>{
 await page.goto('/');await expect(page.locator('.hero-art img')).toBeVisible();expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
 await onboard(page);expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.screenshot({path:`test-results/${testInfo.project.name}-card.png`,fullPage:true,animations:'disabled'});
});
