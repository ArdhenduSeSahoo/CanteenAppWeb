import { createSlice } from "@reduxjs/toolkit";
import { type DatesOfWeekReqResModel } from "../../../models/DatesOfWeek";

const initModel: DatesOfWeekReqResModel = {
  data: undefined,
  isLoading: false,
  errors: null,
  foodTypeId: null,
  selectedDate: undefined,
  selectedDate_API_Format: undefined,
  firstDayOfWeeks: undefined,
};

const datesOfWeekSlice = createSlice({
  name: "DatesOfWeek",
  initialState: initModel,
  reducers: {
    getDatesOfWeek: (
      state,
      action: { payload: { userId: number | null; foodTypeId: number | null } }
    ) => {
      state.isLoading = true;
      state.data = undefined;
      state.errors = null;
      state.foodTypeId = action.payload.foodTypeId;
      state.firstDayOfWeeks = undefined;
      state.selectedDate = undefined;
      state.selectedDate_API_Format = "";
    },
    getDatesOfWeekSuccessAction: (
      state,
      action: { payload: DatesOfWeekReqResModel | { data: null; errors: any } }
    ) => {
      if (action.payload.data != null) {
        state.isLoading = false;
        state.data = action.payload.data;
        state.errors = action.payload.errors;
        state.firstDayOfWeeks = state.data?.daysOfWeek.find(
          (d) => d.isActiveDay
        );
        state.selectedDate = state.firstDayOfWeeks?.dateOnly
          ? state.firstDayOfWeeks.dateOnly
          : new Date().toISOString();
        state.selectedDate_API_Format = state.firstDayOfWeeks?.dateFull
          ? state.firstDayOfWeeks.dateFull
          : "";
      }
      //console.log("getDatesOfWeekSuccessAction action triggered");
    },
    set_SelectedDate: (
      state,
      action: {
        payload: { selectedDate: string; selectedDate_API_format: string };
      }
    ) => {
      state.selectedDate = action.payload.selectedDate;
      state.selectedDate_API_Format = action.payload.selectedDate_API_format;
    },
  },
});

export const { getDatesOfWeek, getDatesOfWeekSuccessAction, set_SelectedDate } =
  datesOfWeekSlice.actions;
export default datesOfWeekSlice.reducer;
