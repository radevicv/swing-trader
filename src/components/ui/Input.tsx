"use client";

import React from "react";
import { TYPOGRAPHY } from "@/lib/constants";

interface InputProps {
  label: string;
  type?: "text" | "email" | "password";
  placeholder?: string;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export const Input: React.FC<InputProps> = ({
  label,
  type = "text",
  placeholder,
  className = "",
  value,
  onChange,
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <label 
        className="block font-semibold tracking-wide"
        style={{
          color: TYPOGRAPHY.label.color,
          fontFamily: TYPOGRAPHY.label.fontFamily,
          fontSize: TYPOGRAPHY.label.fontSize,
          fontStyle: TYPOGRAPHY.label.fontStyle,
          fontWeight: TYPOGRAPHY.label.fontWeight,
          lineHeight: TYPOGRAPHY.label.lineHeight,
          textTransform: TYPOGRAPHY.label.textTransform,
          fontVariantNumeric: TYPOGRAPHY.label.fontVariantNumeric,
        }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
        style={{
          width: TYPOGRAPHY.input.width,
          height: TYPOGRAPHY.input.height,
          borderRadius: TYPOGRAPHY.input.borderRadius,
          border: TYPOGRAPHY.input.border,
        }}
      />
    </div>
  );
}; 