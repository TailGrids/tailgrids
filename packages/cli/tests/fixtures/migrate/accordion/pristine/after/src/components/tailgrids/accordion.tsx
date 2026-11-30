"use client";

import { cn } from "@/utils/cn";
import { ChevronDown, Minus, Plus } from "@tailgrids/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { createContext, type ReactNode, useContext } from "react";
import {
  Button as AccordionTriggerPrimitive,
  type ButtonProps,
  Disclosure as AccordionItemPrimitive,
  type DisclosureGroupProps,
  DisclosureGroup as AccordionPrimitive,
  DisclosurePanel as AccordionContentPrimitive,
  type DisclosurePanelProps,
  type DisclosureProps,
  Heading,
  type HeadingProps
} from "react-aria-components";

type AccordionVariant =
  | "style_one"
  | "style_two"
  | "style_three"
  | "style_four"
  | "style_five";

const accordionVariants = cva("flex w-full flex-col overflow-clip", {
  variants: {
    variant: {
      style_one: "gap-5",
      style_two: "gap-4",
      style_three: "gap-3",
      style_four: "gap-4",
      style_five: "gap-x-4 gap-y-3"
    }
  },
  defaultVariants: {
    variant: "style_one"
  }
});

type AccordionProps = DisclosureGroupProps &
  VariantProps<typeof accordionVariants>;

const AccordionVariantContext = createContext<AccordionVariant | undefined>(
  undefined
);

function Accordion({
  className,
  variant = "style_one",
  ...props
}: AccordionProps) {
  const resolved = variant ?? "style_one";

  return (
    <AccordionVariantContext.Provider value={resolved}>
      <AccordionPrimitive
        data-slot="accordion"
        data-variant={resolved}
        className={cn(accordionVariants({ variant: resolved }), className)}
        {...props}
      />
    </AccordionVariantContext.Provider>
  );
}

const accordionItemVariants = cva("group/accordion-item w-full", {
  variants: {
    variant: {
      style_one: "overflow-clip rounded-xl border border-border bg-background",
      style_two: "border-b border-border/50",
      style_three: "overflow-clip rounded-xl bg-background",
      style_four: "overflow-clip rounded-xl bg-muted/50",
      style_five: "overflow-clip rounded-xl bg-muted/50"
    }
  },
  defaultVariants: {
    variant: "style_one"
  }
});

type AccordionItemProps = DisclosureProps &
  VariantProps<typeof accordionItemVariants>;

function AccordionItem({
  className,
  variant,
  ...props
}: AccordionItemProps) {
  const contextVariant = useContext(AccordionVariantContext);
  const resolved = variant ?? contextVariant ?? "style_one";

  return (
    <AccordionItemPrimitive
      data-slot="accordion-item"
      className={cn(accordionItemVariants({ variant: resolved }), className)}
      {...props}
    />
  );
}

const accordionTriggerVariants = cva(
  "group flex w-full items-start justify-between gap-2 text-left text-title outline-none focus-visible:ring-4 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
  {
    variants: {
      variant: {
        style_one:
          "p-5 group-data-expanded/accordion-item:pb-4 group-data-expanded/accordion-item:font-medium group-data-expanded/accordion-item:text-primary sm:p-6",
        style_two:
          "p-6 group-data-expanded/accordion-item:pb-4 group-data-expanded/accordion-item:font-medium max-sm:px-0 max-sm:py-5",
        style_three:
          "max-sm:p-5 max-sm:group-data-expanded/accordion-item:pb-4 sm:px-6 sm:py-5",
        style_four:
          "font-medium max-sm:p-5 max-sm:group-data-expanded/accordion-item:pb-4 sm:px-6 sm:pt-6 sm:pb-5",
        style_five: "p-5 group-data-expanded/accordion-item:pb-5 sm:p-6"
      }
    },
    defaultVariants: {
      variant: "style_one"
    }
  }
);

type AccordionTriggerProps = Omit<ButtonProps, "children"> & {
  children: ReactNode;
  level?: HeadingProps["level"];
  variant?: AccordionVariant;
};

function AccordionTrigger({
  children,
  className,
  level = 3,
  variant,
  ...props
}: AccordionTriggerProps) {
  const contextVariant = useContext(AccordionVariantContext);
  const resolved = variant ?? contextVariant ?? "style_one";

  return (
    <Heading level={level} className="flex">
      <AccordionTriggerPrimitive
        slot="trigger"
        data-slot="accordion-trigger"
        className={cn(accordionTriggerVariants({ variant: resolved }), className)}
        {...props}
      >
        {children}
        <span className="flex h-lh items-center">
          {resolved === "style_four" ? (
            <ChevronDown className="transition-all group-data-expanded/accordion-item:rotate-180" />
          ) : (
            <>
              <Plus className="group-data-expanded/accordion-item:hidden" />
              <Minus className="hidden group-data-expanded/accordion-item:block" />
            </>
          )}
        </span>
      </AccordionTriggerPrimitive>
    </Heading>
  );
}

const accordionContentVariants = cva("text-muted-foreground", {
  variants: {
    variant: {
      style_one: "px-5 pb-5 sm:px-6 sm:pb-7",
      style_two: "p-6 pt-0 max-sm:px-5 max-sm:pb-5",
      style_three: "mx-5 border-t border-border/50 pt-4 pb-5 sm:mx-6",
      style_four: "mx-5 border-t border-border pt-4 pb-5 sm:mx-6 sm:pb-6",
      style_five: "p-5 pt-0 sm:p-6 sm:pt-0"
    }
  },
  defaultVariants: {
    variant: "style_one"
  }
});

type AccordionContentProps = DisclosurePanelProps & {
  variant?: AccordionVariant;
};

function AccordionContent({
  children,
  className,
  variant,
  ...props
}: AccordionContentProps) {
  const contextVariant = useContext(AccordionVariantContext);
  const resolved = variant ?? contextVariant ?? "style_one";

  return (
    <AccordionContentPrimitive data-slot="accordion-content" {...props}>
      <div
        className={cn(accordionContentVariants({ variant: resolved }), className)}
      >
        {children}
      </div>
    </AccordionContentPrimitive>
  );
}

export {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  accordionContentVariants,
  accordionItemVariants,
  accordionTriggerVariants,
  accordionVariants,
  type AccordionVariant
};
