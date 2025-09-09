import * as React from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  size?: string;
  className?: string;
  children?: React.ReactNode;   // ✅ add this line
}

export function Heading({ size = "base", className, children }: HeadingProps) {
  const sizeClasses: Record<string, string> = {
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
  };

  return (
    <h2 className={cn(sizeClasses[size] ?? sizeClasses.base, "font-bold", className)}>
      {children}
    </h2>
  );
}
