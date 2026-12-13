export default function FilterSheet({ onClose }: { onClose: () => void }) {
  return <section className="overlay-panel" role="dialog" aria-modal="true" aria-label="Filter"><div className="overlay-heading"><h2>Filter</h2><button onClick={onClose} aria-label="Tutup">×</button></div><p>Filter produk akan ditampilkan di sini.</p></section>
}
