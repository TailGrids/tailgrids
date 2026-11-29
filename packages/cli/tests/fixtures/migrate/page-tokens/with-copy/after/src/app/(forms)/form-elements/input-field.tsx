import { Label } from "@/components/tailgrids/label";

export default function InputField() {
  return (
    <div className="flex flex-col gap-2">
      <Label className="flex items-center gap-0.5 text-sm font-medium text-foreground">
        Email
      </Label>
      <input className="rounded-lg border focus:border-ring/50" />
      <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 dark:bg-primary/15 text-primary">
        icon
      </span>
    </div>
  );
}
