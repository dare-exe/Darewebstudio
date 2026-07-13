import type { Metadata, Viewport } from 'next';
import { Inter, Fira_Code } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://darewebstudio.com'),
  title: {
    default: 'Dare Web Studio | Premium Web Design for Hospitality',
    template: '%s | Dare Web Studio',
  },
  description:
    'Premium web design agency specializing in hospitality websites. Hotels, restaurants, and luxury brands. Based in Kathmandu, Nepal.',
  keywords: [
    'web design',
    'hospitality websites',
    'hotel web design',
    'restaurant website',
    'luxury web design',
    'Kathmandu',
    'Nepal',
  ],
  authors: [
    {
      name: 'Dare Web Studio',
      url: 'https://darewebstudio.com',
    },
  ],
  creator: 'Dare Web Studio',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://darewebstudio.com',
    siteName: 'Dare Web Studio',
    title: 'Dare Web Studio | Premium Web Design for Hospitality',
    description: 'Premium web design agency specializing in hospitality websites.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Dare Web Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dare Web Studio',
    description: 'Premium web design agency specializing in hospitality websites.',
    creator: '@codingwithdare',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0f0f' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className={`${inter.variable} ${firaCode.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
