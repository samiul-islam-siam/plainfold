import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ColorSwatches, PriceDisplay, StarRating } from "@/components/store-primitives";
import type { Product } from "@/lib/plainfold-data";
import { useStore } from "@/lib/store-context";

const sizes = ["S", "M", "L", "XL", "XXL"];

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const { addItem } = useStore();

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.35) }}
      className="group min-w-0"
    >
      <div className="relative overflow-hidden bg-secondary">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="block aspect-[4/5] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
            loading={index > 3 ? "lazy" : "eager"}
          />
        </Link>
        {product.badge ? (
          <span className="absolute left-3 top-3 bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-foreground">{product.badge}</span>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-background/95 px-3 py-3 opacity-0 backdrop-blur-sm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <p className="mb-2 text-[11px] font-medium text-muted-foreground">Quick add · choose a size</p>
          <div className="grid grid-cols-5 gap-1.5">
            {sizes.map((size) => (
              <Button
                key={size}
                type="button"
                variant="outline"
                size="sm"
                className="h-9 rounded-sm px-1 text-xs"
                aria-label={`Quick add ${product.name}, ${selectedColor}, size ${size}`}
                onClick={() => addItem({ productSlug: product.slug, color: selectedColor, size })}
              >
                {size}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-start justify-between gap-3 pt-4">
        <div className="min-w-0">
          <Link to="/product/$slug" params={{ slug: product.slug }} className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {product.name}<ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">{product.fabric}</p>
          <div className="mt-2"><StarRating rating={product.rating} count={product.reviews} /></div>
        </div>
        <PriceDisplay amount={product.price} className="shrink-0 pt-0.5 text-sm" />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <ColorSwatches colors={product.colors} swatches={product.colorSwatches} value={selectedColor} onChange={setSelectedColor} />
        <span className="text-[11px] text-muted-foreground">{selectedColor}</span>
      </div>
    </motion.article>
  );
}