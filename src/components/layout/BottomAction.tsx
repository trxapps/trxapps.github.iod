import type { ReactNode } from 'react'

export default function BottomAction({ children }: { children?: ReactNode }) {
  return <div className="bottom-action">{children ?? <button className="primary-button" type="button">Lanjutkan</button>}</div>
}
