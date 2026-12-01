"use client";

import { Slider } from "@/components/tailgrids/slider";
import { cn } from "@/utils/cn";
import { useState } from "react";

export default function SliderStepPreview() {
  const [value, setValue] = useState(20);
  const minValue = 0;
  const maxValue = 100;
  const step = 20;

  const steps = [];
  for (let i = minValue; i <= maxValue; i += step) {
    steps.push(i);
  }

  return (
    <div className="mx-auto w-full max-w-sm px-6 py-12">
      <div className="relative flex flex-col gap-8">
        <div className="relative h-12 w-[95%]">
          <div className="absolute top-0 right-0 left-0 h-0.5 bg-muted-foreground/30" />

          <div className="relative h-full w-full">
            {steps.map(stepValue => {
              const isActive = stepValue <= value;
              const percentage =
                ((stepValue - minValue) / (maxValue - minValue)) * 100;

              return (
                <div
                  key={stepValue}
                  className="absolute flex -translate-x-1/2 flex-col items-center"
                  style={{ left: `${percentage}%` }}
                >
                  <div
                    className={cn(
                      "h-3 w-0.5 transition-colors duration-200",
                      isActive ? "bg-title" : "bg-muted-foreground/40"
                    )}
                  />
                  <span
                    className={cn(
                      "mt-1.5 text-sm font-medium transition-colors duration-200 select-none",
                      isActive ? "text-title" : "text-muted-foreground"
                    )}
                  >
                    {stepValue}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <Slider
            aria-label="Step"
            value={value}
            onChange={next => setValue(next as number)}
            maxValue={maxValue}
            minValue={minValue}
            step={step}
            className="m-0 mb-0 w-full"
          />
        </div>
      </div>
    </div>
  );
}
