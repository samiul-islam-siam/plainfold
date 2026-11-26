import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { Factory, MapPin, RefreshCw, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { Reveal, SectionHeading } from "@/components/store-primitives";
import { formatPrice, products } from "@/lib/plainfold-data";
import { plainfoldImages } from "@/lib/plainfold-assets";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Plainfold | Everyday basics, made plain and made well" },
      { name: "description", content: "Combed-cotton tees and shirts, made in Narayanganj and sold direct. Everyday essentials from ৳490." },
      { property: "og:title", content: "Plainfold | Everyday basics, made plain and made well" },
      { property: "og:description", content: "Combed-cotton tees and shirts, made in Narayanganj and sold direct. Everyday essentials from ৳490." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const trustPoints = [
  { title: "Cash on delivery", detail: "Pay when it arrives", icon: Truck },
  { title: "Free size exchange", detail: "Within 7 days", icon: RefreshCw },
  { title: "Dhaka delivery", detail: "In 2–3 days", icon: MapPin },
  { title: "Made in Narayanganj", detail: "With partner workshops", icon: Factory },
];

const values = [
  { title: "Made nearby", description: "Combed-cotton basics made with our partner workshops in Narayanganj.", icon: Factory },
  { title: "Pay when it arrives", description: "Cash on delivery is available across Bangladesh.", icon: Truck },
  { title: "A fair fit, first time", description: "Free size exchange within 7 days, so your everyday pieces feel right.", icon: RefreshCw },
];

function HomePage() {
  const reduceMotion = useReducedMotion();
  const bestSellers = products.slice(0, 4);
  return (
    <>
      <section className="relative isolate min-h-[560px] overflow-hidden bg-primary sm:min-h-[640px] lg:min-h-[700px]">
        <motion.img
          src={plainfoldImages.hero}
          alt="A plain white crew-neck tee on a wooden hanger"
          className="absolute inset-0 h-full w-full object-cover object-center"
          initial={reduceMotion ? { scale: 1 } : { scale: 1.045 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1.3, ease: "easeOut" }}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-primary/50" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[560px] max-w-[1440px] flex-col justify-end px-5 pb-12 pt-20 sm:min-h-[640px] sm:px-10 sm:pb-16 lg:min-h-[700px] lg:px-16 lg:pb-20">
          <div className="max-w-3xl text-primary-foreground">
            <motion.p
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.12 }}
              className="mb-5 text-sm font-medium"
            >
              Combed-cotton basics from Narayanganj
            </motion.p>
            <h1 className="font-display text-5xl font-bold leading-[1.06] sm:text-6xl lg:text-7xl">
              <motion.span className="block" initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.58, delay: reduceMotion ? 0 : 0.2 }}>
                The everyday tee,
              </motion.span>
              <motion.span className="block" initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.58, delay: reduceMotion ? 0 : 0.34 }}>
                done properly.
              </motion.span>
            </h1>
            <motion.p
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.48 }}
              className="mt-6 max-w-xl text-base leading-7 text-primary-foreground/90 sm:text-lg"
            >
              Good cotton, considered fits, and a straight line from the workshop to you. A good tee costs ৳490, not ৳900 in a mall.
            </motion.p>
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.62 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button asChild size="lg" className="h-12 rounded-sm bg-background px-6 text-foreground shadow-none hover:bg-background/90"><Link to="/shop">Shop tees</Link></Button>
              <Button asChild variant="outline" size="lg" className="h-12 rounded-sm border-primary-foreground/75 bg-transparent px-6 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/shop">Shop shirts</Link></Button>
            </motion.div>
            <p className="mt-8 text-xs text-primary-foreground/80">Tees from {formatPrice(490)} <span aria-hidden="true">·</span> Shirts from {formatPrice(750)}</p>
          </div>
        </div>
      </section>

      <section aria-label="Store information" className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-border px-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-7 lg:px-10">
          {trustPoints.map(({ title, detail, icon: Icon }) => (
            <div key={title} className="flex items-center gap-3 py-4 sm:justify-center sm:py-5">
              <Icon className="size-4 shrink-0 text-accent-foreground" aria-hidden="true" />
              <div><p className="text-xs font-semibold text-foreground sm:text-sm">{title}</p><p className="mt-0.5 text-[11px] text-muted-foreground sm:text-xs">{detail}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHeading eyebrow="Made for the everyday" title="Start with the essentials." description="A small collection of good cotton, made to be worn often." /></Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal className="group relative min-h-[410px] overflow-hidden bg-secondary sm:min-h-[500px]">
              <img src={plainfoldImages.teesTile} alt="Plain tees in many colours hanging on a rail" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" loading="lazy" />
              <div className="absolute inset-0 bg-primary/20 transition-colors group-hover:bg-primary/30" />
              <div className="relative flex min-h-[410px] flex-col justify-end p-6 text-primary-foreground sm:min-h-[500px] sm:p-9">
                <p className="text-xs font-medium">Soft combed cotton</p>
                <h3 className="mt-2 font-display text-4xl font-bold">Tees</h3>
                <p className="mt-1 text-sm text-primary-foreground/90">From ৳490</p>
                <Button asChild variant="outline" className="mt-5 w-fit rounded-sm border-primary-foreground/75 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/shop">Explore tees <span aria-hidden="true">→</span></Link></Button>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="group relative min-h-[410px] overflow-hidden bg-secondary sm:min-h-[500px]">
              <img src={plainfoldImages.shirtsTile} alt="A plain oat linen shirt hanging from a branch" className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.035]" loading="lazy" />
              <div className="absolute inset-0 bg-primary/25 transition-colors group-hover:bg-primary/35" />
              <div className="relative flex min-h-[410px] flex-col justify-end p-6 text-primary-foreground sm:min-h-[500px] sm:p-9">
                <p className="text-xs font-medium">Easy layers, no fuss</p>
                <h3 className="mt-2 font-display text-4xl font-bold">Shirts</h3>
                <p className="mt-1 text-sm text-primary-foreground/90">From ৳750</p>
                <Button asChild variant="outline" className="mt-5 w-fit rounded-sm border-primary-foreground/75 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/shop">Explore shirts <span aria-hidden="true">→</span></Link></Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-secondary/45 px-4 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <SectionHeading eyebrow="The pieces people come back for" title="Best sellers" description="Straightforward staples, chosen for repeat wear." action={<Button asChild variant="outline" className="w-fit rounded-sm"><Link to="/shop">Shop all <span aria-hidden="true">→</span></Link></Button>} />
          </Reveal>
          <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-4">
            {bestSellers.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><SectionHeading eyebrow="A little less, a little better" title="Good basics should feel simple." description="Made nearby, priced fairly, and easy to keep in rotation." align="center" /></Reveal>
          <div className="mt-10 grid gap-10 border-t border-border pt-9 sm:grid-cols-3 sm:gap-8">
            {values.map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 0.08} className="max-w-sm">
                <Icon className="size-5 text-accent-foreground" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent/35 px-4 py-12 sm:px-7 sm:py-16 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div><p className="text-xs font-medium text-muted-foreground">Straight from our partner workshops</p><p className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">A little more about how we make things.</p></div>
          <Button asChild variant="outline" className="rounded-sm"><Link to="/our-story">Our story <span aria-hidden="true">→</span></Link></Button>
        </div>
      </section>
    </>
  );
}
