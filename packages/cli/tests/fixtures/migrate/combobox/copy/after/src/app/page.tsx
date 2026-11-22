import {
  Combobox,
  ComboboxDescription,
  ComboboxErrorMessage,
  ComboboxHeader,
  ComboboxInput,
  ComboboxInputWrapper,
  ComboboxLabel,
  ComboboxGroup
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
      <ComboboxGroup>
        <ComboboxHeader>Group</ComboboxHeader>
      </ComboboxGroup>
    </Combobox>
  );
}
