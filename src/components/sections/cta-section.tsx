import { Button } from "@/components/ui/button";
import { ScrollReveal } from "../scroll-reveal";

export function CtaSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <ScrollReveal blur>
            <h2 className="font-headline text-4xl sm:text-5xl font-semibold tracking-tighter text-balance">
              Ready to lead with intelligence?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed font-body">
              See how Haiintel can transform your organization's decision-making capabilities. Schedule a personalized demo with one of our strategists today.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="mt-10">
              <Button size="lg">
                Request a Demo
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
