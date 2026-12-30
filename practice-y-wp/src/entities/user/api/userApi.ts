import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQueryWithReauth } from "@/shared/api/baseQuery";
import type { User, UserProfile } from "@/features/auth/api/authApi";

interface ProfileSocialNetwork {
    code: string;
    title: string;
}

export interface UpdateUserRequest {
    email: string;
    username: string;
    country?: string;
    city?: string;
    birthday?: string;
    address?: string;
    avatarUrl?: string;
    avatarImage?: string;
}

export interface UpdateProfileRequest {
    userId: string;
    markingWeight: number;
    description?: string | null;
    socialNetwork?: ProfileSocialNetwork[];
    image_src?: string | null;
    profileSkills: string[];
    specializationId?: number;
}

export const userApi = createApi({
    reducerPath: "userApi",
    baseQuery: baseQueryWithReauth,
    tagTypes: ["User"],
    endpoints: (builder) => ({
        getMe: builder.query<User, { id: string }>({
            query: ({ id }) => ({ url: `/users/${id}`, method: "GET" }),
            providesTags: (_result, _error, arg) => [
                { type: "User", id: arg.id },
            ],
        }),

        updateUser: builder.mutation<
            unknown,
            { id: string; body: UpdateUserRequest }
        >({
            query: ({ id, body }) => ({
                url: `/users/${id}`,
                method: "PATCH",
                body,
            }),
            invalidatesTags: (_result, _error, arg) => [
                { type: "User", id: arg.id },
            ],
        }),

        updateProfile: builder.mutation<
            unknown,
            { id: string; body: UpdateProfileRequest }
        >({
            query: ({ id, body }) => ({
                url: `/profiles/${id}`,
                method: "PUT",
                body,
            }),
        }),
    }),
});

export const { useGetMeQuery, useUpdateUserMutation, useUpdateProfileMutation } = userApi;
