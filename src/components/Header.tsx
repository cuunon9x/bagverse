import { useStore, cartCount, type PanelName } from '../state/store';

export function Header({
  onHome,
  onPanel,
  onOpenCart,
}: {
  onHome: () => void;
  onPanel: (name: Exclude<PanelName, null>) => void;
  onOpenCart: () => void;
}) {
  const { state } = useStore();
  return (
    <header className="nav">
      <button
        className="wordmark"
        type="button"
        aria-label="Back to the collection scene"
        onClick={onHome}
      >
        BAGVERSE
      </button>
      <nav className="nav-links" aria-label="Main navigation">
        <button type="button" onClick={() => onPanel('collections')}>
          Collections
        </button>
        <button type="button" onClick={() => onPanel('atelier')}>
          Atelier
        </button>
        <button type="button" onClick={() => onPanel('journal')}>
          Journal
        </button>
        <button type="button" onClick={() => onPanel('boutiques')}>
          Boutiques
        </button>
      </nav>
      <div className="nav-right">
        <button className="menu-btn" type="button" onClick={() => onPanel('menu')}>
          Menu
        </button>
        <button className="cart-btn" type="button" aria-label="Open cart" onClick={onOpenCart}>
          <span className="cart-label">Cart</span>{' '}
          <span className="cart-count">{cartCount(state.cart)}</span>
        </button>
      </div>
    </header>
  );
}
