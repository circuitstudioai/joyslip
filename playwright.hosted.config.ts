import {defineConfig,devices} from '@playwright/test';
const baseURL=process.env.JOYSLIP_TEST_URL;
if(!baseURL||new URL(baseURL).protocol!=='https:')throw new Error('Set JOYSLIP_TEST_URL to the exact HTTPS deployment origin.');
export default defineConfig({
 testDir:'tests/hosted',fullyParallel:true,timeout:60_000,expect:{timeout:10_000},
 use:{baseURL,storageState:process.env.JOYSLIP_TEST_STORAGE_STATE,trace:'off'},
 projects:[{name:'phone',use:{...devices['iPhone 13'],defaultBrowserType:'chromium'}},{name:'desktop',use:{viewport:{width:1440,height:1000}}}],
});
