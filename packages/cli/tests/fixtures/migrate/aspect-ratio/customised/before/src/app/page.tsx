import { AspectRatio } from "@/components/tailgrids/core/aspect-ratio";
import { AspectRatio as UIAspectRatio } from "@/components/ui/aspect-ratio";

export function Page({ props, ratio }) {
  return (
    <div>
      <AspectRatio ratio="video">Video</AspectRatio>
      <AspectRatio ratio="square">Square</AspectRatio>
      <AspectRatio ratio="4/3">Four by three</AspectRatio>
      <AspectRatio customRatio={1.5}>Custom</AspectRatio>
      <AspectRatio ratio="video" customRatio={2}>
        Both
      </AspectRatio>
      <AspectRatio>Default</AspectRatio>
      <UIAspectRatio ratio="video">Other library</UIAspectRatio>
      <AspectRatio ratio={ratio}>Dynamic</AspectRatio>
      <AspectRatio {...props}>Spread</AspectRatio>
    </div>
  );
}
