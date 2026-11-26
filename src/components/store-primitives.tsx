import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article";
}) {
  const reduceMotion = useReducedMotion();
  const Component = motion[Tag];
  return (
    <Component
      className={className}
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div className={cn("mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between", align === "center" && "sm:flex-col sm:items-center sm:text-center")}>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? <p className="mb-3 text-xs font-semibold text-muted-foreground">{eyebrow}</p> : null}
        <h2 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">{title}</h2>
        {description ? <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function PriceDisplay({ amount, className }: { amount: number; className?: string }) {
  return <span className={cn("font-semibold tabular-nums text-foreground", className)}>৳{amount.toLocaleString("en-BD")}</span>;
}

export function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground" aria-label={`${rating} out of 5 stars, ${count} reviews`}>
      <span className="inline-flex items-center gap-0.5 text-accent-foreground" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} className={cn("size-3 fill-current", index < Math.round(rating) ? "text-accent-foreground" : "text-border")} />
        ))}
      </span>
      <span>{rating.toFixed(1)} <span aria-hidden="true">·</span> {count} reviews</span>
    </span>
  );
}

export function ColorSwatches({
  colors,
  swatches,
  value,
  onChange,
}: {
  colors: string[];
  swatches: Record<string, string>;
  value: string;
  onChange: (color: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1" aria-label="Choose a colour">
      {colors.map((color) => (
        <Button
          key={color}
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Choose ${color}`}
          aria-pressed={value === color}
          title={color}
          onClick={() => onChange(color)}
          className={cn("color-swatch", swatches[color] ?? "swatch-default", value === color && "is-selected")}
        />
      ))}
    </div>
  );
}