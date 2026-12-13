export default function StandaloneDemoPage() {
  return (
    <section className="page-content">
      <p className="eyebrow">STANDALONE DEMO</p>
      <h1>Standalone Shell</h1>
      <p className="page-intro">
        Halaman ini memakai Header shared dan BottomAction opsional yang
        diaktifkan melalui konfigurasi route.
      </p>
      <article className="demo-card">
        <span className="card-index">BOTTOM ACTION: ON</span>
        <h2>Action tersedia</h2>
        <p>BottomAction ditampilkan setelah MainContent dalam normal flow.</p>
      </article>
    </section>
  );
}
