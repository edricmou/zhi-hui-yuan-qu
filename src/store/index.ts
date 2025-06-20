import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./reducer/authSlice";

const store = configureStore({
    reducer: {
        authSlice: authSlice.reducer
    }
})

export default store;