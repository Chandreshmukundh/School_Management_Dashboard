import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "./studentSlice";
import teachersReducer from "./teacherSlice";

export const store = configureStore({
  reducer: {
    students: studentsReducer,
    teachers: teachersReducer,
  },
});

// persist to localStorage whenever state changes
store.subscribe(() => {
  const { students, teachers } = store.getState();
  try {
    localStorage.setItem("smd_students", JSON.stringify(students));
    localStorage.setItem("smd_teachers", JSON.stringify(teachers));
  } catch (e) {
    console.warn("localStorage write failed", e);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
