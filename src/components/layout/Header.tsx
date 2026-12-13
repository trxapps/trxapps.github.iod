type HeaderProps = { title: string; mode?: 'app' | 'standalone'; onBack?: () => void }

export default function Header({ title, mode = 'app', onBack }: HeaderProps) {
  return (
    <header className="header">
      {mode === 'standalone' && <button className="back-button" onClick={onBack} aria-label="Kembali">←</button>}
      <span className="header-title">{title}</span>
    </header>
  )
}
