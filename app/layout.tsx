import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import { Header, Footer } from './components/site';
import './globals.css';
const display=Cormorant_Garamond({subsets:['latin'],weight:['400','500','600'],variable:'--font-cormorant',display:'swap'});
const body=Inter({subsets:['latin'],weight:['400','500','600'],variable:'--font-inter',display:'swap'});
export const metadata:Metadata={title:{default:'Shivangi Rai | Vedic Astrology & Tarot',template:'%s | Shivangi Rai'},description:'Personal Vedic astrology and tarot consultations with Shivangi Rai. Explore your questions and book a conversation on WhatsApp.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${display.variable} ${body.variable}`}><Header/><main id="main">{children}</main><Footer/></body></html>}
