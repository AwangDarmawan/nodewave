"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface PhoneInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  countryCode: string;
  onCountryCodeChange: (code: string) => void;
}

export function PhoneInput({
  countryCode,
  onCountryCodeChange,
  className,
  ...props
}: PhoneInputProps) {
  return (
    <div className={cn("flex w-full items-center gap-2", className)}>
      <Select value={countryCode} onValueChange={onCountryCodeChange}>
        <SelectTrigger className="w-[90px] border-gray-300 focus:ring-blue-600 focus:border-blue-600">
          <SelectValue placeholder="Code" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="+62">+62</SelectItem>
          <SelectItem value="+60">+60</SelectItem>
          <SelectItem value="+65">+65</SelectItem>
          <SelectItem value="+1">+1</SelectItem>
          <SelectItem value="+81">+81</SelectItem>
        </SelectContent>
      </Select>

      <Input
        type="tel"
        placeholder="8123456789"
        className="flex-1 border-gray-300 focus:ring-blue-600 focus:border-blue-600"
        {...props}
      />
    </div>
  );
}
