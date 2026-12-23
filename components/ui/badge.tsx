"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Styled as the user tags on a Steam store page (see .steam-tag in globals.css):
// plain case, blue on a blue wash, nearly square corners.
const badgeVariants = cva(
  "inline-flex items-center whitespace-nowrap rounded-[2px] px-[7px] py-[2px] text-[12px] leading-[19px]",
  {
    variants: {
      variant: {
        default:
          "bg-[rgba(103,193,245,0.2)] text-[#67c1f5] light:bg-[hsl(var(--steam-link)/0.12)] light:text-[hsl(var(--steam-link))]",
        secondary:
          "bg-[hsl(var(--steam-panel-2))] text-foreground",
        outline: "border border-border bg-transparent text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}


