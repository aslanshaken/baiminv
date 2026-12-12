"use client";

import { useId } from "react";

export function Towers({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const gold = `towerGold-${id}`;
  const soft = `towerGoldSoft-${id}`;
  const ghost = `towerGhost-${id}`;
  const glow = `towerGlow-${id}`;

  return (
    <svg
      viewBox="0 0 420 460"
      className={className}
      role="img"
      aria-label="Stylized commercial skyline"
    >
      <defs>
        <linearGradient id={gold} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#f3dc98" />
          <stop offset="42%" stopColor="#d0ae63" />
          <stop offset="100%" stopColor="#8a682c" />
        </linearGradient>
        <linearGradient id={soft} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8c878" />
          <stop offset="100%" stopColor="#a17d3a" />
        </linearGradient>
        <linearGradient id={ghost} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2a2a2e" />
          <stop offset="100%" stopColor="#151518" />
        </linearGradient>
        <radialGradient id={glow} cx="50%" cy="78%" r="55%">
          <stop offset="0%" stopColor="rgba(201,164,92,0.28)" />
          <stop offset="70%" stopColor="rgba(201,164,92,0.05)" />
          <stop offset="100%" stopColor="rgba(201,164,92,0)" />
        </radialGradient>
      </defs>

      <ellipse cx="210" cy="410" rx="170" ry="36" fill={`url(#${glow})`} />

      <path fill={`url(#${ghost})`} d="M28 410V168l34-28h18v270H28Z" opacity="0.9" />
      <path fill={`url(#${ghost})`} d="M78 410V210l22-18h16v218H78Z" opacity="0.75" />
      <path fill={`url(#${ghost})`} d="M338 410V190l28-24h26v244h-54Z" opacity="0.85" />
      <path fill={`url(#${ghost})`} d="M372 410V240l18-14h20v184h-38Z" opacity="0.7" />

      <path fill={`url(#${soft})`} d="M118 410V158l46-42h42v294H118Z" />
      <path fill="#0a0a0b" d="M138 390V180h62v210H138Z" />

      <path fill={`url(#${gold})`} d="M188 410V96l42-58 42 58v314H188Z" />
      <path fill="#0a0a0b" opacity="0.18" d="M230 410V52l42 44v314H230Z" />

      <path fill={`url(#${soft})`} d="M258 410V178l38-34h40v266H258Z" />
      <path fill="#0a0a0b" d="M276 392V202h42v190h-42Z" />

      <path
        fill={`url(#${gold})`}
        d="M160 410V236l18-16h18v190h-36Z"
        opacity="0.92"
      />
    </svg>
  );
}
