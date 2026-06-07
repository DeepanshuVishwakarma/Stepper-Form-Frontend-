import { createSlice } from "@reduxjs/toolkit";

const formSlice = createSlice({
  name: "form",
  initialState: {
    activeStepIndex: 0,
    hasUnsavedChanges: false,
    pendingNavigation: null,
  },
  reducers: {
    setActiveStepIndex(state, action) {
      state.activeStepIndex = action.payload;
    },
    setHasUnsavedChanges(state, action) {
      state.hasUnsavedChanges = action.payload;
    },
    setPendingNavigation(state, action) {
      state.pendingNavigation = action.payload;
    },
    clearPendingNavigation(state) {
      state.pendingNavigation = null;
    },
    resetFormState(state) {
      state.activeStepIndex = 0;
      state.hasUnsavedChanges = false;
      state.pendingNavigation = null;
    },
  },
});

export const {
  setActiveStepIndex,
  setHasUnsavedChanges,
  setPendingNavigation,
  clearPendingNavigation,
  resetFormState,
} = formSlice.actions;
export default formSlice.reducer;
