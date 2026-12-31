'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from './Icon';
import { useTheme } from './ThemeProvider';

const items = [
  ['/', 'Home', 'home'], ['/products', 'Products', 'products'], ['/about', 'About', 'about'],
  ['/school', 'School', 'school'], ['/profile', 'Profile', 'profile'], ['/contact', 'Contact', 'contact'],
] as const;

export default function BottomNav() {
  const pathname = usePathname();
  const { theme } = useTheme();
  return <>
    <nav className="bottom-nav" aria-label="Navigasi utama">
      <div className="bottom-nav-inner">
        {items.map(([href, label, icon]) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return <Link key={href} href={href} className={active ? 'nav-item active' : 'nav-item'} aria-current={active ? 'page' : undefined}>
            <span className="nav-icon"><Icon name={icon} /></span><span>{label}</span>
          </Link>;
        })}
        <button className="nav-item style-nav" onClick={() => window.dispatchEvent(new Event('yann:style-open'))} aria-label={`Ganti style, saat ini ${theme === 'dark' ? 'Dark Minimalist' : theme === 'glass' ? 'Glassmorphism' : 'Retro'}`}><span className="nav-icon">✦</span><span>Style</span></button>
      </div>
    </nav>
  </>;
}
