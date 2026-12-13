import type { MainPage } from '../../types/navigation'

type BottomNavProps = { activePage: MainPage; onNavigate: (page: MainPage) => void }
const items: { page: MainPage; label: string }[] = [
  { page: 'home', label: 'Home' }, { page: 'shop', label: 'Shop' }, { page: 'profile', label: 'Profile' },
]

export default function BottomNav({ activePage, onNavigate }: BottomNavProps) {
  return <nav className="bottom-nav" aria-label="Navigasi utama">
    {items.map((item) => <button key={item.page} className={activePage === item.page ? 'nav-item active' : 'nav-item'} onClick={() => onNavigate(item.page)} aria-current={activePage === item.page ? 'page' : undefined}>{item.label}</button>)}
  </nav>
}
