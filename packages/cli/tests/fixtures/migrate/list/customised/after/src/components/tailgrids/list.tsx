import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";

const listGroupStyles = cva(
  "[&>li]:data-[active=true]:bg-primary/10 [&>li]:data-[active=true]:dark:bg-primary/15 [&>li]:data-[active=true]:text-primary flex w-full overflow-clip rounded-lg border border-(--border-color-base-50) text-sm text-muted-foreground [&_span]:data-[type=count]:ml-auto [&_svg]:text-current [&>li]:relative [&>li]:flex [&>li]:items-center [&>li]:gap-3 [&>li]:px-3 [&>li]:py-2.5 [&>li]:hover:bg-muted [&>li]:hover:text-foreground",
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
        className: "max-w-57 divide-y divide-(--border-color-base-50)"
      },
      {
        hideDividers: false,
        direction: "horizontal",
        className: "divide-x divide-(--border-color-base-50)"
      }
    ]
  }
);

type PropsType = ComponentProps<"ul"> & {
  direction?: "vertical" | "horizontal";
  hideDividers?: boolean;
};

export function List({
  children,
  hideDividers,
  direction = "vertical",
  className,
  ...props
}: PropsType) {
  return (
    <ul
      className={cn(
        listGroupStyles({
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

export const customised = true;
