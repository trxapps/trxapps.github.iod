export type MainPage = 'home' | 'shop' | 'profile'

export type StandalonePage =
  | 'catalog' | 'product-detail' | 'cart' | 'checkout' | 'order-success'
  | 'orders' | 'order-detail' | 'address-list' | 'address-form' | 'wishlist'
  | 'promo' | 'notification' | 'account-settings' | 'help-center'

export type Screen =
  | { type: 'app'; page: MainPage }
  | { type: 'standalone'; page: StandalonePage }

export type OverlayState =
  | { type: 'none' }
  | { type: 'search' }
  | { type: 'filter' }
  | { type: 'variant'; productId?: string }
  | { type: 'toast'; message: string }
