import type { SVGProps } from "react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 167 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Hai-Intel</title>
      <text
        x="0"
        y="27"
        fontFamily="Poppins, sans-serif"
        fontSize="24"
        fontWeight="600"
        fill="currentColor"
      >
        Hai-Intel
      </text>
    </svg>
);


export const LightbulbIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5C17.7 10.2 18 9 18 7c0-2.2-1.8-4-4-4S10 4.8 10 7c0 2 .3 3.2 1.5 4.5.8.8 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
);

export const BrainCircuitIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 5a3 3 0 1 0-5.99 1.14" />
    <path d="M12 12a3 3 0 1 0 5.99-1.14" />
    <path d="M12 19a3 3 0 1 0-5.99-1.14" />
    <path d="M12 5a3 3 0 1 1 5.99 1.14" />
    <path d="M12 12a3 3 0 1 1-5.99 1.14" />
    <path d="M12 19a3 3 0 1 1 5.99 1.14" />
    <path d="M16 12a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z" />
    <path d="M16 5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z" />
    <path d="M8 12a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z" />
    <path d="M8 19a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z" />
    <path d="M16 19a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z" />
    <path d="M8 5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z" />
    <path d="M12 2v1" />
    <path d="M12 11v1" />
    <path d="M12 18v1" />
    <path d="m14.5 6.5 1-1" />
    <path d="m9.5 6.5-1-1" />
    <path d="m14.5 13.5 1-1" />
    <path d="m9.5 13.5-1-1" />
    <path d="m14.5 20.5 1-1" />
    <path d="m9.5 20.5-1-1" />
  </svg>
);

export const TargetIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
);

export const DoodleArrow = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M62.5 112.5C89.0259 112.5 112.5 89.0259 112.5 62.5C112.5 35.9741 89.0259 12.5 62.5 12.5C35.9741 12.5 12.5 35.9741 12.5 62.5C12.5 89.0259 35.9741 112.5 62.5 112.5Z" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/>
    <path d="M82.4375 62.5H42.5625" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M62.5 42.5625L42.5625 62.5L62.5 82.4375" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const DoodleLines = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M25 50C37.5 33.3333 58.5 25 75 25" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round"/>
    <path d="M25 62.5C39.1667 52.5 58.3 45.8333 75 41.6667" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round"/>
    <path d="M25 75C45.8333 75 62.5 75 75 75" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round"/>
    <path d="M25 87.5C41.6667 91.6667 58.3333 95.8333 75 100" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round"/>
  </svg>
);

export const DoodleSwirl = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M62.5 12.5C89.0259 12.5 112.5 35.9741 112.5 62.5C112.5 89.0259 89.0259 112.5 62.5 112.5" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/>
    <path d="M62.5 12.5C35.9741 12.5 12.5 35.9741 12.5 62.5C12.5 78.4837 21.0163 92.5677 34.375 100" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10"/>
  </svg>
);
