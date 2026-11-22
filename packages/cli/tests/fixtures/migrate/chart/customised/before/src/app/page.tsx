import { ChartContainer, ChartTooltipContent } from "@/components/tailgrids/core/chart";

export function Page({ indicatorArg }) {
  return (
    <div>
      <ChartContainer initialDimension={{ width: 320, height: 180 }}>
        <ChartTooltipContent indicator="square" />
      </ChartContainer>
      <ChartTooltipContent indicator="line" />
      <ChartTooltipContent indicator={indicatorArg} />
      <p className="bg-background-soft-50 text-text-200 border-base-200 rounded">
        Call-site tokens stay untouched: this file is not a component copy.
      </p>
    </div>
  );
}
