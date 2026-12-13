import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import Header from './Header';
import MainContent from './MainContent';

export default function AppLayout() {
  return (
    <div className="app-root">
      <Header />
      <MainContent>
        <Outlet />
      </MainContent>
      <BottomNav />
    </div>
  );
}
