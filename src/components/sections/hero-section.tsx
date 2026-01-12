'use client';
import { Button } from "@/components/ui/button";
import { LetterReveal } from "../letter-reveal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";
import { Doodle } from "@/components/doodle";

export function HeroSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="relative bg-background text-foreground pt-40 pb-24 sm:pt-48 sm:pb-32 lg:pt-56 lg:pb-40">
      <Doodle
        name="wiggle"
        className="absolute top-1/4 -left-8 w-32 h-32 text-black/60 opacity-70 animate-wiggle hidden lg:block"
      />
      <Doodle
        name="rainbow"
        className="absolute top-1/3 -right-8 w-32 h-32 text-black/60 opacity-70 animate-wiggle hidden lg:block"
      />
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Carousel
            setApi={setApi}
            opts={{
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 5000,
                stopOnInteraction: false,
              }),
            ]}
          >
            <CarouselContent>
              <CarouselItem>
                <LetterReveal
                  as="h1"
                  className="font-headline text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tighter text-balance"
                >
                  Unlock Human Intelligence
                </LetterReveal>
                <LetterReveal
                  as="p"
                  delay={500}
                  className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed font-body"
                >
                  The future of strategic intelligence, today.
                </LetterReveal>
              </CarouselItem>
              <CarouselItem>
                <LetterReveal
                  as="h1"
                  className="font-headline text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tighter text-balance"
                >
                  Next-Gen AI for Strategic Insights
                </LetterReveal>
                <LetterReveal
                  as="p"
                  delay={500}
                  className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed font-body"
                >
                  Unlock unparalleled clarity and foresight.
                </LetterReveal>
              </CarouselItem>
              <CarouselItem>
                <LetterReveal
                  as="h1"
                  className="font-headline text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tighter text-balance"
                >
                  Empowering Decisions with AI
                </LetterReveal>
                <LetterReveal
                  as="p"
                  delay={500}
                  className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed font-body"
                >
                  Drive your business forward with actionable intelligence.
                </LetterReveal>
              </CarouselItem>
            </CarouselContent>
          </Carousel>
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                onClick={() => api?.scrollTo(i)}
                className={`w-2 h-2 rounded-full transition-colors ${current === i ? 'bg-black' : 'bg-gray-300'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button>Request a Demo</Button>
            <Button variant="ghost">Learn More</Button>
          </div>
        </div>
      </div>
       <Doodle
        name="dots"
        className="absolute bottom-12 -right-12 w-48 h-48 text-black/40 opacity-50 animate-float-2 hidden lg:block"
      />
    </section>
  );
}
