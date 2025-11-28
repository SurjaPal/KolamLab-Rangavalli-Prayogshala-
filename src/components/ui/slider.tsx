import React from "react";
import { cn } from "../../lib/utils";

export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}) {
  return (
    <div className={cn("w-full flex items-center", className)}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="
          w-full h-2 rounded-full appearance-none cursor-pointer
          bg-secondary
        "
        style={{
          background: `linear-gradient(to right, var(--primary) ${
            ((value - min) / (max - min)) * 100
          }%, var(--secondary) 0%)`,
        }}
      />

      {/* Thumb is handled by browser; optionally add custom styling */}
      <style>
        {`
          input[type="range"]::-webkit-slider-thumb {
            appearance: none;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: var(--background);
            border: 2px solid var(--primary);
            cursor: pointer;
          }
          input[type="range"]::-moz-range-thumb {
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: var(--background);
            border: 2px solid var(--primary);
            cursor: pointer;
          }
        `}
      </style>
    </div>
  );
}
