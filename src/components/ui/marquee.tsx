"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Marquee({ 
  children, 
  speed = "60s", 
  className 
}: { 
  children: ReactNode; 
  speed?: string; 
  className?: string; 
}) {
  const [paused, setPaused] = useState(false);

  const togglePause = () => setPaused((p) => !p);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      togglePause();
    }
  };

  return (
    <div
      role="region"
      aria-label="Scrolling content. Double click or press enter to pause."
      tabIndex={0}
      onDoubleClick={togglePause}
      onKeyDown={handleKeyDown}
      className={cn(
        "flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] focus-visible:outline-none cursor-pointer select-none",
        className
      )}
    >
      <div
        className="flex w-max animate-marquee"
        data-paused={paused}
        style={{ "--marquee-duration": speed } as React.CSSProperties}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}