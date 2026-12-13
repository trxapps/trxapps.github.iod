import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="app-header">
      <Link className="brand-link" to="/" aria-label="TRXApps, halaman utama">
        <span className="brand-mark" aria-hidden="true">T</span>
        <span className="brand-copy">
          <strong>TRXApps</strong>
          <span>Application foundation</span>
        </span>
      </Link>
    </header>
  );
}
