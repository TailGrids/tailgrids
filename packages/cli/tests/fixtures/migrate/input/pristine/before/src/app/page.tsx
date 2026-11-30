import { Input } from "@/components/tailgrids/core/input";
import { Input as UIInput } from "@/components/ui/input";

export function Page({ props, mode }) {
  return (
    <div>
      <Input placeholder="Name" />
      <Input state="error" placeholder="Email" />
      <Input state="success" placeholder="Email" />
      <Input state={mode} />
      <Input label="Name" hint="Your full name" />
      <Input {...props} />
      <Input className="bg-input-background border-input-primary-focus-border" />
      <UIInput state="error" label="untouched" />
    </div>
  );
}
