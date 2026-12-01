import { AspectRatio } from "@/components/tailgrids/aspect-ratio";

export default function AspectRatioCustomPreview() {
  return (
    <div className="flex flex-col items-center gap-10 w-full p-4">
      <div className="w-full max-w-2xl space-y-2">
        <AspectRatio ratio={2.35} className="rounded-lg overflow-hidden">
          <div className="size-full flex items-center justify-center text-title font-medium text-sm bg-muted">
            Custom Ratio: 2.35:1 (Cinematic Widescreen)
          </div>
        </AspectRatio>
      </div>
    </div>
  );
}
