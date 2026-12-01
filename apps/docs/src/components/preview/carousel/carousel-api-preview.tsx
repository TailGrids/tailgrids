"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/tailgrids/carousel";
import * as React from "react";

export default function CarouselApiPreview() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="w-full max-w-xl mx-auto py-10 px-12">
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index}>
              <div className="flex aspect-video items-center justify-center rounded-2xl border border-border bg-background shadow-sm">
                <span className="text-4xl font-bold text-primary">
                  {index + 1}
                </span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious variant="default" appearance="outline" />
        <CarouselNext variant="default" appearance="outline" />
      </Carousel>
      <div className="py-2 text-center text-sm text-muted-foreground mt-4 tabular-nums">
        Slide {current} of {count}
      </div>
    </div>
  );
}
