import { Textarea } from "@/components/tailgrids/core/text-area";
import { Textarea as UITextArea } from "@/components/ui/textarea";

export function Page({ props, mode }) {
  return (
    <div>
      <Textarea rows={4} placeholder="Bio" />
      <Textarea state="error" />
      <Textarea state="success" />
      <Textarea state={mode} />
      <Textarea label="Bio" hint="Tell us more" />
      <Textarea {...props} />
      <UITextArea state="error" />
    </div>
  );
}
