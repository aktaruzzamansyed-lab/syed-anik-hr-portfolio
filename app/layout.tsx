import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://syed-anik-hr-portfolio.vercel.app'),
  title: 'Syed Aktaruzzaman Anik | Senior Executive, Human Resources',
  description: 'HR portfolio of Syed Aktaruzzaman Anik, Senior Executive, Human Resources at Workspace Infotech Limited, Dhaka: performance management, recruitment, HR operations, Labour Act compliance and e-GP tender documentation.',
  keywords: ['Syed Aktaruzzaman Anik', 'Senior Executive Human Resources', 'HR Bangladesh', 'Performance Management', 'Recruitment', 'HR Operations', 'Bangladesh Labour Act', 'e-GP'],
  authors: [{ name: 'Syed Aktaruzzaman Anik' }],
  openGraph: {
    title: 'Syed Aktaruzzaman Anik | Senior Executive, Human Resources',
    description: 'Performance management, recruitment and HR operations for a 60+ employee software company in Dhaka.',
    type: 'profile',
    locale: 'en_US',
    images: ['/syed-aktaruzzaman-anik.jpeg']
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#040713',
  colorScheme: 'dark'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${inter.variable} ${mono.variable}`}><body>{children}</body></html>;
}
