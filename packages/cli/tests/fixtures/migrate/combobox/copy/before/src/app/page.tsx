import {
  Combobox,
  ComboboxDescription,
  ComboboxErrorMessage,
  ComboboxHeader,
  ComboboxInput,
  ComboboxInputWrapper,
  ComboboxLabel,
  ComboboxSection
} from "@/components/tailgrids/core/combobox/combobox";

export function Page({ items }) {
  return (
    <Combobox label="Framework" description="Pick one" errorMessage="Required" items={items}>
      <ComboboxLabel>Framework</ComboboxLabel>
      <ComboboxInputWrapper>
        <ComboboxInput />
      </ComboboxInputWrapper>
      <ComboboxDescription>Pick one</ComboboxDescription>
      <ComboboxErrorMessage>Required</ComboboxErrorMessage>
      <ComboboxSection>
        <ComboboxHeader>Group</ComboboxHeader>
      </ComboboxSection>
    </Combobox>
  );
}
