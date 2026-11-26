import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { Check, PackageCheck, PackageOpen, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/store-primitives";
import { formatPrice, getProduct } from "@/lib/plainfold-data";
import { useStore } from "@/lib/store-context";

export const Route = createFileRoute("/order-confirmation")({
  head: () => ({
    meta: [
      { title: "Order confirmed | Plainfold" },
      { name: "description", content: "Your Plainfold order is confirmed." },
      { property: "og:title", content: "Order confirmed | Plainfold" },
      { property: "og:description", content: "Your Plainfold order is confirmed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConfirmationPage,
});

const timeline = [
  { title: "Confirmed", detail: "Your order is recorded.", icon: Check, current: true },
  { title: "Packed", detail: "We're packing your pieces.", icon: PackageCheck, current: false },
  { title: "On the way", detail: "Your parcel is with our courier.", icon: Truck, current: false },
  { title: "Delivered", detail: "Enjoy your new basics.", icon: PackageOpen, current: false },
];

function ConfirmationPage() {
  const { order } = useStore();
  const reduceMotion = useReducedMotion();

  if (!order) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground">No order to show yet.</h1>
        <p className="mt-2 text-sm text-muted-foreground">Add a piece to your bag to place an order.</p>
        <Button asChild className="mt-6 rounded-sm"><Link to="/shop">Explore the shop</Link></Button>
      </section>
    );
  }

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-[1080px] px-4 pb-16 pt-12 sm:px-7 sm:pb-24 sm:pt-16 lg:px-10">
        <section className="text-center">
          <motion.div
            initial={reduceMotion ? { scale: 1, opacity: 1 } : { scale: 0.65, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 17, delay: reduceMotion ? 0 : 0.05 }}
            className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent/55 text-accent-foreground"
          >
            <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
          </motion.div>
          <p className="mt-6 text-xs font-semibold text-muted-foreground">Order confirmed</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-5xl">That is all set.</h1>
          <p className="mt-3 text-sm text-muted-foreground">Order number <span className="font-semibold text-foreground">{order.orderNumber}</span></p>
        </section>

        <section className="mt-12 border-y border-border py-8 sm:mt-16">
          <h2 className="sr-only">Delivery timeline</h2>
          <ol className="grid gap-6 sm:grid-cols-4 sm:gap-3">
            {timeline.map(({ title, detail, icon: Icon, current }, index) => (
              <Reveal key={title} delay={index * 0.08} className="relative flex gap-3 sm:flex-col sm:items-center sm:text-center">
                {index < timeline.length - 1 ? <span className="absolute left-[17px] top-9 h-[calc(100%+0.75rem)] w-px bg-border sm:left-[calc(50%+1.5rem)] sm:top-[17px] sm:h-px sm:w-[calc(100%-3rem)]" aria-hidden="true" /> : null}
                <span className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border ${current ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground"}`}><Icon className="size-4" aria-hidden="true" /></span>
                <span><span className={`block text-sm font-semibold ${current ? "text-foreground" : "text-muted-foreground"}`}>{title}</span><span className="mt-1 block text-xs leading-5 text-muted-foreground">{detail}</span></span>
              </Reveal>
            ))}
          </ol>
        </section>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">What happens next</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">We're getting your pieces ready. The timeline above will update as your parcel moves from confirmed to delivered.</p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">We'll be in touch when your parcel is on its way.</p>
            <Button asChild variant="outline" className="mt-6 rounded-sm"><Link to="/help">Visit help and returns <span aria-hidden="true">→</span></Link></Button>
          </section>
          <section className="border border-border p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-foreground">Order summary</h2>
            <ul className="mt-4 divide-y divide-border">
              {order.items.map((item) => {
                const product = getProduct(item.productSlug);
                if (!product) return null;
                return <li key={`${item.productSlug}-${item.color}-${item.size}`} className="flex gap-3 py-3 first:pt-0"><img src={product.image} alt={`${product.name} in ${item.color}`} className="size-14 shrink-0 object-cover" /><div className="min-w-0 flex-1"><p className="text-sm font-medium text-foreground">{product.name}</p><p className="mt-1 text-xs text-muted-foreground">{item.color} · {item.size} · Qty {item.quantity}</p></div><p className="text-sm font-medium text-foreground">{formatPrice(product.price * item.quantity)}</p></li>;
              })}
            </ul>
            <div className="mt-2 border-t border-border pt-3 text-sm">
              <div className="flex justify-between py-1"><span className="text-muted-foreground">Subtotal</span><span className="text-foreground">{formatPrice(order.subtotal)}</span></div>
              <div className="flex justify-between py-1"><span className="text-muted-foreground">Delivery</span><span className="text-foreground">{order.deliveryFee ? formatPrice(order.deliveryFee) : "Free"}</span></div>
              <div className="mt-2 flex justify-between border-t border-border pt-3 font-semibold"><span className="text-foreground">Total</span><span className="text-foreground">{formatPrice(order.total)}</span></div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}