import { useContext } from "react";
import { DateContext } from "./DateContext";

export function useDate() {
  const ctx = useContext(DateContext);
  if (!ctx) throw new Error("useDate must be used within DateProvider");
  return ctx;
}

export function isSameDay(a_s: string, b: Date) {
  const a = new Date(a_s);
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
