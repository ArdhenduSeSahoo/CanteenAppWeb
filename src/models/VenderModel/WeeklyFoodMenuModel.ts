export interface WeeklyFoodItem {
  foodName: string;
  price: number;
  employeePrice?: number;
  subsidyPrice?: number;
  isVegFood?: boolean;
}

export interface WeeklyMealSection {
  mealType: string; // "Breakfast" | "Lunch" | "Snacks" | "Dinner"
  foods: WeeklyFoodItem[];
}

export interface WeeklyDayMenu {
  dayName: string; // "Monday", "Tuesday", …
  mealSections: WeeklyMealSection[];
}

export interface WeeklyFoodListsItem {
  weekNo: number;
  weekName: string;
  dayMenus: WeeklyDayMenu[];
}

// export interface WeeklyFoodListsItemDialogModel {
//   weeklyFoodLists: WeeklyFoodListsItem[];
//   userId: number;
//   userName: string;
//   userEmpId: string;
//   userEmail: string;
//   cartItemCount: number;
// }
