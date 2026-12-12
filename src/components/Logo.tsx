"use client";

import { useId } from "react";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  const id = useId().replace(/:/g, "");
  const gold = `logoGold-${id}`;

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`.trim()}>
      <svg
        viewBox="0 0 64 52"
        className="h-8 w-auto shrink-0 sm:h-9 md:h-10"
        aria-hidden
      >
        <defs>
          <linearGradient id={gold} x1="12%" y1="0%" x2="70%" y2="100%">
            <stop offset="0%" stopColor="#f2d889" />
            <stop offset="48%" stopColor="#c9a45c" />
            <stop offset="100%" stopColor="#866428" />
          </linearGradient>
        </defs>
        {/* Skyline mark */}
        <path
          fill={`url(#${gold})`}
          d="M6 36h6.5V22.5L16 18h4l3.5 4.5V36H28V20l6-10 6 10v16h4.5V22.5L48 18h4l3.5 4.5V36H58v2.5H6V36Z"
        />
        <path
          fill="none"
          stroke={`url(#${gold})`}
          strokeWidth="1.7"
          strokeLinecap="round"
          d="M3 42.5c9 5 21 5 29 0s20-5 29 0"
        />
      </svg>

      <span
        className="hidden h-9 w-px shrink-0 bg-[linear-gradient(180deg,#f0d78a_0%,#8f6d32_100%)] opacity-70 sm:block"
        aria-hidden
      />

      <span className="flex min-w-0 flex-col justify-center leading-none">
        <span
          className="display text-[1.5rem] font-semibold tracking-[0.06em] text-transparent sm:text-[1.65rem] md:text-[1.8rem]"
          style={{
            backgroundImage:
              "linear-gradient(180deg,#f2d889 0%,#c9a45c 50%,#866428 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          B.I.G
        </span>
        <span className="mt-1.5 hidden text-[0.56rem] font-medium tracking-[0.2em] text-[var(--gold)] sm:block">
          BAIM INVESTMENT GROUP
        </span>
      </span>
    </span>
  );
}
