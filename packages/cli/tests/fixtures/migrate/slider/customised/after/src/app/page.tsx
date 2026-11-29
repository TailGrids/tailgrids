import { Slider } from "@/components/tailgrids/slider";

export function Page({ labels }) {
  return (
    <div>
      <Slider defaultValue={[20, 80]} thumbLabels={labels} />
      <Slider defaultValue={30} thumbValueType="tooltip" isDisabled />
    </div>
  );
}
