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
      <Input className="bg-background dark:bg-input/30 border-ring/50" />
      <UIInput state="error" label="untouched" />
    </div>
  );
}
