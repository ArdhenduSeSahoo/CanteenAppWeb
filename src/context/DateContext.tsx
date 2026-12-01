import { createContext, useState, type ReactNode } from "react";

interface DateContextType {
  selectedDate: Date;
  setSelectedDate: (d: Date) => void;
}

export const DateContext = createContext<DateContextType | undefined>(
  undefined
);

export function DateProvider({ children }: { children: ReactNode }) {
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return today;
  });

  return (
    <DateContext.Provider value={{ selectedDate, setSelectedDate }}>
      {children}
    </DateContext.Provider>
  );
}

// /** Generate an array of the next `count` days starting from today */
// export function getNext14Days(): Date[] {
//   const days: Date[] = [];
//   const today = new Date();
//   today.setHours(0, 0, 0, 0);
//   for (let i = 0; i < 14; i++) {
//     const d = new Date(today);
//     d.setDate(today.getDate() + i);
//     days.push(d);
//   }
//   return days;
// }
