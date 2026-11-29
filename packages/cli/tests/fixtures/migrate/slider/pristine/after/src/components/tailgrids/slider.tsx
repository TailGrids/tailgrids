"use client";

import { cn } from "@/utils/cn";
import {
  Slider as SliderPrimitive,
  SliderThumb,
  SliderTrack,
  type SliderProps as SliderPrimitiveProps
} from "react-aria-components";

export type SliderValue = number | number[];

export type SliderProps<T extends SliderValue = SliderValue> = Omit<
  SliderPrimitiveProps<T>,
  "className"
> & {
  className?: string;
  /** Accessible label for each thumb, in order. */
  thumbLabels?: string[];
  /** Where the current value is displayed: nowhere, below the thumb, or in a tooltip. */
  thumbValueType?: "hidden" | "text" | "tooltip";
};

export function Slider<T extends SliderValue = SliderValue>({
  className,
  thumbLabels,
  thumbValueType = "hidden",
  ...props
}: SliderProps<T>) {
  return (
    <SliderPrimitive
      data-slot="slider"
      className={cn(
        "group/slider flex w-64 max-w-[calc(100%-10px)] flex-col gap-6 font-sans data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      {({ state }) => (
        <SliderTrack
          data-slot="slider-track"
          className="relative flex h-5 cursor-pointer items-center data-[disabled]:cursor-not-allowed"
        >
          <div className="h-1.5 w-full rounded-full bg-muted" />
          <div
            data-slot="slider-range"
            className="absolute h-1.5 rounded-full bg-primary"
            style={{
              left:
                state.values.length > 1
                  ? `${state.getThumbPercent(0) * 100 - 1}%`
                  : "0%",
              width:
                state.values.length > 1
                  ? `${
                      (state.getThumbPercent(state.values.length - 1) -
                        state.getThumbPercent(0)) *
                      100
                    }%`
                  : `${state.getThumbPercent(0) * 100}%`
            }}
          />

          {state.values.map((_, index) => (
            <SliderThumb
              key={index}
              index={index}
              data-slot="slider-thumb"
              aria-label={thumbLabels?.[index]}
              className="absolute top-1/2 size-5 rounded-full border-2 border-primary bg-background outline-none hover:ring-4 hover:ring-ring/20 data-[dragging]:bg-primary data-[dragging]:hover:ring-0 data-[focus-visible]:ring-4 data-[focus-visible]:ring-ring/20 data-[disabled]:pointer-events-none data-[disabled]:border-input"
            >
              {thumbValueType === "text" && (
                <span className="absolute top-full left-1/2 mt-2 -translate-x-1/2 text-sm text-foreground">
                  {state.getThumbValueLabel(index)}
                </span>
              )}

              {thumbValueType === "tooltip" && (
                <div className="absolute bottom-full left-1/2 mb-3.25 min-w-6 -translate-x-1/2 rounded bg-popover px-1.5 py-1 text-center text-xs leading-4 text-foreground shadow-md after:absolute after:top-full after:left-1/2 after:size-1.5 after:-translate-1/2 after:rotate-45 after:bg-popover after:shadow-md after:content-[''] after:[clip-path:polygon(100%_0%,200%_200%,0%_100%)]">
                  {state.getThumbValueLabel(index)}
                </div>
              )}
            </SliderThumb>
          ))}
        </SliderTrack>
      )}
    </SliderPrimitive>
  );
}
