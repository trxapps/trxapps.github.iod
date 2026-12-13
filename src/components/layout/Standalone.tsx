import type { ReactNode } from 'react'
import Header from './Header'
import MainContent from './MainContent'
import BottomAction from './BottomAction'

type StandaloneProps = { title: string; children: ReactNode; onBack: () => void; action?: ReactNode }

export default function Standalone({ title, children, onBack, action }: StandaloneProps) {
  return <div className="app-shell"><Header title={title} mode="standalone" onBack={onBack} /><MainContent>{children}</MainContent>{action && <BottomAction>{action}</BottomAction>}</div>
}
