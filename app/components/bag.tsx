"use client";
import { createContext, useContext, useReducer, useEffect } from "react";
import Link from "next/link";
import { products, type CartItem } from "@/lib/shop/catalog";
type State = { items: CartItem[]; ready: boolean };
type Action =
  | { type: "load"; items: CartItem[] }
  | { type: "set"; id: string; quantity: number }
  | { type: "clear" };
function reducer(state: State, action: Action): State {
  if (action.type === "load")
    return {
      ready: true,
      items: action.items
        .filter(
          (i) =>
            i &&
            typeof i.id === "string" &&
            products.some((p) => p.id === i.id) &&
            Number.isInteger(i.quantity) &&
            i.quantity > 0 &&
            i.quantity <= 5,
        )
        .filter((i, n, a) => a.findIndex((x) => x.id === i.id) === n),
    };
  if (action.type === "clear") return { ...state, items: [] };
  const rest = state.items.filter((i) => i.id !== action.id);
  return {
    ...state,
    items:
      action.quantity > 0
        ? [...rest, { id: action.id, quantity: Math.min(5, action.quantity) }]
        : rest,
  };
}
const BagContext = createContext<{
  items: CartItem[];
  ready: boolean;
  set: (id: string, quantity: number) => void;
  clear: () => void;
} | null>(null);
export function BagProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], ready: false });
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("shivangi-bag-v1") || "[]");
      dispatch({ type: "load", items: Array.isArray(saved) ? saved : [] });
    } catch {
      dispatch({ type: "load", items: [] });
    }
  }, []);
  useEffect(() => {
    if (state.ready)
      try {
        localStorage.setItem("shivangi-bag-v1", JSON.stringify(state.items));
      } catch {}
  }, [state]);
  return (
    <BagContext.Provider
      value={{
        ...state,
        set: (id, quantity) => dispatch({ type: "set", id, quantity }),
        clear: () => dispatch({ type: "clear" }),
      }}
    >
      {children}
    </BagContext.Provider>
  );
}
export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("Bag provider missing");
  return ctx;
}
export function BagLink() {
  const { items } = useBag();
  const count = items.reduce((n, i) => n + i.quantity, 0);
  return (
    <Link
      className="bag-link"
      href="/checkout"
      aria-label={`Shopping bag, ${count} items`}
    >
      Bag <span>{count}</span>
    </Link>
  );
}
export function AddToBag({
  id,
  available,
}: {
  id: string;
  available: boolean;
}) {
  const { items, set, ready } = useBag();
  const qty = items.find((i) => i.id === id)?.quantity || 0;
  return (
    <div className="add-to-bag">
      <button
        className="button"
        disabled={!ready || qty >= 5}
        onClick={() => set(id, qty + 1)}
      >
        {qty >= 5
          ? "Maximum added"
          : available
            ? "Add to bag"
            : "Preview in bag"}{" "}
        <span aria-hidden="true">+</span>
      </button>
      {qty > 0 && (
        <Link href="/checkout" role="status">
          {qty} in your bag. View bag ↗
        </Link>
      )}
    </div>
  );
}
