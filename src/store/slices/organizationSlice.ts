import type { IOrganizationData } from "@/service/organizationService";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface UserType {
    organization: string;
    name: string;
    email: string;
    role: string;
}

interface AuthState {
    organizations: Array<IOrganizationData>;
    loading: boolean;
}

const initialState: AuthState = { organizations: [], loading: false };

const orgSlice = createSlice({
    name: "organizations",
    initialState,
    reducers: {
        setFetchingOrgList: (state) => {
            state.loading = true;
        },

        setOrganizationsList: (state, action: PayloadAction<IOrganizationData[]>) => {
            state.organizations = action.payload;
            state.loading = false;
        },

        resetOrganizationsList: (state) => {
            state.organizations = [];
            state.loading = false;
        }
    }
});

export const { setOrganizationsList, resetOrganizationsList, setFetchingOrgList } = orgSlice.actions;
export default orgSlice.reducer;
