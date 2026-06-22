import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { Student } from "../types";
import { initialStudents } from "../data/mockData";

function loadStudents(): Student[] {
  const saved = localStorage.getItem("smd_students");
  if (!saved) return initialStudents;
  try {
    return JSON.parse(saved);
  } catch {
    return initialStudents;
  }
}

const studentSlice = createSlice({
  name: "students",
  initialState: loadStudents(),
  reducers: {
    addStudent(state, action: PayloadAction<Student>) {
      state.push(action.payload);
    },
    updateStudent(state, action: PayloadAction<Student>) {
      const idx = state.findIndex((s) => s.id === action.payload.id);
      if (idx >= 0) {
        state[idx] = action.payload;
      }
    },
    // returns new array without the deleted item
    deleteStudent(state, action: PayloadAction<string>) {
      return state.filter((s) => s.id !== action.payload);
    },
  },
});

export const { addStudent, updateStudent, deleteStudent } =
  studentSlice.actions;
export default studentSlice.reducer;
