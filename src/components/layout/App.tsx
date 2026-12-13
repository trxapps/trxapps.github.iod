import type { ReactNode } from 'react'
import type { MainPage } from '../../types/navigation'
import Header from './Header'
import MainContent from './MainContent'
import BottomNav from './BottomNav'

type AppProps = { page: MainPage; children: ReactNode; onNavigate: (page: MainPage) => void }
const titles: Record<MainPage, string> = { home: 'TRXApps', shop: 'Shop', profile: 'Profile' }

export default function App({ page, children, onNavigate }: AppProps) {
  return <div className="app-shell"><Header title={titles[page]} /><MainContent>{children}</MainContent><BottomNav activePage={page} onNavigate={onNavigate} /></div>
}
