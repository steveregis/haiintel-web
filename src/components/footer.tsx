import { Logo } from "@/components/icons";

export function Footer() {
  return (
    <footer className="bg-background border-t border-black/10">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <Logo className="h-6 w-auto text-black" />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Haiintel, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
