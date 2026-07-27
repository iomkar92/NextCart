"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { CartLine, Product } from "@/lib/types";
import { useCatalog } from "@/context/CatalogContext";

type CartContextValue = {
  lines: CartLine[];
  addItem: (product: Product, variantId: string, quantity?: number) => void;
  removeLine: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "nextcart:cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const { getProductById } = useCatalog();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  function addItem(product: Product, variantId: string, quantity: number = 1) {
    setLines((prev) => {
      const existing = prev.find(
        (l) => l.productId === product.id && l.variantId === variantId
      );
      if (existing) {
        return prev.map((l) =>
          l.productId === product.id && l.variantId === variantId
            ? { ...l, quantity: l.quantity + quantity }
            : l
        );
      }
      return [...prev, { productId: product.id, variantId, quantity }];
    });
    setIsOpen(true);
  }

  function removeLine(productId: string, variantId: string) {
    setLines((prev) =>
      prev.filter((l) => !(l.productId === productId && l.variantId === variantId))
    );
  }

  function updateQuantity(productId: string, variantId: string, quantity: number) {
    if (quantity <= 0) {
      removeLine(productId, variantId);
      return;
    }
    setLines((prev) =>
      prev.map((l) =>
        l.productId === productId && l.variantId === variantId ? { ...l, quantity } : l
      )
    );
  }

  function clearCart() {
    setLines([]);
  }

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines]
  );

  const subtotal = useMemo(() => {
    return lines.reduce((sum, l) => {
      const product = getProductById(l.productId);
      return product ? sum + product.price * l.quantity : sum;
    }, 0);
  }, [lines, getProductById]);

  const value: CartContextValue = {
    lines,
    addItem,
    removeLine,
    updateQuantity,
    clearCart,
    itemCount,
    subtotal,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
