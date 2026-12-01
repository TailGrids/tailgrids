import { Slider } from "@/components/tailgrids/slider";

export default function SliderDefaultPreview() {
  return (
    <div className="flex flex-col gap-10 p-10">
      <Slider aria-label="Volume" defaultValue={50} maxValue={100} minValue={0} />
    </div>
  );
}
