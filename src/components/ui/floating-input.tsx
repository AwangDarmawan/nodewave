import * as React from "react";
import { cn } from "@/lib/utils";

interface FloatingInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const FloatingInput = React.forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ className, label, type, id, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <input
          id={id}
          ref={ref}
          type={type}
          placeholder=" "
          className={cn(
            "peer w-full rounded-md border border-[#B0E3FF] bg-transparent px-3 pt-5 pb-2 text-[15px] text-gray-900 placeholder-transparent outline-none focus:border-[#007BFF] focus:ring-0",
            className
          )}
          {...props}
        />
        <label
          htmlFor={id}
          className="absolute left-3 top-2.5 text-[13px] text-[#7FB7D8] transition-all duration-150 ease-in-out
            peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-[15px] peer-placeholder-shown:text-[#B0E3FF]
            peer-focus:top-2.5 peer-focus:text-[13px] peer-focus:text-[#007BFF]"
        >
          {label}
        </label>
      </div>
    );
  }
);

FloatingInput.displayName = "FloatingInput";
