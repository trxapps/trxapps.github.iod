import { Link } from 'react-router-dom';

export default function BottomAction() {
  return (
    <div className="bottom-action">
      <Link className="primary-action" to="/">
        Kembali ke Home
      </Link>
    </div>
  );
}
