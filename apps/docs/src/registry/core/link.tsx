"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Link as LinkPrimitive,
  type LinkProps as LinkPrimitiveProps
} from "react-aria-components";

export const linkVariants = cva(
  "inline-flex items-center font-medium transition-colors outline-none focus-visible:underline focus-visible:underline-offset-4 [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-current!",
  {
    variants: {
      variant: {
        primary: "text-primary hover:text-primary/70",
        default: "text-foreground hover:text-muted-foreground"
      },
      size: {
        sm: "gap-1.5 text-sm",
        md: "gap-2"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "sm"
    }
  }
);

export type LinkProps = LinkPrimitiveProps &
  VariantProps<typeof linkVariants> & {
    href: string;
  };

export function Link({ className, variant, size, ...props }: LinkProps) {
  return (
    <LinkPrimitive
      data-slot="link"
      data-variant={variant ?? "default"}
      className={cn(linkVariants({ variant, size }), className)}
      {...props}
    />
  );
}
