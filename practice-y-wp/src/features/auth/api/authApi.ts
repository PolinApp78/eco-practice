import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "@/shared/api/baseQuery";
export interface Permission {
    id: number;
    name: string;
}

export interface UserRole {
    id: number;
    name: string;
    permissions: Permission[];
}

export interface SpecialtyRef {
    id: number;
    title: string;
}

export interface ProfileSkill {
    id: number;
    title: string;
}

export interface LearningContext {
    mentor: string;
    program: string;
    historical: boolean;
}

export interface UserProfile {
    userId: string;
    id: string;
    profileType: number;
    specializationId: number;
    markingWeight: number;
    description: string;
    image_src: string | null;
    isActive: boolean;
    learningAvailable: boolean;
    createdAt: string;
    ratingPoints: number;
    profileSkills: ProfileSkill[];
    learningContext: LearningContext | null;
    specialty: SpecialtyRef | null;
    canActivateMentorLinked: boolean;
}

export interface Subscription {
    id: string;
    subscriptionId: number;
    userId: string;
    state: string;
    paymentAttemptsCount: number;
    createDate: string;
    endDate: string | null;
    subscription: {
        id: number;
        name: string;
        code: string;
        isActive: boolean;
        pricePerMonth: number;
        description: string | null;
        promo: string | null;
        monthPeriod: number;
        finalPrice: number;
    };
}

export interface User {
    id: string;
    username: string;
    email: string;
    phone: string | null;
    country: string | null;
    city: string | null;
    birthday: string | null;
    address: string | null;
    avatarUrl: string | null;
    updatedAt: string;
    createdAt: string;
    userRoles: UserRole[];
    isVerified: boolean;
    isEmailNotificationsEnable: boolean;
    hasMentorLearningProfile: boolean;
    telegramUsername: string | null;
    telegramLinked: boolean;
    subscriptions: Subscription[];
    profiles: UserProfile[];
}

export interface AuthResponse {
    access_token: string;
    user: User;
}

export interface SignUpRequest {
    username: string;
    email: string;
    password: string;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export const authApi = createApi({
    reducerPath: "authApi",
    baseQuery: baseQueryWithReauth,
    endpoints: (builder) => ({
        signUp: builder.mutation<AuthResponse, SignUpRequest>({
            query: (body) => ({ url: "/auth/signUp", method: "POST", body }),
        }),
        login: builder.mutation<AuthResponse, LoginRequest>({
            query: (body) => ({ url: "/auth/login", method: "POST", body }),
        }),
        refresh: builder.query<AuthResponse, void>({
            query: () => ({ url: "/auth/refresh", method: "GET" }),
        }),
        logout: builder.mutation<void, void>({
            query: () => ({ url: "/auth/logout", method: "GET" }),
        }),
        profile: builder.query<User, void>({
            query: () => ({ url: "/auth/profile", method: "GET" }),
        }),
    }),
});

export const { useSignUpMutation, useLoginMutation, useLogoutMutation, useProfileQuery  } = authApi;
