import { Label } from "@/components/tailgrids/core/label";

export default function InputField() {
  return (
    <div className="flex flex-col gap-2">
      <Label className="flex items-center gap-0.5 text-sm font-medium text-input-label-text">
        Email
      </Label>
      <input className="rounded-lg border focus:border-input-primary-focus-border" />
      <span className="flex size-10 items-center justify-center rounded-full bg-primary-50 text-primary-500">
        icon
      </span>
    </div>
  );
}
