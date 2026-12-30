import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store/store";

import type { User } from "../api/authApi";
import { authApi } from "../api/authApi";

interface AuthState {
    user: User | null;
}

const initialState: AuthState = { user: null };

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<User | null>) => {
            state.user = action.payload;
        },
        clearUser: (state) => {
            state.user = null;
        },
    },
    extraReducers: (builder) => {
        builder.addMatcher(
            authApi.endpoints.profile.matchFulfilled,
            (state, action) => {
                state.user = action.payload;
            },
        );
        builder.addMatcher(
            authApi.endpoints.profile.matchRejected,
            (state) => {
                state.user = null;
            },
        );
    },
});

export const { setUser, clearUser } = authSlice.actions;

export const selectUser = (state: RootState) => state.auth.user;

export const selectIsAdmin = (state: RootState): boolean =>
    state.auth.user?.userRoles?.some(
        (role) => role.name.toLowerCase() === "admin",
    ) ?? false;

