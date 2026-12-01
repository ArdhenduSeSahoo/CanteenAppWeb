export interface DatesOfWeekReqResModel {
  data?: DatesOfWeek | null;
  isLoading?: boolean;
  errors?: string | null;
  foodTypeId?: number | null;
  firstDayOfWeeks?: DaysOfWeekItem | null;
  selectedDate?: string | null;
  selectedDate_API_Format?: string | null;
}

export interface DatesOfWeek {
  daysOfWeek: DaysOfWeekItem[];
}

export interface DaysOfWeekItem {
  daysOfWeek: number;
  dateShort: string;
  dateFull: string;
  dateOnly: string;
  hourOnly: string;
  dateTime: string;
  daysOfWeekName: string;
  monthName: string;
  isSelected: boolean;
  isActiveDay: boolean;
}
