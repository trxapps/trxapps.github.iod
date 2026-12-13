import { Home, Search, User } from 'lucide-react'

const items = [
  { label: 'Home', Icon: Home },
  { label: 'Search', Icon: Search },
  { label: 'Profile', Icon: User },
]

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map(({ label, Icon }) => (
        <button className="nav-item" type="button" key={label}>
          <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}
