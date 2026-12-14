export default function VariantModal({ onClose }: { onClose: () => void }) {
  return <section className="overlay-panel" role="dialog" aria-modal="true" aria-label="Pilih varian"><div className="overlay-heading"><h2>Pilih Varian</h2><button onClick={onClose} aria-label="Tutup">×</button></div><p>Pilihan varian produk akan ditampilkan di sini.</p></section>
}
