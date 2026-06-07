import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    userId: null,
    userName: "Guest User",
    isInitialized: false,
  },
  reducers: {
    setUser(state, action) {
      state.userId = action.payload.userId;
      state.userName = action.payload.userName;
      state.isInitialized = true;
    },
    setUserName(state, action) {
      state.userName = action.payload;
    },
    clearUser(state) {
      state.userId = null;
      state.userName = "Guest User";
      state.isInitialized = false;
    },
  },
});

export const { setUser, setUserName, clearUser } = userSlice.actions;
export default userSlice.reducer;
