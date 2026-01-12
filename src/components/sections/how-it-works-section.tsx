import { ScrollReveal } from "../scroll-reveal";

const steps = [
  {
    step: "01",
    name: "Connect & Ingest",
    description: "Securely connect your internal data sources and define your external information landscape. Our system begins to ingest and structure the chaos.",
  },
  {
    step: "02",
    name: "Analyze & Synthesize",
    description: "Haiintel's cognitive engine analyzes the data, identifying patterns, anomalies, and connections that humans would miss. It synthesizes this into core insights.",
  },
  {
    step: "03",
    name: "Decide & Act",
    description: "Receive your intelligence briefing through a clean, intuitive interface. Each insight is actionable, contextualized, and ready for strategic implementation.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal blur>
            <h2 className="text-3xl sm:text-4xl font-headline font-semibold tracking-tight">
              Your Path to Clarity
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="mt-4 text-lg text-muted-foreground font-body">
              A simple, powerful process to transform data into intelligence.
            </p>
          </ScrollReveal>
        </div>
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="space-y-16">
            {steps.map((step, index) => (
              <ScrollReveal key={step.step} delay={200 + index * 120}>
                <div className="grid md:grid-cols-3 gap-8 items-start">
                  <div className="flex items-baseline gap-4">
                    <div className="font-headline font-black text-5xl text-black/10">
                      {step.step}
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <h3 className="text-2xl font-semibold font-headline">{step.name}</h3>
                    <p className="mt-2 text-muted-foreground font-body">{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
