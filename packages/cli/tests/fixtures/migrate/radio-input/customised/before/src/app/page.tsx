import { RadioInput } from "@/components/tailgrids/core/radio-input";

export function Page({ plan, setPlan }) {
  return (
    <form>
      <RadioInput name="plan" value="free" checked={plan === "free"} onChange={setPlan} />
      <RadioInput name="plan" value="pro" defaultChecked disabled />
      <RadioInput name="plan" value="team" size="md" />
    </form>
  );
}
