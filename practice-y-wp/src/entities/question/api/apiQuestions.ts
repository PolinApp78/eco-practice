import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type {
    Question,
    QuestionsRawResponse,
    QuestionsResult,
    QuestionsQueryArgs,
    Skill,
    Specialization,
} from "../model/types";

const BASE_URL_Q: string = import.meta.env.VITE_QLIST_BASE_API_URL;
const BASE_URL: string = import.meta.env.VITE_BASE_API_URL;
const API_KEY: string = import.meta.env.VITE_QLIST_API_TOKEN;

export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: "" }),
    tagTypes: ["Questions", "QuestionCard"],
    endpoints: (builder) => ({
        getQuestions: builder.query<QuestionsResult, QuestionsQueryArgs>({
            query: ({ page = 1, limit = 10, specializationId, skills, complexity, rate, keywords }) => ({
                url: `${BASE_URL_Q}/public-questions`,
                params: {
                    apiKey: API_KEY,
                    page,
                    limit,
                    ...(specializationId && { specializationId }),
                    ...(skills && { skills }),
                    ...(complexity && { complexity }),
                    ...(rate && { rate }),
                    ...(keywords && { keywords }),

                },
            }),
            transformResponse: (raw: QuestionsRawResponse, _meta, arg): QuestionsResult => ({
                items: Array.isArray(raw?.data) ? raw.data : [],
                total: Number(raw?.total) || 0,
                page: Number(raw?.page) || 1,
                limit: Number(raw?.limit) || (arg.limit ?? 10),
            }),
            providesTags: ["Questions"],
        }),

        getSpecializations: builder.query<Specialization[], void>({
            query: () => ({
                url: `${BASE_URL}/specializations`,
                params: { apiKey: API_KEY },
            }),
            transformResponse: (raw: { data?: Specialization[] | null }) =>
                Array.isArray(raw?.data) ? raw.data : [],
        }),

        getSkills: builder.query<Skill[], void>({
            query: () => ({
                url: `${BASE_URL}/skills`,
                params: { apiKey: API_KEY },
            }),
            transformResponse: (raw: { data?: Skill[] | null }) =>
                Array.isArray(raw?.data) ? raw.data : [],
        }),

        getQuestionById: builder.query<Question, number>({
            query: (id) => ({
                url: `${BASE_URL_Q}/public-questions/${id}`,
                params: { apiKey: API_KEY },
            }),
            transformResponse: (raw: { data?: Question }) =>
                raw?.data ?? (raw as unknown as Question),
            providesTags: (result, _error, id) => [{ type: "QuestionCard", id }],
        }),
    }),
});

export const {
    useGetQuestionsQuery,
    useGetSpecializationsQuery,
    useGetSkillsQuery,
    useGetQuestionByIdQuery,
} = api;

