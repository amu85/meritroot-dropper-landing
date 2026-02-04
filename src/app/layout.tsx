import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Meritroot | JEE & NEET Dropper Success Program 2024',
    description: 'The ultimate preparation program for JEE & NEET droppers. Personalized mentoring, rigorous testing, and success-focused curriculum.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className="scroll-smooth">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
            </head>
            <body className="bg-slate-950 text-white selection:bg-indigo-500 selection:text-white">
                {children}
            </body>
        </html>
    )
}
