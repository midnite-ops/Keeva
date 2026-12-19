import type React from "react";

export function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-400 uppercase" style={{ letterSpacing: "0.07em" }}>{label}</label>
      {children}
    </div>
  );
}

export const inputCls = "w-full px-4 py-3 rounded-xl text-sm text-gray-900 outline-none transition-all bg-[#f9f8f6] border-[1.5px] border-[#eeeae4]";

export function focusStyle(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
  e.target.style.borderColor = "#111";
  e.target.style.background = "#fff";
}

export function blurStyle(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
  e.target.style.borderColor = "#eeeae4";
  e.target.style.background = "#f9f8f6";
}
