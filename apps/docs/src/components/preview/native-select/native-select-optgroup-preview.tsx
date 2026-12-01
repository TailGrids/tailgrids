import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption
} from "@/components/tailgrids/native-select";

export default function NativeSelectOptGroupPreview() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <label className="mb-2.5 block text-sm font-medium text-title">
        Grouped Options
      </label>
      <NativeSelect>
        <NativeSelectOption value="">Select a fruit</NativeSelectOption>
        <NativeSelectOptGroup label="Citrus">
          <NativeSelectOption value="lemon">Lemon</NativeSelectOption>
          <NativeSelectOption value="orange">Orange</NativeSelectOption>
          <NativeSelectOption value="grapefruit">Grapefruit</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Berries">
          <NativeSelectOption value="strawberry">Strawberry</NativeSelectOption>
          <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
          <NativeSelectOption value="raspberry">Raspberry</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </div>
  );
}
