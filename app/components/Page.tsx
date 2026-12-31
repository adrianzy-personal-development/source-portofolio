import type { ReactNode } from 'react';
export default function Page({ eyebrow, title, muted, children }: { eyebrow: string; title: ReactNode; muted?: ReactNode; children?: ReactNode }) {
  return <div className="page-wrap">
    <section className="page-heading"><div className="pill"><span className="live-dot" />{eyebrow}</div><p className="eyebrow mono">/ yann.portfolio</p><h1>{title}</h1>{muted && <p className="lead">{muted}</p>}</section>
    {children}
  </div>;
}
