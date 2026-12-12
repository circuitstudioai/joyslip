import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {onboard} from './helpers';
test('demo makes no backend connection and quiet-hour settings can be saved',async({page})=>{
 const backendRequests:string[]=[];
 page.on('request',request=>{if(/convex\.(cloud|site)|127\.0\.0\.1:3210/.test(request.url()))backendRequests.push(request.url());});
 await onboard(page);
 await page.getByRole('button',{name:'You',exact:true}).click();
 await page.getByLabel('Quiet hours start').fill('19:30');await page.getByLabel('Quiet hours end').fill('09:15');
 await page.getByRole('button',{name:'Save choices'}).click();
 await page.getByRole('button',{name:'Your shelf',exact:true}).click();await page.getByRole('button',{name:'You',exact:true}).click();
 await expect(page.getByLabel('Quiet hours start')).toHaveValue('19:30');await expect(page.getByLabel('Quiet hours end')).toHaveValue('09:15');
 expect(backendRequests).toEqual([]);
});
test('cloud landing exposes invited-email login and an account-free demo',async({page},testInfo)=>{
 test.skip(process.env.JOYSLIP_TEST_CLOUD!=='1','Requires a local-backend web build.');
 await page.goto('/');await page.getByRole('button',{name:'Find my first try'}).click();await expect(page).toHaveURL(/\/demo$/);
 await page.goto('/');await page.getByRole('button',{name:'Sign in to beta'}).click();
 await expect(page.getByLabel('Email address')).toBeVisible();
 await page.screenshot({path:`test-results/${testInfo.project.name}-account-login.png`,fullPage:true});
 await expect(page.getByRole('link',{name:'Try a demo without an account'})).toHaveAttribute('href','/demo');
 expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
});
test('revoking an active local account shows the access gate without crashing and preserves export',async({page})=>{
 test.skip(process.env.JOYSLIP_TEST_CLOUD!=='1','Requires the actual local Convex backend.');
 const {localAccountFixture,revokeLocalInvitation}=await import('../../scripts/local-account-fixture.mjs');
 const fixture=await localAccountFixture();
 await page.goto('/?code='+fixture.code);
 await expect(page.getByRole('button',{name:'Make something',exact:true})).toBeVisible();
 revokeLocalInvitation(fixture.email);
 await expect(page.getByText('This account does not currently have beta access.')).toBeVisible();
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Export saved data'}).click();expect((await download).suggestedFilename()).toBe('joyslip-recovery.json');
 page.once('dialog',dialog=>void dialog.accept());await page.getByRole('button',{name:'Delete account and saved data'}).click();
 await expect(page.getByRole('button',{name:'Find my first try'})).toBeVisible();
});
