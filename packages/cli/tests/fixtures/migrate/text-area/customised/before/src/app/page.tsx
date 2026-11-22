import { TextArea } from "@/components/tailgrids/core/text-area";
import { TextArea as UITextArea } from "@/components/ui/textarea";

export function Page({ props, mode }) {
  return (
    <div>
      <TextArea rows={4} placeholder="Bio" />
      <TextArea state="error" />
      <TextArea state="success" />
      <TextArea state={mode} />
      <TextArea label="Bio" hint="Tell us more" />
      <TextArea {...props} />
      <UITextArea state="error" />
    </div>
  );
}
