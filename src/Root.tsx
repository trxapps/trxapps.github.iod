import { useState, type ComponentType } from 'react'
import AppShell from './components/layout/App'
import Standalone from './components/layout/Standalone'
import Overlay from './components/overlay/Overlay'
import type { MainPage, OverlayState, Screen, StandalonePage } from './types/navigation'
import HomePage from './pages/app/HomePage'
import ShopPage from './pages/app/ShopPage'
import ProfilePage from './pages/app/ProfilePage'
import CatalogPage from './pages/standalone/CatalogPage'
import ProductDetailPage from './pages/standalone/ProductDetailPage'
import CartPage from './pages/standalone/CartPage'
import CheckoutPage from './pages/standalone/CheckoutPage'
import OrderSuccessPage from './pages/standalone/OrderSuccessPage'
import OrdersPage from './pages/standalone/OrdersPage'
import OrderDetailPage from './pages/standalone/OrderDetailPage'
import AddressListPage from './pages/standalone/AddressListPage'
import AddressFormPage from './pages/standalone/AddressFormPage'
import WishlistPage from './pages/standalone/WishlistPage'
import PromoPage from './pages/standalone/PromoPage'
import NotificationPage from './pages/standalone/NotificationPage'
import AccountSettingsPage from './pages/standalone/AccountSettingsPage'
import HelpCenterPage from './pages/standalone/HelpCenterPage'

const appPages = { home: HomePage, shop: ShopPage, profile: ProfilePage } satisfies Record<MainPage, ComponentType>
const standalonePages = {
  catalog: CatalogPage, 'product-detail': ProductDetailPage, cart: CartPage,
  checkout: CheckoutPage, 'order-success': OrderSuccessPage, orders: OrdersPage,
  'order-detail': OrderDetailPage, 'address-list': AddressListPage,
  'address-form': AddressFormPage, wishlist: WishlistPage, promo: PromoPage,
  notification: NotificationPage, 'account-settings': AccountSettingsPage,
  'help-center': HelpCenterPage,
} satisfies Record<StandalonePage, ComponentType>
const standaloneTitles: Record<StandalonePage, string> = {
  catalog: 'Katalog', 'product-detail': 'Detail Produk', cart: 'Keranjang',
  checkout: 'Checkout', 'order-success': 'Pesanan Berhasil', orders: 'Pesanan',
  'order-detail': 'Detail Pesanan', 'address-list': 'Daftar Alamat',
  'address-form': 'Form Alamat', wishlist: 'Wishlist', promo: 'Promo',
  notification: 'Notifikasi', 'account-settings': 'Pengaturan Akun', 'help-center': 'Pusat Bantuan',
}

export default function Root() {
  const [screen, setScreen] = useState<Screen>({ type: 'app', page: 'home' })
  const [overlay, setOverlay] = useState<OverlayState>({ type: 'none' })
  const closeOverlay = () => setOverlay({ type: 'none' })
  const navigate = (page: MainPage) => setScreen({ type: 'app', page })
  const openStandalone = (page: StandalonePage) => setScreen({ type: 'standalone', page })

  return <>
    {screen.type === 'app' ? (
      <AppShell page={screen.page} onNavigate={navigate}>
        {(() => { const Page = appPages[screen.page]; return <Page /> })()}
      </AppShell>
    ) : (
      <Standalone title={standaloneTitles[screen.page]} onBack={() => navigate('home')}>
        {(() => { const Page = standalonePages[screen.page]; return <Page /> })()}
      </Standalone>
    )}
    <Overlay state={overlay} onClose={closeOverlay} />
    <div className="scaffold-links" aria-label="Halaman pengembangan">
      <button onClick={() => openStandalone('catalog')}>Buka katalog</button>
      <button onClick={() => setOverlay({ type: 'search' })}>Cari</button>
    </div>
  </>
}
