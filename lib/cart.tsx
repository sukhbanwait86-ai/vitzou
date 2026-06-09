/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   Client cart: persisted to localStorage, shared across the whole app via
   context. Header badge, cart drawer, cart page and checkout all read this. */
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING } from "./products";

export type Purchase = "once" | "subscription";

export type CartLine = {
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  purchase: Purchase;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  drawerOpen: boolean;
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  remove: (slug: string, purchase: Purchase) => void;
  setQty: (slug: string, purchase: Purchase, qty: number) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
};

const CartContext = createContext<CartState | null>(null);
const STORAGE_KEY = "vitzou_cart_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const key = (slug: string, purchase: Purchase) => `${slug}:${purchase}`;

  const add: CartState["add"] = (line, qty = 1) => {
    setLines((prev) => {
      const i = prev.findIndex(
        (l) => key(l.slug, l.purchase) === key(line.slug, line.purchase),
      );
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...prev, { ...line, qty }];
    });
    setDrawerOpen(true);
  };

  const remove: CartState["remove"] = (slug, purchase) =>
    setLines((prev) =>
      prev.filter((l) => key(l.slug, l.purchase) !== key(slug, purchase)),
    );

  const setQty: CartState["setQty"] = (slug, purchase, qty) =>
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => key(l.slug, l.purchase) !== key(slug, purchase))
        : prev.map((l) =>
            key(l.slug, l.purchase) === key(slug, purchase) ? { ...l, qty } : l,
          ),
    );

  const subtotal = useMemo(
    () => lines.reduce((s, l) => s + l.unitPrice * l.qty, 0),
    [lines],
  );
  const count = useMemo(() => lines.reduce((s, l) => s + l.qty, 0), [lines]);
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;

  const value: CartState = {
    lines,
    drawerOpen,
    add,
    remove,
    setQty,
    clear: () => setLines([]),
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false),
    count,
    subtotal,
    shipping,
    total: subtotal + shipping,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
