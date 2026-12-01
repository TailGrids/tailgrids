import { Separator } from "@/components/tailgrids/separator";

export default function SeparatorPreview() {
  return (
    <div className="w-full max-w-md space-y-6">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none text-title">
          Tailgrids Primitives
        </h4>
        <p className="text-sm text-foreground">
          An open-source UI component library.
        </p>
      </div>
      <Separator />
      <div className="flex h-5 items-center space-x-4 text-sm text-foreground">
        <div>Blog</div>
        <Separator orientation="vertical" />
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
  );
}
