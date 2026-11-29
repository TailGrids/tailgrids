import { NativeSelect } from "@/components/tailgrids/native-select";

export function Page() {
  return (
    <div>
      <NativeSelect variant="error">
        <option>One</option>
      </NativeSelect>
      <NativeSelect variant="success" />
      <NativeSelect variant="default" disabled />
    </div>
  );
}
