import type { OverlayState } from '../../types/navigation'
import SearchOverlay from './SearchOverlay'
import FilterSheet from './FilterSheet'
import VariantModal from './VariantModal'
import Toast from './Toast'

type OverlayProps = { state: OverlayState; onClose: () => void }

export default function Overlay({ state, onClose }: OverlayProps) {
  if (state.type === 'none') return null
  if (state.type === 'toast') return <Toast message={state.message} />
  return <div className="overlay-backdrop" onClick={onClose}>{state.type === 'search' ? <SearchOverlay onClose={onClose} /> : state.type === 'filter' ? <FilterSheet onClose={onClose} /> : <VariantModal onClose={onClose} />}</div>
}
