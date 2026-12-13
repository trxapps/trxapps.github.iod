export default function StandaloneNoActionPage() {
  return (
    <section className="page-content">
      <p className="eyebrow">STANDALONE DEMO</p>
      <h1>Standalone tanpa Action</h1>
      <p className="page-intro">
        Route ini menggunakan shell Standalone yang sama, tetapi BottomAction
        tidak ditampilkan.
      </p>
      <article className="demo-card">
        <span className="card-index">BOTTOM ACTION: OFF</span>
        <h2>Area konten lebih luas</h2>
        <p>
          Komponen bawah dapat dihilangkan tanpa mengubah struktur Header atau
          MainContent.
        </p>
      </article>
    </section>
  );
}
