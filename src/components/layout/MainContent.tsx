import type { PropsWithChildren } from 'react'

export function MainContent({ children }: PropsWithChildren) {
  return <main className="app-main">{children}</main>
}
