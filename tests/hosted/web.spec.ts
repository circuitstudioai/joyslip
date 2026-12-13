import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {onboard} from '../browser/helpers';

test('hosted landing exposes invited sign-in and passes automated accessibility checks',async({page},testInfo)=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'One small, joyful thing to try this week.'})).toBeVisible();
 await page.getByRole('button',{name:'Sign in to beta',exact:true}).click();
 await expect(page.getByLabel('Email address')).toBeVisible();
 await expect(page.getByRole('link',{name:'Try a demo without an account'})).toHaveAttribute('href','/demo');
 expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
 expect(errors).toEqual([]);
 await page.screenshot({path:`test-results/hosted-${testInfo.project.name}-sign-in.png`,fullPage:true});
});

test('hosted demo completes a card flow without backend traffic or saved product data',async({page},testInfo)=>{
 const backend:string[]=[];page.on('request',request=>{if(/convex\.(cloud|site)/.test(new URL(request.url()).hostname))backend.push(request.url());});
 page.on('websocket',socket=>backend.push(socket.url()));
 await onboard(page);
 await page.getByRole('button',{name:'How to start',exact:true}).click();
 await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'Not this week',exact:true}).click();
 await page.getByRole('button',{name:'Your shelf',exact:true}).click();
 await page.screenshot({path:`test-results/hosted-${testInfo.project.name}-shelf.png`,fullPage:true});
 expect(await page.evaluate(()=>({local:Object.keys(localStorage),session:Object.keys(sessionStorage)}))).toEqual({local:[],session:[]});
 expect(backend).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.reload();await expect(page.getByRole('button',{name:'Find my first try',exact:true})).toBeVisible();
});

test('hosted security headers and PWA assets are served',async({request})=>{
 const response=await request.get('/');expect(response.status()).toBe(200);
 const headers=response.headers();expect(headers['referrer-policy']).toBe('no-referrer');
 expect(headers['x-content-type-options']).toBe('nosniff');expect(headers['x-frame-options']).toBe('DENY');
 expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
 const manifest=await request.get('/manifest.webmanifest');expect(manifest.ok()).toBe(true);
 expect((await manifest.json()).name).toContain('Joyslip');
 const worker=await request.get('/sw.js');expect(worker.ok()).toBe(true);
 expect(await worker.text()).toContain('url.search');
});
