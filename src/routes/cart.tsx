import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Minus, Plus, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Reveal, SectionHeading } from "@/components/store-primitives";
import { FREE_DELIVERY_THRESHOLD, formatPrice, getDeliveryFee, getProduct, deliveryOptions, paymentMethods } from "@/lib/plainfold-data";
import { getFreeDeliveryProgress, useStore } from "@/lib/store-context";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your bag | Plainfold" },
      { name: "description", content: "Review your Plainfold order and choose delivery and payment options." },
      { property: "og:title", content: "Your bag | Plainfold" },
      { property: "og:description", content: "Review your Plainfold order and choose delivery and payment options." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const navigate = useNavigate();
  const { cart, subtotal, deliveryRegion, paymentMethod, setDeliveryRegion, setPaymentMethod, updateQuantity, removeItem, placeOrder } = useStore();
  const deliveryFee = getDeliveryFee(subtotal, deliveryRegion);
  const remaining = Math.max(FREE_DELIVERY_THRESHOLD + 1 - subtotal, 0);

  const checkout = () => {
    if (cart.length === 0) return;
    const order = placeOrder();
    if (order) void navigate({ to: "/order-confirmation" });
  };

  if (cart.length === 0) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-secondary"><Truck className="size-6 text-muted-foreground" aria-hidden="true" /></div>
        <h1 className="mt-6 font-display text-3xl font-bold text-foreground">Your bag is taking a breather.</h1>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">There is nothing in it yet. Browse the everyday pieces and add a size that feels right.</p>
        <Button asChild className="mt-6 rounded-sm"><Link to="/shop">Explore the shop <ArrowRight className="size-4" /></Link></Button>
      </section>
    );
  }

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-8 sm:px-7 sm:pb-24 sm:pt-12 lg:px-10">
        <Link to="/shop" className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft className="size-3.5" aria-hidden="true" /> Continue shopping</Link>
        <div className="mt-5 grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">
          <section>
            <Reveal><SectionHeading eyebrow="A few good basics" title="Your bag" description={`${cart.reduce((sum, item) => sum + item.quantity, 0)} pieces selected.`} /></Reveal>
            <div className="border-y border-border">
              {cart.map((item) => {
                const product = getProduct(item.productSlug);
                if (!product) return null;
                return (
                  <article key={`${item.productSlug}-${item.color}-${item.size}`} className="flex gap-4 border-b border-border py-5 last:border-b-0 sm:gap-6">
                    <img src={product.image} alt={`${product.name} in ${item.color}`} className="size-24 shrink-0 object-cover sm:size-32" />
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row">
                      <div>
                        <Link to="/product/$slug" params={{ slug: product.slug }} className="text-sm font-semibold text-foreground hover:underline">{product.name}</Link>
                        <p className="mt-1 text-xs text-muted-foreground">{item.color} · Size {item.size}</p>
                        <p className="mt-2 text-xs text-muted-foreground">{product.fabric}</p>
                      </div>
                      <div className="flex items-end justify-between gap-4 sm:flex-col sm:items-end">
                        <div className="flex items-center border border-border">
                          <Button type="button" variant="ghost" size="icon" className="size-8 rounded-none" aria-label={`Decrease ${product.name} quantity`} onClick={() => item.quantity === 1 ? removeItem(item) : updateQuantity(item, item.quantity - 1)}><Minus /></Button>
                          <span className="min-w-8 text-center text-xs tabular-nums">{item.quantity}</span>
                          <Button type="button" variant="ghost" size="icon" className="size-8 rounded-none" aria-label={`Increase ${product.name} quantity`} onClick={() => updateQuantity(item, item.quantity + 1)}><Plus /></Button>
                        </div>
                        <p className="text-sm font-semibold text-foreground">{formatPrice(product.price * item.quantity)}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-7 border border-border p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 size-4 shrink-0 text-accent-foreground" aria-hidden="true" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{remaining === 0 ? "Free delivery unlocked" : `${formatPrice(remaining)} away from free delivery`}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Free delivery on orders over ৳1,500.</p>
                  <div className="mt-3 h-1.5 overflow-hidden bg-secondary" role="progressbar" aria-label="Free delivery progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={getFreeDeliveryProgress(subtotal)}>
                    <div className="h-full bg-accent-foreground transition-[width] duration-700" style={{ width: `${getFreeDeliveryProgress(subtotal)}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-border p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold text-foreground">Checkout details</h2>
              <div className="mt-6">
                <p className="mb-3 text-sm font-semibold text-foreground">Delivery</p>
                <RadioGroup value={deliveryRegion} onValueChange={(value) => setDeliveryRegion(value as "inside" | "outside")} className="gap-2">
                  {(Object.entries(deliveryOptions) as ["inside" | "outside", (typeof deliveryOptions)["inside"]][]).map(([region, option]) => (
                    <Label key={region} htmlFor={`delivery-${region}`} className="flex cursor-pointer items-center gap-3 border border-border p-3.5 transition-colors hover:bg-secondary/60 has-[:checked]:border-foreground">
                      <RadioGroupItem id={`delivery-${region}`} value={region} />
                      <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-foreground">{option.label}</span><span className="mt-1 block text-xs text-muted-foreground">{option.timing}</span></span>
                      <span className="text-sm font-semibold text-foreground">{formatPrice(option.price)}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
              <div className="mt-6">
                <p className="mb-3 text-sm font-semibold text-foreground">Payment option</p>
                <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as (typeof paymentMethods)[number])} className="grid grid-cols-2 gap-2">
                  {paymentMethods.map((method) => (
                    <Label key={method} htmlFor={`payment-${method}`} className="flex cursor-pointer items-center gap-2.5 border border-border p-3 text-xs transition-colors hover:bg-secondary/60 has-[:checked]:border-foreground">
                      <RadioGroupItem id={`payment-${method}`} value={method} />
                      <span className="text-foreground">{method}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
              <div className="mt-6 border-t border-border pt-4">
                <div className="flex justify-between py-1.5 text-sm"><span className="text-muted-foreground">Subtotal</span><span className="text-foreground">{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between py-1.5 text-sm"><span className="text-muted-foreground">Delivery</span><span className="text-foreground">{deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}</span></div>
                <div className="mt-2 flex justify-between border-t border-border pt-3 text-base font-semibold"><span className="text-foreground">Total</span><span className="text-foreground">{formatPrice(subtotal + deliveryFee)}</span></div>
              </div>
              <Button type="button" onClick={checkout} className="mt-5 h-12 w-full rounded-sm">Place order <ArrowRight className="size-4" /></Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}