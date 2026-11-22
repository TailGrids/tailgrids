"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import { createContext, type ComponentProps, useContext } from "react";
import {
  Tab as TabPrimitive,
  TabList as TabListPrimitive,
  TabPanel as TabPanelPrimitive,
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
          "data-[orientation=horizontal]:flex data-[orientation=horizontal]:gap-8 data-[orientation=horizontal]:p-6 data-[orientation=horizontal]:max-sm:flex-wrap",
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
        "gap-1 data-[orientation=vertical]:w-full data-[orientation=vertical]:flex-col data-[orientation=vertical]:gap-2 data-[orientation=vertical]:border-b data-[orientation=vertical]:border-border data-[orientation=vertical]:p-3 data-[orientation=vertical]:max-sm:items-center data-[orientation=vertical]:sm:min-w-50",
      line: "gap-2 data-[orientation=vertical]:w-full data-[orientation=vertical]:flex-col data-[orientation=vertical]:gap-2 data-[orientation=vertical]:border-b data-[orientation=vertical]:border-border data-[orientation=vertical]:max-sm:items-center data-[orientation=vertical]:sm:min-w-50"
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

  return (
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
}

export const tabsTriggerVariants = cva(
  "inline-flex shrink-0 items-center gap-2 rounded-md px-3 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none select-none focus-visible:ring-4 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-5 [&>svg]:text-current!",
  {
    variants: {
      variant: {
        default:
          "py-2 data-[orientation=horizontal]:rounded-lg data-[orientation=horizontal]:p-3 data-[orientation=horizontal]:hover:bg-primary/10 data-[orientation=horizontal]:hover:text-primary data-[orientation=horizontal]:data-[selected=true]:bg-background data-[orientation=horizontal]:data-[selected=true]:text-title data-[orientation=horizontal]:data-[selected=true]:shadow-xs dark:data-[orientation=horizontal]:data-[selected=true]:bg-input/30 data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:p-3 data-[orientation=vertical]:hover:bg-primary/10 data-[orientation=vertical]:hover:text-primary data-[orientation=vertical]:data-[selected=true]:bg-background data-[orientation=vertical]:data-[selected=true]:text-title data-[orientation=vertical]:data-[selected=true]:shadow-xs",
        line: "rounded-none border-transparent py-3.5 data-[selected=true]:border-primary data-[selected=true]:text-primary data-[orientation=horizontal]:border-b-2 data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:border data-[orientation=vertical]:p-3 data-[orientation=vertical]:hover:bg-primary/10 data-[orientation=vertical]:hover:text-primary"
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
  return (
    <TabPanelPrimitive
      data-slot="tabs-content"
      className={cn(
        "text-sm font-normal text-muted-foreground outline-none",
        "data-[orientation=horizontal]:px-6 data-[orientation=horizontal]:py-6 data-[orientation=vertical]:py-6",
        className
      )}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
