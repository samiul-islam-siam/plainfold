import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import {
  deliveryOptions,
  FREE_DELIVERY_THRESHOLD,
  getDeliveryFee,
  getProduct,
  type DeliveryRegion,
  type PaymentMethod,
} from "@/lib/plainfold-data";

export type CartLine = {
  productSlug: string;
  color: string;
  size: string;
  quantity: number;
};

export type Order = {
  orderNumber: string;
  items: CartLine[];
  deliveryRegion: DeliveryRegion;
  paymentMethod: PaymentMethod;
  subtotal: number;
  deliveryFee: number;
  total: number;
};

type StoreContextValue = {
  cart: CartLine[];
  cartCount: number;
  subtotal: number;
  deliveryRegion: DeliveryRegion;
  paymentMethod: PaymentMethod;
  isCartOpen: boolean;
  order: Order | null;
  addItem: (item: Omit<CartLine, "quantity">, quantity?: number) => void;
  updateQuantity: (item: Omit<CartLine, "quantity">, quantity: number) => void;
  removeItem: (item: Omit<CartLine, "quantity">) => void;
  setDeliveryRegion: (region: DeliveryRegion) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  setIsCartOpen: (open: boolean) => void;
  placeOrder: () => Order | null;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const CART_STORAGE_KEY = "plainfold-cart";
const ORDER_STORAGE_KEY = "plainfold-order";

function itemKey(item: Omit<CartLine, "quantity">) {
  return `${item.productSlug}__${item.color}__${item.size}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [deliveryRegion, setDeliveryRegion] = useState<DeliveryRegion>("inside");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Cash on delivery");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      const storedOrder = window.localStorage.getItem(ORDER_STORAGE_KEY);
      if (storedCart) {
        const parsedCart: unknown = JSON.parse(storedCart);
        if (Array.isArray(parsedCart)) setCart(parsedCart as CartLine[]);
      }
      if (storedOrder) {
        const parsedOrder: unknown = JSON.parse(storedOrder);
        if (parsedOrder && typeof parsedOrder === "object" && "orderNumber" in parsedOrder) {
          setOrder(parsedOrder as Order);
        }
      }
    } catch {
      window.localStorage.removeItem(CART_STORAGE_KEY);
      window.localStorage.removeItem(ORDER_STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    if (order) window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
  }, [cart, hydrated, order]);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const price = getProduct(item.productSlug)?.price ?? 0;
      return sum + price * item.quantity;
    }, 0);
  }, [cart]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const value = useMemo<StoreContextValue>(() => {
    const addItem = (item: Omit<CartLine, "quantity">, quantity = 1) => {
      setCart((current) => {
        const key = itemKey(item);
        const existing = current.find((line) => itemKey(line) === key);
        if (existing) {
          return current.map((line) =>
            itemKey(line) === key ? { ...line, quantity: line.quantity + quantity } : line,
          );
        }
        return [...current, { ...item, quantity }];
      });
      setIsCartOpen(true);
    };

    const updateQuantity = (item: Omit<CartLine, "quantity">, quantity: number) => {
      setCart((current) =>
        current.map((line) =>
          itemKey(line) === itemKey(item) ? { ...line, quantity: Math.max(1, quantity) } : line,
        ),
      );
    };

    const removeItem = (item: Omit<CartLine, "quantity">) => {
      setCart((current) => current.filter((line) => itemKey(line) !== itemKey(item)));
    };

    const placeOrder = () => {
      if (!cart.length) return null;
      const deliveryFee = getDeliveryFee(subtotal, deliveryRegion);
      const nextOrder: Order = {
        orderNumber: `PF-${Math.floor(10000 + Math.random() * 90000)}`,
        items: [...cart],
        deliveryRegion,
        paymentMethod,
        subtotal,
        deliveryFee,
        total: subtotal + deliveryFee,
      };
      setOrder(nextOrder);
      setCart([]);
      setIsCartOpen(false);
      return nextOrder;
    };

    return {
      cart,
      cartCount,
      subtotal,
      deliveryRegion,
      paymentMethod,
      isCartOpen,
      order,
      addItem,
      updateQuantity,
      removeItem,
      setDeliveryRegion,
      setPaymentMethod,
      setIsCartOpen,
      placeOrder,
    };
  }, [cart, cartCount, deliveryRegion, isCartOpen, order, paymentMethod, subtotal]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}

export function getCartSubtotal(cart: CartLine[]) {
  return cart.reduce((total, item) => total + item.quantity * (getProduct(item.productSlug)?.price ?? 0), 0);
}

export function getFreeDeliveryProgress(subtotal: number) {
  return Math.min((subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100);
}

export { deliveryOptions };