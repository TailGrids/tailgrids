import { Slider } from "@/components/tailgrids/slider";

export default function SliderValuePreview() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-12 p-8">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <h4 className="text-sm font-semibold text-title">Text Value Display</h4>
          <p className="text-xs text-muted-foreground">
            The current value is displayed directly below the thumb. Ideal for
            visible ranges.
          </p>
        </div>
        <div className="pt-2">
          <Slider
            defaultValue={[30, 60]}
            maxValue={100}
            minValue={0}
            thumbValueType="text"
            thumbLabels={["Start", "End"]}
            className="w-full"
          />
        </div>
      </div>

      <div className="h-px bg-border" />

      <div className="space-y-4">
        <div className="space-y-1.5">
          <h4 className="text-sm font-semibold text-title">
            Tooltip Value Display
          </h4>
          <p className="text-xs text-muted-foreground">
            The value appears in a tooltip when interacting. Clean and focused
            UI.
          </p>
        </div>
        <div className="pt-8">
          <Slider
            aria-label="Volume"
            defaultValue={60}
            maxValue={100}
            minValue={0}
            thumbValueType="tooltip"
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
