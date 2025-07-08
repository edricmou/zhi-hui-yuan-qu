import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./reducer/authSlice";

const store = configureStore({
  reducer: {
    authSlice: authSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // 关闭redux序列化检测
      serializableCheck: false,
    }),
});

export default store;
