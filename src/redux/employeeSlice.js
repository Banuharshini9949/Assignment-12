import { createSlice } from "@reduxjs/toolkit";
import employeeData from "../employees.json";

const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    list: employeeData,
  },
  reducers: {
    addEmployee: (state, action) => {
      state.list.push(action.payload);
    },
    deleteEmployee: (state, action) => {
      state.list = state.list.filter(emp => emp.id !== action.payload);
    },
  },
});

export const { addEmployee, deleteEmployee } = employeeSlice.actions;
export default employeeSlice.reducer;
