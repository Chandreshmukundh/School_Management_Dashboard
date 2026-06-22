import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { Teacher } from "../types";
import { initialTeachers } from "../data/mockData";

function loadTeachers(): Teacher[] {
  const raw = localStorage.getItem("smd_teachers");
  if (!raw) return initialTeachers;
  try {
    return JSON.parse(raw) as Teacher[];
  } catch {
    return initialTeachers;
  }
}

const teacherSlice = createSlice({
  name: "teachers",
  initialState: loadTeachers(),
  reducers: {
    addTeacher(state, action: PayloadAction<Teacher>) {
      state.push(action.payload);
    },
    updateTeacher(state, action: PayloadAction<Teacher>) {
      const idx = state.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) state[idx] = action.payload;
    },
    deleteTeacher(state, action: PayloadAction<string>) {
      return state.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTeacher, updateTeacher, deleteTeacher } =
  teacherSlice.actions;
export default teacherSlice.reducer;
