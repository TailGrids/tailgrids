import { Button } from "@/components/tailgrids/button";

export default function ButtonAppearancesPreview() {
  return (
    <div className="space-y-10 lg:space-y-5">
      <div className="flex items-center justify-between gap-6 md:gap-11 flex-wrap">
        <p className="text-title">Default:</p>
        <div className="flex flex-wrap gap-4">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="success">Success</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-6 md:gap-11 flex-wrap">
        <p className="text-title">Outline:</p>
        <div className="flex flex-wrap gap-4">
          <Button variant="default" appearance="outline">
            Default
          </Button>
          <Button variant="secondary" appearance="outline">
            Secondary
          </Button>
          <Button variant="success" appearance="outline">
            Success
          </Button>
          <Button variant="destructive" appearance="outline">
            Destructive
          </Button>
        </div>
      </div>
    </div>
  );
}
