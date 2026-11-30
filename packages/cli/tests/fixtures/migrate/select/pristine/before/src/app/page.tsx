import {
  Select,
  SelectContent,
  SelectDescription,
  SelectHeader,
  SelectIndicator,
  SelectItem,
  SelectLabel,
  SelectSection,
  SelectTrigger,
  SelectValue
} from "@/components/tailgrids/core/select";

export function Page({ fruits }) {
  return (
    <Select label="Fruit" description="Pick one" errorMessage="Required" items={fruits}>
      <SelectLabel>Fruit</SelectLabel>
      <SelectTrigger>
        <SelectValue />
        <SelectIndicator />
      </SelectTrigger>
      <SelectDescription>Pick one</SelectDescription>
      <SelectContent>
        <SelectSection>
          <SelectHeader>Fruits</SelectHeader>
          <SelectItem id="apple">Apple</SelectItem>
        </SelectSection>
      </SelectContent>
    </Select>
  );
}
