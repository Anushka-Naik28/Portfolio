import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Anushka D. Naik — A Little Universe of Code, Creativity & Curiosity',
  description: 'Portfolio of Anushka D. Naik — AI/ML Developer, Full Stack Developer, Blockchain Developer, Creative Explorer. B.E. AI/ML, CIT Bengaluru.',
  keywords: ['Anushka Naik', 'AI/ML', 'Full Stack Developer', 'Blockchain Developer', 'Portfolio', 'Bengaluru'],
  authors: [{ name: 'Anushka D. Naik' }],
  openGraph: {
    title: 'Anushka D. Naik — Universe Portfolio',
    description: 'Building intelligent things. Creating digital worlds. Exploring beyond the obvious.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
