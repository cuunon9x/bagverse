import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { COLLECTIONS, productById, colById, type Product } from '../data/catalog';
import { fmt } from '../lib/format';

export type View = 'collection' | 'detail';
export type PanelName = 'collections' | 'atelier' | 'journal' | 'boutiques' | 'menu' | null;

export interface CartLine {
  p: Product;
  qty: number;
}

export interface State {
  colIndex: number;
  direction: 1 | -1;
  view: View;
  productId: string | null;
  cart: Record<string, number>;
  panel: PanelName;
  cartOpen: boolean;
  toast: string | null;
  reducedMotion: boolean;
}

export type Action =
  | { type: 'GOTO_COL'; index: number; direction: 1 | -1 }
  | { type: 'OPEN_PRODUCT'; productId: string }
  | { type: 'CLOSE_PRODUCT' }
  | { type: 'SET_PANEL'; panel: PanelName }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'ADD_TO_CART'; id: string; qty?: number }
  | { type: 'SET_QTY'; id: string; qty: number }
  | { type: 'REMOVE_FROM_CART'; id: string }
  | { type: 'TOAST'; message: string | null }
  | { type: 'SET_REDUCED_MOTION'; value: boolean };

export const initialState: State = {
  colIndex: 0,
  direction: 1,
  view: 'collection',
  productId: null,
  cart: {},
  panel: null,
  cartOpen: false,
  toast: null,
  reducedMotion: false,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'GOTO_COL': {
      const n = COLLECTIONS.length;
      const index = ((action.index % n) + n) % n;
      return { ...state, colIndex: index, direction: action.direction };
    }
    case 'OPEN_PRODUCT':
      return { ...state, view: 'detail', productId: action.productId };
    case 'CLOSE_PRODUCT':
      // Keep productId: the detail scene stays mounted with the last product
      // (hidden), exactly like the vanilla build, so backing out never
      // flashes a different bag while the scene fades.
      return { ...state, view: 'collection' };
    case 'SET_PANEL':
      return { ...state, panel: action.panel };
    case 'OPEN_CART':
      return { ...state, cartOpen: true };
    case 'CLOSE_CART':
      return { ...state, cartOpen: false };
    case 'ADD_TO_CART':
      return {
        ...state,
        cart: { ...state.cart, [action.id]: (state.cart[action.id] || 0) + (action.qty ?? 1) },
      };
    case 'SET_QTY': {
      const cart = { ...state.cart };
      if (action.qty <= 0) delete cart[action.id];
      else cart[action.id] = action.qty;
      return { ...state, cart };
    }
    case 'REMOVE_FROM_CART': {
      const cart = { ...state.cart };
      delete cart[action.id];
      return { ...state, cart };
    }
    case 'TOAST':
      return { ...state, toast: action.message };
    case 'SET_REDUCED_MOTION':
      return { ...state, reducedMotion: action.value };
    default:
      return state;
  }
}

export function cartList(cart: Record<string, number>): CartLine[] {
  return Object.keys(cart)
    .map((id) => ({ p: productById(id)!, qty: cart[id] }))
    .filter((i) => i.p);
}

export function cartCount(cart: Record<string, number>): number {
  return cartList(cart).reduce((s, i) => s + i.qty, 0);
}

export function cartTotal(cart: Record<string, number>): number {
  return cartList(cart).reduce((s, i) => s + i.qty * i.p.price, 0);
}

/** Build the mailto: order request exactly as the vanilla build did. */
export function checkoutHref(cart: Record<string, number>): string | null {
  const list = cartList(cart);
  if (!list.length) return null;
  const lines = list.map(
    (i) => `- ${i.p.name} (${colById(i.p.col)?.full}) x${i.qty}: ${fmt(i.p.price * i.qty)}`,
  );
  const total = cartTotal(cart);
  const body = encodeURIComponent(
    `Hello BAGVERSE,\n\nI would like to order:\n${lines.join('\n')}\n\nTotal: ${fmt(total)}\n\nFull name:\nPhone:\nDelivery address:`,
  );
  return `mailto:atelier@bagverse.example?subject=${encodeURIComponent('Order request — BAGVERSE')}&body=${body}`;
}

interface StoreValue {
  state: State;
  dispatch: React.Dispatch<Action>;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
