"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { findItem, parseKey, type OrderItem, type Opts } from "@/data/restaurant";

export type SavedOrder = {
  id: string;
  token: string;
  date: string;
  time: string;
  guests: number;
  total: number;
  items: { name: string; qty: number }[];
  payment: string;
  status: "confirmed" | "cancelled";
  cancelUntil: string; // ISO
};

type Ctx = {
  cart: Record<string, number>; // key = item id, or "id|spice=Medium" when options were chosen
  items: { key: string; item: OrderItem; opts: Opts; qty: number }[];
  inCart: (id: string) => number; // all lines of this item, any options
  count: number;
  total: number;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  drawer: false | "cart" | "orders";
  openDrawer: (view?: "cart" | "orders") => void;
  closeDrawer: () => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  orders: SavedOrder[];
  saveOrder: (o: SavedOrder) => void;
};

const CartCtx = createContext<Ctx | null>(null);

const read = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) || "") as T; } catch { return fallback; }
};
const write = (key: string, v: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage unavailable */ }
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [drawer, setDrawer] = useState<false | "cart" | "orders">(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setCart(read("sk-cart", {}));
    setOrders(read("sk-orders", []));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id]; else next[id] = Math.min(20, qty);
      write("sk-cart", next);
      return next;
    });
  }, []);

  const clear = useCallback(() => { setCart({}); write("sk-cart", {}); }, []);

  const saveOrder = useCallback((o: SavedOrder) => {
    setOrders((list) => {
      const next = [o, ...list.filter((x) => x.id !== o.id)].slice(0, 20);
      write("sk-orders", next);
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(() => {
    const items = Object.entries(cart)
      .map(([key, qty]) => { const { id, opts } = parseKey(key); return { key, item: findItem(id)!, opts, qty }; })
      .filter((x) => x.item && x.qty > 0);
    return {
      cart,
      items,
      inCart: (id: string) => items.filter((x) => x.item.id === id).reduce((s, x) => s + x.qty, 0),
      count: items.reduce((s, x) => s + x.qty, 0),
      total: items.reduce((s, x) => s + x.qty * x.item.price, 0),
      setQty,
      clear,
      drawer,
      openDrawer: (view = "cart") => setDrawer(view),
      closeDrawer: () => setDrawer(false),
      searchOpen,
      setSearchOpen,
      orders,
      saveOrder,
    };
  }, [cart, drawer, searchOpen, orders, setQty, clear, saveOrder]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
