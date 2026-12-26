"use client";

import React from "react";

export function BrandLogo({ size = 32 }: { size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-xl brand-gradient text-white shadow-sm"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg width={Math.round(size * 0.58)} height={Math.round(size * 0.58)} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3L2 8.5L12 14L22 8.5L12 3Z"
          fill="currentColor"
        />
        <path
          d="M6 11.2V16.5C6 18.4 8.7 20 12 20C15.3 20 18 18.4 18 16.5V11.2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
