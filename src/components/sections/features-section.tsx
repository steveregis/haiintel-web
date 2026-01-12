import { Doodle } from "@/components/doodle";
import { ScrollReveal } from "../scroll-reveal";
import Image from "next/image";

const features = [
  {
    icon: <Image src="/doodle-1.svg" alt="Doodle 1" width={64} height={96} />,
    name: "Deep Analysis",
    description:
      "Our AI goes beyond surface-level data, uncovering hidden patterns and causal relationships to provide a multi-dimensional understanding of any topic.",
  },
  {
    icon: <Image src="/doodle-2.svg" alt="Doodle 2" width={64} height={96} />,
    name: "Predictive Insights",
    description:
      "Anticipate market shifts, competitive moves, and emerging trends with forward-looking intelligence that turns uncertainty into a strategic advantage.",
  },
  {
    icon: <Image src="/doodle-3.svg" alt="Doodle 3" width={64} height={96} />,
    name: "Strategic Recommendations",
    description:
      "Receive clear, actionable, and context-aware recommendations to guide your most critical decisions, tailored to your specific objectives.",
  },
];

export function FeaturesSection() {
  return (
    <section className="relative bg-background py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal blur>
            <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-tight">
              Intelligence, Reimagined
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="mt-4 text-lg text-muted-foreground font-body">
              We don't just give you data. We deliver strategic clarity.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-20 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.name} delay={200 + index * 100}>
                <div className="flex flex-col items-center text-center gap-4 p-8 rounded-lg transition-all hover:bg-black/5">
                  {feature.icon}
                  <h3 className="text-xl font-semibold font-headline">{feature.name}</h3>
                  <p className="text-muted-foreground font-body">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
      <Doodle
        name="zig-zag"
        className="absolute bottom-0 left-0 w-full h-16 text-foreground"
      />
    </section>
  );
}
