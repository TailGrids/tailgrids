import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/tailgrids/carousel";

export default function CarouselPreview() {
  return (
    <div className="w-full max-w-4xl mx-auto py-10">
      <Carousel className="w-full">
        <CarouselContent>
          {[1, 2, 3, 4, 5].map(el => (
            <CarouselItem key={el}>
              <div className="border border-fd-border bg-background flex items-center justify-center relative aspect-2/1 overflow-hidden rounded-xl">
                <p className="text-4xl text-title font-semibold">{el}</p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious
          variant="default"
          appearance="outline"
          className="left-4"
        />
        <CarouselNext
          variant="default"
          appearance="outline"
          className="right-4"
        />
      </Carousel>
    </div>
  );
}
