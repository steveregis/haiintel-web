"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/80 backdrop-blur-sm border-b border-black/10" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/" aria-label="Back to homepage">
            <Logo className="h-8 w-auto text-black" />
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-black">
              HaiProducts
            </Link>
            <Link href="/pods" className="text-sm font-medium text-gray-600 hover:text-black">
              HaiPODs
            </Link>
            <Link href="/leadership" className="text-sm font-medium text-gray-600 hover:text-black">
              Leadership
            </Link>
            <Link href="/tech-stack" className="text-sm font-medium text-gray-600 hover:text-black">
              Tech Stack
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button>Get Started</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
