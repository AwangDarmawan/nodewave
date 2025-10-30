import * as React from "react";
import { cn } from "@/lib/utils";

export function Paragraph({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[14px] font-normal leading-[26px] tracking-[0.1px] text-[#92929D] mb-7",
        className
      )}
    >
      {children}
    </p>
  );
}
