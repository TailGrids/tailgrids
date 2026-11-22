import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  useChart
} from "@/components/tailgrids/core/chart";
import {
  ChartContainer as UIChartContainer,
  ChartTooltipContent as UIChartTooltipContent
} from "@/components/ui/chart";

export function Page({ data, labelClass, indicatorArg }) {
  const chartDefaults = useChart();
  return (
    <div>
      <ChartContainer initialDimension={{ width: 320, height: 180 }}>
        <ChartTooltip content={<ChartTooltipContent indicator="square" />} />
      </ChartContainer>
      <ChartContainer className="h-80">
        <ChartLegend content={<ChartLegendContent />} />
      </ChartContainer>
      <ChartTooltipContent indicator="line" hideLabel />
      <ChartTooltipContent indicator={indicatorArg} />
      <ChartTooltipContent labelClassName={labelClass} />
      <UIChartContainer initialDimension={{ width: 100, height: 100 }} />
      <UIChartTooltipContent indicator="square" />
      <pre>{JSON.stringify(chartDefaults)}</pre>
    </div>
  );
}
