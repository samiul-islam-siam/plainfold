import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { CreditCard, Scissors, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, SectionHeading } from "@/components/store-primitives";
import { plainfoldImages } from "@/lib/plainfold-assets";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Our story | Plainfold made in Narayanganj" },
      { name: "description", content: "Plainfold makes everyday combed-cotton basics with partner workshops in Narayanganj, then sells direct without a showroom or middlemen." },
      { property: "og:title", content: "Our story | Plainfold made in Narayanganj" },
      { property: "og:description", content: "Plainfold makes everyday combed-cotton basics with partner workshops in Narayanganj, then sells direct without a showroom or middlemen." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

const partners = [
  { title: "Workshops", description: "Our partner workshops in Narayanganj make the combed-cotton basics in this collection.", icon: Scissors },
  { title: "Delivery partners", description: "Local delivery teams connect the workshop-to-doorstep idea with people across Bangladesh.", icon: Truck },
  { title: "Payment partners", description: "Cash on delivery, bKash, Nagad, and card are all accepted.", icon: CreditCard },
];

function StoryPage() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="bg-background">
      <section className="mx-auto grid max-w-[1440px] gap-8 px-4 pb-16 pt-12 sm:px-7 sm:pb-20 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-10 lg:pb-24">
        <Reveal>
          <p className="text-xs font-medium text-muted-foreground">A shorter route to good basics</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">Made nearby. Sold straight to you.</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">Plainfold began with a simple question: what if a good everyday tee did not have to cost ৳900 in a mall?</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">We make combed-cotton basics with partner workshops in Narayanganj. With no showroom and no middlemen, we can keep an everyday tee at ৳490 and keep the route from maker to customer plain.</p>
          <Button asChild className="mt-7 rounded-sm"><Link to="/shop">Explore the collection <span aria-hidden="true">→</span></Link></Button>
        </Reveal>
        <Reveal delay={0.12} className="relative aspect-[4/3] overflow-hidden bg-secondary">
          <img src={plainfoldImages.workshop} alt="A craftsperson guiding plain cotton fabric through a sewing machine in a small garment workshop" className="h-full w-full object-cover" fetchPriority="high" />
          <p className="absolute bottom-4 left-4 bg-background/90 px-3 py-2 text-xs text-foreground backdrop-blur">Partner workshop, Narayanganj</p>
        </Reveal>
      </section>

      <section className="border-y border-border bg-secondary/40 px-4 py-14 sm:px-7 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-medium text-muted-foreground">How we keep it fair</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">Fewer steps between the workshop and your wardrobe.</h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">We sell online, straight to customers. No showroom to maintain and no middlemen between the people making the clothes and the people wearing them.</p>
          </Reveal>
          <div className="flex flex-col justify-center gap-8">
            <PriceBar label="Plainfold everyday tee" amount="৳490" value={490 / 900 * 100} note="Made in Narayanganj" delay={0.06} reduceMotion={reduceMotion} />
            <PriceBar label="A similar tee in a mall" amount="৳900" value={100} note="A longer retail route" delay={0.16} reduceMotion={reduceMotion} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-7 sm:py-20 lg:px-10">
        <Reveal><SectionHeading eyebrow="Who makes Plainfold work" title="A good basic takes more than cotton." description="A small chain of people, working together to make simple things well." /></Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {partners.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.08} className="border border-border p-5 sm:p-6">
              <Icon className="size-5 text-accent-foreground" aria-hidden="true" />
              <h3 className="mt-5 font-display text-xl font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-primary px-4 py-12 text-primary-foreground sm:px-7 sm:py-16 lg:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-xs text-primary-foreground/70">Everyday basics, made plain and made well.</p><h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Wear what works. Wear it often.</h2></div>
          <Button asChild variant="outline" className="w-fit rounded-sm border-primary-foreground/70 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/shop">Shop the collection <span aria-hidden="true">→</span></Link></Button>
        </div>
      </section>
    </div>
  );
}

function PriceBar({ label, amount, value, note, delay, reduceMotion }: { label: string; amount: string; value: number; note: string; delay: number; reduceMotion: boolean | null }) {
  return (
    <Reveal delay={delay}>
      <div className="flex items-end justify-between gap-4">
        <div><p className="text-sm font-semibold text-foreground">{label}</p><p className="mt-1 text-xs text-muted-foreground">{note}</p></div>
        <p className="shrink-0 text-lg font-semibold text-foreground">{amount}</p>
      </div>
      <div className="mt-3 h-3 overflow-hidden bg-background" role="img" aria-label={`${label}: ${amount}`}>
        <motion.div initial={{ width: reduceMotion ? `${value}%` : 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : delay + 0.1, ease: "easeOut" }} className="h-full bg-accent-foreground" />
      </div>
    </Reveal>
  );
}