import React, { useState } from "react";
import { cn } from "../../lib/utils";

export function Tabs({
  defaultValue,
  children,
  className,
}: {
  defaultValue: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [value, setValue] = useState(defaultValue);

  return (
    <div className={className} data-tabs-value={value}>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        return React.cloneElement(child as any, { value, setValue });
      })}
    </div>
  );
}

export function TabsList({
  children,
  className,
  value,
  setValue,
}: any) {
  return (
    <div
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
        className
      )}
    >
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        return React.cloneElement(child as any, { value, setValue });
      })}
    </div>
  );
}

export function TabsTrigger({
  children,
  className,
  tabValue,
  value,
  setValue,
}: any) {
  const active = value === tabValue;

  return (
    <button
      onClick={() => setValue(tabValue)}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        active
          ? "bg-background text-foreground shadow-sm"
          : "text-muted-foreground",
        className
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({
  children,
  className,
  tabValue,
  value,
}: any) {
  if (value !== tabValue) return null;

  return (
    <div className={cn("mt-2", className)}>
      {children}
    </div>
  );
}
