import { Button } from "@/components/tailgrids/button";

export default function ButtonCustomPreview() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button className="rounded-full bg-info text-info-foreground shadow-lg transition-all duration-300 hover:bg-info/70 hover:shadow-xl focus-visible:ring-info/20">
        Custom Design
      </Button>
    </div>
  );
}
