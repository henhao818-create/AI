"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface BackgroundGradientProps {
  className?: string;
  children: React.ReactNode;
  animate?: boolean;
  containerClassName?: string;
}

export const BackgroundGradient = ({
  className,
  children,
  animate = true,
  containerClassName,
}: BackgroundGradientProps) => {
  return (
    <div className={cn("relative p-[2px] group", containerClassName)}>
      <div
        className={cn(
          "absolute inset-0 rounded-[22px] z-[1] opacity-60 group-hover:opacity-100 blur-xl transition duration-500",
          animate && "animate-gradient"
        )}
        style={{
          background:
            "linear-gradient(var(--gradient-angle, 0deg), #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
          backgroundSize: "400% 400%",
        }}
      />
      <div
        className={cn(
          "absolute inset-0 rounded-[22px] z-[1] opacity-60 group-hover:opacity-100 transition duration-500",
          animate && "animate-gradient"
        )}
        style={{
          background:
            "linear-gradient(var(--gradient-angle, 0deg), #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
          backgroundSize: "400% 400%",
        }}
      />
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
};
