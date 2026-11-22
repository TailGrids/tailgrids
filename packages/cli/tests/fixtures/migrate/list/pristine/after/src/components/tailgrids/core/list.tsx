import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const listVariants = cva(
  "flex w-full overflow-clip rounded-lg border border-border/50 text-sm text-muted-foreground [&>li]:relative [&>li]:flex [&>li]:items-center [&>li]:gap-3 [&>li]:px-3 [&>li]:py-2.5 [&>li]:hover:bg-accent [&>li]:hover:text-foreground [&>li]:data-[active=true]:bg-primary/10 [&>li]:data-[active=true]:text-primary dark:[&>li]:data-[active=true]:bg-primary/15 [&_span]:data-[type=count]:ml-auto [&_svg]:text-current",
  {
    variants: {
      hideDividers: {
        false: ""
      },
      direction: {
        vertical: "max-w-57 flex-col",
        horizontal: "max-w-fit flex-row"
      }
    },
    compoundVariants: [
      {
        hideDividers: false,
        direction: "vertical",
        className: "max-w-57 divide-y divide-border/50"
      },
      {
        hideDividers: false,
        direction: "horizontal",
        className: "divide-x divide-border/50"
      }
    ]
  }
);

type ListProps = ComponentProps<"ul"> &
  VariantProps<typeof listVariants> & {
    hideDividers?: boolean;
  };

export function List({
  children,
  hideDividers,
  direction = "vertical",
  className,
  ...props
}: ListProps) {
  return (
    <ul
      data-slot="list"
      className={cn(
        listVariants({
          hideDividers: Boolean(hideDividers),
          direction
        }),
        className
      )}
      {...props}
    >
      {children}
    </ul>
  );
}

export { listVariants };
