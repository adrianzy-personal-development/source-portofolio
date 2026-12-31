import type { Metadata } from 'next';
import './globals.css';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import ThemeProvider from './components/ThemeProvider';
import StyleSwitcher from './components/StyleSwitcher';

export const metadata: Metadata = {
  title: 'yann | web development',
  description: 'yann — web development, UI design, and digital products.',
  themeColor: '#0B0B0C',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" data-theme="dark"><body>
    <ThemeProvider>
      <div className="ambient" aria-hidden="true" />
      <Header />
      <main className="site-main">{children}</main>
      <BottomNav />
      <StyleSwitcher />
    </ThemeProvider>
  </body></html>;
}
