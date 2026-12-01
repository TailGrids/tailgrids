import {
  NativeSelect,
  NativeSelectOption
} from "@/components/tailgrids/native-select";

export default function NativeSelectDisabledPreview() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <label className="mb-2.5 block text-sm font-medium text-title">
        Disabled Select
      </label>
      <NativeSelect disabled>
        <NativeSelectOption value="">Select an option</NativeSelectOption>
        <NativeSelectOption value="option1">Option 1</NativeSelectOption>
        <NativeSelectOption value="option2">Option 2</NativeSelectOption>
      </NativeSelect>
    </div>
  );
}
