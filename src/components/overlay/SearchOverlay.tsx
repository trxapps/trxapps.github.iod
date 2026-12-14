export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  return <section className="overlay-panel" role="dialog" aria-modal="true" aria-label="Pencarian"><div className="overlay-heading"><h2>Pencarian</h2><button onClick={onClose} aria-label="Tutup">×</button></div><input autoFocus placeholder="Cari produk..." /></section>
}
