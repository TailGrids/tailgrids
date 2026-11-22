import { NativeSelect } from "@/components/tailgrids/core/native-select";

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
