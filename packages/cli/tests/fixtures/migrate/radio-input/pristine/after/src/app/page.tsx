import { RadioGroupItem } from "@/components/tailgrids/core/radio-input";

export function Page({ plan, setPlan }) {
  return (
    <form>
      <RadioGroupItem name="plan" value="free" checked={plan === "free"} onChange={setPlan} />
      <RadioGroupItem name="plan" value="pro" defaultChecked isDisabled />
      <RadioGroupItem name="plan" value="team" size="md" />
    </form>
  );
}
