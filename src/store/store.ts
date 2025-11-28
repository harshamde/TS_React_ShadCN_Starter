import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/store/slices/authSlice";
import organizationReducer from "@/store/slices/organizationSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        organization: organizationReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
