import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface UserType {
    organization: string;
    name: string;
    email: string;
    role: string;
}

interface AuthState {
    user: UserType | null;
    isAuthenticated: boolean;
}

const initialState: AuthState = { user: null, isAuthenticated: false };

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action: PayloadAction<UserType>) => {
            state.user = action.payload;
            state.isAuthenticated = true;
        },

        setAuthData: (state, action: PayloadAction<UserType>) => {
            state.user = action.payload;
            state.isAuthenticated = true;
        },

        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
        },
    }
});

export const { logout, setAuthData, login } = authSlice.actions;
export default authSlice.reducer;
