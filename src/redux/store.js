import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import pageReducer from "./pageSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    pages: pageReducer,
  },
});

export default store;