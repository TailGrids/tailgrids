import {
  NativeSelect,
  NativeSelectOption
} from "@/components/tailgrids/native-select";

export default function NativeSelectStatesPreview() {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-6">
      <div>
        <label className="mb-2.5 block text-sm font-medium text-title">
          Success State
        </label>
        <NativeSelect state="success">
          <NativeSelectOption value="">Select an option</NativeSelectOption>
          <NativeSelectOption value="option1">Option 1</NativeSelectOption>
          <NativeSelectOption value="option2">Option 2</NativeSelectOption>
        </NativeSelect>
        <p className="mt-2 text-sm text-success">Success message</p>
      </div>

      <div>
        <label className="mb-2.5 block text-sm font-medium text-title">
          Error State
        </label>
        <NativeSelect isInvalid>
          <NativeSelectOption value="">Select an option</NativeSelectOption>
          <NativeSelectOption value="option1">Option 1</NativeSelectOption>
          <NativeSelectOption value="option2">Option 2</NativeSelectOption>
        </NativeSelect>
        <p className="mt-2 text-sm text-destructive">Error message</p>
      </div>

      <div>
        <label className="mb-2.5 block text-sm font-medium text-title">
          Small Size
        </label>
        <NativeSelect size="sm" placeholder="Select an option">
          <NativeSelectOption value="option1">Option 1</NativeSelectOption>
          <NativeSelectOption value="option2">Option 2</NativeSelectOption>
        </NativeSelect>
      </div>
    </div>
  );
}
