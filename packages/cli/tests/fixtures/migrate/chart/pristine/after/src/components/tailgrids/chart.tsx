"use client";

import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import * as RechartsPrimitive from "recharts";
import type { Props as DefaultLegendContentProps } from "recharts/types/component/DefaultLegendContent";

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const;

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
>;

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a ChartContainer");
  }
  return context;
}

/**
 * Injects one custom property per configured series, scoped to this chart for
 * light mode and `.dark`. Series without a value of their own use the
 * `--chart-1…5` variables defined in your stylesheet.
 */
function ChartStyle({ id, config }: { id: string; config: ChartConfig }) {
  const colorConfig = Object.entries(config).filter(
    ([, itemConfig]) => itemConfig.theme ?? itemConfig.color
  );

  if (!colorConfig.length) {
    return null;
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color =
      itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ??
      itemConfig.color;
    return color ? `  --color-${key}: ${color};` : null;
  })
  .join("\n")}
}
`
          )
          .join("\n")
      }}
    />
  );
}

type ChartContainerProps = React.ComponentProps<"div"> & {
  id?: string;
  config?: ChartConfig;
  initialDimension?: RechartsPrimitive.ResponsiveContainerProps["initialDimension"];
};

function ChartContainer({
  id,
  config = {},
  initialDimension,
  className,
  children,
  ...props
}: ChartContainerProps) {
  const uniqueId = React.useId();
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "relative flex h-full w-full justify-center text-xs -tracking-[0.2px] [&_.recharts-wrapper_*]:focus:not-focus-visible:outline-none [&_.recharts-wrapper_*]:focus-visible:outline-2 [&_.recharts-cartesian-grid_line]:stroke-border [&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-primary/10 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-surface]:outline-hidden",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer
          initialDimension={initialDimension}
          width="100%"
          height="100%"
        >
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

const ChartTooltip = RechartsPrimitive.Tooltip;

const chartTooltipContentVariants = cva(
  "p-2 pl-5 text-title font-medium relative",
  {
    variants: {
      indicator: {
        dot: "before:absolute before:left-2 before:top-1/2 before:-translate-y-1/2 before:content-[''] before:size-2 before:rounded-full",
        line: "before:absolute before:left-2 before:top-1/2 before:-translate-y-1/2 before:content-[''] before:w-1 before:h-2.5 before:rounded-none",
        dashed:
          "before:absolute before:left-2 before:top-1/2 before:-translate-y-1/2 before:content-[''] before:w-0 before:h-2.5 before:rounded-none before:border-[1.5px] before:border-dashed before:bg-transparent"
      }
    },
    defaultVariants: {
      indicator: "dot"
    }
  }
);

interface ChartTooltipContentProps
  extends
    Omit<React.ComponentProps<"div">, "color">,
    Partial<
      Pick<
        RechartsPrimitive.TooltipContentProps,
        | "payload"
        | "label"
        | "labelStyle"
        | "labelFormatter"
        | "labelClassName"
        | "active"
        | "formatter"
      >
    >,
    VariantProps<typeof chartTooltipContentVariants> {
  hideLabel?: boolean;
  hideIndicator?: boolean;
  color?: string;
  className?: string;
}

function ChartTooltipContent({
  payload,
  label,
  labelStyle,
  labelFormatter,
  labelClassName,
  active,
  formatter,
  color,
  className,
  hideLabel,
  hideIndicator,
  indicator = "dot",
  ...props
}: ChartTooltipContentProps) {
  const { config } = useChart();

  if (!active || !payload?.length) {
    return null;
  }

  if (!hideLabel && labelFormatter) {
    return (
      <div style={labelStyle} className={cn("font-medium", labelClassName)}>
        {labelFormatter(label, payload)}
      </div>
    );
  }

  const heading =
    typeof label === "string" ? (config[label]?.label ?? label) : label;

  return (
    <div
      className={cn(
        "bg-popover border-border min-w-20 overflow-hidden rounded-md border",
        className
      )}
      {...props}
    >
      {!hideLabel && heading ? (
        <div
          style={labelStyle}
          className={cn(
            "border-border bg-muted text-title border-b px-2 py-1",
            labelClassName
          )}
        >
          {heading}
        </div>
      ) : null}

      <ul className="-space-y-2">
        {payload
          .filter(item => item.type !== "none")
          .map((item, index) => {
            const indicatorColor =
              color ??
              (typeof item.payload?.fill === "string"
                ? item.payload.fill
                : undefined) ??
              item.color ??
              `var(--chart-${(index % 5) + 1})`;

            return (
              <li key={item.key ?? index}>
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <p
                    className={cn(
                      chartTooltipContentVariants({
                        indicator: hideIndicator ? null : indicator
                      }),
                      hideIndicator
                        ? "pl-2"
                        : "before:bg-(--chart-indicator) before:border-(--chart-indicator)"
                    )}
                    style={
                      {
                        "--chart-indicator": indicatorColor
                      } as React.CSSProperties
                    }
                  >
                    {item.value}
                  </p>
                )}
              </li>
            );
          })}
      </ul>
    </div>
  );
}

const ChartLegend = RechartsPrimitive.Legend;

const chartLegendContentVariants = cva("relative text-title", {
  variants: {
    indicator: {
      dot: "before:absolute before:-left-3 before:top-1/2 before:-translate-y-1/2 before:content-[''] before:size-2 before:rounded-full",
      line: "before:absolute before:-left-2 before:top-1/2 before:-translate-y-1/2 before:content-[''] before:w-1 before:h-2.5 before:rounded-none",
      dashed:
        "before:absolute before:-left-3 before:top-1/2 before:-translate-y-1/2 before:content-[''] before:w-0 before:h-2.5 before:rounded-none before:border-[1.5px] before:border-dashed before:bg-transparent"
    }
  },
  defaultVariants: {
    indicator: "dot"
  }
});

interface ChartLegendContentProps
  extends
    React.ComponentProps<"div">,
    Pick<DefaultLegendContentProps, "payload">,
    VariantProps<typeof chartLegendContentVariants> {
  icon?: React.ComponentType;
  hideIndicator?: boolean;
}

function ChartLegendContent({
  className,
  payload,
  hideIndicator,
  indicator = "dot"
}: ChartLegendContentProps) {
  const { config } = useChart();

  if (!payload?.length) {
    return null;
  }

  return (
    <ul className={cn("mt-1 flex items-center justify-center gap-5", className)}>
      {payload
        .filter(item => item.type !== "none")
        .map((item, index) => {
          const key = `${item.dataKey ?? item.value ?? "value"}`;
          const itemConfig = config[key];
          const indicatorColor =
            item.color ?? `var(--chart-${(index % 5) + 1})`;

          return (
            <li key={item.dataKey?.toString() ?? index}>
              <p
                className={cn(
                  chartLegendContentVariants({
                    indicator: hideIndicator ? null : indicator
                  }),
                  hideIndicator
                    ? undefined
                    : "before:bg-(--chart-indicator) before:border-(--chart-indicator)"
                )}
                style={
                  {
                    "--chart-indicator": indicatorColor
                  } as React.CSSProperties
                }
              >
                {itemConfig?.label ?? item.value}
              </p>
            </li>
          );
        })}
    </ul>
  );
}

export {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
  useChart
};
