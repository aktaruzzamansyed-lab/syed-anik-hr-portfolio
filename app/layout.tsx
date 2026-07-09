import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap', weight: ['700'] });

export const metadata: Metadata = {
  title: 'Syed Aktaruzzaman Anik | Premium 3D HR Portfolio',
  description: 'Ultra-premium 3D executive portfolio for Syed Aktaruzzaman Anik, Senior HR Executive in Bangladesh specializing in HR operations, recruitment, compliance-aware documentation, payroll coordination, performance management, HR systems, and AI-assisted HR productivity.',
  keywords: ['Syed Aktaruzzaman Anik', 'Senior HR Executive', 'HR Portfolio Bangladesh', 'HR Operations', 'Recruitment', 'Bangladesh Labour Law', 'Performance Management', 'AI in HR'],
  authors: [{ name: 'Syed Aktaruzzaman Anik' }],
  openGraph: {
    title: 'Syed Aktaruzzaman Anik | Premium 3D HR Portfolio',
    description: 'Modern HR professional portfolio combining people operations, compliance, recruitment, documentation, performance systems, HR analytics, and AI-assisted productivity.',
    type: 'website',
    locale: 'en_US',
    images: ['/syed-aktaruzzaman-anik.jpeg']
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070412',
  colorScheme: 'dark'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${inter.variable} ${playfair.variable}`}><body>{children}</body></html>;
}
