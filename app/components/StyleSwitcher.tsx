'use client';
import { useEffect, useState } from 'react';
import { useTheme } from './ThemeProvider';

export default function StyleSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  useEffect(() => { const fn = () => setOpen(true); window.addEventListener('yann:style-open', fn); return () => window.removeEventListener('yann:style-open', fn); }, []);
  return open ? <div className="style-backdrop" onClick={() => setOpen(false)}>
    <div className="style-modal" onClick={e => e.stopPropagation()}>
      <div className="style-modal-head"><div><span className="mono">VISUAL SYSTEM</span><h3>Choose your style</h3><p>Ubah seluruh visual website. Style langsung diterapkan dengan motion yang tetap terasa, tapi lebih ringan.</p></div><button className="style-close" onClick={() => setOpen(false)} aria-label="Tutup">×</button></div>
      <div className="style-options">
        <button className={`style-option ${theme === 'dark' ? 'selected' : ''}`} onClick={async () => { await setTheme('dark'); setOpen(false); }}>
          <span className="preview dark-preview"><i/><i/><i/></span><strong>Dark Minimalist</strong><small>Original · compact · premium</small>
        </button>
        <button className={`style-option ${theme === 'glass' ? 'selected' : ''}`} onClick={async () => { await setTheme('glass'); setOpen(false); }}>
          <span className="preview glass-preview"><i/><i/><i/></span><strong>Glassmorphism</strong><small>Frosted · atmospheric · futuristic</small>
        </button>
        <button className={`style-option ${theme === 'retro' ? 'selected' : ''}`} onClick={async () => { await setTheme('retro'); setOpen(false); }}>
          <span className="preview retro-preview"><i/><i/><i/></span><strong>Retro</strong><small>Analog · warm · playful · nostalgic</small>
        </button>
      </div>
      <div className="style-foot"><span className="live-dot"/> 3 visual systems · motion optimized</div>
    </div>
  </div> : null;
}
