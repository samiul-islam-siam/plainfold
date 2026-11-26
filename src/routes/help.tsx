import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { MapPin, RefreshCw, Truck } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Reveal, SectionHeading } from "@/components/store-primitives";
import { FREE_EXCHANGE_DAYS, deliveryOptions, formatPrice, sizeGuide } from "@/lib/plainfold-data";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Help and returns | Plainfold" },
      { name: "description", content: "Find Plainfold delivery details, free size exchange information, order tracking, size measurements, and answers to common questions." },
      { property: "og:title", content: "Help and returns | Plainfold" },
      { property: "og:description", content: "Find Plainfold delivery details, free size exchange information, order tracking, size measurements, and answers to common questions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HelpPage,
});

const faqItems = [
  { question: "How does a size exchange work?", answer: "Ask for a different size within 7 days of delivery. Exchanges are free." },
  { question: "What if my payment fails?", answer: "No money is taken for a failed payment. If you are charged without a confirmation, we confirm or refund within 3 working days." },
  { question: "What if my delivery is late?", answer: "We message you about delays. If your delivery is more than 3 days late, the delivery fee is refunded." },
  { question: "When will my order arrive?", answer: "Dhaka delivery takes 2–3 days. Delivery outside Dhaka takes 3–5 days." },
  { question: "Can I pay when the parcel arrives?", answer: "Yes. Cash on delivery is available across Bangladesh." },
];

function HelpPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [tracking, setTracking] = useState(false);
  const [trackingError, setTrackingError] = useState("");

  const handleTrack = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^PF-\d{5}$/i.test(orderNumber.trim())) {
      setTracking(false);
      setTrackingError("Enter an order number in the format PF-48213.");
      return;
    }
    setTrackingError("");
    setTracking(true);
  };

  return (
    <div className="bg-background">
      <section className="mx-auto max-w-[1120px] px-4 pb-12 pt-12 sm:px-7 sm:pb-16 sm:pt-16 lg:px-10">
        <Reveal><SectionHeading eyebrow="The useful details" title="Help and returns" description="Delivery, fit, exchanges, and what to expect from Plainfold." /></Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Reveal className="border border-border p-5"><Truck className="size-5 text-accent-foreground" aria-hidden="true" /><h2 className="mt-4 font-display text-lg font-bold text-foreground">Delivery</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{deliveryOptions.inside.label}: {formatPrice(deliveryOptions.inside.price)}, {deliveryOptions.inside.timing}. {deliveryOptions.outside.label}: {formatPrice(deliveryOptions.outside.price)}, {deliveryOptions.outside.timing}.</p></Reveal>
          <Reveal delay={0.08} className="border border-border p-5"><RefreshCw className="size-5 text-accent-foreground" aria-hidden="true" /><h2 className="mt-4 font-display text-lg font-bold text-foreground">Free size exchange</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Choose a different size within {FREE_EXCHANGE_DAYS} days of delivery. The exchange is free.</p></Reveal>
          <Reveal delay={0.16} className="border border-border p-5"><MapPin className="size-5 text-accent-foreground" aria-hidden="true" /><h2 className="mt-4 font-display text-lg font-bold text-foreground">Made nearby</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Plainfold basics are made by partner workshops in Narayanganj and sold straight to customers.</p></Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40 px-4 py-12 sm:px-7 sm:py-16 lg:px-10">
        <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-foreground">Track your order</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Enter your order number, such as PF-48213, to see its progress.</p>
            <form onSubmit={handleTrack} className="mt-5">
              <Label htmlFor="track-order" className="mb-2 block text-xs text-foreground">Order number</Label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input id="track-order" type="text" value={orderNumber} onChange={(event) => { setOrderNumber(event.target.value); setTracking(false); setTrackingError(""); }} placeholder="PF-48213" autoComplete="off" maxLength={8} className="h-11 rounded-sm bg-background" />
                <Button type="submit" className="h-11 shrink-0 rounded-sm px-5">Show timeline</Button>
              </div>
              {trackingError ? <p className="mt-2 text-xs text-destructive" role="alert">{trackingError}</p> : null}
            </form>
          </Reveal>
          <div aria-live="polite">
            {tracking ? (
              <Reveal className="border border-border bg-background p-5 sm:p-6">
                <p className="text-xs text-muted-foreground">Tracking for <span className="font-semibold text-foreground">{orderNumber.toUpperCase()}</span></p>
                <ol className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-4">
                  {["Confirmed", "Packed", "On the way", "Delivered"].map((step, index) => <li key={step} className="flex items-center gap-2"><span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${index === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>{index + 1}</span><span className={`text-xs ${index === 0 ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{step}</span></li>)}
                </ol>
              </Reveal>
            ) : (
              <div className="flex min-h-[160px] items-center justify-center border border-dashed border-border p-6 text-center">
                <p className="max-w-sm text-sm leading-6 text-muted-foreground">Your order timeline will appear here. The order number is the only thing you need.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1120px] gap-12 px-4 py-12 sm:px-7 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-foreground">Size guide</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Measurements are in centimetres. Compare with a favourite shirt laid flat.</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[280px] text-left text-sm">
              <thead><tr className="border-b border-border text-xs text-muted-foreground"><th className="py-3 font-medium">Size</th><th className="py-3 font-medium">Chest</th><th className="py-3 font-medium">Length</th></tr></thead>
              <tbody>{sizeGuide.map((row) => <tr key={row.size} className="border-b border-border text-foreground"><th scope="row" className="py-3 font-medium">{row.size}</th><td>{row.chest} cm</td><td>{row.length} cm</td></tr>)}</tbody>
            </table>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-2xl font-bold text-foreground">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-4 border-t border-border">
            {faqItems.map((item, index) => (
              <AccordionItem key={item.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-sm">{item.question}</AccordionTrigger>
                <AccordionContent><p className="text-sm leading-6 text-muted-foreground">{item.answer}</p></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>
    </div>
  );
}