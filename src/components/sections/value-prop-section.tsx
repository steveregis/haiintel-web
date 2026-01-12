import { Doodle } from "@/components/doodle";
import { ScrollReveal } from "../scroll-reveal";

export function ValuePropSection() {
  return (
    <section className="relative text-foreground py-24 sm:py-32">
       <Doodle
        name="plus"
        className="absolute -bottom-12 -left-12 w-48 h-48 text-black/40 opacity-50 animate-float-1 hidden lg:block"
      />
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal blur>
            <div className="relative">
              <p className="relative z-10 font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight text-balance">
                Go from complex data to confident decisions, faster than ever before.
              </p>
            </div>
          </ScrollReveal>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed font-body">
            <ScrollReveal delay={120}>
                <p>
                  In a world of information overload, Haiintel is your signal in the noise. We transform vast, unstructured data into a coherent strategic narrative, so you can stop guessing and start knowing.
                </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p>
                Our platform isn&apos;t another dashboard. It&apos;s a cognitive partner that learns your context, challenges your assumptions, and illuminates the path forward.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
