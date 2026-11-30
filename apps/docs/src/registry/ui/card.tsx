import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const cardVariants = cva(
  "group/card flex w-full flex-col gap-3 rounded-2xl border border-border bg-card text-card-foreground shadow-sm md:min-w-sm [--card-spacing:--spacing(5)] data-[size=sm]:[--card-spacing:--spacing(4)]",
  {
    variants: {
      size: {
        default: "",
        sm: ""
      }
    },
    defaultVariants: {
      size: "default"
    }
  }
);

type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>;

export function Card({ children, className, size = "default", ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(cardVariants({ size }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("relative w-full px-(--card-spacing) pt-(--card-spacing)", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-xl leading-7 font-semibold -tracking-[0.2px] text-title group-data-[size=sm]/card:text-lg md:text-2xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardDescription({
  children,
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "mt-0.5 text-base leading-6 -tracking-[0.2px] text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardAction({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "absolute top-(--card-spacing) right-(--card-spacing) text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardContent({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing) text-muted-foreground", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardFooter({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("px-(--card-spacing) pb-(--card-spacing)", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export { cardVariants };
