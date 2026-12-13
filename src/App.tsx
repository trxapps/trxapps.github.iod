import {
  AppLayout,
  BottomNav,
  Header,
  MainContent,
  Overlay,
} from './components/layout'

export default function App() {
  return (
    <AppLayout>
      <Header />
      <MainContent>
        <section className="welcome">
          <p className="eyebrow">TRXApps</p>
          <h1>Application foundation</h1>
          <p>
            Fondasi aplikasi React, Vite, dan TypeScript siap dikembangkan.
          </p>
        </section>
      </MainContent>
      <BottomNav />
      <Overlay />
    </AppLayout>
  )
}
