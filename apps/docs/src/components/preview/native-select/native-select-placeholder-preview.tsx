import {
  NativeSelect,
  NativeSelectOption
} from "@/components/tailgrids/native-select";

export default function NativeSelectPlaceholderPreview() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <label className="mb-2.5 block text-sm font-medium text-title">Label</label>
      <NativeSelect placeholder="Select a country">
        <NativeSelectOption value="usa">USA</NativeSelectOption>
        <NativeSelectOption value="uk">UK</NativeSelectOption>
        <NativeSelectOption value="canada">Canada</NativeSelectOption>
      </NativeSelect>
    </div>
  );
}
