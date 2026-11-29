import { ChartContainer, ChartTooltipContent } from "@/components/tailgrids/chart";

export function Page({ indicatorArg }) {
  return (
    <div>
      <ChartContainer initialDimension={{ width: 320, height: 180 }}>
        <ChartTooltipContent indicator="square" />
      </ChartContainer>
      <ChartTooltipContent indicator="line" />
      <ChartTooltipContent indicator={indicatorArg} />
      <p className="bg-muted/50 text-muted-foreground border-border rounded">
        Call-site tokens stay untouched: this file is not a component copy.
      </p>
    </div>
  );
}
