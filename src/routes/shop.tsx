import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProductCard } from "@/components/product-card";
import { Reveal, SectionHeading } from "@/components/store-primitives";
import { products } from "@/lib/plainfold-data";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop | Plainfold everyday tees and shirts" },
      { name: "description", content: "Browse Plainfold's collection of combed-cotton tees and easy everyday shirts, made in Narayanganj." },
      { property: "og:title", content: "Shop | Plainfold everyday tees and shirts" },
      { property: "og:description", content: "Browse Plainfold's collection of combed-cotton tees and easy everyday shirts, made in Narayanganj." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

const filters = ["All", "Tees", "Shirts", "Best sellers", "New"] as const;
type Filter = (typeof filters)[number];
type SortMode = "featured" | "low" | "high";

function ShopPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<SortMode>("featured");
  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (filter === "Tees" || filter === "Shirts") return product.category === filter;
      if (filter === "Best sellers") return product.badge === "Best seller";
      if (filter === "New") return product.badge === "New";
      return true;
    });
    if (sort === "low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [filter, sort]);

  return (
    <div className="bg-background">
      <section className="mx-auto max-w-[1440px] px-4 pb-8 pt-12 sm:px-7 sm:pb-10 sm:pt-16 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="A small collection, made to wear often" title="Shop the collection" description="Everyday tees and shirts, made in Narayanganj and sold direct." />
            <div className="flex items-center gap-3 pb-1">
              <label htmlFor="sort-products" className="shrink-0 text-xs text-muted-foreground">Sort by</label>
              <Select value={sort} onValueChange={(value) => setSort(value as SortMode)}>
                <SelectTrigger id="sort-products" className="w-[190px] rounded-sm bg-background"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="low">Price: low to high</SelectItem>
                  <SelectItem value="high">Price: high to low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Reveal>
        <div className="flex flex-wrap gap-2 py-6" aria-label="Filter products">
          {filters.map((option) => (
            <Button key={option} type="button" size="sm" variant={filter === option ? "default" : "outline"} aria-pressed={filter === option} onClick={() => setFilter(option)} className="h-9 rounded-sm px-4">
              {option}
            </Button>
          ))}
        </div>
        <p className="mb-5 text-xs text-muted-foreground" aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? "piece" : "pieces"}</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 pb-16 sm:gap-x-5 lg:grid-cols-4 lg:pb-24">
          {visibleProducts.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
        </div>
      </section>
    </div>
  );
}