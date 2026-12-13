import { createSlice } from "@reduxjs/toolkit";

// localStorage থেকে user বের করা
const getSavedUser = () => {
  try {
    const user = localStorage.getItem("user");

    if (!user) {
      return { user: null };
    }

    const parsedUser = JSON.parse(user);

    return {
      user: parsedUser.user || parsedUser,
    };
  } catch {
    return { user: null };
  }
};

// Redux -- initial state
const initialState = getSavedUser();

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    // Login হলে user save করবে
    setUser: (state, action) => {
      state.user = action.payload;

      localStorage.setItem("user", JSON.stringify(action.payload));
    },

    // Logout হলে user delete করবে
    logOut: (state) => {
      state.user = null;

      localStorage.removeItem("user");
    },
  },
});

export const { setUser, logOut } = authSlice.actions;

export default authSlice.reducer;
