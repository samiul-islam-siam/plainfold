import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Minus, Plus, RefreshCw, Truck } from "lucide-react";
import { useState } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ColorSwatches, PriceDisplay, Reveal, StarRating } from "@/components/store-primitives";
import { ProductCard } from "@/components/product-card";
import { formatPrice, getProduct, products, sizeGuide, type Product } from "@/lib/plainfold-data";
import { useStore } from "@/lib/store-context";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const product = getProduct(params.slug);
    const title = product ? `${product.name} | Plainfold` : "Plainfold product";
    const description = product ? `${product.description} ${formatPrice(product.price)}.` : "Plainfold everyday clothing.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground">We could not find that piece.</h1>
        <Button asChild className="mt-6 rounded-sm"><Link to="/shop">Back to the shop</Link></Button>
      </section>
    );
  }
  return <ProductDetail key={product.slug} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const { addItem } = useStore();
  const related = products.filter((item) => item.slug !== product.slug).slice(0, 4);

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem({ productSlug: product.slug, color: selectedColor, size: selectedSize }, quantity);
  };

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-7 sm:pb-24 sm:pt-9 lg:px-10">
        <Link to="/shop" className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft className="size-3.5" aria-hidden="true" /> Back to shop</Link>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="min-w-0">
            <div className="aspect-[4/4.2] overflow-hidden bg-secondary sm:aspect-[4/3.8]">
              <img src={product.image} alt={product.imageAlt} className="h-full w-full object-cover" fetchPriority="high" />
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            {product.badge ? <span className="inline-block bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">{product.badge}</span> : null}
            <p className="mt-3 text-xs text-muted-foreground">{product.category}</p>
            <h1 className="mt-1 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">{product.name}</h1>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <PriceDisplay amount={product.price} className="text-xl" />
              <StarRating rating={product.rating} count={product.reviews} />
            </div>
            <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground">{product.description}</p>
            <ul className="mt-4 space-y-2">
              {product.details.map((detail) => <li key={detail} className="flex gap-2 text-sm text-foreground"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />{detail}</li>)}
            </ul>

            <div className="mt-7 border-t border-border pt-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-foreground">Colour <span className="font-normal text-muted-foreground">— {selectedColor}</span></p>
              </div>
              <div className="mt-3"><ColorSwatches colors={product.colors} swatches={product.colorSwatches} value={selectedColor} onChange={setSelectedColor} /></div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-foreground">Size</p>
                <Button type="button" variant="link" className="h-auto p-0 text-xs text-muted-foreground" onClick={() => document.getElementById("size-guide")?.scrollIntoView({ behavior: "smooth", block: "center" })}>View size guide</Button>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {sizeGuide.map(({ size }) => (
                  <Button key={size} type="button" variant={selectedSize === size ? "default" : "outline"} aria-pressed={selectedSize === size} onClick={() => { setSelectedSize(size); setSizeError(false); }} className="h-11 rounded-sm">
                    {size}
                  </Button>
                ))}
              </div>
              {sizeError ? <p className="mt-2 text-sm text-destructive" role="alert">Choose a size before adding this piece.</p> : null}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-12 items-center border border-border">
                <Button type="button" variant="ghost" size="icon" className="size-11 rounded-none" aria-label="Decrease quantity" onClick={() => setQuantity((current) => Math.max(1, current - 1))}><Minus /></Button>
                <span className="min-w-8 text-center text-sm tabular-nums" aria-live="polite">{quantity}</span>
                <Button type="button" variant="ghost" size="icon" className="size-11 rounded-none" aria-label="Increase quantity" onClick={() => setQuantity((current) => current + 1)}><Plus /></Button>
              </div>
              <Button type="button" onClick={handleAdd} className="h-12 flex-1 rounded-sm text-sm">Add to bag <span aria-hidden="true">·</span> {formatPrice(product.price * quantity)}</Button>
            </div>

            <div className="mt-7 grid gap-3 border-y border-border py-5 sm:grid-cols-2">
              <div className="flex gap-3"><Truck className="mt-0.5 size-4 shrink-0 text-accent-foreground" aria-hidden="true" /><p className="text-xs leading-5 text-muted-foreground"><span className="font-semibold text-foreground">Delivery across Bangladesh</span><br />Dhaka in 2–3 days, outside Dhaka in 3–5 days.</p></div>
              <div className="flex gap-3"><RefreshCw className="mt-0.5 size-4 shrink-0 text-accent-foreground" aria-hidden="true" /><p className="text-xs leading-5 text-muted-foreground"><span className="font-semibold text-foreground">Free size exchange</span><br />Within 7 days of delivery.</p></div>
            </div>
            <div className="mt-4 flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-accent-foreground" aria-hidden="true" /><p className="text-xs leading-5 text-muted-foreground">Made with partner workshops in Narayanganj. Cash on delivery is available across Bangladesh.</p></div>

            <Accordion type="multiple" defaultValue={["size-guide"]} className="mt-7 border-t border-border">
              <AccordionItem value="size-guide" id="size-guide">
                <AccordionTrigger className="text-sm">Size guide</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-3 text-xs leading-5 text-muted-foreground">Measurements are in centimetres. Measure a favourite shirt flat and compare.</p>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[280px] text-left text-xs">
                      <thead><tr className="border-b border-border text-muted-foreground"><th className="py-2 font-medium">Size</th><th className="py-2 font-medium">Chest</th><th className="py-2 font-medium">Length</th></tr></thead>
                      <tbody>{sizeGuide.map((row) => <tr key={row.size} className="border-b border-border/70 text-foreground"><th scope="row" className="py-2 font-medium">{row.size}</th><td>{row.chest} cm</td><td>{row.length} cm</td></tr>)}</tbody>
                    </table>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="fabric-care">
                <AccordionTrigger className="text-sm">Fabric and care</AccordionTrigger>
                <AccordionContent><p className="text-sm leading-6 text-muted-foreground">{product.fabric}. Wash with similar colours in cool water. Turn inside out before washing and line dry when you can.</p></AccordionContent>
              </AccordionItem>
              <AccordionItem value="reviews">
                <AccordionTrigger className="text-sm">Reviews</AccordionTrigger>
                <AccordionContent><div className="flex items-start justify-between gap-4"><p className="text-sm leading-6 text-muted-foreground">“Soft, easy to wear, and the fit feels just right.”</p><StarRating rating={product.rating} count={product.reviews} /></div></AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        <section className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-16">
          <Reveal><h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">Goes well with</h2></Reveal>
          <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
            {related.map((item, index) => <ProductCard key={item.slug} product={item} index={index} />)}
          </div>
        </section>
      </div>
    </div>
  );
}