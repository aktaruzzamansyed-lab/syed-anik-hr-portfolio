import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://syed-anik-hr-portfolio.vercel.app'),
  title: 'Syed Aktaruzzaman Anik | Senior Executive, Human Resources',
  description: 'HR portfolio of Syed Aktaruzzaman Anik, Senior Executive, Human Resources at Workspace Infotech Limited, Dhaka: performance management, recruitment, HR operations, Labour Act compliance and e-GP tender documentation.',
  keywords: ['Syed Aktaruzzaman Anik', 'Senior Executive Human Resources', 'HR Bangladesh', 'Performance Management', 'Recruitment', 'HR Operations', 'Bangladesh Labour Act', 'e-GP'],
  authors: [{ name: 'Syed Aktaruzzaman Anik' }],
  openGraph: {
    title: 'Syed Aktaruzzaman Anik | Senior Executive, Human Resources',
    description: 'HR operations, performance management, recruitment and Labour Act compliance.',
    type: 'profile',
    locale: 'en_US',
    images: ['/syed-aktaruzzaman-anik.jpeg']
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05070D',
  colorScheme: 'dark'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
