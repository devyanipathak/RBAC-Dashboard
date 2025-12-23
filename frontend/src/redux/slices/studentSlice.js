import { createSlice } from "@reduxjs/toolkit";

const studentSlice = createSlice({
  name: "student",
  initialState: {
    students: [],
    profile: null,
    totalPages: 1,
    currentPage: 1,
  },

  reducers: {
    setStudents: (state, action) => {
      state.students = action.payload.students || [];
      state.totalPages = action.payload.totalPages || 1;
      state.currentPage = action.payload.currentPage || 1;
    },

    addStudent: (state, action) => {
      state.students.push(action.payload);
    },
    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (s) => s._id === action.payload._id
      );
      state.students[index] = action.payload;
    },
    deleteStudent: (state, action) => {
      state.students = state.students.filter((s) => s._id !== action.payload);
    },
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
  },
});

export const {
  setStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  setProfile,
} = studentSlice.actions;

export default studentSlice.reducer;
