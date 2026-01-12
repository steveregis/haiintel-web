"use client";

import { cn } from "@/lib/utils";
import React, { type ReactNode, useEffect, useRef, useState } from "react";

type LetterRevealProps = {
  children: string;
  className?: string;
  delay?: number;
  letterDelay?: number;
  as?: React.ElementType;
};

export function LetterReveal({
  children,
  className,
  delay = 0,
  letterDelay = 30,
  as: Tag = "div",
}: LetterRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { root: null, rootMargin: "0px", threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const letters = children.split('');

  return (
    <Tag
      ref={ref}
      className={cn(className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {letters.map((letter, i) => (
        <span
          key={i}
          className={cn(
            "transition-all duration-500 ease-out",
            isVisible ? "opacity-100 blur-0" : "opacity-0 blur-sm"
          )}
          style={{
            display: 'inline-block',
            transitionDelay: `${delay + i * letterDelay}ms`,
          }}
        >
          {letter === ' ' ? ' ' : letter}
        </span>
      ))}
    </Tag>
  );
}
