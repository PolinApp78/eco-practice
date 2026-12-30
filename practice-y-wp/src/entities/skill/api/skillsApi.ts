import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQueryWithReauth } from "@/shared/api/baseQuery";

export interface Skill {
    id: number;
    title: string;
    description: string;
    imageSrc: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface Paginated<T> {
    data: T[];
    total: number;
}

export const skillsApi = createApi({
    reducerPath: "skillsApi",
    baseQuery: baseQueryWithReauth,
    endpoints: (builder) => ({
        getSkills: builder.query<Paginated<Skill>, void>({
            query: () => ({ url: "/skills", method: "GET" }),
        }),
    }),
});

export const { useGetSkillsQuery } = skillsApi;
