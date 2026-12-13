import { Outlet } from 'react-router-dom';
import BottomAction from './BottomAction';
import Header from './Header';
import MainContent from './MainContent';

interface StandaloneProps {
  showBottomAction?: boolean;
}

export default function Standalone({
  showBottomAction = false,
}: StandaloneProps) {
  return (
    <div className="app-root">
      <Header />
      <MainContent>
        <Outlet />
      </MainContent>
      {showBottomAction ? <BottomAction /> : null}
    </div>
  );
}
