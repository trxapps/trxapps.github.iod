import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="page-content">
      <p className="eyebrow">ROOT LAYOUT DEMO</p>
      <h1>App Shell</h1>
      <p className="page-intro">
        Shell utama menggunakan Header bersama, MainContent yang dapat
        di-scroll, dan BottomNav dalam alur layout normal.
      </p>

      <div className="demo-links">
        <Link to="/demo/standalone">Buka Standalone dengan BottomAction</Link>
        <Link to="/demo/standalone-no-action">
          Buka Standalone tanpa BottomAction
        </Link>
      </div>

      <div className="content-stack" aria-label="Contoh konten scroll">
        {Array.from({ length: 8 }, (_, index) => (
          <article className="demo-card" key={index}>
            <span className="card-index">SECTION {String(index + 1).padStart(2, '0')}</span>
            <h2>Scrollable content</h2>
            <p>
              Area konten ini berada di dalam MainContent. Header dan BottomNav
              tetap berada pada tempatnya karena hanya area utama yang scroll.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
