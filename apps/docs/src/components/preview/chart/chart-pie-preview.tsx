"use client";

import {
  ChartContainer,
  type ChartConfig,
  ChartTooltip,
  ChartTooltipContent
} from "@/components/tailgrids/chart";
import { Cell, Pie, PieChart } from "recharts";

const chartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
  tablet: { label: "Tablet", color: "var(--chart-3)" },
  other: { label: "Other", color: "var(--chart-4)" }
} satisfies ChartConfig;

export default function ChartPiePreview() {
  const data = [
    { name: "Desktop", value: 400, fill: "var(--chart-1)" },
    { name: "Mobile", value: 300, fill: "var(--chart-2)" },
    { name: "Tablet", value: 300, fill: "var(--chart-3)" },
    { name: "Other", value: 200, fill: "var(--chart-4)" }
  ];

  return (
    <div className="w-80 p-4 md:p-8 md:w-140 aspect-video bg-background rounded">
      <ChartContainer
        config={chartConfig}
        initialDimension={{ width: 280, height: 160 }}
        className="w-full h-full min-h-40"
      >
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={80}
            stroke="var(--background)"
            strokeWidth={4}
            dataKey="value"
          >
            {data.map(entry => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Pie>
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        </PieChart>
      </ChartContainer>
    </div>
  );
}
