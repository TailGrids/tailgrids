"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import { createContext, useContext, type ComponentProps } from "react";
import {
  TabList as TabListPrimitive,
  TabPanel as TabPanelPrimitive,
  Tab as TabPrimitive,
  Tabs as TabsPrimitive
} from "react-aria-components";

type TabsVariant = "default" | "line";

const TabsVariantContext = createContext<TabsVariant | undefined>(undefined);

type TabsProps = ComponentProps<typeof TabsPrimitive> & {
  /** Tailgrids convenience: forwarded to `TabsList`/`TabsTrigger` when they have no `variant`. */
  variant?: TabsVariant;
};

function Tabs({ className, variant, ...props }: TabsProps) {
  return (
    <TabsVariantContext.Provider value={variant}>
      <TabsPrimitive
        data-slot="tabs"
        className={cn(
          "group/tabs max-w-full rounded-xl border border-border",
          "data-[orientation=vertical]:flex data-[orientation=vertical]:gap-8 data-[orientation=vertical]:p-6 data-[orientation=vertical]:max-sm:flex-wrap",
          variant === "line" &&
            "data-[orientation=horizontal]:px-6 data-[orientation=horizontal]:pt-3",
          className
        )}
        {...props}
      />
    </TabsVariantContext.Provider>
  );
}

export const tabsListVariants = cva("flex overflow-x-auto overflow-y-hidden", {
  variants: {
    variant: {
      default:
        "data-[orientation=horizontal]:w-full data-[orientation=horizontal]:gap-1 data-[orientation=horizontal]:rounded-lg data-[orientation=horizontal]:bg-muted data-[orientation=horizontal]:p-1 data-[orientation=vertical]:w-full data-[orientation=vertical]:flex-col data-[orientation=vertical]:gap-2 data-[orientation=vertical]:max-sm:items-center data-[orientation=vertical]:sm:min-w-50",
      line: "data-[orientation=horizontal]:gap-2 data-[orientation=horizontal]:border-b data-[orientation=horizontal]:border-border data-[orientation=vertical]:w-full data-[orientation=vertical]:flex-col data-[orientation=vertical]:gap-2 data-[orientation=vertical]:max-sm:items-center data-[orientation=vertical]:sm:min-w-50"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});

type TabsListProps = ComponentProps<typeof TabListPrimitive> &
  VariantProps<typeof tabsListVariants>;

function TabsList({ className, variant, ...props }: TabsListProps) {
  const inherited = useContext(TabsVariantContext);
  const resolved = variant ?? inherited ?? "default";

  const list = (
    <TabListPrimitive
      data-slot="tabs-list"
      data-variant={resolved}
      className={cn(
        tabsListVariants({ variant: resolved }),
        "max-sm:w-full",
        className
      )}
      {...props}
    />
  );

  if (resolved === "default") {
    return (
      <div className="max-sm:w-full group-data-[orientation=horizontal]/tabs:border-b group-data-[orientation=horizontal]/tabs:border-border group-data-[orientation=horizontal]/tabs:p-3">
        {list}
      </div>
    );
  }

  return list;
}

export const tabsTriggerVariants = cva(
  "inline-flex shrink-0 items-center gap-2 px-3 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none select-none cursor-pointer transition-colors focus-visible:ring-4 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-5 [&>svg]:text-current!",
  {
    variants: {
      variant: {
        default:
          "group-data-[orientation=horizontal]/tabs:rounded-md group-data-[orientation=horizontal]/tabs:py-2 group-data-[orientation=horizontal]/tabs:hover:text-title group-data-[orientation=horizontal]/tabs:data-[selected]:bg-background group-data-[orientation=horizontal]/tabs:data-[selected]:text-title group-data-[orientation=horizontal]/tabs:data-[selected]:shadow-xs dark:group-data-[orientation=horizontal]/tabs:data-[selected]:bg-input/30 group-data-[orientation=vertical]/tabs:rounded-lg group-data-[orientation=vertical]/tabs:p-3 group-data-[orientation=vertical]/tabs:hover:bg-primary/10 group-data-[orientation=vertical]/tabs:hover:text-primary group-data-[orientation=vertical]/tabs:data-[selected]:bg-primary/10 group-data-[orientation=vertical]/tabs:data-[selected]:text-primary",
        line: "border-transparent data-[selected]:border-primary data-[selected]:text-primary group-data-[orientation=horizontal]/tabs:border-b-2 group-data-[orientation=horizontal]/tabs:py-3.5 group-data-[orientation=horizontal]/tabs:hover:text-primary group-data-[orientation=vertical]/tabs:rounded-lg group-data-[orientation=vertical]/tabs:border group-data-[orientation=vertical]/tabs:p-3 group-data-[orientation=vertical]/tabs:hover:bg-primary/10 group-data-[orientation=vertical]/tabs:hover:text-primary"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

type TabsTriggerProps = ComponentProps<typeof TabPrimitive> &
  VariantProps<typeof tabsTriggerVariants>;

function TabsTrigger({ className, variant, ...props }: TabsTriggerProps) {
  const inherited = useContext(TabsVariantContext);
  const resolved = variant ?? inherited ?? "default";

  return (
    <TabPrimitive
      data-slot="tabs-trigger"
      className={cn(
        tabsTriggerVariants({ variant: resolved }),
        "max-sm:w-full max-sm:justify-center",
        className
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: ComponentProps<typeof TabPanelPrimitive>) {
  const variant = useContext(TabsVariantContext) ?? "default";

  return (
    <TabPanelPrimitive
      data-slot="tabs-content"
      className={cn(
        "text-sm font-normal text-muted-foreground outline-none",
        "group-data-[orientation=horizontal]/tabs:py-6",
        variant === "default" &&
          "group-data-[orientation=horizontal]/tabs:px-6",
        className
      )}
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
