"use client";

import {
  ChartContainer,
  type ChartConfig,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent
} from "@/components/tailgrids/chart";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

const chartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" }
} satisfies ChartConfig;

export default function ChartLinePreview() {
  const data = [
    { name: "Jan", desktop: 400, mobile: 240 },
    { name: "Feb", desktop: 300, mobile: 139 },
    { name: "Mar", desktop: 200, mobile: 980 },
    { name: "Apr", desktop: 278, mobile: 390 },
    { name: "May", desktop: 189, mobile: 480 },
    { name: "Jun", desktop: 239, mobile: 380 }
  ];

  return (
    <div className="w-80 p-4 md:p-8 md:w-140 aspect-video bg-background rounded">
      <ChartContainer
        config={chartConfig}
        initialDimension={{ width: 280, height: 160 }}
      >
        <LineChart data={data}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tickMargin={8}
            tickCount={6}
          />
          <YAxis axisLine={false} tickLine={false} />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <ChartLegend content={<ChartLegendContent indicator="line" />} />
          <Line
            dataKey="desktop"
            type="monotone"
            stroke="var(--chart-1)"
            strokeWidth={2}
            dot={false}
          />
          <Line
            dataKey="mobile"
            type="monotone"
            stroke="var(--chart-2)"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ChartContainer>
    </div>
  );
}
