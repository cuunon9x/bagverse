import { useStore, cartList, cartTotal, checkoutHref } from '../state/store';
import { colById } from '../data/catalog';
import { fmt } from '../lib/format';
import { asset } from '../lib/assets';

export function CartDrawer() {
  const { state, dispatch } = useStore();
  const list = cartList(state.cart);
  const total = cartTotal(state.cart);

  const checkout = () => {
    const href = checkoutHref(state.cart);
    if (!href) {
      dispatch({ type: 'TOAST', message: 'Your cart is empty' });
      return;
    }
    window.location.href = href;
  };

  return (
    <>
      <div
        className={`scrim${state.cartOpen ? ' open' : ''}`}
        onClick={() => dispatch({ type: 'CLOSE_CART' })}
      />
      <aside className={`drawer${state.cartOpen ? ' open' : ''}`} aria-label="Cart" aria-hidden={state.cartOpen ? 'false' : 'true'}>
        <div className="drawer-head">
          <h3>Your cart</h3>
          <button
            className="icon-btn"
            type="button"
            aria-label="Close cart"
            onClick={() => dispatch({ type: 'CLOSE_CART' })}
          >
            ✕
          </button>
        </div>
        <div className="drawer-items">
          {!list.length && (
            <p className="drawer-empty">
              Your cart is empty.
              <br />
              Choose a bag from the collections.
            </p>
          )}
          {list.map((item) => (
            <div key={item.p.id} className="ci">
              <img src={asset(item.p.img)} alt="" />
              <div>
                <div className="nm">{item.p.name}</div>
                <div className="pr">
                  {colById(item.p.col)?.full} · {fmt(item.p.price)}
                </div>
                <div className="qty">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() =>
                      dispatch({ type: 'SET_QTY', id: item.p.id, qty: item.qty - 1 })
                    }
                  >
                    −
                  </button>
                  <output>{item.qty}</output>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      dispatch({ type: 'SET_QTY', id: item.p.id, qty: item.qty + 1 })
                    }
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                className="ci-remove"
                type="button"
                onClick={() => dispatch({ type: 'REMOVE_FROM_CART', id: item.p.id })}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <div className="drawer-foot">
          <div className="total-row">
            <span>Total</span>
            <span className="t">{fmt(total)}</span>
          </div>
          <p className="note">
            Complimentary nationwide shipping. Every bag ships in a gift box with its numbered
            card.
          </p>
          <button className="btn btn-solid" type="button" onClick={checkout}>
            Send order request
          </button>
        </div>
      </aside>
    </>
  );
}
