import { DetailedHTMLProps, HTMLAttributes } from "react";

const doodles = {
  ip: (props: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => (
    <div {...props}>
      <svg
        viewBox="0 0 500 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <path
          d="M250 100 C150 100, 150 200, 250 200 S350 100, 250 100 Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M250 200 C250 300, 350 300, 350 200"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M150 200 C150 300, 50 300, 50 200"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <rect x="200" y="250" width="100" height="100" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="250" cy="300" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M250 310 V 320" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    </div>
  ),
  arrow: (props: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => (
    <div {...props}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <path d="M20 50 H80 M70 40 L80 50 L70 60" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    </div>
  ),
  lines: (props: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => (
    <div {...props}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <path d="M10 20 H90 M10 40 H90 M10 60 H90 M10 80 H90" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    </div>
  ),
  swirl: (props: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => (
    <div {...props}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <path d="M50 50 C 70 20, 30 20, 50 50 S 80 70, 50 50" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    </div>
  ),
  wiggle: (props: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => (
    <div {...props}>
      <svg viewBox="0 0 89 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <path d="M1 18.2722L12.045 2.5L23.0905 18.2722L34.136 2.5L45.1815 18.2722L56.227 2.5L67.2725 18.2722L78.318 2.5L89 18.2722" stroke="currentColor" strokeWidth="2"/>
        <path d="M1 34.5L12.045 18.7278L23.0905 34.5L34.136 18.7278L45.1815 34.5L56.227 18.7278L67.2725 34.5L78.318 18.7278L89 34.5" stroke="currentColor" strokeWidth="2"/>
      </svg>
    </div>
  ),
  rainbow: (props: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => (
    <div {...props}>
      <svg viewBox="0 0 122 62" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <path d="M1 61C1 27.8421 27.8421 1 61 1C94.1579 1 121 27.8421 121 61" stroke="currentColor" strokeWidth="2"/>
        <path d="M15 61C15 35.0503 35.0503 15 61 15C86.9497 15 107 35.0503 107 61" stroke="currentColor" strokeWidth="2"/>
        <path d="M29 61C29 42.2279 43.2279 28 61 28C78.7721 28 93 42.2279 93 61" stroke="currentColor" strokeWidth="2"/>
        <path d="M43 61C43 49.4005 51.4005 41 61 41C70.5995 41 79 49.4005 79 61" stroke="currentColor" strokeWidth="2"/>
        <path d="M54 61C54 55.4772 57.4772 51 61 51C64.5228 51 68 55.4772 68 61" stroke="currentColor" strokeWidth="2"/>
      </svg>
    </div>
  ),
  dots: (props: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => (
    <div {...props}>
        <svg
            viewBox="0 0 100 100"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
        >
            <ellipse cx="33" cy="22" rx="11" ry="9" transform="rotate(-15 33 22)" />
            <ellipse cx="73" cy="27" rx="8" ry="9" transform="rotate(20 73 27)" />
            <ellipse cx="38" cy="55" rx="10" ry="12" transform="rotate(10 38 55)" />
            <ellipse cx="78" cy="60" rx="12" ry="10" transform="rotate(-5 78 60)" />
            <ellipse cx="25" cy="85" rx="12" ry="10" transform="rotate(25 25 85)" />
            <ellipse cx="70" cy="90" rx="14" ry="12" transform="rotate(-10 70 90)" />
        </svg>
    </div>
  ),
};

type DoodleProps = {
  name: keyof typeof doodles;
} & DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export function Doodle({ name, ...props }: DoodleProps) {
  const DoodleComponent = doodles[name];
  if (!DoodleComponent) {
    return null;
  }
  return <DoodleComponent {...props} />;
}
