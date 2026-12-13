import type { PropsWithChildren } from 'react'

export function Overlay({ children }: PropsWithChildren) {
  return <div className="app-overlay">{children}</div>
}
