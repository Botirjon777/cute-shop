import React, { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export default function Input({
  label,
  error,
  icon,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full px-4 py-3 rounded-2xl border-2 border-pink-200
            focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200
            transition-all duration-300
            ${icon ? "pl-10" : ""}
            ${
              error
                ? "border-red-400 focus:border-red-400 focus:ring-red-200"
                : ""
            }
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
