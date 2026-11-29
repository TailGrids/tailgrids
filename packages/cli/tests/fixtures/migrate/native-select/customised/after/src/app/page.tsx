import { NativeSelect } from "@/components/tailgrids/native-select";

export function Page() {
  return (
    <div>
      <NativeSelect isInvalid>
        <option>One</option>
      </NativeSelect>
      <NativeSelect state="success" />
      <NativeSelect disabled />
    </div>
  );
}
