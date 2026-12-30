import {
    fetchBaseQuery,
    type BaseQueryFn,
    type FetchArgs,
    type FetchBaseQueryError,
} from "@reduxjs/toolkit/query";

import type { AuthResponse } from "@/features/auth/api/authApi";

export const BASE_URL: string = import.meta.env.VITE_BASE_API_URL;

const baseQuery = fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include",
    prepareHeaders: (headers) => {
        const token = localStorage.getItem("token");
        if (token) {
            headers.set("authorization", `Bearer ${token}`);
        }
        return headers;
    },
});

export const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);

    if (result.error && result.error.status === 401) {
        const refreshResult = await baseQuery(
            { url: "/auth/refresh", method: "GET" },
            api,
            extraOptions,
        );

        if (refreshResult.data) {
            const data = refreshResult.data as AuthResponse;
            localStorage.setItem("token", data.access_token);
            result = await baseQuery(args, api, extraOptions);
        } else {
            localStorage.removeItem("token");
            if (!window.location.pathname.startsWith("/login")) {
                window.location.replace("/login");
            }
        }
    }

    if (result.error && result.error.status === 401) {
        const refreshResult = await baseQuery(
            { url: "/auth/refresh", method: "GET" },
            api,
            extraOptions,
        );

        if (refreshResult.data) {
            const data = refreshResult.data as AuthResponse;
            localStorage.setItem("token", data.access_token);


            result = await baseQuery(args, api, extraOptions);
        } else {

            localStorage.removeItem("token");
        }
    }

    return result;
};
