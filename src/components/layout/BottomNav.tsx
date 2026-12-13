import { NavLink } from 'react-router-dom';

const navigationItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/demo/standalone', label: 'Standalone', end: false },
  { to: '/demo/standalone-no-action', label: 'No Action', end: false },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Navigasi utama">
      {navigationItems.map((item) => (
        <NavLink
          className={({ isActive }) =>
            isActive ? 'bottom-nav-link is-active' : 'bottom-nav-link'
          }
          end={item.end}
          key={item.to}
          to={item.to}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
