import type { Metadata } from 'next';
import '../public/brand/style.css';
import '../public/brand/redesign.css';
import '../public/brand/refinement.css';
import '../public/brand/polish.css';
import './globals.css';
import { AuthFeedback } from '@/components/workspace/auth-feedback';
export const metadata:Metadata={title:{default:'TraceOps — Incident intelligence',template:'%s · TraceOps'},description:'Investigate operational incidents with evidence, human approval, and reliable automation.',icons:{icon:[{url:'/favicon.svg',type:'image/svg+xml'}]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}<AuthFeedback /></body></html>;}
