import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { announcementMessages, formatPrice, getProduct } from "@/lib/plainfold-data";
import { useStore } from "@/lib/store-context";

const navigation = [
  { label: "Shop", to: "/shop" as const },
  { label: "Our story", to: "/our-story" as const },
  { label: "Help and returns", to: "/help" as const },
];

function AnnouncementBar() {
  const [activeMessage, setActiveMessage] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveMessage((current) => (current + 1) % announcementMessages.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-9 items-center justify-center overflow-hidden bg-primary px-4 text-primary-foreground">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={activeMessage}
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.28 }}
          className="text-center text-[11px] font-medium sm:text-xs"
          aria-live="polite"
        >
          {announcementMessages[activeMessage]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function StoreHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b border-border/70 transition-colors duration-300 ${scrolled ? "bg-background/85 shadow-sm backdrop-blur-xl" : "bg-background"}`}>
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
        <div className="flex items-center gap-10">
          <Link to="/" aria-label="Plainfold home" className="font-display text-[22px] font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Plainfold<span className="text-accent-foreground">.</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-1">
          <Button type="button" variant="ghost" size="icon" onClick={() => setIsCartOpen(true)} className="relative" aria-label={`Open bag, ${cartCount} items`}>
            <ShoppingBag aria-hidden="true" />
            <AnimatePresence mode="popLayout" initial={false}>
              {cartCount > 0 ? (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6, y: 4 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.6, y: -4 }}
                  transition={{ type: "spring", stiffness: 420, damping: 18 }}
                  className="absolute -right-1 -top-1 flex size-[18px] items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground"
                  aria-hidden="true"
                >
                  {cartCount}
                </motion.span>
              ) : null}
            </AnimatePresence>
          </Button>
          <span className="sr-only" aria-live="polite">Bag: {cartCount} items</span>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button type="button" variant="ghost" size="icon" className="md:hidden" aria-label="Open menu"><Menu /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm">
              <SheetHeader className="pr-9 text-left">
                <SheetTitle className="font-display text-2xl">Plainfold</SheetTitle>
                <SheetDescription>Everyday basics, made plain and made well.</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-8 flex flex-col">
                {navigation.map((item) => (
                  <SheetClose key={item.to} asChild>
                    <Link to={item.to} className="border-b border-border py-4 text-base font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{item.label}</Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link to="/cart" className="border-b border-border py-4 text-base font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Your bag ({cartCount})</Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function CartDrawer() {
  const { cart, subtotal, isCartOpen, setIsCartOpen, updateQuantity, removeItem } = useStore();
  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent side="right" className="flex w-full max-w-md flex-col gap-0 p-0">
        <SheetHeader className="border-b border-border px-6 py-5 pr-12 text-left">
          <SheetTitle className="font-display text-2xl">Your bag</SheetTitle>
          <SheetDescription>{cart.length ? "A few good basics, on their way." : "Your bag is empty for now."}</SheetDescription>
        </SheetHeader>
        {cart.length ? (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              <ul className="divide-y divide-border">
                {cart.map((item) => {
                  const product = getProduct(item.productSlug);
                  if (!product) return null;
                  return (
                    <li key={`${item.productSlug}-${item.color}-${item.size}`} className="flex gap-4 py-5">
                      <img src={product.image} alt={`${product.name} in ${item.color}`} className="size-20 shrink-0 object-cover" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-foreground">{product.name}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{item.color} · Size {item.size}</p>
                          </div>
                          <p className="shrink-0 text-sm font-semibold text-foreground">{formatPrice(product.price * item.quantity)}</p>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-border">
                            <Button type="button" variant="ghost" size="icon" className="size-8 rounded-none" aria-label={`Remove one ${product.name}`} onClick={() => updateQuantity(item, item.quantity - 1)}><Minus /></Button>
                            <span className="min-w-8 text-center text-xs tabular-nums">{item.quantity}</span>
                            <Button type="button" variant="ghost" size="icon" className="size-8 rounded-none" aria-label={`Add one ${product.name}`} onClick={() => updateQuantity(item, item.quantity + 1)}><Plus /></Button>
                          </div>
                          <Button type="button" variant="ghost" size="sm" className="h-8 px-1 text-xs text-muted-foreground" aria-label={`Remove ${product.name} from bag`} onClick={() => removeItem(item)}><Trash2 className="size-3.5" />Remove</Button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="border-t border-border px-6 py-5">
              <div className="flex items-center justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold text-foreground">{formatPrice(subtotal)}</span></div>
              <SheetClose asChild>
                <Button asChild className="mt-5 h-12 w-full rounded-sm">
                  <Link to="/cart">Go to checkout <ArrowRight className="size-4" /></Link>
                </Button>
              </SheetClose>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="size-8 text-muted-foreground" aria-hidden="true" />
            <p className="mt-4 font-semibold text-foreground">Nothing in your bag yet.</p>
            <p className="mt-1 text-sm text-muted-foreground">Start with the everyday pieces.</p>
            <SheetClose asChild><Button asChild variant="outline" className="mt-5 rounded-sm"><Link to="/shop">Explore the shop</Link></Button></SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function StoreFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-7 sm:py-16 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div>
            <Link to="/" className="font-display text-2xl font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Plainfold.</Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-primary-foreground/75">Everyday basics, made plain and made well.</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold">Shop</h2>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
              <li><Link to="/shop" className="hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">All clothing</Link></li>
              <li><Link to="/shop" className="hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Tees and shirts</Link></li>
              <li><Link to="/cart" className="hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Your bag</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold">Help</h2>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
              <li><Link to="/help" className="hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Delivery information</Link></li>
              <li><Link to="/help" className="hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Size guide</Link></li>
              <li><Link to="/help" className="hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Returns and exchanges</Link></li>
              <li><Link to="/our-story" className="hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Our story</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold">Accepted payments</h2>
            <p className="mt-4 text-sm leading-6 text-primary-foreground/75">Cash on delivery · bKash · Nagad · Card</p>
          </div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/20 pt-5">
          <p className="text-[11px] text-primary-foreground/55">© 2026 Plainfold · Made in Narayanganj</p>
        </div>
      </div>
    </footer>
  );
}

export function StoreShell() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const reduceMotion = useReducedMotion();
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <StoreHeader />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={pathname}
          className="flex-1"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.24 }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <StoreFooter />
      <CartDrawer />
    </div>
  );
}