import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type TooltipProps = {
  children: ReactNode;
  label: ReactNode;
  position?: "top" | "bottom";
};

export function Tooltip({ children, label, position = "top" }: TooltipProps) {
  return (
    <div className="relative group inline-block">
      {children}
      <span
        className={cn(
          "absolute invisible group-hover:visible whitespace-nowrap px-2 py-1 text-xs rounded bg-black text-white shadow",
          position === "top" && "bottom-full mb-2 left-1/2 -translate-x-1/2",
          position === "bottom" && "top-full mt-2 left-1/2 -translate-x-1/2"
        )}
      >
        {label}
      </span>
    </div>
  );
}
