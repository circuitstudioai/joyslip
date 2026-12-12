import type {Metadata} from 'next';
import localFont from 'next/font/local';
import './globals.css';
import {RegisterWorker} from './register-worker';
const display=localFont({src:'./fonts/fraunces.woff2',variable:'--font-display',display:'swap'});
const body=localFont({src:'./fonts/figtree.woff2',variable:'--font-body',display:'swap'});
const hand=localFont({src:'./fonts/caveat.woff2',variable:'--font-hand',display:'swap'});
export const metadata:Metadata={manifest:'/manifest.webmanifest',title:'Joyslip — one small, joyful thing',description:'One small hobby try a week, fitted to your time. Skip any week. Nothing to make up.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${display.variable} ${body.variable} ${hand.variable}`}>{children}<RegisterWorker/></body></html>;}
