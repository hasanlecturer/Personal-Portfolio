import type { Metadata } from 'next';
import { Hubot_Sans, Plus_Jakarta_Sans, Fragment_Mono } from 'next/font/google';
import './globals.css';

const hubotSans = Hubot_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-hubot-sans',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const fragmentMono = Fragment_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-fragment-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Marcus Vance — Software Engineer Portfolio',
  description:
    'A software engineer portfolio showcasing scalable backend systems, full-stack web applications, technical skills, career experience, and interactive project case studies.',
  openGraph: {
    title: 'Marcus Vance — Software Engineer Portfolio',
    description:
      'A software engineer portfolio showcasing scalable backend systems, full-stack web applications, technical skills, career experience, and interactive project case studies.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marcus Vance — Software Engineer Portfolio',
    description:
      'A software engineer portfolio showcasing scalable backend systems, full-stack web applications, technical skills, career experience, and interactive project case studies.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${hubotSans.variable} ${plusJakarta.variable} ${fragmentMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-surface text-text-primary font-body antialiased selection:bg-electric-blue selection:text-on-electric-blue overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
