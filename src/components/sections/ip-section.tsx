
import { Doodle } from "@/components/doodle";
import { LetterReveal } from "@/components/letter-reveal";

export function IpSection() {
  return (
    <section className="bg-white text-black py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <Doodle name="ip" className="w-full max-w-md" />
          </div>
          <div>
            <h2 className="font-headline text-4xl sm:text-5xl font-semibold tracking-tighter">
              <span className="font-light">The</span> Only{" "}
              <span className="font-light">Question That</span> Matters:{" "}
              <span className="font-light">Who Owns the</span> IP?
            </h2>
            <div className="mt-8 space-y-6 text-lg text-muted-foreground font-body">
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-1">→</span>
                <p>
                  AI will generate intelligence whether you plan for it or not.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-1">→</span>
                <p>
                  The strategic question is where that intelligence accumulates.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-1">→</span>
                <p>
                  If you don&apos;t decide explicitly, the default answer is: not
                  you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

