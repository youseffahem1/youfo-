"use client";

import React from "react";

export function AmbientMesh() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden no-print"
      aria-hidden="true"
    >
      <div className="ambient-mesh absolute inset-0" />
      <div className="grid-backdrop absolute inset-0" />
    </div>
  );
}
