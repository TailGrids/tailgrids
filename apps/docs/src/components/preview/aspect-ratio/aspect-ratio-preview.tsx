import { AspectRatio } from "@/components/tailgrids/aspect-ratio";

export default function AspectRatioPreview() {
  return (
    <div className="flex flex-col items-center gap-10 w-full p-4">
      <AspectRatio
        ratio={16 / 9}
        className="max-w-md w-full rounded-lg overflow-hidden"
      >
        <div className="size-full flex items-center justify-center text-title font-medium text-sm bg-muted">
          Video (16:9)
        </div>
      </AspectRatio>
    </div>
  );
}
